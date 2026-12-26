"""Local mobile smoke test for the approved action dictionary art (requires Playwright + Chromium)."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import functools, json, os, shutil, time
root = Path(__file__).resolve().parents[1]
requests=[]
catch_asset='/assets/vocabulary/actions/verb_vocabulary_22-catch.webp'
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path=urlparse(self.path).path
        requests.append(path)
        if path==catch_asset:
            self.send_error(404,'intentional optional image failure'); return
        return super().do_GET()
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
    profile=browser.new_context(viewport={'width':390,'height':650},is_mobile=True,has_touch=True,device_scale_factor=2)
    p=profile.new_page(); p.set_default_timeout(12000)
    errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(base+'?guest=1')
    p.wait_for_function('window.KokoraVocabBridge && window.KokoraActionArtwork')
    p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    p.wait_for_function('navigator.serviceWorker.controller !== null')
    assert not [r for r in requests if '/vocabulary/actions/' in r], requests
    print('Cold mobile home and SW installed with optional catch image unavailable; no action WebP requested.')
    # Use the actual public dictionary route; only open a known category.
    p.evaluate('window.KokoraVocabBridge.openDictionary()')
    folder=p.evaluate("Object.keys(state.customFolders).find(id=>state.customFolders[id].name==='Действия с вещами')")
    other=p.evaluate("Object.keys(state.customFolders).find(id=>state.customFolders[id].name==='Движение и транспорт')")
    def select(fid):
      p.locator(f'[data-folder-card="{fid}"]').evaluate('(node)=>{node.closest("details")?.setAttribute("open","");node.click()}')
    select(other)
    assert p.locator('#dict-title').inner_text()=='Движение и транспорт'
    assert not p.locator('#dict-list img[data-action-artwork]').count()
    select(folder)
    assert p.locator('#dict-title').inner_text()=='Действия с вещами'
    assert p.locator('#dict-list img[data-action-artwork]').count()==22
    assert p.locator('#dict-list img.airport-vocab-image').count()==25
    # Seed a realistic returning profile, leaving catch as the sole new word. The old progress
    # is intentionally distinct in dictionary and verb-form trainers.
    p.evaluate("""(id)=>{for(const r of state.customFolders[id].words){state.customStats[r.id]={level:3,attempts:5,introduced:true,nextReviewStep:1000};}state.customStats.verb_vocabulary_22={level:0,attempts:0};state.v[22]={level:2,attempts:7,wrong:1};save();}""",folder)
    p.locator('#train-folder').tap()
    p.wait_for_function("document.querySelector('#q-mode').textContent==='Запомни слово'")
    assert 'catch' in p.locator('#q-body').inner_text() and 'ловить' in p.locator('#q-body').inner_text()
    pic=p.locator('#q-body img[data-action-artwork]'); assert pic.count()==1
    p.wait_for_function("()=>{const img=document.querySelector('#q-body img[data-action-artwork]');return img?.complete&&img.naturalWidth===0&&img.style.display==='none'}")
    assert p.locator('#ac-next').is_visible() and p.locator('#ac-sound').is_visible()
    p.locator('#ac-next').tap()
    assert p.locator('#q-body img[data-action-artwork]').count()==0
    assert p.locator('#dontknow').is_visible()
    p.locator('#dontknow').tap()
    p.wait_for_function("document.querySelector('#q-mode').textContent==='Запомни слово'")
    assert p.locator('#q-body img[data-action-artwork]').count()==1
    assert 'catch' in p.locator('#q-body').inner_text() and 'ловить' in p.locator('#q-body').inner_text()
    before=p.evaluate('JSON.stringify({word:state.customStats.verb_vocabulary_22,verb:state.v[22],session:state.wordStudyV1.sessions[session.folderId]})')
    p.reload();p.wait_for_function('window.KokoraVocabBridge && window.KokoraActionArtwork')
    p.wait_for_function("document.querySelector('#q-mode')?.textContent==='Запомни слово'")
    after=p.evaluate('JSON.stringify({word:state.customStats.verb_vocabulary_22,verb:state.v[22],session:state.wordStudyV1.sessions[session.folderId]})')
    B,A=json.loads(before),json.loads(after)
    assert B['word']==A['word'] and B['verb']==A['verb']
    assert B['session']['index']==A['session']['index']
    assert p.locator('#q-body img[data-action-artwork]').count()==1
    assert p.locator('#ac-next').is_visible() and p.locator('#ac-sound').is_visible()
    assert not errors,errors
    print('Mobile category navigation, 22+3 images, first exposure, no quiz hint, wrong-answer reveal, failed-image controls, reload and separate saved progress pass.')
    p.evaluate('window.KokoraVocabBridge.openDictionary()')
    select(folder)
    bind=p.locator('#dict-list img[data-action-artwork][alt="bind"]');bind.scroll_into_view_if_needed()
    p.wait_for_function("document.querySelector('#dict-list img[data-action-artwork][alt=\"bind\"]')?.naturalWidth>0")
    p.wait_for_function("""async()=>!!(await caches.match(new URL('assets/vocabulary/actions/verb_vocabulary_10-bind.webp',location.href)))""")
    p.evaluate("""(id)=>{state.wordStudyV1.sessions={};for(const r of state.customFolders[id].words){state.customStats[r.id]={level:3,attempts:5,introduced:true,nextReviewStep:1000};}state.customStats.verb_vocabulary_10={level:0,attempts:0};save();}""",folder)
    profile.set_offline(True)
    p.locator('#train-folder').tap()
    p.wait_for_function("document.querySelector('#q-mode').textContent==='Запомни слово'")
    assert 'bind' in p.locator('#q-body').inner_text() and 'связывать' in p.locator('#q-body').inner_text()
    p.wait_for_function("document.querySelector('#q-body img[data-action-artwork]')?.naturalWidth>0")
    assert p.locator('#ac-next').is_visible() and p.locator('#ac-sound').is_visible()
    print('Previously viewed action picture is available offline from the runtime cache.')
    profile.close()
    account=browser.new_context(viewport={'width':390,'height':650},is_mobile=True,has_touch=True,device_scale_factor=2)
    q=account.new_page();q.set_default_timeout(12000)
    account_errors=[];q.on('pageerror',lambda e:account_errors.append(str(e)))
    q.route('https://*.supabase.co/**',lambda route:route.fulfill(json={}))
    q.route('**/assets/vendor/supabase-2.119.0.js',lambda route:route.fulfill(content_type='application/javascript',body="""window.savedProgress={}; window.supabase={createClient:()=>({auth:{getUser:async()=>({data:{user:{id:'fixture',email:'fixture@example.test'}}}),onAuthStateChange:()=>{}},from:(table)=>({select:()=>({eq:(_,part)=>({maybeSingle:async()=>({data:table==='user_progress'?window.savedProgress[part]||null:null})})})}),rpc:async(_,x)=>({data:window.savedProgress[x.section_name]={revision:x.expected_revision+1,data:x.progress_data}})})};"""))
    q.goto(base+'account.html')
    q.wait_for_function('window.KokoraVocabBridge && window.KokoraActionArtwork')
    q.locator('#account-bar').wait_for()
    q.evaluate('window.KokoraVocabBridge.openDictionary()')
    q.locator(f'[data-folder-card="{folder}"]').evaluate('(node)=>{node.closest("details")?.setAttribute("open","");node.click()}')
    assert q.locator('#dict-list img[data-action-artwork]').count()==22
    q.locator('#train-folder').tap()
    q.wait_for_function("document.querySelector('#q-mode').textContent==='Запомни слово'")
    assert q.locator('#q-body img[data-action-artwork]').count()==1
    assert q.locator('#ac-next').is_visible() and q.locator('#ac-sound').is_visible()
    assert not account_errors,account_errors
    print('Signed-in mobile UI with isolated account fixture: category and first exposure load the approved art.')
    account.close();browser.close()
server.shutdown()
