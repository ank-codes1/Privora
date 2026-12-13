"""Offline browser smoke tests. No real chatbot receives a request."""
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
ext = root / 'extension'
fixtures = {
    'chatgpt.com': '<textarea id="prompt-textarea"></textarea>',
    'gemini.google.com': '<rich-textarea><div contenteditable="true"></div></rich-textarea>',
    'claude.ai': '<div class="ProseMirror" contenteditable="true"></div>',
    'copilot.microsoft.com': '<textarea id="userInput"></textarea>',
    'www.perplexity.ai': '<div id="ask-input" contenteditable="true"></div>'
}
with TemporaryDirectory() as profile, sync_playwright() as pw:
    browser = pw.chromium.launch_persistent_context(
        profile, channel='chromium', headless=True,
        args=[f'--disable-extensions-except={ext}', f'--load-extension={ext}'])
    page = browser.new_page()
    errors, outbound = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto((root/'index.html').as_uri())
    for width in [390, 1280]:
        page.set_viewport_size({'width': width, 'height': 850})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.fill('#draft','Contact name@example.org')
        page.click('#scan')
        assert '[EMAIL]' in page.inner_text('#safe')
        page.locator('#messages button').last.click()
        page.select_option('#method','regex')
        assert 'true positives' in page.inner_text('#metrics')
    def route(r):
        host = r.request.url.split('/')[2]
        if host in fixtures and r.request.resource_type == 'document':
            html = '<html><body>'+fixtures[host]+'<button aria-label="Send">Send</button><script>window.sent=0;document.querySelector("button").onclick=()=>sent++</script></body></html>'
            r.fulfill(content_type='text/html',body=html)
        else:
            outbound.append(r.request.url)
            r.abort()
    page.route('https://**/*',route)
    for host in fixtures:
        page.goto('https://'+host+'/fixture')
        field = page.locator('textarea,[contenteditable]')
        field.fill('Test person@example.org')
        page.locator('button').click()
        assert page.evaluate('sent') == 0, host
        page.keyboard.press('Enter')
        assert page.evaluate('sent') == 0, host
        assert '[EMAIL]' in field.evaluate('(e)=>e.value || e.innerText'), host
        page.locator('button').click()
        assert page.evaluate('sent') == 1, host
    assert not errors, errors
    assert not outbound, outbound
    browser.close()
