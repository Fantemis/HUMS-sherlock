"""Browser smoke test of demo interactions, using only synthetic data."""
from pathlib import Path
from subprocess import Popen
from tempfile import TemporaryDirectory
from urllib.request import urlopen
import os, shutil, time
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).parent
PORT = 18273
base = f'http://127.0.0.1:{PORT}/'
with Popen(['python','-m','http.server',str(PORT),'--bind','127.0.0.1'],cwd=ROOT,stdout=open(os.devnull,'w'),stderr=open(os.devnull,'w')) as server:
    try:
        for i in range(50):
            try:
                urlopen(base,timeout=.3).close()
                break
            except OSError:
                time.sleep(.1)
        with sync_playwright() as pw:
            executable=os.environ.get('CHROMIUM_PATH')
            args={'executable_path':executable} if executable else {}
            browser=pw.chromium.launch(headless=True,**args)
            errors=[]
            page=browser.new_page(viewport={'width':1440,'height':1000},accept_downloads=True)
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.goto(base)
            assert page.locator('#metrics .metric').count()==4
            assert page.locator('#overview-table tbody tr').count()==8
            for period in ['24','30','7']:
                page.locator(f'[data-period="{period}"]').click()
                assert page.locator(f'[data-period="{period}"]').get_attribute('aria-pressed')=='true'
                assert page.locator('#fleet-chart svg').count()==1
            page.screenshot(path='/tmp/sherlock-desktop.png',full_page=True)
            page.locator('.nav [data-view="assets"]').click()
            page.locator('#search').fill('refroidissement')
            assert page.locator('#assets-table tbody tr').count()==1
            page.locator('#status-filter').select_option('normal')
            assert page.locator('#assets-table .empty').is_visible()
            page.locator('#clear-filters').click()
            assert page.locator('#assets-table tbody tr').count()==8
            page.locator('#assets-table button.asset-button[data-asset="EQ-004"]').click()
            assert page.get_by_role('dialog').is_visible()
            assert page.locator('#detail-title').text_content()=='Unité de refroidissement'
            page.keyboard.press('Escape')
            assert not page.get_by_role('dialog').is_visible()
            assert page.locator('#assets-table button.asset-button[data-asset="EQ-004"]').evaluate('e=>e===document.activeElement')
            page.locator('.nav [data-view="events"]').click()
            page.locator('[data-event="EV-104"]').click()
            assert page.locator('[data-event="EV-104"]').is_disabled()
            page.locator('#event-filter').select_option('read')
            assert page.locator('#event-list .event-row').count()==1
            page.locator('.nav [data-view="reports"]').click()
            with page.expect_download() as downloaded:
                page.locator('#export').click()
            with TemporaryDirectory() as temp:
                path=Path(temp)/downloaded.value.suggested_filename
                downloaded.value.save_as(path)
                assert path.read_text(encoding='utf-8-sig').count('EQ-')==8
            page.locator('#reset').click()
            assert page.locator('#view-overview').is_visible()
            assert page.locator('#metrics .metric').last.locator('strong').text_content()=='4'
            for width in [320,390,768,1024,1440]:
                page.set_viewport_size({'width':width,'height':900})
                for view in ['overview','assets','events','reports']:
                    page.locator(f'.nav [data-view="{view}"]').click()
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,view)
                page.locator('.nav [data-view="overview"]').click()
                if width==390: page.screenshot(path='/tmp/sherlock-mobile.png',full_page=True)
            assert not errors, errors
            browser.close()
        print('PASS: navigation, filters, asset dialog, 3 ranges, acknowledgement, CSV, reset and 20 responsive checks; no browser JS errors')
    finally:
        server.terminate()
