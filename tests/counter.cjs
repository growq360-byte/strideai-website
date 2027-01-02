// Run with node tests/counter.cjs at the website root.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const files = [
  "404.html",
  "accessibility/index.html",
  "company/index.html",
  "consumer-health-data/index.html",
  "contact/index.html",
  "index.html",
  "insights/aging-mobility-real-world-walking/index.html",
  "insights/athlete-load-at-the-ground/index.html",
  "insights/index.html",
  "insights/military-training-load/index.html",
  "insights/smart-insole-market-size/index.html",
  "insights/white-paper-feel-is-not-data/index.html",
  "insights/why-your-next-wearable-belongs-in-your-shoes/index.html",
  "news/index.html",
  "platform/index.html",
  "podcast/index.html",
  "pricing/index.html",
  "privacy/index.html",
  "research-partners/index.html",
  "reservation-terms/index.html",
  "reserve/index.html",
  "science/how-we-test/index.html",
  "science/index.html",
  "solutions/aging-mobility/index.html",
  "solutions/coaches-and-teams/index.html",
  "solutions/defense/index.html",
  "solutions/index.html",
  "solutions/sport/index.html",
  "solutions/workplace/index.html",
  "store/index.html",
  "terms/index.html",
  "app/index.html",
  "faq/index.html",
  "links/index.html"
];
for (const file of files) {
  const scripts = [...fs.readFileSync(file, 'utf8').matchAll(/<script id="saHit">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, file);
  function run(navigator = {}, hostname = 'www.strideai.net', doNotTrack = '0') {
    const calls = [];
    const fetch = (url, options) => { calls.push({ url, options }); return Promise.resolve(); };
    vm.runInNewContext(scripts[0][1], {
      window: { fetch, doNotTrack }, fetch, URL, navigator,
      location: { hostname, pathname: '/reserve/', search: '?private=value' },
      document: { referrer: 'https://instagram.com/user/?private=value' }
    });
    return calls;
  }
  const calls = run();
  assert.equal(calls.length, 1, file);
  const { url, options } = calls[0];
  assert.equal(url, 'https://app.strideai.net/api/hit?p=%2Freserve%2F&r=instagram.com');
  assert.equal(options.mode, 'cors');
  assert.equal(options.headers['x-strideai'], '1');
  assert.equal(options.method, 'POST');
  assert.equal(options.credentials, 'omit');
  assert.equal(options.keepalive, true);
  assert.equal(run({ globalPrivacyControl: true }).length, 0);
  assert.equal(run({ doNotTrack: '1' }).length, 0);
  assert.equal(run({}, 'www.strideai.net', '1').length, 0);
  assert.equal(run({}, 'example.com').length, 0);
}
console.log('Counter checks passed on ' + files.length + ' pages.');
