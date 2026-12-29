'use strict';
window.createClassroom = function ({
  LS,
  CH,
  EX,
  frame,
  I,
  A,
  M,
  P,
  tex,
  esc,
  unitFor,
  unitLink,
  steps,
  examInside,
  microQuestion,
  lessonScore,
  getState,
  save,
  fitMath,
}) {
  const talks = window.MATRIX_TALKS,
    order = [1, 2, 3, 4, 0],
    sections = order.flatMap((ch) =>
      CH[ch].secs.map((title, i) => {
        const sec = ch + '.' + (i + 1),
          lessons = LS.filter((l) => l.sec === sec);
        return { sec, ch, title, lessons };
      }),
    );
  const path = (l) => 'class/' + l.sec + '/' + l.id,
    find = (id) => LS.find((l) => l.id === id);
  const sectionOf = (sec) => sections.find((s) => s.sec === sec);
  const saved = () => getState().sessions.screening || {},
    seen = (l) => saved().done?.[l.id] === true;
  const count = (ls) => ls.filter(seen).length;
  const pad = (n) => String(n).padStart(2, '0');
  function record(l, step, finished = false) {
    const sessions = getState().sessions;
    const done = { ...sessions.screening?.done };
    if (finished) done[l.id] = true;
    sessions.screening = { id: l.id, step, done };
    save();
  }
  function catalog() {
    const last = find(saved().id),
      next = (last && seen(last) ? LS[LS.indexOf(last) + 1] : last) || last || find('101');
    return `<div class="mc-index"><header class="mc-heading"><div><h1>动画课堂</h1>
      <p>四章 27 节课，另有 3 节预备知识。每段都能逐步回看，随时停下来验算。</p></div>
      ${A(path(next), I('Play', 17) + (last ? '继续 ' + next.sec : '从 1.1 开始'), 'btn primary')}</header>
      ${A('film',I('Presentation',19)+' 逐点精讲　·　312 个知识点，288 道例题 '+I('ArrowRight',17),'ff-last')}
      <div class="mc-overview">${order
        .map((ch) => {
          const list = LS.filter((l) => l.ch === ch);
          return `<section class="ch${ch}"><div class="mc-section-name"><i>${pad(ch)}</i><h2>${CH[ch].name}</h2><small>已看完 ${count(list)} / ${list.length} 段</small></div>
          <div class="mc-courses">${sections
            .filter((s) => s.ch === ch)
            .map((s) => {
              const lessons = s.lessons,
                preview = lessons[0],
                stat = count(lessons);
              return `<article class="mc-course">${A('class/' + s.sec, `<span class="mc-preview">${frame(preview.id, 1, 0.74).drawing}</span><span class="mc-course-info"><b>${s.sec}　${s.title}</b><small>${lessons.length} 段动画　·　${lessons.length * 4} 道自测</small></span>${I(stat === lessons.length ? 'CircleCheckBig' : 'PlayCircle', 22)}`, 'mc-course-head')}
            <div class="mc-links">${lessons.map((l) => A(path(l), I(seen(l) ? 'CircleCheck' : 'Play', 14) + l.title)).join('')}</div></article>`;
            })
            .join('')}</div></section>`;
        })
        .join('')}</div></div>`;
  }
  function predict(l) {
    const q = window.MATRIX_CHECKS[l.id];
    const choices = Math.random() < 0.5 ? ['right', 'wrong'] : ['wrong', 'right'];
    return `<section class="mc-predict"><div class="mc-prompt"><strong>${I('Lightbulb', 17)}看图预测</strong><small>自编 · 不计分</small></div>
      <div class="mc-ask">${M(q.question)}</div><div class="mc-choices">${choices.map((key, i) => `<button type="button" data-mc="predict" data-choice="${key}"><i>${i ? 'B' : 'A'}</i><span>${M(q[key])}</span></button>`).join('')}</div>
      <div id="mc-reason" role="status"></div></section>`;
  }
  function page(sec, id) {
    const s = sectionOf(sec);
    if (!s) return catalog();
    const list = s.lessons,
      l = list.find((l) => l.id === id) || list[0],
      n = list.indexOf(l),
      k = LS.indexOf(l),
      next = LS[k + 1],
      prev = LS[k - 1];
    const related = EX.filter((q) => q.links.includes(l.id)).sort(
      (a, b) => Number(b.links[0] === l.id) - Number(a.links[0] === l.id) || b.year - a.year,
    );
    const lessonHeader = `<header class="mc-head"><div><div class="mc-crumb">${A('class', I('LayoutGrid', 15) + '全部动画课')} ${I('ChevronRight', 14)} ${A('chapter/' + s.ch, CH[s.ch].name)} ${I('ChevronRight', 14)} <span>${s.sec} ${s.title}</span></div><h1>${l.title}</h1></div>
      <label class="mc-picker"><span class="mc-sr">切换编号节</span><select id="mc-jump" aria-label="切换编号节">${order
        .map(
          (ch) =>
            `<optgroup label="${CH[ch].name}">${sections
              .filter((c) => c.ch === ch)
              .map(
                (c) => `<option value="${c.sec}" ${c === s ? 'selected' : ''}>${c.sec}　${c.title}</option>`,
              )
              .join('')}</optgroup>`,
        )
        .join('')}</select></label></header>`;
    const tabs = `<nav class="mc-parts" aria-label="本节动画">${list.map((x, i) => A(path(x), `<i>${seen(x) ? I('Check', 14) : pad(i + 1)}</i>${x.title}`, x === l ? 'on' : '', x === l ? 'aria-current="page"' : '')).join('')}</nav>`;
    const player = `<section class="mc-player" id="mc-player" data-id="${l.id}" aria-label="动画讲解">
      <div class="mc-screen"><div class="mc-scene"><div id="mc-board"></div><div class="lab-legend" id="mc-legend"></div><output aria-live="off" id="mc-read"></output></div>
      <div class="mc-script"><div class="mc-stops">${['看现象', '找原因', '解题要点'].map((t, i) => `<button type="button" data-mc-step="${i}">${i + 1}　${t}</button>`).join('')}</div><div id="mc-copy" aria-live="polite"></div>
        <div class="mc-nav"><button type="button" data-mc="back">${I('ArrowLeft', 16)}上一步</button><button type="button" data-mc="next"></button></div></div></div>
      <div class="mc-controls"><button type="button" class="btn primary" data-mc="play"></button>
        <button type="button" data-mc="reset" title="从头播放本段" aria-label="从头播放本段">${I('RotateCcw', 18)}</button>
        <div class="mc-time"><input type="range" value="0" min="0" max="3000" step="1" aria-label="拖动回看动画" id="mc-range"><span id="mc-clock"></span></div>
        <select id="mc-speed" aria-label="播放速度">${[0.5, 0.75, 1, 1.25, 1.5, 2].map((x) => `<option value="${x}" ${x === 1 ? 'selected' : ''}>${x}×</option>`).join('')}</select>
        <label class="mc-auto mc-voice" hidden title="使用本机中文语音朗读每一步，读完再进入下一步"><input type="checkbox" id="mc-voice">朗读</label>
        <label class="mc-auto"><input type="checkbox" id="mc-auto" ${n === list.length - 1 ? 'disabled' : ''}>本节连播</label></div></section>`;
    const nav = `<div class="mc-foot">${prev ? A(path(prev), I('ArrowLeft', 16) + '上一段', 'textlink') : '<span></span>'}
      <span>${s.sec}　第 ${n + 1} / ${list.length} 段</span>
      ${next ? A(path(next), (next.sec === l.sec ? '下一段' : '下一节 ' + next.sec) + I('ArrowRight', 16), 'textlink') : A('class', '返回目录', 'textlink')}</div>`;
    const parts = unitFor(l),
      concepts = parts.filter((u) => !u.example),
      examples = parts.filter((u) => u.example);
    const row = (label, units) =>
      units.length
        ? `<section><h3>${label} <small>${units.length}</small></h3>${units
            .map(
              (u) => `<details class="mc-unit"><summary>${M(u.title)}</summary>
        <div class="mc-breakdown">${A('film/' + (u.id === 'method' ? 'method' + l.id : u.id),I('PlayCircle',16)+'分步动画','ff-link')}${u.body.map((b, i) => `<div data-line ${i ? 'hidden' : ''}>${P(b)}</div>`).join('')}
          <div data-line hidden class="mc-follow">${P(u.check)}${u.response ? P(u.response) : ''}</div>
          <div class="actions"><button type="button" data-mc="line" class="btn small">${I('ArrowRight', 15)}下一步　1 / ${u.body.length + 1}</button><button type="button" class="textlink" data-mc="lines">全部展开</button>
          ${A(unitLink(u), '在原文中复习 ' + I('ArrowRight', 14), 'textlink')}</div></div></details>`,
            )
            .join('')}</section>`
        : '';
    return `<article class="mc-class ch${s.ch}">${lessonHeader}${tabs}${player}${nav}${A('film/'+l.sec,I('Presentation',17)+' 逐个学习本节知识点与例题 '+I('ArrowRight',16),'ff-last')}${predict(l)}
      <div class="mc-lower" id="mc-study">
        <div class="mc-toolrow"><nav aria-label="课后学习">${['考点精讲', '知识与例题', '随堂自测', '关联真题'].map((t, i) => `<button type="button" data-mc-tab="${i}" aria-pressed="${i === 0}">${t}<small>${['', parts.length + 1, 4, related.length][i]}</small></button>`).join('')}</nav>
          <div>${A('lab/' + l.lab, I('FlaskConical', 16) + '动手实验', 'textlink')}${A('lesson/' + l.id, I('BookOpen', 16) + '读完整讲义', 'textlink')}</div></div>
        <div class="mc-pane" data-pane="0"><h2>${M(l.focus.title)}</h2>${P(l.focus.tip)}
          <div class="mc-key"><b>${I('TriangleAlert', 16)}容易失分</b>${P(l.id === '306' ? l.risk.slice(l.risk.indexOf('薄')) : l.risk)}</div>
          <section class="mc-problem"><div class="eyetag">考法练习 · 自编</div>${A('film/examway'+l.id,I('PlayCircle',16)+'看这题的动画','ff-link')}${P(l.focus.stem)}<div id="mc-work"></div>
          <div class="actions"><button type="button" class="btn small" data-mc="reveal">${I('ListOrdered', 16)}看第一步</button><button type="button" class="textlink" data-mc="all">展开全部解答</button></div></section>
          <div class="mc-solved">${l.focus.skills.map((x) => `<div>${I('Check', 15)}<span>${M(x)}</span></div>`).join('')}</div></div>
        <div class="mc-pane" data-pane="1" hidden><h2>${M(l.why)}</h2>${P(l.feel)}<div class="keymath">${tex(l.formula.slice(1, -1), true)}</div>${l.expl.map(P).join('')}
        ${row('知识点', concepts)}${row('例题', [...examples, { id: 'method', lid: l.id, title: l.title + ' · 随堂例题', body: [l.ex, ...l.solution], check: l.risk }])}
        ${A('lesson/' + l.id + '/method', '去讲义看完整解题方法 ' + I('ArrowRight', 15), 'textlink')}</div>
        <div class="mc-pane" data-pane="2" hidden><div class="spread"><h2>随堂自测</h2><small id="lessonScore">${lessonScore(l)}</small></div>
        ${l.tests.map((q, i) => `<div class="checkitem" id="q${q.id}">${microQuestion(q, i)}</div>`).join('')}</div>
        <div class="mc-pane" data-pane="3" hidden><h2>2023–2025 年关联真题</h2>${related.length ? related.map((q) => examInside(q, l)).join('') : `<p>已收录的三套试卷里没有直接关联到这一段的题目。可以先做自编考法练习和随堂自测。</p>${A('exam/topics', '按考点查看真题', 'textlink')}`}</div>
      </div>${next ? A(path(next), `<small>${next.sec === l.sec ? '接着学本节' : '进入下一节'}</small><strong>${next.sec}　${next.title}</strong>${I('ArrowRight', 19)}`, 'mc-continue') : A('class', '返回动画课目录', 'btn')}</article>`;
  }
  // Only use an installed voice. Formulas stay on the board, with math in prose read in Chinese.
  const spoken = {
    'a_{ij}b_{ji}': 'A 的第 i 行第 j 列，乘 B 的第 j 行第 i 列',
    '[-1,1]': '负一到一之间',
    'x+y=2': 'x 加 y 等于二',
    'x+ay=3': 'x 加 a 乘 y 等于三',
    'A=\\left[\\begin{smallmatrix}1&0\\\\1&0\\end{smallmatrix}\\right]':
      '矩阵 A，第一列是 1 和 1，第二列是两个零',
    'A(x,y)=(x+y,x+(1+h)y)': '图中的线性映射',
    'A-\\lambda I': 'A 减拉姆达乘单位阵',
    'N=A-\\lambda I': 'N 等于 A 减拉姆达乘单位阵',
    'A_k=Q_kR_k': '第 k 步的 Q R 分解',
    'R_k=Q_k^TA_k': 'R 等于 Q 的转置乘 A',
    'P^{-1}P': 'P 的逆乘 P',
    'CC^T': 'C 乘 C 的转置',
    'A^HA': 'A 的共轭转置乘 A',
    '1/2': '二分之一',
    '-1,0,1': '负一、零和一',
    'd_j/d_i': 'd 下标 j 除以 d 下标 i',
    '\\sum A^k/k^2': 'A 的 k 次方除以 k 的平方，再求和',
    'A=\\operatorname{diag}(q,-q)': '对角元是 q 和负 q 的矩阵 A',
    'e^{2t}': 'e 的二 t 次方',
    'f(z)=e^{tz}': '指数函数 e 的 t z 次方',
    '3e^{-t}': '三倍的 e 的负 t 次方',
    "x'=-x": 'x 的导数等于负 x',
    'J=2I+N': 'J 等于二倍单位阵加 N',
    'z,z^2,z^3': 'z、z 平方和 z 立方',
    '\\lambda': '拉姆达',
    '\\lambda=1': '拉姆达等于一',
    '\\lambda=0.8': '拉姆达等于零点八',
  };
  function narrate(s) {
    return (s.title + '。' + s.text).replace(
      /\$([^$]+)\$/g,
      (_, m) =>
        spoken[m] ||
        m
          .replace(/\^2/g, '平方')
          .replace(/\^3/g, '立方')
          .replaceAll('_', ' 下标 ')
          .replaceAll('=', ' 等于 ')
          .replaceAll('+', ' 加 ')
          .replace(/(^|[(,])-/g, '$1负')
          .replaceAll('-', ' 减 ')
          .replaceAll(',', '，'),
    );
  }
  let dispose = () => {},
    speed = 1,
    continuous = false,
    voiceOn = false,
    queued = '';
  function mount() {
    const root = document.querySelector('.mc-class');
    if (!root) {
      queued = '';
      return;
    }
    const $ = (s) => root.querySelector(s),
      all = (s) => Array.from(root.querySelectorAll(s)),
      btn = (k) => $('[data-mc="' + k + '"]');
    const l = find($('#mc-player').dataset.id),
      list = sectionOf(l.sec).lessons,
      next = list[list.indexOf(l) + 1],
      script = talks[l.id];
    const autoplay = queued === l.id;
    queued = '';
    const active = $('.mc-parts .on');
    active.parentNode.scrollLeft = Math.max(0, active.offsetLeft - active.parentNode.offsetLeft - 8);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = saved(),
      resume = last.id === l.id && !seen(l) && [0, 1, 2].includes(last.step) ? last.step : 0;
    const seconds = 12,
      slider = $('#mc-range'),
      play = btn('play'),
      clock = $('#mc-clock'),
      board = $('#mc-board'),
      read = $('#mc-read');
    let position = autoplay ? 0 : resume + (reduced ? 0.999 : 0),
      playing = false,
      raf = 0,
      lastTime = 0,
      lastDraw = 0,
      step = -1,
      legend = '',
      revealed = 0;
    $('#mc-speed').value = speed;
    $('#mc-auto').checked = continuous && !!next;
    const synth = window.speechSynthesis,
      voiceSwitch = $('#mc-voice');
    let voice,
      currentSpeech = null,
      spokenStep = -1,
      deadline = 0;
    function refreshVoice() {
      if (!synth || !window.SpeechSynthesisUtterance) return;
      voice = synth
        .getVoices()
        .find((v) => v.localService && /^(zh([_-](CN|Hans)([_-]CN)?)?|cmn([_-]Hans)?[_-]CN)$/i.test(v.lang));
      voiceSwitch.parentElement.hidden = !voice;
      voiceSwitch.checked = !!voice && voiceOn;
    }
    function silence() {
      if (currentSpeech) {
        currentSpeech = null;
        synth.cancel();
      }
      spokenStep = -1;
    }
    function speak() {
      if (!playing || !voiceSwitch.checked || !voice || step === spokenStep) return;
      silence();
      spokenStep = step;
      const speech = new SpeechSynthesisUtterance(narrate(script[step]));
      speech.voice = voice;
      speech.lang = voice.lang;
      speech.rate = Math.max(0.8, Math.min(1.65, speed * 1.08));
      speech.onend = speech.onerror = () => {
        if (currentSpeech === speech) currentSpeech = null;
      };
      currentSpeech = speech;
      deadline = performance.now() + 42000;
      try {
        synth.speak(speech);
      } catch {
        currentSpeech = null;
        voiceSwitch.checked = voiceOn = false;
        voiceSwitch.parentElement.hidden = true;
      }
    }
    refreshVoice();
    synth?.addEventListener?.('voiceschanged', refreshVoice);
    voiceSwitch.onchange = () => {
      voiceOn = voiceSwitch.checked;
      if (voiceOn && playing) speak();
      else silence();
    };
    function updatePlay() {
      play.innerHTML =
        I(playing ? 'PauseCircle' : position === 3 ? 'RotateCcw' : 'Play', 17) +
        (playing ? '暂停' : position === 3 ? '重播' : position > 0 ? '继续' : '播放');
      play.setAttribute('aria-pressed', String(playing));
      play.title = '空格播放或暂停，左右方向键切换步骤';
    }
    function paint() {
      const j = Math.min(2, Math.floor(position)),
        r = position - j;
      // Leave time to inspect the final geometry before going to the next explanation.
      const t = Math.min(1, r / 0.72),
        eased = t * t * (3 - 2 * t);
      if (step !== j) {
        step = j;
        const s = script[j];
        $('#mc-copy').innerHTML =
          `<h2>${s.title}</h2>${P(s.text)}<div class="mc-equation">${tex(s.eq, true)}</div>`;
        all('[data-mc-step]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === j)));
        btn('back').disabled = !j;
        btn('next').innerHTML = (j === 2 ? '试一题' : '下一步') + I('ArrowRight', 16);
        record(l, j);
        speak();
      }
      if (board.dataset.frame !== j + '/' + eased) {
        const result = frame(l.id, j, eased);
        board.innerHTML = result.drawing;
        board.dataset.frame = j + '/' + eased;
        read.textContent = result.read;
        const legendText = result.legend
          .map(([c, t]) => `<span style="--leg:${c}">${esc(t)}</span>`)
          .join('');
        if (legend !== legendText) {
          legend = legendText;
          $('#mc-legend').innerHTML = legend;
        }
      }
      slider.value = Math.round(position * 1000);
      slider.style.setProperty('--progress', (position / 3) * 100 + '%');
      slider.setAttribute('aria-valuetext', `第 ${j + 1} 步，${Math.round(100 * r)}%`);
      clock.textContent = '0:' + pad(Math.floor(position * seconds)) + ' / 0:' + 3 * seconds;
    }
    function stop() {
      cancelAnimationFrame(raf);
      silence();
      playing = false;
      updatePlay();
    }
    function complete() {
      stop();
      record(l, 2, true);
      $('.mc-parts .on i').innerHTML = I('Check', 14);
      if (continuous && next) {
        queued = next.id;
        location.hash = path(next);
      }
    }
    function tick(now) {
      if (
        document.hidden ||
        document.querySelector('dialog[open]') ||
        document.body.classList.contains('show-nav') ||
        !root.isConnected
      ) {
        stop();
        return;
      }
      if (!lastTime) lastTime = now;
      const limit = currentSpeech && performance.now() < deadline ? Math.max(position, step + 0.999) : 3;
      position = Math.min(limit, position + (Math.min(120, now - lastTime) * speed) / (1000 * seconds));
      lastTime = now;
      if (Math.floor(position) !== step || now - lastDraw > 32 || position === 3) {
        paint();
        lastDraw = now;
      }
      if (position >= 3) complete();
      else raf = requestAnimationFrame(tick);
    }
    function run() {
      cancelAnimationFrame(raf);
      if (position === 3) position = 0;
      else if (reduced && Math.abs((position % 1) - 0.999) < 0.00001) position = Math.floor(position);
      lastTime = 0;
      playing = true;
      paint();
      speak();
      updatePlay();
      raf = requestAnimationFrame(tick);
    }
    function seek(pos) {
      stop();
      position = pos;
      paint();
      updatePlay();
    }
    function goStep(j) {
      if (j === 3) {
        stop();
        $('.mc-predict').scrollIntoView({ block: 'start' });
        $('.mc-choices button').focus({ preventScroll: true });
        return;
      }
      if (j < 0) return;
      silence();
      if (reduced) seek(j + 0.999);
      else {
        position = j;
        run();
      }
    }
    function tab(i) {
      stop();
      all('[data-mc-tab]').forEach((b, k) => b.setAttribute('aria-pressed', i === k));
      all('[data-pane]').forEach((el, k) => (el.hidden = k !== i));
      fitMath();
    }
    function reveal(n) {
      const rows = l.focus.steps;
      revealed = n;
      $('#mc-work').innerHTML = n ? steps(rows.slice(0, n)) : '';
      btn('reveal').hidden = n === rows.length;
      btn('reveal').innerHTML =
        I('ListOrdered', 16) + (n ? '下一步' : '看第一步') + '　' + n + ' / ' + rows.length;
      btn('all').textContent = n === rows.length ? '收起解答' : '展开全部解答';
    }
    function readStep(el) {
      const unit = el.closest('.mc-unit'),
        lines = Array.from(unit.querySelectorAll('[data-line]'));
      const n = lines.filter((a) => !a.hidden).length,
        total = lines.length;
      const visible = el.dataset.mc === 'line' ? Math.min(n + 1, total) : n === total ? 1 : total;
      lines.forEach((a, i) => {
        a.hidden = i >= visible;
      });
      const forward = unit.querySelector('[data-mc="line"]');
      forward.hidden = visible === total;
      forward.innerHTML =
        I('ArrowRight', 15) + (visible === total - 1 ? '看要点' : '下一步') + '　' + visible + ' / ' + total;
      unit.querySelector('[data-mc="lines"]').textContent = visible === total ? '从头推导' : '全部展开';
      fitMath();
    }
    // Pause when the student leaves the board to work through a solution.
    const pauseBelow = () => {
      if (playing) stop();
    };
    $('.mc-lower').addEventListener('click', pauseBelow);
    root.addEventListener('click', (e) => {
      const el = e.target.closest('button');
      if (!el) return;
      if (el.hasAttribute('data-mc-step')) goStep(+el.dataset.mcStep);
      if (el.hasAttribute('data-mc-tab')) tab(+el.dataset.mcTab);
      switch (el.dataset.mc) {
        case 'play':
          playing ? stop() : run();
          break;
        case 'reset':
          silence();
          position = 0;
          run();
          break;
        case 'back':
          goStep(step - 1);
          break;
        case 'next':
          goStep(step + 1);
          break;
        case 'predict': {
          stop();
          const correct = el.dataset.choice === 'right',
            q = window.MATRIX_CHECKS[l.id];
          for (const b of all('.mc-choices button')) {
            b.setAttribute('aria-pressed', String(b === el));
            b.classList.toggle('mc-correct', b.dataset.choice === 'right');
            b.classList.toggle('mc-incorrect', b === el && !correct);
          }
          $('#mc-reason').innerHTML =
            `<b>${correct ? '答对了' : '再看一次图'}${correct ? '' : '，应选 ' + M(q.right)}</b>${P(q.why)}<button type="button" class="textlink" data-mc="revisit">${I('RotateCcw', 15)}回看动画</button>`;
          break;
        }
        case 'revisit':
          $('#mc-player').scrollIntoView({ block: 'start' });
          goStep(0);
          break;
        case 'reveal':
          reveal(revealed + 1);
          break;
        case 'line':
        case 'lines':
          readStep(el);
          break;
        case 'all':
          reveal(revealed === l.focus.steps.length ? 0 : l.focus.steps.length);
          break;
      }
    });
    slider.oninput = () => seek(slider.valueAsNumber / 1000);
    $('#mc-speed').onchange = (e) => {
      speed = Number(e.target.value);
    };
    $('#mc-auto').onchange = (e) => {
      continuous = e.target.checked;
    };
    $('#mc-jump').onchange = (e) => {
      location.hash = 'class/' + e.target.value;
    };
    const visibility = () => {
      if (document.hidden) stop();
    };
    const key = (e) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.target.closest('button,a,input,select,textarea,summary,dialog') ||
        document.querySelector('dialog[open]') ||
        $('#mc-player').getBoundingClientRect().bottom < 100
      )
        return;
      if (['Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
        if (e.code === 'Space') playing ? stop() : run();
        else goStep(step + (e.code === 'ArrowRight' ? 1 : -1));
      }
    };
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('keydown', key);
    dispose = () => {
      stop();
      synth?.removeEventListener?.('voiceschanged', refreshVoice);
      document.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', visibility);
    };
    paint();
    updatePlay();
    if (autoplay) run();
  }
  return {
    page,
    mount,
    leave() {
      dispose();
      dispose = () => {};
    },
    path,
    sectionOf,
  };
};
