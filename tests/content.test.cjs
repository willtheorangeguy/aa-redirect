const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

const source = readFileSync(require.resolve('../content.js'), 'utf8');
const selector = '#aa-redirect-search';
const controlsSelector = '#aa-redirect-controls';

function openPage(t, url, html) {
  const { window } = new JSDOM(html, {
    url,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  const observers = [];
  window.MutationObserver = class extends window.MutationObserver {
    constructor(callback) {
      super(callback);
      observers.push(this);
    }
  };
  t.after(() => {
    for (const observer of observers) observer.disconnect();
    window.close();
  });
  window.eval(source);
  return window;
}

function readSearch(link, host = 'annas-archive.pk') {
  assert.ok(link);
  assert.equal(link.target, '_blank');
  assert.equal(link.rel, 'noopener noreferrer');
  const destination = new URL(link.href);
  assert.equal(destination.origin, `https://${host}`);
  assert.equal(destination.pathname, '/search');
  assert.deepEqual([...destination.searchParams.keys()], ['q']);
  return destination.searchParams.get('q');
}

async function refreshLink(window) {
  // Let the mutation observer enqueue its animation frame before waiting for it.
  await Promise.resolve();
  await new Promise(resolve => window.requestAnimationFrame(resolve));
}

test('places one new-tab link beside the detail heading and uses the metadata title', t => {
  const { document } = openPage(t, 'https://books.google.com/books/about/Example.html?id=example', `
    <meta property="og:title" content="  旅 &amp; 学び: 第2巻 + 付録?  ">
    <h1 class="booktitle">Visible title</h1>
  `);
  const link = document.querySelector(selector);
  assert.equal(document.querySelector('h1').nextElementSibling, link.parentElement);
  assert.equal(document.querySelectorAll(selector).length, 1);
  assert.equal(link.textContent, 'Search Anna’s Archive');
  assert.equal(readSearch(link), '旅 & 学び: 第2巻 + 付録?');
});

test('offers exactly the two alternate domains with the same encoded title', t => {
  const { document } = openPage(t, 'https://books.google.ca/books?id=example', `
    <h1 class="gb-volume-title">Édition &amp; 日本語 + notes?</h1>
  `);
  const controls = document.querySelector(controlsSelector);
  const choices = controls.querySelector('details');
  assert.equal(choices.open, false);
  assert.equal(choices.querySelector('summary').textContent, 'Other domains');
  const links = [...controls.querySelectorAll('a')];
  const hosts = ['annas-archive.pk', 'annas-archive.gd', 'annas-archive.gl'];
  assert.equal(links.length, hosts.length);
  assert.deepEqual(links.slice(1).map(link => link.textContent), hosts.slice(1));
  links.forEach((link, index) => {
    assert.equal(readSearch(link, hosts[index]), 'Édition & 日本語 + notes?');
  });
});

test('uses the preview heading when metadata is blank', t => {
  const { document } = openPage(t, 'https://books.google.ca/books?id=example&printsec=frontcover', `
    <meta property="og:title" content=" ">
    <h1 class="gb-volume-title">  Preview <em>title</em>  </h1>
  `);
  const link = document.querySelector(selector);
  assert.equal(document.querySelector('h1').nextElementSibling, link.parentElement);
  assert.equal(readSearch(link), 'Preview title');
});

test('moves the existing link when the heading appears and refreshes it on layout changes', async t => {
  const window = openPage(t, 'https://books.google.ca/books?id=example', `
    <meta property="og:title" content="First title">
  `);
  const { document } = window;
  const link = document.querySelector(selector);
  const controls = document.querySelector(controlsSelector);
  assert.equal(controls.parentElement, document.body);
  assert.ok(controls.classList.contains('aa-redirect-fixed'));
  assert.equal(readSearch(link), 'First title');

  document.body.insertAdjacentHTML('beforeend', '<h1 class="gb-volume-title">New layout</h1>');
  document.querySelector('meta').content = 'Updated title';
  await refreshLink(window);

  assert.equal(document.querySelector('h1').nextElementSibling, controls);
  assert.equal(document.querySelectorAll(selector).length, 1);
  assert.equal(controls.classList.contains('aa-redirect-fixed'), false);
  assert.equal(readSearch(link), 'Updated title');
  assert.equal(readSearch(controls.querySelector('details a'), 'annas-archive.gd'), 'Updated title');

  document.querySelector('meta').remove();
  document.querySelector('h1').remove();
  await refreshLink(window);
  assert.equal(document.querySelector(selector), null);
});

test('ignores searches and paths outside individual book pages', t => {
  for (const path of ['/books?q=example', '/books?id=%20', '/bookshelves?id=example']) {
    const { document } = openPage(t, `https://books.google.com${path}`, `
      <meta property="og:title" content="Example">
      <h1 class="booktitle">Example</h1>
    `);
    assert.equal(document.querySelector(selector), null, path);
  }
});

test('ignores a book page with no usable title', t => {
  const { document } = openPage(t, 'https://books.google.com/books?id=example', '<h1 class="booktitle"> </h1>');
  assert.equal(document.querySelector(selector), null);
});
