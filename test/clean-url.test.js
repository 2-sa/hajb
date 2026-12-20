import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const script = await readFile(new URL('../content/clean-url.js', import.meta.url), 'utf8');
function setup({ selection = '', activeElement = null, clipboardAvailable = true } = {}) {
  const writes = [];
  const listeners = {};
  let urlParseCount = 0;
  class CountingURL extends URL {
    constructor(...args) {
      urlParseCount += 1;
      super(...args);
    }
  }
  const clipboard = clipboardAvailable ? {
    writeText(text) {
      assert.equal(this, clipboard);
      writes.push(text);
      return Promise.resolve();
    }
  } : undefined;
  vm.runInNewContext(script, {
    URL: CountingURL, navigator: { clipboard }, getSelection: () => selection,
    document: { activeElement, addEventListener: (type, callback) => { listeners[type] = callback; } }
  });
  return { clipboard, writes, getUrlParseCount: () => urlParseCount, copy(text = '') {
    let output = text;
    let prevented = false;
    listeners.copy({
      clipboardData: { getData: () => output, setData: (_type, value) => { output = value; } },
      preventDefault: () => { prevented = true; }
    });
    return { output, prevented };
  } };
}

test('cleans X share clipboard writes and preserves the clipboard promise', async () => {
  const { clipboard, writes } = setup();
  const result = clipboard.writeText('https://x.com/RT_com/status/2115682103388160134?a=IFSg4JJx7rPAIubkMF0&s=20&t=abc');
  assert.equal(typeof result.then, 'function');
  await result;
  assert.deepEqual(writes, ['https://x.com/RT_com/status/2115682103388160134']);
});

test('cleans multiple post links while preserving meaningful parameters and other URLs', async () => {
  const { clipboard, writes } = setup();
  await clipboard.writeText('منشور https://twitter.com/alice/status/123?s=20&lang=ar#photo https://mobile.x.com/i/web/status/456?utm_source=share&ref_src=abc https://example.com/alice/status/123?s=20 https://x.com/search?q=test&s=20');
  assert.equal(writes[0], 'منشور https://twitter.com/alice/status/123?lang=ar#photo https://mobile.x.com/i/web/status/456 https://example.com/alice/status/123?s=20 https://x.com/search?q=test&s=20');
});

test('leaves clean links, deceptive hosts and ordinary text unchanged', async () => {
  const { clipboard, writes } = setup();
  const text = 'https://x.com/alice/status/123 https://x.com.evil.test/alice/status/123?s=20 hello';
  await clipboard.writeText(text);
  assert.equal(writes[0], text);
});

test('cleans selection and legacy textarea copying without Clipboard API access', () => {
  assert.deepEqual(setup({ clipboardAvailable: false, selection: 'https://x.com/alice/status/123?s=20' }).copy(), {
    output: 'https://x.com/alice/status/123', prevented: true
  });
  const value = 'https://x.com/alice/status/123?t=abc';
  assert.equal(setup({ activeElement: { tagName: 'TEXTAREA', value, selectionStart: 0, selectionEnd: value.length } }).copy().output,
    'https://x.com/alice/status/123');
});

test('cleans explicit copy data and leaves unrelated copy behavior untouched', () => {
  const page = setup();
  assert.equal(page.copy('https://x.com/alice/status/123?a=abc').output, 'https://x.com/alice/status/123');
  assert.deepEqual(page.copy('ordinary text'), { output: 'ordinary text', prevented: false });
});

test('cleans pro.x.com, pro.twitter.com, and uppercase X post links', async () => {
  const { clipboard, writes } = setup();
  await clipboard.writeText('https://pro.x.com/alice/status/123?s=20 https://pro.twitter.com/bob/status/456?t=xyz HTTPS://X.COM/CAROL/STATUS/789?S=20&UTM_SOURCE=X HTTPS://PRO.X.COM/I/WEB/STATUS/101?T=ABC');
  assert.equal(writes[0], 'https://pro.x.com/alice/status/123 https://pro.twitter.com/bob/status/456 https://x.com/CAROL/STATUS/789 https://pro.x.com/I/WEB/STATUS/101');
});

test('bails out without URL parsing for non-matching text and parses each candidate at most once', async () => {
  const page = setup();
  await page.clipboard.writeText('plain text without links');
  await page.clipboard.writeText('https://x.com/alice/status/123');
  await page.clipboard.writeText('https://example.com/page?s=20');
  assert.equal(page.getUrlParseCount(), 0);

  await page.clipboard.writeText('https://x.com/alice/status/123?s=20&lang=ar');
  assert.equal(page.getUrlParseCount(), 1);

  await page.clipboard.writeText('https://x.com/alice/status/123?lang=ar');
  assert.equal(page.getUrlParseCount(), 2);
});

test('preserves trailing punctuation and skips URL parsing for non-X candidates in multi-URL text', async () => {
  const page = setup();
  await page.clipboard.writeText('(https://x.com/alice/status/123?s=20).');
  assert.equal(page.writes.at(-1), '(https://x.com/alice/status/123).');

  const before = page.getUrlParseCount();
  await page.clipboard.writeText('https://example.com/a?s=1 https://x.com/bob/status/456?t=2, https://other.test/b?utm_source=x');
  assert.equal(page.writes.at(-1), 'https://example.com/a?s=1 https://x.com/bob/status/456, https://other.test/b?utm_source=x');
  assert.equal(page.getUrlParseCount() - before, 1);
});

test('falls back to getSelection for non-text inputs with null selectionStart and survives read-only clipboard.writeText', () => {
  const inputPage = setup({
    selection: 'https://x.com/carol/status/789?s=20',
    activeElement: { tagName: 'INPUT', value: 'https://x.com/should-not-copy/status/1?s=20', selectionStart: null, selectionEnd: null }
  });
  assert.deepEqual(inputPage.copy(), {
    output: 'https://x.com/carol/status/789',
    prevented: true
  });

  const listeners = {};
  const clipboard = {};
  Object.defineProperty(clipboard, 'writeText', {
    value: () => Promise.resolve(),
    writable: false,
    configurable: false
  });
  vm.runInNewContext(script, {
    URL,
    navigator: { clipboard },
    getSelection: () => 'https://x.com/dave/status/321?t=xyz',
    document: { activeElement: null, addEventListener: (type, cb) => { listeners[type] = cb; } }
  });
  let output = '';
  let prevented = false;
  listeners.copy({
    clipboardData: { getData: () => '', setData: (_type, value) => { output = value; } },
    preventDefault: () => { prevented = true; }
  });
  assert.equal(output, 'https://x.com/dave/status/321');
  assert.equal(prevented, true);
});

