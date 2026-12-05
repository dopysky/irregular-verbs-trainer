#!/usr/bin/env python3
"""Group Russian alternatives when FreeDict/WikDict gives them the same EN senses."""
import collections
import json
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

T='{http://www.tei-c.org/ns/1.0}'
def norm(s):
    return ' '.join(unicodedata.normalize('NFKC', s or '').lower().replace('\u0301','').replace('ё','е').split())

def main(src, dst, frequency, course):
    allowed=collections.defaultdict(set)
    freq=json.loads(Path(frequency).read_text().split('window.KOKORA_FREQUENCY_RU=',1)[1].strip().rstrip(';'))
    rows=json.loads(Path(course).read_text().split('window.VOCABULARY_READY = ',1)[1].strip().rstrip(';'))
    for en,variants in freq:
        allowed[en].update(norm(ru) for ru in variants)
    for row in rows:
        allowed[norm(row['english'])].add(norm(row['russian']))
    sense_ids=collections.defaultdict(lambda: collections.defaultdict(set))
    for ix,(_,entry) in enumerate(ET.iterparse(src,events=('end',))):
        if entry.tag!=T+'entry':
            continue
        raw=entry.findtext(T+'form/'+T+'orth') or ''
        if raw in allowed:
            for i,sense in enumerate(entry.findall(T+'sense')):
                for quote in sense.findall(T+'cit[@type="trans"]/'+T+'quote'):
                    ru=norm(''.join(quote.itertext()))
                    if re.fullmatch(r'[а-я]+(?:[ -][а-я]+){0,4}',ru):
                        sense_ids[raw][ru].add((ix,i))
        entry.clear()
    result={}
    for en,ru_options in sorted(sense_ids.items()):
        groups=collections.defaultdict(list)
        for ru,ids in ru_options.items():
            groups[frozenset(ids)].append(ru)
        same=[sorted(values) for values in groups.values() if len(set(values)&allowed[en])>1]
        if same:
            result[en]=same
    Path(dst).write_text('/* Same-sense groups from FreeDict/WikDict, CC BY-SA 4.0; see dictionary-sources.html. */\nwindow.KOKORA_SHARED_SENSES='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n')
    print(f'{len(result)} headwords with source synonym groups')
if __name__=='__main__':
    main(*sys.argv[1:])
