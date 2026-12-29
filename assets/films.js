'use strict';
window.createUnitFilms = function ({
  LS,
  CH,
  I,
  A,
  M,
  P,
  tex,
  esc,
  assessFor,
  unitLink,
  saveBtn,
  levelControls,
  normStr,
  save,
  getState,
  fig,
  microQuestion,
  lessonScore,
}) {
  const plans = window.MATRIX_FILMS,
    all = LS.flatMap((l) =>
      assessFor(l).map((u) => {
        const extra =
          u.anchor === 'method'
            ? { body: [l.ex, ...l.solution], check: l.id === '306' ? l.risk.slice(l.risk.indexOf('薄')) : l.risk }
            : u.anchor === 'examway'
              ? { body: [l.focus.stem, ...l.focus.steps], check: l.focus.tip }
              : {};
        return { ...u, ...extra, l, plan: plans[u.id] };
      }),
    ),
    byID = new Map(all.map((u) => [u.id, u])),
    ledger = () => getState().sessions.films || {},
    finished = (u) => ledger().done?.[u.id] === true,
    label = (u) => (u.example ? '例题' : '知识点'),
    cues = (u) => u.plan[0].split('|'),
    button = (k, s, cls = 'btn small', attr = '') =>
      `<button type="button" data-film="${k}" class="${cls}" ${attr}>${s}</button>`,
    entry = (id, word = '分步动画') => A('film/' + id, I('PlayCircle', 16) + word, 'ff-link'),
    featured = ['examway113', 'examway318', 'method409', 'method416'];
  function catalog(section) {
    const sections = [...new Set(LS.map((l) => l.sec))],
      last = byID.get(ledger().last);
    return `<section id="ff-library"><header class="ff-head"><div><h1>逐点精讲</h1><p>312 个知识点 · 288 道例题　已看完 ${all.filter(finished).length} 条</p></div>${A('class', I('LayoutGrid', 16) + '小节概览', 'btn small')}</header>
 ${last ? A('film/' + last.id, I('History', 17) + ' 上次看到　' + last.l.sec + '　' + M(last.title), 'ff-last') : ''}
 <div class="ff-picks">${featured
   .map((id, i) => {
     let u = byID.get(id);
     return A(
       'film/' + id,
       fig(u.plan, [0.68, 0.68, 0.96, 0.78][i]).drawing +
         `<small>${u.l.sec}　${['几何直观', '读表推理', '圆盘缩放', '矩阵函数'][i]}</small><b>${['加权垂足怎么变', '核维数怎样决定块长', '让两个圆盘分开', '指数的右上角从哪来'][i]}</b>`,
       'ch' + u.l.ch,
     );
   })
   .join('')}</div>
 <div class="ff-filter"><input id="ff-query" type="search" aria-label="搜索动画" placeholder="搜概念、题干、公式或编号"><select id="ff-sec" aria-label="章节"><option value="">全部章节</option>${[
   1, 2, 3, 4, 0,
 ]
   .map(
     (ch) =>
       `<option value="${ch}">${CH[ch].name}</option>` +
       sections
         .filter((s) => s.startsWith(ch + '.'))
         .map(
           (s) =>
             `<option value="${s}" ${s === section ? 'selected' : ''}>${s} · ${CH[ch].secs[+s.split('.')[1] - 1]}</option>`,
         )
         .join(''),
   )
   .join(
     '',
   )}</select><select id="ff-kind" aria-label="类型"><option value="">知识点与例题</option><option value="k">知识点</option><option value="e">例题</option><option value="fig">带图形演示</option><option value="unseen">还没看完</option><option value="review">再复习</option></select></div>
 <div class="ff-count" aria-live="polite"></div><div class="ff-list"></div></section>`;
  }
  function shelf(root) {
    const $ = (s) => root.querySelector(s),
      query = $('#ff-query'),
      sec = $('#ff-sec'),
      kind = $('#ff-kind');
    function filter() {
      const words = query.value.trim().split(/\s+/).map(normStr).filter(Boolean),
        s = sec.value,
        k = kind.value;
      let list = all.filter((u) => {
        let l = u.l;
        if (s && s !== l.sec && s !== String(l.ch)) return false;
        if (
          (k === 'fig' && !u.plan[1]) ||
          (k === 'review' && getState().mastery[u.id] !== -1) ||
          (k === 'unseen' && finished(u)) ||
          (k === 'k' && u.example) ||
          (k === 'e' && !u.example)
        )
          return false;
        if (!words.length) return true;
        u.index ??= normStr(
          [l.sec, l.title, u.ref, u.title, u.id, u.prompt, ...u.body, u.plan[0], u.check].join(' '),
        );
        return words.every((w) => u.index.includes(w));
      });
      let n = list.filter((u) => u.example).length;
      $('.ff-count').textContent = list.length
        ? `${list.length} 条动画　·　${list.length - n} 个知识点　·　${n} 道例题`
        : '没有匹配的动画，试试其他关键词或章节。';
      $('.ff-list').innerHTML = [1, 2, 3, 4, 0]
        .map((ch) =>
          LS.filter((l) => l.ch === ch)
            .map((l) => {
              let items = list.filter((u) => u.l === l);
              if (!items.length) return '';
              return `<section class="ff-group ch${ch}"><header><h2>${l.sec}　${esc(l.title)}</h2>${A('class/' + l.sec + '/' + l.id, '看概览 ' + I('ArrowRight', 15), 'textlink')}</header>${items.map((u) => A('film/' + u.id, `<small>${finished(u) ? I('CircleCheckBig', 16) : I('PlayCircle', 16)}${label(u)}</small><span>${M(u.title)}</span><small>${u.plan[1] ? I('Axis3d', 15) : ''}${esc(u.ref)}</small>`, 'ff-item' + (finished(u) ? ' seen' : ''))).join('')}</section>`;
            })
            .join(''),
        )
        .join('');
    }
    for (const field of [query, sec, kind]) field.addEventListener('input', filter);
    filter();
  }
  // Preserve entire TeX expressions, including environments and decimal punctuation.
  const math = /\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g,
    bare = (x) => x.slice(x.startsWith('$$') ? 2 : 1, x.startsWith('$$') ? -2 : -1).trim();
  function splitSentences(text) {
    let pieces = [],
      buf = '';
    for (const piece of text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$|[。？！])/)) {
      buf += piece;
      if (/^[。？！]$/.test(piece)) {
        pieces.push(buf);
        buf = '';
      }
    }
    if (buf) pieces.push(buf);
    return pieces;
  }
  function equations(text) {
    return [...new Set((text.match(math) || []).map(bare))].filter((x) => x.length > 0);
  }
  function weight(s) {
    return s.replace(math, (x) =>
      '甲'.repeat(Math.min(34, Math.ceil(bare(x).replace(/\\[a-z]+/gi, 'x').length * 0.72) + 1)),
    ).length;
  }
  // Add the intermediate equalities that are easiest to miss in the short worked answers.
  const bridges = {
    method102: ['先把第三列替换掉。$su+tv+rw=(s+r)u+(t+r)v$。前两坐标确定后，第三坐标也就没有了自由度。'],
    method107: [
      '把两个新坐标暂记为 $s,t$。把 $s(1,1)^T+t(1,-1)^T=(3,1)^T$ 按行拆开，得到 $s+t=3$ 和 $s-t=1$。',
    ],
    method113: [
      '先别套公式。落点只能写成 $p=tu$。从垂足再沿直线走一段，勾股定理告诉我们，距离平方就多出这一段的平方。因此要解 $u^T(x-tu)=0$。',
      '把内积拆开，$u^Tx-t u^Tu=0$。移项、除以非零的模平方，得到 $t=\\frac{u^Tx}{u^Tu}=\\frac{3-2}{1+4}$。',
    ],
    examway113: [
      '沿直线走到 $(t,t)$ 时，横向差是 $4-t$，纵向差是 $-t$。纵向误差的平方要乘三，所以 $d^2(t)=(4-t)^2+3t^2=4(t-1)^2+12$。',
      '把纵向的权重先记为 $w$。展开正交条件，$4-t-wt=0$，所以切点参数为 $t=4/(1+w)$。拖动画面，看 $w$ 从一增加到三。',
    ],
    method114: [
      '先把第一列的长度暂时保留。第二列沿它的影子是 $\\frac{a_1^Ta_2}{a_1^Ta_1}a_1=\\frac{1+0+0}{1+1+0}a_1$。这里分母正好抵消了第一列的尺度。',
    ],
    method212: [
      '旋转保持长度。若第二行取 $(-s,c)$，消零条件就是 $-3s+4c=0$。再联立 $c^2+s^2=1$，选择让首分量为正的一组符号。',
    ],
    method305: [
      '把两个三角阵先乘回去。$CC^T=\\begin{bmatrix}a^2&ab\\\\ab&b^2+c^2\\end{bmatrix}$。先读左上角，再读左下角，最后读右下角。',
    ],
    method306: [
      '为什么只需回代？把误差投到列空间和正交补，$\\|b-Ax\\|^2=\\|Q^Tb-Rx\\|^2+\\|(I-QQ^T)b\\|^2$。第二项与 $x$ 无关，令第一项为零就能达到最小值。',
    ],
    examway308: [
      '把 $A$ 换成上三角形。两个上三角阵相乘时，第 $j$ 个对角位置只剩第 $j$ 项参与，所以对角元可以逐个代入多项式。这里还没有假设能够对角化。',
    ],
    method313: [
      '想单独保留根二，就要在二处取一、三处取零。因此选 $p_2(z)=(z-3)/(2-3)$。交换两个节点，同样得到 $p_3(z)=z-2$。',
    ],
    examway318: [
      '把 $b_0=0$ 补到表头。一个长度为 $s$ 的块到第 $k$ 次贡献 $\\min(k,s)$ 个核方向。再作用一次，只有还没走完的链才会新增一个方向。',
    ],
    method320: [
      '两列分别是 $3e_1$ 与 $2e_3$。把输入单位圆参数化，$A(\\cos t,\\sin t)^T=(3\\cos t,0,2\\sin t)^T$。只要观察第一、三坐标构成的平面。',
    ],
    examway320: [
      '把残差平方写出来，$\\|Ax-b\\|^2=(x_1+x_2-4)^2+9$。常数九无法下降，所以先令第一项为零，再在所得直线上找离原点最近的点。',
    ],
    method409: [
      '先不猜缩放倍数。让 $D=\\operatorname{diag}(s,1)$，其中 $s>0$。两半径的积不变，$4/s+s/4\\ge 2$，取等时两盘的半径之和最小。',
    ],
    method416: [
      '从最后一列看，$Ne_3=e_2$，$N^2e_3=e_1$，再走一步就到零。因此只有二次项能把第三个方向送到第一个方向。',
      '标量指数的二次项是 $z^2/2!$。代入 $z=tN$ 得 $t^2N^2/2!$，右上角的分母正是从这里来的。',
    ],
    examway418: [
      '先把第一式乘 $e^t$。左边合成 $(e^tx_1)^{\\prime}$，右边变成一。对时间积分，$e^tx_1(t)-2=t$，这就是多出时间因子的原因。',
    ],
  };
  function script(u) {
    let arr = [],
      start = u.example ? 1 : 0;
    function push(role, part, text, keep = false) {
      let sentences = splitSentences(text);
      let groups = [];
      for (let s of sentences) {
        let last = groups.at(-1);
        if (!last || (!keep && weight(last.join('')) > 26 && weight(last.join('') + s) > 90))
          groups.push([s]);
        else last.push(s);
      }
      for (let [j, lines] of groups.entries()) {
        let text = lines.join(''),
          eq = equations(text);
        arr.push({
          role: groups.length > 1 ? role + ' · ' + (j + 1) : role,
          part,
          lines,
          text,
          eq,
          seconds: Math.max(5, Math.min(36, weight(text) / 5 + eq.length * 0.45 + 2)),
        });
      }
    }
    push(u.example ? '读题' : '带着问题看', -1, u.example ? u.body[0] : u.prompt, true);
    (bridges[u.id] || []).forEach((s, j) => push(j ? '展开计算' : '为什么这样做', 0, s));
    let count = u.body.length - start;
    u.body
      .slice(start)
      .forEach((text, i) =>
        push(
          u.example
            ? i === count - 1
              ? '结果与核对'
              : '解题 ' + (i + 1)
            : i === 0
              ? '概念与条件'
              : i === count - 1
                ? '应用与辨析'
                : '推导 ' + i,
          Math.round((2 * i) / (count - 1)),
          text,
        ),
      );
    push(u.response ? '停下来想一想' : '考点与易错处', 3, u.check);
    if (u.response) push('核对追问', 3, u.response);
    return arr;
  }
  function page(id) {
    const u = byID.get(id);
    if (!u) return catalog(id);
    const i = all.indexOf(u),
      l = u.l,
      others = all.filter((v) => v.l === l),
      seq = script(u),
      targeted = l.tests.filter((q) => q.target === (u.anchor || u.id));
    return `<article class="ff-player ch${l.ch}" data-id="${esc(u.id)}">
 <nav class="ff-crumb">${A('film', I('LayoutGrid', 15) + '逐点精讲')} ${I('ChevronRight', 14)} ${A('film/' + l.sec, l.sec + ' ' + esc(l.title))} ${I('ChevronRight', 14)} ${esc(u.ref)}${saveBtn(u.id)}</nav>
 <header class="ff-head"><h1>${M(u.title)}</h1>${A(unitLink(u), I('BookOpen', 16) + '回讲义', 'textlink')}</header>
 <section class="ff-studio"><div class="ff-timeline">${seq.map((s, j) => button('jump', `<span>${j + 1}</span>${s.role}`, '', `data-j="${j}"`)).join('')}</div>
 <div class="ff-stage ${u.plan[1] ? 'with-figure' : ''}">
 <div class="ff-desk"><div class="ff-role"></div><div class="ff-board"></div><div class="ff-script"></div><small class="ff-tip">点击任一句，回看对应板书</small></div>
 ${u.plan[1] ? `<figure class="ff-figure"><header></header><div class="ff-drawing"></div><figcaption></figcaption><label>看图<input type="range" id="ff-fig" min="0" max="1000" value="0" aria-label="单独拖动图形演示"><button type="button" data-film="sync" title="回到讲解进度">跟随讲解</button></label></figure>` : ''}</div>
 <div class="ff-controls"><div class="ff-scrub"><small id="ff-now"></small><input type="range" id="ff-position" min="0" max="${seq.length * 1000}" value="0" aria-label="讲解进度"><small id="ff-total"></small></div>
 <div class="ff-buttons">${button('play', '播放', 'btn primary')}
 ${button('back', I('ArrowLeft', 15) + '上一步')}
 ${button('next', '下一步' + I('ArrowRight', 15))}
 ${button('replay', I('RotateCcw', 16) + '重讲', 'textlink')}
 <select aria-label="讲解速度" id="ff-speed">${[0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => `<option value="${n}">${n}×</option>`).join('')}</select>
 <label hidden><input type="checkbox" id="ff-voice"> 朗读</label><label><input type="checkbox" id="ff-wait"> 每步停</label></div></div>
 </section>
 <div class="ff-follow">${i ? A('film/' + all[i - 1].id, I('ArrowLeft', 16) + '上一条', 'textlink') : ''}${levelControls(u)}${i < all.length - 1 ? A('film/' + all[i + 1].id, '下一条' + I('ArrowRight', 16), 'textlink') : A('film', '回到目录', 'textlink')}</div>
 <details class="ff-log"><summary>${I('ListOrdered', 17)} 对照题设和完整板书　·　${seq.length} 步</summary>${seq.map((s, j) => `<section>${button('jump', j + 1 + '　' + s.role, 'textlink', `data-j="${j}"`)}${P(s.text)}</section>`).join('')}</details>
 ${targeted.length ? `<section class="ff-group ff-quiz"><header><h2>学完试一题</h2><small>本讲自测　<span id="lessonScore">${lessonScore(l)}</span></small></header>${targeted.map((q) => `<div class="checkitem" id="q${q.id}">${microQuestion(q, l.tests.indexOf(q))}</div>`).join('')}</section>` : ''}
 <section class="ff-group"><header><h2>同一讲的其他动画</h2>${A('class/' + l.sec + '/' + l.id, '看小节概览', 'textlink')}</header>${others
   .filter((v) => v !== u)
   .map((v) =>
     A(
       'film/' + v.id,
       `<small>${I('PlayCircle', 16)}${label(v)}</small><span>${M(v.title)}</span><small>${finished(v) ? '已看完' : esc(v.ref)}</small>`,
       'ff-item',
     ),
   )
   .join('')}</section></article>`;
  }

  // Use KaTeX's completed layout. Never split a TeX string at a sign inside a fraction or array.
  function chalk(board, axis) {
    const groups = [];
    let arrays = 0;
    for (const row of board.querySelectorAll('.ff-write')) {
      let start = groups.length;
      if (row.closest('.ff-logic')) {
        groups.push([row]);
        continue;
      }
      for (let base of row.querySelectorAll('.katex-html > .base')) {
        let batch = [];
        function flush() {
          if (batch.length) groups.push(batch);
          batch = [];
        }
        for (const item of base.children) {
          if (item.matches('.strut,.mspace')) continue;
          let table = item.matches('.mtable') ? item : item.querySelector('.mtable');
          if (table) {
            flush();
            let cols = Array.from(table.children).filter((c) => c.className.startsWith('col-align'));
            let grid = cols.map((col) =>
              Array.from(
                col.querySelectorAll(':scope > .vlist-t > .vlist-r:first-child > .vlist > span > .mord'),
              ),
            );
            if (grid.length && grid.every((col) => col.length)) {
              arrays++;
              let steps = [];
              grid.forEach((col, j) =>
                col.forEach((cell, i) => {
                  let k =
                    axis === 'col'
                      ? j
                      : axis === 'row'
                        ? i
                        : axis === 'diag'
                          ? i === j
                            ? 0
                            : j > i
                              ? 1
                              : 2
                          : j * grid[0].length + i;
                  (steps[k] ??= []).push(cell);
                }),
              );
              groups.push(...steps.filter(Boolean));
            } else for (const col of cols) groups.push([col]);
            if (!cols.length) groups.push([item]);
            continue;
          }
          if (item.matches('.mrel,.mbin')) flush();
          batch.push(item);
        }
        flush();
      }
      if (start === groups.length) groups.push([row]);
    }
    return { groups, arrays };
  }
  function spoken(text) {
    return text.replace(math, (raw) => {
      let s = bare(raw);
      if (/\\begin|\\end/.test(s)) return '请看板书中的矩阵';
      if (s.length > 45) return '请看板书中的算式';
      return s
        .replace(/\\(?:left|right|bigg?|,|;|!|quad|qquad)/g, ' ')
        .replace(/\\(?:d?frac)\{([^{}]+)\}\{([^{}]+)\}/g, '$2 分之 $1')
        .replace(/\\sqrt/g, '根号')
        .replace(/\\(?:cdot|times)/g, '乘')
        .replace(
          /\\(?:leq?|geq?|neq?|infty|lambda|mu|sigma|theta|alpha|beta|rho|pi|sum|perp|iff|Rightarrow|to|in|top|det|cos|sin)\b/g,
          (s) =>
            ({
              le: '小于等于',
              leq: '小于等于',
              ge: '大于等于',
              geq: '大于等于',
              ne: '不等于',
              neq: '不等于',
              infty: '无穷',
              lambda: '兰姆达',
              mu: '缪',
              sigma: '西格玛',
              theta: '西塔',
              alpha: '阿尔法',
              beta: '贝塔',
              rho: '柔',
              pi: '派',
              sum: '求和',
              perp: '垂直',
              iff: '等价于',
              Rightarrow: '推出',
              to: '趋于',
              in: '属于',
              top: '转置',
              det: '行列式',
              cos: '余弦',
              sin: '正弦',
            })[s.slice(1)],
        )
        .replace(/\\[a-zA-Z]+/g, ' ')
        .replace(/[{}\\]/g, '')
        .replace(/\^2/g, '平方')
        .replace(/\^3/g, '立方')
        .replace(/\^T/g, '转置')
        .replace(/\^H/g, '共轭转置')
        .replace(/\^/g, '的幂次为')
        .replace(/_/g, '下标')
        .replace(/=/g, '等于')
        .replace(/\+/g, '加')
        .replace(/-/g, '减')
        .replace(/\//g, '除以');
    });
  }
  let dispose = () => {},
    pace = 1,
    wait = false,
    withVoice = false;
  function mount() {
    const lib = document.querySelector('#ff-library');
    if (lib) {
      shelf(lib);
      return;
    }
    const root = document.querySelector('.ff-player');
    if (!root) return;
    let u = byID.get(root.dataset.id),
      seq = script(u),
      n = seq.length,
      $ = (s) => root.querySelector(s),
      buttons = Array.from(root.querySelectorAll('.ff-timeline button')),
      btn = (k) => $('[data-film="' + k + '"]'),
      board = $('.ff-board'),
      words = $('.ff-script'),
      slider = $('#ff-position'),
      figure = $('#ff-fig'),
      voiceSwitch = $('#ff-voice'),
      synth = window.speechSynthesis,
      axis = 'cell',
      index = -1,
      lineIndex = -1,
      position = +ledger().at?.[u.id] || 0,
      playing = false,
      last = 0,
      job = 0,
      groups = [],
      marked = -1,
      lines = [],
      free = false,
      painted = -1,
      voice,
      speech,
      deadline = 0,
      said = -1,
      reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!Number.isFinite(position) || position < 0 || position >= n - 0.001) position = 0;
    $('#ff-speed').value = pace;
    $('#ff-wait').checked = wait;
    function refresh() {
      voice = synth
        ?.getVoices()
        .find((v) => v.localService && /^(zh([_-](CN|Hans)([_-]CN)?)?|cmn([_-]Hans)?[_-]CN)$/i.test(v.lang));
      voiceSwitch.parentElement.hidden = !voice || !window.SpeechSynthesisUtterance;
      voiceSwitch.checked = !!voice && withVoice;
    }
    refresh();
    synth?.addEventListener?.('voiceschanged', refresh);
    function stopVoice() {
      said = -1;
      if (speech) {
        speech = null;
        synth.cancel();
      }
    }
    function talk() {
      if (!playing || !voiceSwitch.checked || !voice || said === index) return;
      stopVoice();
      said = index;
      const s = seq[index],
        utter = new SpeechSynthesisUtterance(
          spoken((s.part >= 0 && s.part <= 2 ? cues(u)[s.part] : s.role) + '。' + s.text),
        );
      utter.voice = voice;
      utter.lang = voice.lang;
      utter.rate = Math.max(0.8, Math.min(1.65, pace));
      utter.onend = utter.onerror = () => {
        if (speech === utter) speech = null;
      };
      speech = utter;
      deadline = performance.now() + Math.max(s.seconds * 3000, 45000);
      try {
        synth.speak(utter);
      } catch {
        speech = null;
        voiceSwitch.checked = withVoice = false;
      }
    }
    function record() {
      let old = ledger(),
        done = { ...old.done };
      if (position >= n) done[u.id] = true;
      getState().sessions.films = {
        last: u.id,
        done,
        at: { ...old.at, [u.id]: position >= n ? 0 : +position.toFixed(4) },
      };
      save();
    }
    function draw(t) {
      if (!figure) return;
      let tick = Math.round(t * 1000);
      if (tick === painted) return;
      painted = tick;
      let g = fig(u.plan, tick / 1000);
      figure.value = tick;
      $('.ff-drawing').innerHTML = g.drawing;
      $('.ff-figure figcaption').textContent = g.caption;
      $('.ff-figure header').textContent = (g.exact ? '本题演示' : '辅助示意') + '　·　' + g.name;
      btn('sync').classList.toggle('manual', free);
    }
    function changeStep(i) {
      index = i;
      lineIndex = -1;
      let s = seq[i];
      buttons.forEach((b, j) => {
        b.classList.toggle('passed', j < i);
        if (j === i) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      let track = $('.ff-timeline'),
        b = buttons[i];
      track.scrollLeft = b.offsetLeft - track.clientWidth * 0.5 + b.clientWidth * 0.5;
      btn('back').disabled = i === 0;
      btn('next').disabled = i === n - 1 && position >= n;
      $('.ff-role').innerHTML = `<strong>${s.role}</strong><small>第 ${i + 1} / ${n} 步</small>`;
      lines = s.lines.map((x) => ({ text: x, eq: equations(x), weight: weight(x) + 6 }));
      words.innerHTML = s.lines
        .map((x) => `<span class="ff-sentence" title="点击查看这句板书">${M(x)}</span>`)
        .join('');
      lines.forEach((line, j) => (line.node = words.children[j]));
      $('.ff-tip').hidden = lines.length < 2;
      if (playing) record();
      talk();
    }
    function write(j) {
      lineIndex = j;
      marked = -1;
      const s = seq[index],
        line = lines[j];
      let formulas = line.eq.filter((x) => x.length >= 3 || /\d/.test(x));
      if (!formulas.length) formulas = line.eq;
      const score = (x) => x.length + (/=|\\(?:iff|Rightarrow|le|ge)/.test(x) ? 24 : 0);
      if (formulas.length > 3) {
        let picks = [...formulas].sort((a, b) => score(b) - score(a)).slice(0, 3);
        formulas = formulas.filter((x) => picks.includes(x));
      }
      const prior = [
        ...seq.slice(Math.max(0, index - 1), index).flatMap((z) => z.eq),
        ...lines.slice(0, j).flatMap((z) => z.eq),
      ]
        .reverse()
        .find((x) => score(x) > 25 && !formulas.includes(x) && !x.includes('matrix') && x.length < 80);
      const paths = cues(u),
        phase = Math.min(2, Math.max(0, ...seq.slice(0, index + 1).map((x) => x.part)));
      if (!formulas.some((x) => score(x) > 12) && line.text.replace(math, '').length > 5) formulas = [];
      if (!formulas.length && j > 0 && prior && s.part !== 3) {
        formulas = [prior];
      }
      let ink = formulas.map((x) => `<div class="ff-write">${tex(x, true)}</div>`).join('');
      if (!ink) {
        let chunks = [],
          part = '';
        for (let x of line.text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$|[，。！？])/)) {
          part += x;
          if (/^[，。！？]$/.test(x)) {
            chunks.push(part);
            part = '';
          }
        }
        if (part) chunks.push(part);
        ink = `<div class="ff-logic">${chunks.map((x) => `<span class="ff-write">${M(x)}</span>`).join('')}</div>`;
      }
      board.innerHTML = `<div class="ff-route">${paths.map((h, k) => `<span class="${k === phase ? 'active' : ''}"><small>0${k + 1}</small>${k > phase && s.part < 3 ? '···' : esc(h)}</span>`).join('')}</div>
 ${prior && !formulas.includes(prior) && s.part >= 0 && formulas.length < 3 && !formulas.some((x) => x.includes('matrix')) ? `<div class="ff-prior"><small>前式</small>${tex(prior)}</div>` : ''}
 <div class="ff-ink">${ink}</div>`;
      const data = chalk(board, axis);
      groups = data.groups;
      if (data.arrays)
        board.insertAdjacentHTML(
          'beforeend',
          `<div class="ff-axis"><small>矩阵演示</small>${[
            ['cell', '逐格'],
            ['row', '按行'],
            ['col', '按列'],
            ['diag', '对角线'],
          ]
            .map(([k, t]) => button('axis', t, '', `data-axis="${k}" aria-pressed="${k === axis}"`))
            .join('')}</div>`,
        );
      lines.forEach(({ node }, k) => {
        node.classList.toggle('current', k === j);
        node.classList.toggle('future', k > j && s.part !== -1);
      });
    }
    function render() {
      let i = Math.min(n - 1, Math.floor(position));
      if (i !== index) changeStep(i);
      const z = position - i,
        total = lines.reduce((v, a) => v + a.weight, 0);
      let a = 0,
        at = z * total;
      while (a < lines.length - 1 && at >= lines[a].weight) at -= lines[a++].weight;
      if (lineIndex !== a) write(a);
      let q = at / lines[a].weight,
        active = reduced
          ? groups.length
          : Math.min(groups.length, Math.floor((!playing && position === 0 ? 1 : q) * 1.27 * groups.length));
      if (active !== marked) {
        groups.forEach((g, k) =>
          g.forEach((el) => {
            el.classList.toggle('ff-ahead', k > active);
            el.classList.toggle('ff-hot', k === active);
            el.classList.toggle('ff-written', k < active);
          }),
        );
        if (playing && groups[active]) {
          let el = groups[active][0],
            wrap = el.closest('.formula.panmath');
          if (wrap) {
            let dx = el.getBoundingClientRect().left - wrap.getBoundingClientRect().left;
            if (dx < 0 || dx > wrap.clientWidth * 0.75) wrap.scrollLeft += dx - wrap.clientWidth * 0.3;
          }
        }
        marked = active;
      }
      if (!free && figure) {
        let end = seq.findIndex((x) => x.part === 3),
          start = 1;
        let t = position < start ? 0.1 * z : 0.1 + 0.9 * Math.min(1, (position - start) / (end - start));
        if (u.id === 'examway308') t = Math.min(1, position / 4);
        if (u.id === 'method409') t = Math.max(0, Math.min(1, (position - 2) / 2));
        if (u.id === 'method416') t = Math.max(0, Math.min(1, (position - 1) / 5));
        if (u.id === 'examway318') t = Math.max(0, Math.min(1, (position - 1) / 2));
        if (u.id === 'examway113') t = Math.min(1, Math.max(0, (position - 1.8) / 1.6));
        if (u.id === 'method113') t = Math.min(1, Math.max(0, (position - 1) / 2.5));
        draw(reduced ? Math.round(t * 5) / 5 : t);
      }
      slider.value = position === n ? n * 1000 : Math.floor(position * 1000);
      $('#ff-now').textContent = '第 ' + (i + 1) + ' 步';
      $('#ff-total').textContent = n + ' 步';
      btn('next').disabled = position >= n;
      slider.setAttribute('aria-valuetext', i + 1 + ' / ' + n + ' ' + seq[i].role);
    }
    function icon() {
      btn('play').innerHTML =
        I(playing ? 'PauseCircle' : position >= n ? 'RotateCcw' : 'Play', 17) +
        (playing ? '暂停' : position >= n ? '重看' : position ? '继续' : '播放');
    }
    function pause() {
      playing = false;
      cancelAnimationFrame(job);
      stopVoice();
      last = 0;
      icon();
      record();
    }
    function tick(now) {
      if (!playing) return;
      const dt = last ? Math.min(250, now - last) : 0;
      last = now;
      let next = position + (dt * pace) / 1000 / seq[index].seconds;
      if (next >= index + 1) {
        if (speech && performance.now() < deadline) next = index + 0.9992;
        else if (index === n - 1) {
          position = n;
          render();
          pause();
          return;
        } else if (wait) {
          position = index + 0.9995;
          render();
          pause();
          return;
        } else {
          next = index + 1;
          stopVoice();
        }
      }
      position = next;
      render();
      job = requestAnimationFrame(tick);
    }
    function play() {
      if (playing) {
        pause();
        return;
      }
      if (position >= n) position = 0;
      else if (position - index >= 0.9994 && index < n - 1) position = index + 1;
      playing = true;
      last = 0;
      free = false;
      painted = -1;
      render();
      if (position - index < 0.9994) talk();
      icon();
      job = requestAnimationFrame(tick);
    }
    function go(x, run = false) {
      if (playing) pause();
      position = Math.max(0, Math.min(n, x));
      free = false;
      painted = -1;
      render();
      icon();
      record();
      if (run) play();
    }
    function focusSentence(j) {
      let sum = lines.reduce((a, s) => a + s.weight, 0),
        prior = lines.slice(0, j).reduce((a, s) => a + s.weight, 0);
      go(index + (prior + 0.92 * lines[j].weight) / sum);
    }
    words.addEventListener('click', (e) => {
      const j = lines.findIndex((x) => x.node.contains(e.target));
      if (j >= 0) focusSentence(j);
    });
    function action(k, b) {
      if (k === 'axis') {
        const j = lineIndex;
        axis = b.dataset.axis;
        let offset =
          lines.slice(0, j).reduce((a, s) => a + s.weight, 0) / lines.reduce((a, s) => a + s.weight, 0);
        lineIndex = -1;
        go(index + offset + 0.00001, true);
        return;
      }
      if (k === 'play') play();
      if (k === 'back') go(Math.max(0, index - 1) + 0.9995);
      if (k === 'next') go(index >= n - 2 ? n : index + 1 + 0.9995);
      if (k === 'jump') {
        go(+b.dataset.j === n - 1 ? n : +b.dataset.j + 0.9995);
        if (b.closest('.ff-log')) $('.ff-studio').scrollIntoView({ block: 'start' });
      }
      if (k === 'replay') go(index, true);
      if (k === 'sync') {
        free = false;
        painted = -1;
        render();
      }
    }
    root.addEventListener('click', (e) => {
      let b = e.target.closest('[data-film]');
      if (b) action(b.dataset.film, b);
    });
    slider.oninput = () => go(+slider.value / 1000);
    if (figure)
      figure.oninput = () => {
        pause();
        free = true;
        painted = -1;
        draw(+figure.value / 1000);
      };
    $('#ff-speed').onchange = (e) => (pace = +e.target.value);
    $('#ff-wait').onchange = (e) => (wait = e.target.checked);
    voiceSwitch.onchange = () => {
      withVoice = voiceSwitch.checked;
      stopVoice();
      talk();
    };
    const key = (e) => {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.target.closest?.('input,select,textarea,button,a,summary,dialog,.panmath') ||
        document.querySelector('dialog[open]')
      )
        return;
      let k = { ArrowRight: 'next', ArrowLeft: 'back', ' ': 'play' }[e.key];
      if (k) {
        e.preventDefault();
        action(k);
      }
    };
    const visibility = () => {
      if (document.hidden && playing) pause();
    };
    document.addEventListener('keydown', key);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', pause);
    dispose = () => {
      if (playing) pause();
      else stopVoice();
      document.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('pagehide', pause);
      synth?.removeEventListener?.('voiceschanged', refresh);
    };
    document.title = u.title + ' · 逐点精讲 · 矩阵理论';
    render();
    icon();
  }
  return {
    page,
    entry,
    mount,
    leave() {
      dispose();
      dispose = () => {};
    },
  };
};
