// Run with Node.js and jsdom 26 installed. No network or browser profile is accessed.
process.chdir(require('node:path').resolve(__dirname, '..'));
const { JSDOM, VirtualConsole } = require('jsdom'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const errors = [];
const vc = new VirtualConsole();
for (const key of ['warn', 'error', 'jsdomError'])
  vc.on(key, (...args) => {
    console.log(key, args.map(String).join(' ').slice(0, 250));
    errors.push(args[0]);
  });
const source = fs.readFileSync('index.html', 'utf8');
let dom = new JSDOM(source, {
  url: 'https://example.invalid/course/#class',
  runScripts: 'outside-only',
  pretendToBeVisual: true,
  virtualConsole: vc,
});
let w = dom.window,
  d = w.document,
  q = (s) => d.querySelector(s),
  qa = (s) => Array.from(d.querySelectorAll(s));
w.matchMedia = () => ({ matches: false });
w.scrollTo = () => {};
w.HTMLElement.prototype.scrollIntoView = () => {};
d.fonts = { ready: Promise.resolve() };
let rafs = new Map(),
  id = 0,
  clock = 10;
w.requestAnimationFrame = (cb) => {
  rafs.set(++id, cb);
  return id;
};
w.cancelAnimationFrame = (i) => rafs.delete(i);
function advance(ms = 40) {
  let tasks = [...rafs.values()];
  rafs.clear();
  clock += ms;
  tasks.forEach((cb) => cb(clock));
}
for (const m of source.matchAll(/<script src="([^"]+)"/g)) w.eval(fs.readFileSync(m[1], 'utf8'));
const data = w.MATRIX_DATA;
const goto = (href) => {
  w.history.replaceState(null, '', href);
  w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  advance();
};
const click = (s) => {
  assert.ok(q(s), s);
  q(s).click();
};
const seek = (v) => {
  const slider = q('#ff-position');
  slider.value = v;
  slider.dispatchEvent(new w.Event('input', { bubbles: true }));
};
const set = (sel, v) => {
  const x = q(sel);
  x.value = v;
  x.dispatchEvent(new w.Event('input', { bubbles: true }));
};
const plans = w.MATRIX_FILMS;
const ids = data.lessons.flatMap((l) =>
  data.units
    .filter((u) => u.lid === l.id)
    .map((u) => u.id)
    .concat('method' + l.id, 'examway' + l.id),
);
assert.equal(ids.length, 600);
assert.deepEqual([...Object.keys(plans)].sort(), [...ids].sort());
assert.equal(new Set(Object.values(plans).map((p) => p[0])).size, 600);
const state = () => JSON.parse(w.localStorage.getItem('matrix.study.buaa.v1')).sessions.films;
goto('#film');
assert.equal(qa('.ff-item').length, 600);
set('#ff-kind', 'e');
assert.equal(qa('.ff-item').length, 288);
set('#ff-kind', 'k');
assert.equal(qa('.ff-item').length, 312);
set('#ff-sec', '1.6');
set('#ff-kind', 'e');
set('#ff-query', '改变内积');
assert.ok(q('.ff-item[href="#film/examway113"]'));
console.log('catalog OK');
goto('#film/a001x2');
for (const axis of ['row', 'col', 'diag', 'cell']) {
  click('[data-axis=' + axis + ']');
  advance();
  advance(20);
  assert.equal(q('.ff-axis [aria-pressed=true]').dataset.axis, axis);
  assert.ok(q('.ff-ink .ff-ahead'));
  click('[data-film=play]');
}
click('#ff-wait');
seek(985);
click('[data-film=play]');
advance();
for (let i = 0; i < 6; i++) advance(200);
assert.equal(q('#ff-position').value, '999');
click('[data-film=play]');
advance();
advance(180);
assert.ok(+q('#ff-position').value > 1000);
click('[data-film=play]');
click('#ff-wait');
goto('#film/u1008');
click('#q101_0 .option');
assert.ok(q('#q101_0 .feedback'));
goto('#lesson/101');
assert.ok(q('#q101_0 .feedback'));
goto('#scope');
assert.equal(qa('#scopelist .ff-link').length, 600);
for (const [id, at, expect] of [
  ['examway113', 1000, /切点系数 1.*误差平方 12/],
  ['examway113', 0, /切点系数 2.*误差平方 8/],
  ['method409', 1000, /半径 1 \/ 1/],
  ['examway318', 660, /新增 2 格.*核维数 7/],
  ['method102', 1000, /第三坐标 5/],
]) {
  goto('#film/' + id);
  set('#ff-fig', at);
  assert.match(q('.ff-figure figcaption').textContent, expect);
}
goto('#film/method307');
set('#ff-fig', 1000);
assert.deepEqual(
  qa('.ff-canvas text')
    .slice(0, 4)
    .map((t) => t.textContent),
  ['2.8', '0.6', '0.6', '1.2'],
);

goto('#lesson/113');
assert.equal(qa('.lesson-deep .ff-link').length, 6);
goto('#film/method113');
click('[data-film=play]');
advance();
advance(180);
assert.ok(+q('#ff-position').value > 0);
click('[data-film=play]');
let offset = q('#ff-position').value;
advance(150);
assert.equal(q('#ff-position').value, offset);
click('[data-film=next]');
assert.ok(+q('#ff-position').value > 1000);
click('[data-film=back]');
click('[data-film=replay]');
advance();
advance(180);
assert.ok(+q('#ff-position').value < 1000);
seek(2400);
goto('#film/a001x1');
goto('#film/method113');
assert.equal(q('#ff-position').value, '2400');
set('#ff-fig', 1000);
assert.match(q('.ff-figure figcaption').textContent, /点积 0/);
click('[data-film=sync]');
assert.notEqual(q('#ff-fig').value, '1000');
seek(+q('#ff-position').max - 2);
click('[data-film=play]');
advance();
advance(220);
assert.ok(state().done.method113);
let quizzes = 0,
  count = 0,
  steps = 0,
  figures = 0,
  checks = 0,
  exact = 0,
  seen = new Set();
async function run() {
  for (let id of ids) {
    if (count % 5 === 0) await new Promise((r) => setImmediate(r));
    let plan = plans[id];
    assert.equal(plan[0].split('|').length, 3);
    goto('#film/' + id);
    assert.equal(q('.ff-player')?.dataset.id, id, id);
    quizzes += qa('.ff-quiz .checkitem').length;
    let n = qa('.ff-timeline button').length;
    assert.ok(n >= 4);
    assert.equal(n, qa('.ff-log section').length);
    steps += n;
    const title = q('main h1').textContent;
    assert.ok(title);
    let frames = [];
    for (let j = 0; j < n; j++) {
      seek(1000 * j + 480);
      assert.equal(q('.ff-timeline [aria-current]').dataset.j, String(j));
      assert.ok(q('.ff-ink').textContent.trim(), id + ' step ' + j);
      assert.ok(q('.ff-ink .ff-written, .ff-ink .ff-hot'), id);
      frames.push(q('.ff-script').textContent);
      checks++;
    }
    seen.add(frames.join('|'));
    if (plan[1]) {
      figures++;
      let texts = new Set();
      if (q('.ff-figure header').textContent.includes('本题演示')) exact++;
      for (let f of [0, 260, 530, 820, 1000]) {
        set('#ff-fig', f);
        let b = q('.ff-canvas').outerHTML;
        assert.doesNotMatch(b, /NaN|undefined|Infinity/, id);
        texts.add(b);
      }
      assert.ok(texts.size > 1, id + ' static diagram');
    }
    count++;
    if (count % 50 === 0) console.log('passed', count, steps, figures);
  }
  assert.equal(seen.size, 600);
  assert.equal(quizzes, 268);
  assert.equal(errors.length, 0);
  console.log({ count, steps, figures, exact, checks, quizzes });
  w.close();
}
run().catch((e) => {
  w.close();
  console.error(e);
  process.exitCode = 1;
});
