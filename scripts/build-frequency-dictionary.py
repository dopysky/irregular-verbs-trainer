#!/usr/bin/env python3
"""Build a beginner-facing EN→RU search subset. See dictionary-sources.html."""
import argparse
import collections
import itertools
import json
import re
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

N = "{http://www.tei-c.org/ns/1.0}"
EN = re.compile(r"[a-z]+(?:[-'][a-z]+)*\Z")
RU = re.compile(r"[а-яё]+(?:[ -][а-яё]+){0,4}\Z", re.I)
# Suppress marked vulgar, offensive, obsolete and specialist senses in the learner catalogue.
MARKED = re.compile(r"\b(?:vulgar|slur|offensive|derogatory|archaic|obsolete|slang|dated|profane|pornograph\w*|sex(?:ual)?|gambling|buttocks|US Democratic Party)\b", re.I)
EN_EXCLUDE = re.compile(r"^(?:f+u+c+k\w*|sh[iy]t\w*|bitch\w*|cunt\w*|asshole\w*|nigg\w*|motherfuck\w*|dickhead\w*|douchebag\w*|retard\w*|wank\w*)$")
RU_EXCLUDE = re.compile(r"\b(?:бляд\w*|сука|суки|еба\w*|ёба\w*|ху[йеяюи]\w*|пизд\w*|мудак\w*|жоп\w*)\b", re.I)
CORE = {
    'a': ['неопределённый артикль'], 'an': ['неопределённый артикль'],
    'the': ['определённый артикль'], 'i': ['я'], 'you': ['ты', 'вы'],
    'he': ['он'], 'she': ['она'], 'it': ['это', 'оно'], 'we': ['мы'], 'they': ['они'],
    'and': ['и'], 'or': ['или'], 'but': ['но'], 'to': ['к', 'в', 'частица перед инфинитивом'],
    'of': ['из', 'от'], 'in': ['в'], 'on': ['на'], 'at': ['у', 'в'],
    'yes': ['да'], 'no': ['нет'], 'not': ['не'], 'can': ['мочь', 'консервная банка'],
    'will': ['вспомогательный глагол будущего времени', 'воля', 'завещание'],
    'do': ['делать'], 'be': ['быть'], 'have': ['иметь'], 'go': ['идти', 'ехать'],
    'get': ['получать', 'добираться', 'становиться'], 'take': ['брать', 'взять'],
    'make': ['делать', 'создавать'], 'set': ['набор', 'устанавливать', 'назначать'],
    'run': ['бежать', 'управлять', 'работать'], 'right': ['правый', 'правильный', 'право'],
    'left': ['левый'], 'like': ['нравиться', 'как'], 'say': ['сказать', 'говорить'],
    'light': ['свет', 'лёгкий', 'светлый'], 'date': ['дата', 'свидание', 'финик'],
    'bank': ['банк', 'берег'], 'book': ['книга', 'бронировать'],
    'watch': ['смотреть', 'наручные часы'], 'train': ['поезд', 'тренировать'],
    'spring': ['весна', 'пружина', 'родник'], 'fall': ['падать', 'падение', 'осень'],
    'orange': ['апельсин', 'оранжевый'], 'blue': ['синий', 'голубой'],
    'green': ['зелёный'], 'red': ['красный'], 'yellow': ['жёлтый'],
    'white': ['белый'], 'black': ['чёрный'], 'grey': ['серый'], 'gray': ['серый'],
    'pink': ['розовый'], 'purple': ['фиолетовый'], 'brown': ['коричневый'],
    'cat': ['кошка', 'кот'], 'dog': ['собака', 'пёс'], 'duck': ['утка', 'пригнуться'],
    'room': ['комната', 'место'], 'window': ['окно'], 'door': ['дверь'],
    'hello': ['привет', 'здравствуйте'], 'please': ['пожалуйста', 'радовать'],
    'thanks': ['спасибо'], 'sorry': ['извини', 'мне жаль'],
    'well': ['хорошо', 'колодец'], 'kind': ['добрый', 'вид'],
    'first': ['первый', 'сначала'], 'today': ['сегодня'], 'tomorrow': ['завтра'],
    'word': ['слово'], 'sentence': ['предложение', 'приговор'], 'question': ['вопрос'],
    'answer': ['ответ', 'отвечать'], 'teacher': ['учитель', 'преподаватель'],
    'study': ['учиться', 'изучать', 'исследование'], 'help': ['помогать', 'помощь'],
    'live': ['жить', 'живой', 'в прямом эфире'], 'work': ['работать', 'работа'],
    'need': ['нуждаться', 'потребность'], 'want': ['хотеть'], 'know': ['знать'],
    'think': ['думать', 'считать'], 'see': ['видеть', 'понимать'],
    'look': ['смотреть', 'выглядеть', 'взгляд'], 'feel': ['чувствовать'],
    'come': ['приходить', 'приезжать'], 'leave': ['уходить', 'оставлять'],
    'give': ['давать'], 'find': ['находить'], 'keep': ['хранить', 'держать'],
    'learn': ['учиться', 'узнавать', 'изучать'], 'listen': ['слушать'],
    'hear': ['слышать'], 'tell': ['рассказывать', 'сказать'],
    'ask': ['спрашивать', 'просить'], 'mean': ['значить', 'иметь в виду'],
    'put': ['класть', 'ставить'], 'bring': ['приносить', 'привозить'],
    'move': ['двигаться', 'переезжать'], 'sleep': ['спать', 'сон'],
    'wake': ['просыпаться', 'будить'], 'turn': ['поворачивать', 'очередь'],
    'break': ['ломать', 'перерыв'], 'drive': ['водить', 'ехать'],
    'fly': ['летать', 'муха'], 'meet': ['встречать', 'знакомиться'],
    'greet': ['приветствовать'], 'close': ['закрывать', 'близкий', 'близко'],
    'open': ['открывать', 'открытый'], 'start': ['начинать', 'начало'],
    'finish': ['заканчивать', 'финиш'], 'water': ['вода', 'поливать'],
    'cold': ['холодный', 'простуда', 'холодно'], 'hot': ['горячий', 'жарко'],
    'warm': ['тёплый', 'согревать'], 'cool': ['прохладный', 'остывать', 'классный'],
    'friendly': ['дружелюбный'], 'early': ['ранний', 'рано'], 'late': ['поздний', 'поздно'],
    'hard': ['трудный', 'твёрдый', 'усердно'], 'easy': ['лёгкий', 'простой'],
    'difficult': ['трудный', 'сложный'], 'fast': ['быстрый', 'быстро', 'поститься'],
    'slow': ['медленный', 'замедляться'], 'running': ['бег', 'бегущий'],
    'very': ['очень'], 'why': ['почему', 'зачем'], 'what': ['что', 'какой'],
    'neighborhood': ['район', 'окрестности'], 'neighbourhood': ['район', 'окрестности'],
    'plane': ['самолёт', 'плоскость'], 'birthday': ['день рождения'],
    'minute': ['минута', 'крошечный'], 'seal': ['тюлень', 'печать', 'запечатывать'],
    'bear': ['медведь', 'выносить'], 'fish': ['рыба', 'ловить рыбу'],
    'dinner': ['ужин', 'обед'], 'pear': ['груша'], 'cucumber': ['огурец'],
    'carrot': ['морковь'], 'cabbage': ['капуста'], 'onion': ['лук'],
    'garlic': ['чеснок'], 'strawberry': ['клубника'], 'raspberry': ['малина'],
    'blueberry': ['голубика', 'черника'], 'milk': ['молоко', 'доить'],
    'cheese': ['сыр'], 'butter': ['сливочное масло', 'намазывать маслом'],
    'bread': ['хлеб'], 'salt': ['соль', 'солить'], 'sugar': ['сахар'],
    'umbrella': ['зонт'], 'toothbrush': ['зубная щётка'], 'towel': ['полотенце'],
    'dishwasher': ['посудомоечная машина'], 'bedroom': ['спальня'],
    'kitchen': ['кухня'], 'bathroom': ['ванная комната', 'туалет'],
    'pencil': ['карандаш'], 'notebook': ['тетрадь', 'блокнот', 'ноутбук'],
}

def clean(s):
    # Wiktionary marks Russian stress with a combining acute; retain ё and й.
    return ' '.join(unicodedata.normalize('NFC', s).replace('\u0301','').replace('’',"'").strip().split()).lower()

def ranks(path):
    return {clean(line.rsplit(' ',1)[0]): i for i,line in enumerate(path.read_text().splitlines()) if ' ' in line}

def main():
    parser=argparse.ArgumentParser()
    for arg in ('tei','en','ru','out'):
        parser.add_argument(arg,type=Path)
    parser.add_argument('--size',type=int,default=6000)
    parser.add_argument('--ru-predictions',type=Path)
    args=parser.parse_args()
    english=ranks(args.en)
    russian=ranks(args.ru)
    candidates=collections.defaultdict(dict)
    for _, entry in ET.iterparse(args.tei,events=('end',)):
        if entry.tag != N+'entry':
            continue
        raw=entry.findtext(N+'form/'+N+'orth') or ''
        word=clean(raw)
        if raw and raw[0].islower() and word in english and EN.fullmatch(word) and not EN_EXCLUDE.match(word) and word not in CORE:
            for index, sense in enumerate(entry.findall(N+'sense')):
                defs=[x.text or '' for x in sense.iter(N+'def')]
                if defs and all(MARKED.search(x) for x in defs):
                    continue
                choices=[]
                for pos,q in enumerate(sense.findall(N+'cit[@type="trans"]/'+N+'quote')):
                    rawq=''.join(q.itertext()).strip()
                    ru=clean(rawq)
                    if RU.fullmatch(ru) and not RU_EXCLUDE.search(ru) and not (rawq and rawq[0].isupper() and len(ru.split())==1):
                        rank=russian.get(ru,russian.get(ru.replace('ё','е'),90000))
                        choices.append((pos*3+min(rank/4500,14),rank,ru))
                if not choices:
                    continue
                _,rank,ru=min(choices)
                score=min(rank/1200,36)+min(index,15)*1.5
                sig=ru.replace('ё','е')
                old=candidates[word].get(sig)
                if old is None or score<old[0]:
                    candidates[word][sig]=(score,ru)
        entry.clear()

    def senses(word):
        if word in CORE:
            return CORE[word]
        ranked=sorted(candidates[word].values())
        top=ranked[0][0]
        return [v for score,v in ranked if score<=top+12][:3]

    extra=itertools.islice((word for word in english if word not in CORE and candidates.get(word)),max(0,args.size-len(CORE)))
    selected=sorted(set(CORE).union(extra),key=lambda word:(english.get(word,len(english)),word))
    rows=[(word,senses(word)) for word in selected]
    with args.out.open('w') as f:
        f.write('/* Adapted from FreeDict+WikDict EN–RU and FrequencyWords. CC BY-SA 4.0. See dictionary-sources.html. */\n')
        f.write('window.KOKORA_FREQUENCY_RU='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
    if args.ru_predictions:
        ranked_ru=list(itertools.islice((word for word in russian if len(word)>=2 and RU.fullmatch(word) and ' ' not in word and '-' not in word and not RU_EXCLUDE.search(word)),12000))
        args.ru_predictions.write_text('/* FrequencyWords RU / OpenSubtitles 2018; adapted under CC BY-SA 4.0. See dictionary-sources.html. */\nwindow.KOKORA_RU_PREDICTIONS='+json.dumps(ranked_ru,ensure_ascii=False,separators=(',',':'))+';\n')
    print(f'{len(rows)} headwords; {sum(len(s) for _,s in rows)} translated senses')
    print({word:values for word,values in rows if word in {'blue','green','bank','letter','happy','neighborhood','squirrel','bicycle','the','cucumber'}})

if __name__=='__main__':
    main()
