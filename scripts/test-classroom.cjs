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
  let s = q('#mc-range');
  s.value = v;
  s.dispatchEvent(new w.Event('input', { bubbles: true }));
};
assert.equal(qa('.mc-course').length, 30);
assert.equal(qa('.mc-links a').length, 67);
console.log('catalog OK');
let exercised = 0;
let n = 0,
  examples = 0,
  tests = 0,
  related = new Set();
for (const l of data.lessons) {
  goto('#class/' + l.sec + '/' + l.id);
  assert.equal(q('#mc-player')?.dataset.id, l.id);
  assert.equal(q('main h1').textContent, l.title);
  assert.equal(qa('.mc-parts a.on').length, 1);
  const u = data.units.filter((r) => r.lid === l.id);
  assert.equal(qa('[data-pane="1"] summary').length, u.length + 1);
  n += u.filter((x) => !x.example).length;
  examples += u.filter((x) => x.example).length + 2;
  for (let j = 0; j < 3; j++) {
    const frames = new Set();
    for (let value of [0, 200, 370, 620, 950]) {
      seek(j * 1000 + value);
      let svg = q('#mc-board svg');
      assert.ok(svg, l.id);
      assert.ok(!/NaN|Infinity|undefined/.test(svg.outerHTML));
      frames.add(svg.outerHTML);
      assert.equal(q('#mc-copy h2').textContent, w.MATRIX_TALKS[l.id][j].title);
    }
    assert.ok(frames.size > 1, l.id + ' step ' + j);
  }
  click('[data-choice=wrong]');
  assert.ok(q('.mc-incorrect'));
  assert.ok(q('#mc-reason').textContent.includes('应选'));
  click('[data-choice=right]');
  assert.ok(q('#mc-reason').textContent.includes('答对了'));
  click('[data-mc-tab="1"]');
  for (const unit of qa('.mc-unit')) {
    const lines = unit.querySelectorAll('[data-line]');
    assert.ok(lines[1].hidden);
    unit.querySelector('[data-mc=line]').click();
    assert.ok(!lines[1].hidden);
    unit.querySelector('[data-mc=lines]').click();
    assert.equal(unit.querySelectorAll('[data-line][hidden]').length, 0);
    exercised++;
  }
  for (let i = 0; i < 4; i++) {
    click('[data-mc-tab="' + i + '"]');
    assert.equal(q('.mc-pane:not([hidden])').dataset.pane, String(i));
  }
  click('[data-mc-tab="0"]');
  click('[data-mc="reveal"]');
  assert.equal(qa('#mc-work li').length, 1);
  click('[data-mc="all"]');
  assert.equal(qa('#mc-work li').length, l.focus.steps.length);
  assert.equal(qa('.checkitem').length, 4);
  tests += 4;
  qa('[data-pane="3"] .drillrow').forEach((q) => related.add(q.id));
  assert.equal(
    qa('[data-pane="3"] .drillrow').length,
    data.exams.filter((e) => e.links.includes(l.id)).length,
  );
  if (l.id === '101') {
    click('[data-mc-tab="2"]');
    click('#q101_0 .option');
    assert.ok(q('#q101_0 .feedback'));
    click('[data-act=retry]');
    assert.ok(!q('#q101_0 .feedback'));
    click('#q101_0 .option');
    q('#num101_3').value = '-4';
    q('#num101_3').form.dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    assert.ok(q('#q101_3 .good'));
    seek(0);
    click('[data-mc=play]');
    advance();
    advance(100);
    assert.ok(+q('#mc-range').value > 0);
    click('[data-mc=play]');
    let before = q('#mc-range').value;
    advance(100);
    assert.equal(q('#mc-range').value, before);
    seek(2998);
    click('[data-mc=play]');
    advance();
    advance(100);
    assert.equal(q('#mc-range').value, '3000');
    assert.ok(JSON.parse(w.localStorage.getItem('matrix.study.buaa.v1')).sessions.screening.done[l.id]);
  }
}
assert.equal(n, 312);
assert.equal(examples, 288);
assert.equal(tests, 268);
assert.equal(related.size, 59);
assert.equal(exercised, 533);
console.log({ n, examples, tests, related: related.size, exercised });
let speaking;
w.speechSynthesis = {
  getVoices: () => [{ localService: true, lang: 'zh-CN' }],
  speak: (s) => {
    speaking = s;
  },
  cancel: () => {
    speaking = null;
  },
};
w.SpeechSynthesisUtterance = class {
  constructor(text) {
    this.text = text;
  }
};
goto('#class/1.1/101');
click('#mc-voice');
click('[data-mc=play]');
assert.ok(speaking.text.includes('正实数'));
for (let i = 0; i < 105; i++) advance(120);
assert.equal(q('#mc-range').value, '999');
speaking.onend();
advance(100);
assert.ok(+q('#mc-range').value > 1000);
click('[data-mc=play]');
assert.equal(speaking, null);
click('#mc-voice');
click('#mc-auto');
seek(2999);
click('[data-mc=play]');
advance();
advance(100);
assert.equal(w.location.hash, '#class/1.1/102');
goto('#class/1.1/102');
assert.equal(q('[data-mc=play]').getAttribute('aria-pressed'), 'true');

for (let ch = 0; ch < 5; ch++) {
  goto('#chapter/' + ch);
  assert.equal(qa('.mc-enter').length, data.chapters[ch].secs.length);
}
goto('#lesson/101');
assert.ok(q('.lessonCounts [href="#class/1.1/101"]'));
goto('#home');
assert.ok(q('.hero [href="#class"]'));
goto('#class/1.6');
assert.equal(q('#mc-player').dataset.id, '111');
goto('#class/4.7/418');
assert.equal(q('#mc-player').dataset.id, '418');
goto('#class');
assert.ok(q('.mc-index'));
assert.equal(errors.length, 0);
w.close();
console.log('all passed');
