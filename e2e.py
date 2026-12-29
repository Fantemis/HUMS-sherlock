"""Browser tests for the independent, non-operational visual demonstration."""
from pathlib import Path
from subprocess import Popen
from urllib.request import urlopen
import os, time
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).parent
PORT=18273
base=f'http://127.0.0.1:{PORT}/'
with Popen(['python','-m','http.server',str(PORT),'--bind','127.0.0.1'],cwd=ROOT,stdout=open(os.devnull,'w'),stderr=open(os.devnull,'w')) as server:
 try:
  for _ in range(50):
   try: urlopen(base,timeout=.3).close(); break
   except OSError: time.sleep(.1)
  with sync_playwright() as pw:
   executable=os.environ.get('CHROMIUM_PATH')
   browser=pw.chromium.launch(headless=True,**({'executable_path':executable} if executable else {}))
   page=browser.new_page(viewport={'width':1440,'height':1000})
   errors=[]; foreign=[]
   page.on('pageerror',lambda e: errors.append(str(e)))
   page.on('request',lambda r: foreign.append(r.url) if not r.url.startswith(base) else None)
   page.goto(base)
   assert page.locator('.card').count()==6
   assert page.locator('.earth-wrap img').evaluate('e=>e.complete && e.naturalWidth>0')
   page.screenshot(path='/tmp/sherlock-original-visual.png',full_page=True)
   page.locator('#prediction').click(); assert page.locator('.card').count()==3
   page.locator('input[data-id="201"]').check()
   assert '1 demonstration card selected' in page.locator('#selection').inner_text()
   page.locator('[data-manage="201"]').click(); assert page.locator('#detail').is_visible()
   page.keyboard.press('Escape'); assert not page.locator('#detail').is_visible()
   page.locator('#performances-toggle').click(); assert page.locator('#performances').is_visible()
   page.locator('#menu').click(); assert page.locator('#drawer').is_visible(); page.locator('#close-drawer').click()
   page.locator('#notifications').click(); assert page.locator('#notice').is_visible(); page.locator('#close-notice').click()
   page.locator('#reset').click(); assert page.locator('.card').count()==6 and page.locator('#alarms').is_visible()
   for width in [320,375,430,700,768,1024,1440]:
    page.set_viewport_size({'width':width,'height':900})
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),width
    assert page.locator('#mission').is_visible()
   assert not errors,errors
   assert not foreign,foreign
   browser.close()
   print('Browser interactions, image loading, privacy and seven responsive widths passed.')
 finally: server.terminate()
