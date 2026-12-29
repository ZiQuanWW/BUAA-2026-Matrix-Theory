'use strict';
// Each frame is a pure function. The slider and the player share the same mathematics.
window.createFilmFigures = function ({
  svg,
  add,
  mul,
  line,
  dot,
  path,
  poly,
  txt,
  sample,
  dash,
  dim,
  blue: B,
  aqua: G,
  orange: R,
  lilac: V,
  ink,
  arrow,
}) {
  const O = [0, 0],
    pi = Math.PI,
    { cos, sin, sqrt, abs } = Math,
    f = (x) => String(+x.toFixed(3)),
    clamp = (x) => Math.min(1, Math.max(0, x)),
    mix = (a, b, t) => a + (b - a) * t,
    colors = [B, G, R, V],
    rot = ([x, y], t) => [x * cos(t) - y * sin(t), x * sin(t) + y * cos(t)],
    label = (x, y, s, c = ink, size = 15, anchor = 'middle') =>
      txt([x, y], s, c, size, anchor, 'font-weight="550"'),
    css = (v) => 'opacity="' + v + '"',
    scale = (a, t) => a.map((x) => x * t),
    plus = (a, b, t = 1) => a.map((x, i) => x + t * b[i]),
    rect = (x, y, w, h, c, alpha = 1) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" opacity="${alpha}"/>`;
  return function frame([, mode, id], t) {
    let out = '',
      caption = '',
      name = '',
      exact = false;
    const has = (...a) => a.includes(id),
      stage = Math.min(2, Math.floor(t * 3)),
      info = (s, v, real = true) => {
        name = s;
        caption = v;
        exact = real;
      },
      emit = (...a) => {
        out += a.join('');
      };
    // Pixel space is 420 × 250. Fit in data coordinates, with equal axis scales.
    let p;
    function axes(x, y, u, grid = true) {
      p = ([a, b]) => [x + u * a, y - u * b];
      if (grid) {
        let step = u;
        while (step < 20) step *= 2;
        while (step > 65) step /= 2;
        for (let i = x % step; i < 420; i += step) emit(line([i, 0], [i, 250], dim, 0.65, css(0.48)));
        for (let j = y % step; j < 250; j += step) emit(line([0, j], [420, j], dim, 0.65, css(0.48)));
      }
      emit(line([3, y], [417, y], dim, 1.4), line([x, 3], [x, 247], dim, 1.4));
    }
    const seg = (a, b, c = B, w = 2, d = '') => emit(line(p(a), p(b), c, w, d)),
      vec = (a, b, c = B) => emit(arrow(p(a), p(b), c, 3, 10)),
      mark = (a, c = R, r = 5) => emit(dot(p(a), r, c)),
      tag = (a, s, c = B, dx = 8, dy = -10) => {
        let [x, y] = p(a);
        emit(
          label(
            Math.max(6, Math.min(414, x + dx)),
            Math.max(16, Math.min(244, y + dy)),
            s,
            c,
            15,
            dx < 0 ? 'end' : 'start',
          ),
        );
      },
      trace = (fn, c = B, w = 2, d = '') =>
        emit(
          path(
            sample(96, (u) => p(fn(u))),
            c,
            w,
            'none',
            d,
          ),
        ),
      ellipse = (a, rx, ry, c = G, w = 2, d = '') =>
        trace((v) => add(a, [rx * cos(2 * pi * v), ry * sin(2 * pi * v)]), c, w, d),
      shade = (vs, c) => emit(poly(vs.map(p), c, 1.3, c, css(0.12)));
    function cells(a, x, y, w, h, focus = () => false, clr = B) {
      let m = a.length,
        n = a[0].length,
        dx = w / n,
        dy = h / m;
      for (let i = 0; i < m; i++)
        for (let j = 0; j < n; j++) {
          let b = focus(i, j),
            c = typeof b === 'string' ? b : clr;
          emit(
            rect(x + dx * j + 1, y + dy * i + 1, dx - 2, dy - 2, b ? c : dim, b ? 0.17 : 0.12),
            label(
              x + dx * (j + 0.5),
              y + dy * (i + 0.5) + 6,
              a[i][j],
              b ? c : ink,
              Math.min(19, (dx * 1.45) / (String(a[i][j]).length || 1)),
            ),
          );
        }
    }
    switch (mode) {
      case 'tiles': {
        if (id === 8) {
          let a = [
              [1, 2, 3],
              [0, 1, 4],
              [5, 6, 0],
            ],
            order = [
              [0, 1, 2],
              [1, 2, 0],
              [2, 0, 1],
              [2, 1, 0],
              [0, 2, 1],
              [1, 0, 2],
            ],
            k = Math.min(5, Math.floor(t * 6)),
            c = k < 3 ? G : R,
            values = order[k].map((v, j) => a[j][v]);
          cells(a, 112, 16, 196, 168, (i, j) => order[k][i] === j, c);
          emit(
            path(
              order[k].map((v, j) => [112 + (196 / 3) * (v + 0.5), 44 + j * 56]),
              c,
              2,
              'none',
              css(0.4),
            ),
            label(210, 219, (k < 3 ? '＋' : '−') + ' (' + values.join(' × ') + ')', c, 20),
          );
          info(
            '排列与符号',
            '第 ' +
              (k + 1) +
              ' 项　·　每行每列各选一次，累计值 ' +
              order
                .slice(0, k + 1)
                .reduce((s, v, i) => s + (i < 3 ? 1 : -1) * v.reduce((m, j, r) => m * a[r][j], 1), 0),
          );
          break;
        }
        if (id === 6) {
          const a = [
            [1, 'i', 0],
            [2, 0, -1],
          ];
          let k = Math.min(5, Math.floor(t * 6)),
            col = k % 3,
            row = Math.floor(k / 3);
          cells(a, 40, 41, 228, 100, (i, j) => i === row && j === col);
          let v = [1, 1, 0, 4, 0, 1];
          cells(
            [
              [v.slice(0, Math.min(k + 1, 3)).reduce((x, y) => x + y, 0)],
              [v.slice(3, k + 1).reduce((x, y) => x + y, 0)],
            ],
            300,
            41,
            74,
            100,
            (i) => i === row,
            G,
          );
          emit(
            label(154, 27, '逐格取模平方', B),
            label(337, 27, '行和', G),
            label(
              210,
              200,
              '前 ' + (k + 1) + ' 格的模平方和  ＝  ' + v.slice(0, k + 1).reduce((x, y) => x + y),
              ink,
              18,
            ),
          );
          info('迹与元素能量', '两行贡献 2 和 5，两种乘法的迹都等于 7。');
          break;
        }
        if (has(66, 69)) {
          let a = [
            [1, 1, 1],
            [-1, 2, 3],
            [1, 4, 9],
          ];
          cells(a, 94, 36, 232, 166, (i) => i === stage);
          emit(label(210, 232, 'k ＝ ' + stage + '　·　三个底数同时取幂', B));
          info('按时刻取样', '底数依次为 −1、2、3，三次取样得到行列式 12。');
          break;
        }
        if (id === 47) {
          let k = Math.min(2, Math.floor(3 * t)),
            m = [
              [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 1],
              ],
              [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1],
              ],
            ];
          m.forEach((a, j) => {
            cells(a, 4 + 151 * j, 70, 110, 110, (r, c) => j <= k && r === c && a[r][c] !== 0, colors[j]);
            emit(
              label(59 + 151 * j, 52, ['B', 'C', 'B＋C'][j], colors[j]),
              label(59 + 151 * j, 207, j <= k ? '秩 ' + [2, 1, 3][j] : '·', colors[j]),
            );
          });
          emit(label(134, 130, '＋'), label(285, 130, '＝'));
          info(
            '补齐缺失的对角元',
            ['B 缺少第三个方向。', 'C 恰好保留第三个方向。', '和矩阵是单位阵，已离开奇异阵集合。'][k],
          );
          break;
        }
        if (id === 98) {
          let a = [
            [
              [1, 'i'],
              ['−i', 2],
            ],
            [
              [1, '−i'],
              ['i', 2],
            ],
            [
              [1, 'i'],
              ['−i', 2],
            ],
          ][stage];
          cells(a, 110, 42, 200, 145, (i, j) => i !== j, colors[stage]);
          emit(label(210, 221, ['原矩阵 A', '逐元素共轭', '再转置，回到 A'][stage], colors[stage], 19));
          info('共轭转置', '先改变虚部的符号，再交换主对角线两侧的位置。');
          break;
        }
        if (id === 275) {
          let j = Math.min(3, Math.floor(t * 4));
          cells(
            [
              [1, 2, 0, 1],
              [0, 0, 1, -1],
              [1, 2, 1, 0],
            ],
            92,
            12,
            236,
            102,
            (i, k) => k === j,
            B,
          );
          cells(
            [
              [1, 0],
              [0, 1],
              [1, 1],
            ],
            35,
            139,
            109,
            99,
            (_, k) => [0, 0, 1, 2][j] === k || j === 3,
            G,
          );
          cells(
            [
              [1, 2, 0, 1],
              [0, 0, 1, -1],
            ],
            194,
            142,
            210,
            92,
            (_, k) => k === j,
            B,
          );
          emit(label(169, 196, '×', ink, 22));
          info(
            '用原列重建矩阵',
            '第 ' +
              (j + 1) +
              ' 列　·　' +
              ['选第一支基', '两倍第一支基', '选第二支基', '第一支基减第二支基'][j],
          );
          break;
        }
        if (id === 303) {
          let a = [
            [2, 1, 7],
            [0, 3, 3],
            [0, 0, 4],
            [0, 0, -3],
          ];
          cells(
            a,
            102,
            22,
            216,
            160,
            (i, j) => (stage === 0 ? i > 1 && j === 2 : i === 2 - stage),
            colors[stage],
          );
          emit(
            line([246, 17], [246, 187], R, 2),
            label(210, 223, ['固定误差平方 4²＋(−3)²＝25', '3x₂＝3', '2x₁＋1＝7'][stage], colors[stage], 18),
          );
          info('旋转后的增广矩阵', '从最下面看起，不能消掉的两行决定残差。');
          break;
        }
        if (id === 392) {
          let a = [
            ['z', 1, 0],
            [0, 'z', 0],
            [0, 0, 'z'],
          ];
          cells(
            a,
            93,
            34,
            230,
            166,
            (i, j) => [i === 0 && j === 1, i !== 1 && j !== 0, true][stage],
            colors[stage],
          );
          emit(label(210, 230, ['常数子式 1', '二阶子式 1 × z', '三阶行列式 z³'][stage], colors[stage], 17));
          info('逐阶挑选子式', '所有二阶子式都含因子 z，高亮位置给出恰等于 z 的子式。');
          break;
        }
        if (id === 472) {
          let a = [
              [2, -1, 0],
              [0, 2, 3],
              [1, 2, 0],
            ],
            k = Math.min(5, Math.floor(6 * t)),
            col = k < 3;
          cells(a, 94, 23, 232, 166, (r, j) => (col ? j === k : r === k - 3), col ? B : G);
          emit(
            label(210, 224, (col ? '列' : '行') + '绝对值和 ＝ ' + [3, 5, 3, 3, 5, 3][k], col ? B : G, 18),
          );
          info('从列和转向行和', '最大列和与最大行和均为 5，二范数另用奇异值。');
          break;
        }
        if (id === 309 || id === 307) {
          let a =
              id === 309
                ? [
                    [2, 1],
                    [1, 2],
                  ]
                : [
                    [2, 1, 0],
                    [1, 3, 1],
                    [0, 1, 4],
                  ],
            n = a.length,
            k = Math.floor(t * (id === 309 ? 1.99 : 14.99));
          for (let it = 0; it < k; it++) {
            let q = [],
              r = a.map((row) => row.map(() => 0));
            for (let j = 0; j < n; j++) {
              let v = a.map((row) => row[j]);
              for (let i = 0; i < j; i++) {
                r[i][j] = v.reduce((s, x, h) => s + x * q[i][h], 0);
                v = plus(v, q[i], -r[i][j]);
              }
              r[j][j] = Math.hypot(...v);
              q.push(scale(v, 1 / r[j][j]));
            }
            a = r.map((row) => q.map((col) => row.reduce((s, x, i) => s + x * col[i], 0)));
          }
          cells(
            a.map((row) => row.map(f)),
            44,
            30,
            332,
            157,
            (r, j) => (r === j ? B : r === j + 1 ? G : false),
          );
          emit(label(210, 223, '第 ' + k + ' 次 QR 迭代', B, 19));
          info('交换为 RQ', '绿色为次对角元。数值取到小数点后三位，迭代使用未舍入值。');
          break;
        }
        throw Error('Missing table ' + id);
      }
      case 'transform': {
        if (has(28, 33)) {
          let q = 2 - 4 * t,
            zero = id === 28 ? 1 : 3,
            x = id === 28 ? Math.exp(q) : q + 3;
          emit(
            line([25, 75], [395, 75], dim, 2),
            line([25, 179], [395, 179], dim, 2),
            label(210, 28, id === 28 ? '对数坐标' : '平移后的坐标'),
            label(210, 234, id === 28 ? '正实数上的新运算' : '原坐标'),
          );
          let x1 = 210 + 75 * q,
            x2 = id === 28 ? 30 + 45 * x : 30 + 60 * x;
          emit(
            line([x1, 75], [x2, 179], B, 2, dash),
            dot([210, 75], 4, G),
            dot([id === 28 ? 75 : 210, 179], 4, G),
            dot([x1, 75], 5, B),
            dot([x2, 179], 5, R),
            label(x1, 60, f(q), B),
            label(x2, 202, f(x), R),
          );
          info('追踪零向量', '上方坐标回到 0 时，下方读数为 ' + zero + '。');
          break;
        }
        if (id === 184) {
          axes(210, 125, 66);
          let q = rot([1.45, 0], t * pi);
          seg(q, [q[0], -q[1]], R, 2, dash);
          vec(O, q);
          vec(O, [q[0], -q[1]], G);
          info('复平面上的共轭', '蓝色为 z，绿色为共轭。乘 i 后，旋转方向相反。', false);
          break;
        }
        if (has(172, 214)) {
          axes(210, 125, 70);
          let k = id === 172 ? [-1, 0, 1][stage] : t < 0.5 ? 1 : 0,
            q = rot([1.5, 0], pi * t);
          vec(O, q, B);
          vec(O, mul(q, k), G);
          mark(mul(q, k));
          info('整片空间同倍伸缩', '系数 ' + k + '　·　每个非零输入都是特征向量。', false);
          break;
        }
        if (id === 201) {
          axes(111, 205, 58);
          vec(O, [1, 0], B);
          vec(O, [1, 1], G);
          let v = [1 + t, 1 + 2 * t];
          vec(O, v, R);
          seg(v, [v[1], v[1]], V, 2, dash);
          seg(O, [v[1], v[1]], V, 1, dash);
          info(
            '第二个新基向量的像',
            '终点 (' + v.map(f).join(', ') + ')　·　新坐标 (' + f(-t) + ', ' + f(1 + 2 * t) + ')',
          );
          break;
        }
        if (id === 185 || id === 197) {
          axes(75, 211, 77);
          let x = [1, 1],
            y = [2, 0];
          if (id === 185) {
            x = [2, 4];
            y = [0, -1];
            out = '';
            axes(108, 211, 46);
          }
          vec(O, x, B);
          vec(x, add(x, y, t), G);
          mark(add(x, y, t));
          info('在输出端组合', '到达 (' + add(x, y, t).map(f).join(', ') + ')');
          break;
        }
        if (id === 126) {
          axes(210, 125, 50);
          let a = (x) => x * x + x,
            b = (x) => x * x - x;
          trace((v) => [3 * v - 1.5, a(3 * v - 1.5)], B);
          trace((v) => [3 * v - 1.5, b(3 * v - 1.5)], G);
          trace(
            (v) => {
              let x = 3 * v - 1.5;
              return [x, x * x + (1 - t) * x];
            },
            R,
            3,
          );
          info('偶部投影', '取 p(x)＝x²＋x，红线逐渐移到两条曲线的平均位置。', false);
          break;
        }
        if (id === 485 || id === 491) {
          let m = id === 485 ? 0.01 : 1;
          let v = id === 485 ? t : 100 * t;
          axes(145, 207, id === 485 ? 138 : 1.55);
          if (id === 485) {
            vec(O, [1, m * t], B);
            vec(O, [1, v], G);
            mark([1, m * t], B);
            tag([1, v], 'x', G);
            info('小扰动的放大', '右端第二分量 ' + f(m * t) + '　·　解的第二分量 ' + f(t));
          } else {
            vec(O, [v, 0]);
            mark([v, 0]);
            info(
              '矩阵对第二轴的作用',
              '输入 ' + f(t) + 'e₂　·　第一步 ' + f(v) + 'e₁　·　再作用一次得到零。',
            );
          }
          break;
        }
        if (id === 106) {
          axes(210, 118, 22);
          let a = 6 * t - 3;
          trace((s) => [s * 6 - 3, 4 - (6 * s - 3) ** 2], B);
          seg([-2, 0], [2, 0], G, 4);
          mark([a, 4 - a * a]);
          info('第二个顺序主子式', 'a＝' + f(a) + '　·　4−a²＝' + f(4 - a * a) + '　·　两端取零，不能包含。');
          break;
        }
        throw Error('Missing transformation ' + id);
      }

      case 'model': {
        if (has(91, 190)) {
          let n = id === 91 ? 6 : 5,
            left = 4,
            right = id === 91 ? 5 : 2,
            offset = t < 0.5 ? n - right : 0,
            start = 4 * (6 - n) + 42;
          for (let i = 0; i < n; i++) {
            let x = start + i * 56,
              inA = i < left,
              inB = i >= offset && i < offset + right;
            emit(
              label(x + 23, 41, 'e' + (i + 1)),
              rect(x, 53, 46, 47, B, inA ? 0.78 : 0.08),
              rect(x, 112, 46, 47, G, inB ? 0.78 : 0.08),
            );
            if (inA && inB) emit(rect(x, 170, 46, 8, R), label(x + 23, 202, '交', R));
          }
          let overlap = Math.min(left - offset, right);
          emit(
            label(
              210,
              237,
              '公共方向 ' + overlap + ' 个' + (id === 190 ? '　·　复合后还剩 ' + (4 - overlap) + ' 个' : ''),
              ink,
              16,
            ),
          );
          info(
            '在坐标方向上数维数',
            id === 91
              ? '蓝色占四维，绿色占五维，拖动比较两种重叠方式。'
              : '蓝色为第一次的像，绿色为第二次的核。重叠的方向会消失。',
          );
          break;
        }
        if (has(65, 85, 95, 358)) {
          axes(144, 185, 68);
          let a = id === 358 ? [1, 1] : [1, 0],
            b = id === 358 ? [1, 2] : [0, 1];
          vec(O, a, B);
          vec(O, b, G);
          if (id === 358) {
            let q = mul(b, t);
            vec(O, q, R);
            seg(q, mul(a, (q[0] + q[1]) / 2), V, 1.5, dash);
            info('特征方向的夹角', 'u 与 t v 的内积为 ' + f(3 * t) + '，当 t＝1 时为 3。');
          } else {
            let q = rot(a, (t * pi) / 2);
            vec(O, q, R);
            tag(a, '1', B);
            tag(b, 'i', G);
            info('实轴和虚轴', '橙色箭头乘上单位复数，转过 ' + f(t * 90) + '°。', false);
          }
          break;
        }
        if (has(116, 175)) {
          axes(210, 125, 53);
          let fn = id === 116 ? Math.cos : (x) => x * 0.5,
            lo = id === 116 ? -pi : -1,
            x = mix(lo, -lo, t);
          let data = sample(90, (v) => [mix(lo, x, v), fn(mix(lo, x, v))]);
          shade([[lo, 0], ...data, [x, 0]], B);
          trace((v) => [mix(lo, -lo, v), fn(mix(lo, -lo, v))], B);
          let val = id === 116 ? sin(x) : (x * x - 1) / 4;
          mark([x, fn(x)]);
          seg([x, 0], [x, fn(x)], R, 2, dash);
          info(
            '从固定下限积到动点',
            (id === 116 ? '常数函数与 cos 的内积' : '取 f(x)＝x/2，下限 −1') + '　·　累计积分 ' + f(val),
            id === 116,
          );
          break;
        }
        if (has(211, 527, 528, 538, 539, 545)) {
          const n = id === 211 ? 6 : 16,
            k = Math.min(n, Math.floor(t * n) + 1),
            partial = (f, m) => Array.from({ length: m }, (_, i) => f(i + 1)).reduce((x, y) => x + y, 0);
          const [fn, gn, txt, scaleV] = {
            211: [(j) => 1, (j) => 2 ** j, '两条基序列 1 和 2ᵏ', 1.4],
            527: [(j) => 1 / j, (j) => (-1) ** j / j, '两坐标相对 (1,0) 的偏差', 86],
            528: [(j) => 1 / j, (j) => Math.exp(-j), '误差上界 1/k 和右下角的误差', 94],
            538: [(j) => partial((a) => 3 ** -a, j), (j) => j / (j + 1), '前 k 项两处对角和', 99],
            539: [
              (j) => partial((a) => (-1) ** (a - 1) / a, j),
              (j) => partial((a) => 1 / a, j),
              '交错调和部分和及取绝对值后的部分和',
              49,
            ],
            545: [(j) => 0.5 ** (j - 1), (j) => (-1) ** (j - 1), 'a 为 ½ 与 −1 时右上角的通项', 86],
          }[id];
          let baseline = has(527, 545) ? 126 : 196;
          emit(line([18, baseline], [400, baseline], dim, 1.5));
          for (const [fun, c] of [
            [fn, B],
            [gn, R],
          ]) {
            let pts = sample(k - 1 || 1, (s) => {
              let j = 1 + Math.round(s * (k - 1));
              return [27 + (347 * (j - 1)) / (n - 1), baseline - fun(j) * scaleV];
            });
            emit(path(pts, c, 2), ...pts.map((v) => dot(v, 3, c)));
          }
          emit(label(210, 240, 'k＝' + k + '　　蓝 ' + f(fn(k)) + '　　橙 ' + f(gn(k)), ink, 16));
          info('逐项跟踪', txt);
          break;
        }
        if (has(391, 393, 396, 410, 384)) {
          const [rows, ans] = {
            391: [
              [
                ['λ', 'λ²'],
                ['λ＋1', '(λ＋1)²'],
              ],
              '1，λ(λ＋1)，λ²(λ＋1)²，0',
            ],
            396: [
              [
                ['λ', 'λ²'],
                ['λ＋1', '(λ＋1)²'],
              ],
              'λ(λ＋1)，λ²(λ＋1)²，0',
            ],
            393: [
              [
                ['t', 't'],
                ['1', '(t−1)(t＋1)'],
              ],
              't，t(t−1)(t＋1)',
            ],
            410: [
              [
                ['z', 'z²'],
                ['z−2', '(z−2)²'],
              ],
              '四个 1，再接 z(z−2) 和 z²(z−2)²',
            ],
            384: [
              [
                ['1', 'z'],
                ['1', 'z＋1'],
              ],
              '1，z(z＋1)',
            ],
          }[id];
          cells(rows, 54, 36, 312, 104, (r, j) => stage === 2 || stage === j, stage === 2 ? V : B);
          emit(
            label(210, 173, '同列相乘，按秩补齐单位项和零项', ink, 16),
            label(210, 212, stage === 2 ? ans : ['先看左列', '再看右列'][stage], G, 16),
          );
          info('把因子按列排齐', '同根的幂分开放，小的在左，大的在右。');
          break;
        }
        if (id === 486) {
          let s = 0.1 * t;
          axes(210, 125, 85);
          ellipse(O, 2, 0.5, dim, 2, dash);
          ellipse(O, 2, 0.5 - s, B);
          vec(O, [0, 0.5 - s], R);
          info('最短轴还能剩多少', '第二个对角元减去 ' + f(s) + '　·　逆矩阵二范数 ' + f(1 / (0.5 - s)));
          break;
        }
        if (id === 43) {
          axes(209, 136, 64, false);
          let a = [1.6, 0.6],
            b = [-1.1, 0.8];
          shade([add(a, b), add(a, b, -1), mul(add(a, b), -1), add(b, a, -1)], B);
          let v = [0.5, 1.3 * (1 - t)];
          seg([0.5, 0], v, R, 2, dash);
          mark(v);
          info('在三维空间嵌入平面', '第三坐标 ' + f(1 - t) + '　·　只在取零时进入蓝色平面。', false);
          break;
        }
        throw Error('Missing model ' + id);
      }

      case 'product': {
        let [a, b] = {
          3: [
            [
              [0, 1],
              [0, 0],
            ],
            [
              [1, 0],
              [0, 0],
            ],
          ],
          5: [
            [
              [1, 2],
              [0, 1],
            ],
            [[2], [-1]],
          ],
          465: [
            [
              [1, 1],
              [1, 1],
            ],
            [
              [1, 1],
              [1, 1],
            ],
          ],
        }[id] || [
          [
            [1, 2],
            [3, 4],
          ],
          [
            [2, 0],
            [1, 2],
          ],
        ];
        if (id === 3 && t >= 0.5) [a, b] = [b, a];
        let n = b[0].length,
          z = (id === 3 ? (t < 0.5 ? t * 2 : 2 * t - 1) : t) * n * 2,
          k = Math.min(n * 2 - 1, Math.floor(z)),
          i = k % 2,
          j = k >> 1,
          c = a.map((row) => b[0].map((_, l) => row[0] * b[0][l] + row[1] * b[1][l]));
        cells(a, 10, 55, 110, 104, (r) => r === i);
        cells(b, 155, 55, 110, 104, (_, l) => l === j, G);
        cells(
          c.map((row, r) => row.map((x, l) => (l * 2 + r > k ? '·' : x))),
          300,
          55,
          110,
          104,
          (r, l) => r === i && l === j,
          R,
        );
        emit(
          label(137, 114, '×', ink, 23),
          label(282, 114, '=', ink, 23),
          label(65, 35, id === 3 && t >= 0.5 ? 'B' : 'A', B),
          label(210, 35, id === 3 && t >= 0.5 ? 'A' : id === 5 ? 'b' : 'B', G),
          label(355, 35, '第 ' + (i + 1) + ' 行 ' + (j + 1) + ' 列', R),
          label(
            210,
            212,
            a[i].map((x, r) => x + ' × (' + b[r][j] + ')').join('   +   ') + '   =   ' + c[i][j],
            ink,
            20,
          ),
        );
        info(
          '行与列的交点',
          id === 3 ? '前半程算 AB，后半程算 BA。' : '蓝行固定，绿列逐个配对，橙色是当前结果。',
          id !== 0,
        );
        break;
      }
      case 'elim': {
        let data = {
          11: [
            [
              [2, 1, 1, 0],
              [1, 1, 0, 1],
            ],
            [
              '两行互换',
              [
                [1, 1, 0, 1],
                [2, 1, 1, 0],
              ],
            ],
            [
              '第二行减两倍首行',
              [
                [1, 1, 0, 1],
                [0, -1, 1, -2],
              ],
            ],
            [
              '第二行变号，再消首行第二格',
              [
                [1, 0, 1, -1],
                [0, 1, -1, 2],
              ],
            ],
          ],
          12: [
            [
              [1, 2, 0],
              [2, 5, 1],
              [0, 1, 3],
            ],
            [
              '第二行减两倍首行',
              [
                [1, 2, 0],
                [0, 1, 1],
                [0, 1, 3],
              ],
            ],
            [
              '第三行减第二行',
              [
                [1, 2, 0],
                [0, 1, 1],
                [0, 0, 2],
              ],
            ],
          ],
          19: [
            [
              [1, 2, -1, 3],
              [2, 4, -2, 6],
              [0, 1, 1, 1],
            ],
            [
              '消去重复行，再交换末两行',
              [
                [1, 2, -1, 3],
                [0, 1, 1, 1],
                [0, 0, 0, 0],
              ],
            ],
            [
              '首行减两倍第二行',
              [
                [1, 0, -3, 1],
                [0, 1, 1, 1],
                [0, 0, 0, 0],
              ],
            ],
          ],
          20: [
            [
              [1, 1, 1],
              [2, 'a', 'b'],
            ],
            [
              '第二行减两倍首行',
              [
                [1, 1, 1],
                [0, 'a−2', 'b−2'],
              ],
            ],
            [
              '代入 a＝2 后，检查右端',
              [
                [1, 1, 1],
                [0, 0, 'b−2'],
              ],
            ],
          ],
          262: [
            [
              [1, 2, 3],
              [2, 4, 6],
            ],
            [
              '消掉第二行',
              [
                [1, 2, 3],
                [0, 0, 0],
              ],
            ],
            [
              '第二列减两倍首列',
              [
                [1, 0, 3],
                [0, 0, 0],
              ],
            ],
            [
              '第三列减三倍首列',
              [
                [1, 0, 0],
                [0, 0, 0],
              ],
            ],
          ],
          285: [
            [
              [2, 1, 4],
              [4, 5, 14],
            ],
            [
              '第二行减两倍首行',
              [
                [2, 1, 4],
                [0, 3, 6],
              ],
            ],
            [
              '第二行除以三，读出 y',
              [
                [2, 1, 4],
                [0, 1, 2],
              ],
            ],
            [
              '回代第一行，读出 x',
              [
                [1, 0, 1],
                [0, 1, 2],
              ],
            ],
          ],
          291: [
            [
              ['a', 0],
              ['b', 'c'],
            ],
            [
              'a²＝4，选正根',
              [
                [2, 0],
                ['b', 'c'],
              ],
            ],
            [
              '2b＝2，解出 b',
              [
                [2, 0],
                [1, 'c'],
              ],
            ],
            [
              'c²＝10−1，选正根',
              [
                [2, 0],
                [1, 3],
              ],
            ],
          ],
          292: [
            [
              ['?', 0, 0],
              ['?', '?', 0],
              ['?', '?', '?'],
            ],
            [
              '用首列确定三个数',
              [
                [1, 0, 0],
                [2, '?', 0],
                [0, '?', '?'],
              ],
            ],
            [
              '第二列先开根再相除',
              [
                [1, 0, 0],
                [2, 1, 0],
                [0, 1, '?'],
              ],
            ],
            [
              'a＞1 时取正根',
              [
                [1, 0, 0],
                [2, 1, 0],
                [0, 1, '√(a−1)'],
              ],
            ],
          ],
        }[id];
        if (!data) {
          const row = (a, b) => (id === 18 ? [...a, b] : a);
          let a = row([1, 1, -2, 3], 4),
            b = row([0, 0, 1, -2], 2),
            c = row([0, 0, 0, 0], 0);
          data = [
            [a, row([2, 2, -3, 4], 10), row([3, 3, -5, 7], 14)],
            ['第二、三行分别减二倍、三倍首行', [a, b, b]],
            ['第三行减去第二行', [a, b, c]],
            ['首行加两倍第二行', [row([1, 1, 0, -1], 8), b, c]],
          ];
        }
        let i = Math.min(data.length - 1, Math.floor(t * data.length)),
          [title, a] = i ? data[i] : ['从这里开始', data[0]],
          b = i > 1 ? data[i - 1][1] : data[0];
        cells(a, 34, 43, 352, 159, (r, j) => (b[r][j] !== a[r][j] ? G : !i && r === j ? B : false));
        if (has(11, 18, 19, 20, 285)) {
          let x = 34 + 352 * (id === 11 ? 0.5 : 1 - 1 / a[0].length);
          emit(line([x, 38], [x, 206], R, 2));
        }
        emit(
          label(210, 26, title),
          label(210, 232, '第 ' + (i + 1) + ' / ' + data.length + ' 帧    ·    绿色标出变化的格子', G),
        );
        info(has(291, 292) ? '逐列构造下三角因子' : '消元回放', title);
        break;
      }
      case 'span': {
        if (has(73, 76, 77, 81, 198, 199)) {
          axes(70, 195, 57);
          let y = t,
            last = [3, 2];
          // b1=(1,0), b2=(y,1). x=(3,2) is fixed while coordinates vary.
          for (let i = -1; i <= 5; i++) {
            seg([i - 1 * y, -1], [i + 3 * y, 3], B, 1, css(0.28));
            seg([-1 + i * y, i], [5 + i * y, i], G, 1, css(0.28));
          }
          let c = [3 - 2 * y, 0];
          vec(O, [1, 0], B);
          vec(O, [y, 1], G);
          seg(O, c, B, 3);
          vec(c, last, G);
          seg(O, last, V, 2, dash);
          mark(last);
          tag(last, 'x = (3, 2)', R);
          info('点不动，坐标轴改变', '第二基向量 (' + f(t) + ', 1)　·　新坐标 (' + f(c[0]) + ', 2)', false);
          break;
        }
        if (has(64, 67, 213, 228, 336)) {
          axes(204, 133, 62);
          let angle = id === 213 ? 0 : (pi / 3) * (1 - t),
            v = [1.4, 0.5],
            w = id === 213 ? scale(v, 2 - 4 * t) : rot(scale(v, 1.4), angle);
          seg(mul(v, -2), mul(v, 2), dim, 2, dash);
          vec(O, v);
          vec(O, w, G);
          mark(w, G);
          info(
            id === 213 ? '不变直线' : '两个方向逐渐重合',
            id === 213
              ? '倍数 ' + f(2 - 4 * t) + '　·　变号后箭头反向。'
              : '夹角 ' + f(60 * (1 - t)) + '°　·　共线后只剩一个独立方向。',
            false,
          );
          break;
        }
        if (has(34, 57, 59, 86)) {
          axes(208, 125, 65);
          let a = [1.75, 0.32],
            b = [0.32, 1.25],
            span = clamp((t - 0.22) / 0.78),
            v = mul(b, span);
          shade([add(a, v), add(v, a, -1), mul(add(a, v), -1), add(a, v, -1)], B);
          for (let j = -4; j <= 4; j++) {
            let r = mul(v, j / 4);
            seg(add(r, a, -1), add(r, a), B, 1, css(0.38));
          }
          vec(O, a, B);
          vec(O, v, G);
          mark(add(a, v));
          info(
            '从直线扫到平面',
            '蓝色系数从 −1 到 1，绿色系数从 ' + f(-span) + ' 到 ' + f(span) + '。',
            false,
          );
          break;
        }

        let [a, b] = {
          58: [
            [2, 2],
            [4, -2],
          ],
          61: [
            [1, -2],
            [1, 3],
          ],
          62: [
            [1, 2],
            [0.5, 1],
          ],
          80: [
            [2, 2],
            [1, -1],
          ],
          52: [
            [2, 0],
            [0, 2],
          ],
          53: [
            [2, 0],
            [0, 2],
          ],
          125: [
            [2, 0],
            [0, 2],
          ],
          213: [
            [1, 1],
            [1, 1],
          ],
        }[id] || [
          [1.8, 0.45],
          [0.6, 1.5],
        ];
        if (id === 62) {
          axes(155, 134, 43);
          seg([-2, -4], [2, 4], G, 2);
          vec(O, [t, 2 * t], B);
          mark([1, 0]);
          tag([1, 0], '(1, 0)', R, 9, 20);
          info('输出只能在直线上', '沿第一列移动　·　目标在直线 y＝2x 之外。');
          break;
        }
        if (has(23, 24)) {
          let x = id === 23 ? 0 : 1;
          axes(155, 125, 50);
          seg([x, -3], [x, 3], G, 3);
          let v = scale([x, 1.8], 1 - t);
          vec(O, v);
          mark(v);
          info('首坐标的限制', '倍数 ' + f(1 - t) + '　·　首坐标 ' + f(v[0]) + '　·　绿色为允许集合', false);
          break;
        }
        let u = clamp(2 * t),
          v = clamp(2 * t - 1),
          z = add(a, b, v),
          end = add(a, b),
          mx = Math.max(...[a, b, end].map((q) => Math.abs(q[0]))),
          my = Math.max(...[a, b, end].map((q) => Math.abs(q[1])));
        axes(82, has(61) ? 133 : 174, Math.min(290 / mx, (has(61) ? 95 : 133) / my, 68));
        if (!has(62, 213)) shade([O, a, z, mul(b, v)], B);
        seg(O, end, V, 2, dash);
        seg(b, end, G, 1.5, dash);
        seg(O, b, G, 2, dash);
        vec(O, mul(a, u));
        if (v) vec(a, z, G);
        mark(u === 1 ? z : mul(a, u));
        tag(a, '(' + a.join(', ') + ')', B, 3, 21);
        tag(b, '(' + b.join(', ') + ')', G);
        info(
          '沿两支向量相加',
          '当前终点  (' +
            add(mul(a, u), b, v).map(f).join(', ') +
            ')' +
            (has(80) ? '　·　两步分别沿新基的两个方向' : '　·　虚线指向合向量'),
          has(58, 61, 80, 52),
        );
        break;
      }
      case 'space': {
        const theta = 0.41 + 0.4 * t,
          project = ([x, y, z]) => [
            x * cos(theta) - y * sin(theta),
            z * 0.86 - (x * sin(theta) + y * cos(theta)) * 0.51,
          ];
        let a = [1, 0, 1],
          b = [0, 1, 1],
          target = [2, 3, id === 138 ? 4 + t : 3 + 2 * t],
          fact = 3,
          sz = 39,
          ox = 206,
          oy = 170,
          note = '固定前两坐标　·　第三坐标 ' + f(target[2]) + '　·　平面 z＝x＋y';
        if (id === 70) {
          fact = 1.55;
          sz = 53;
          target = [1, 1, 3 - t];
          note = 'a＝' + f(target[2]) + '　·　第三支向量何时落入平面？';
        }
        if (id === 133) {
          axes(210, 125, 64, false);
          let v = [0, 0, 1];
          shade(
            [
              [1, 1, 0],
              [1, -1, 0],
              [-1, -1, 0],
              [-1, 1, 0],
            ].map(project),
            B,
          );
          vec(O, project([1, 0, 0]), B);
          vec(O, project([0, t, 0]), G);
          vec(O, project(v), R);
          info('从直线扩到平面', '多加绿色方向后，只剩橙线同时垂直于蓝色与绿色方向。', false);
          break;
        }
        if (has(121, 130, 50, 87, 55)) {
          sz = 65;
          oy = 130;
          fact = 1.45;
          a = [1, 0, 0];
          b = [0, 1, 0];
          let v = [0, 0, 1],
            c = id === 121 ? b : a;
          if (id === 55) {
            a = [1, -1, 0];
            b = [0.5, 0.5, 1];
            c = a;
            fact = 1.2;
            sz = 60;
          }
          if (id === 50) {
            a = [0, 1, 0];
            b = [0, 0, 1];
            c = [1, 0, 0];
          }
          axes(ox, oy, sz, false);
          const patch = (a, b, c) =>
            shade(
              [
                [-1, -1],
                [1, -1],
                [1, 1],
                [-1, 1],
              ].map(([i, j]) => project(scale(plus(scale(a, i), b, j), fact))),
              c,
            );
          patch(a, b, B);
          if (id !== 50) patch(c, v, G);
          seg(project(scale(c, -1.6)), project(scale(c, 1.6)), R, 3);
          vec(O, project(scale(c, t * 1.6)), R);
          if (id === 130) vec(O, project(v), V);
          info(
            '旋转视角',
            id === 50
              ? '橙色为 x 轴，蓝色为 yz 平面。'
              : id === 55
                ? '公共方向 (1, −1, 0) 同时落在两个平面内。'
                : '橙线是两个平面共有的方向。',
            has(121, 130, 50, 55),
          );
          break;
        }
        if (has(137, 302)) {
          a = [1, 1, 0];
          b = [0, 1, 1];
          sz = 42;
          fact = 1.8;
          oy = 151;
          target = id === 137 ? scale([1, -1, 1], 1.75 * t) : [1 - t / 3, 2 + t / 3, 2 - t / 3];
          note = id === 137 ? '法向量沿 (1, −1, 1) 生长。' : '从 b 沿法线移动　·　垂足 (2/3, 7/3, 5/3)';
        }
        if (id === 149) {
          note = '余项与第一列的点积  ' + f(1 - t) + '　·　目标是零';
        }
        if (id === 149) {
          out = '';
          axes(110, 194, 107);
          let end = [(1 - t) / sqrt(2), sqrt(1.5)];
          seg([1 / sqrt(2), sqrt(1.5)], [1 / sqrt(2), 0], G, 1.5, dash);
          vec(O, [sqrt(2), 0]);
          vec(O, [1 / sqrt(2), sqrt(1.5)], G);
          vec(O, end, R);
          seg(end, [1 / sqrt(2), sqrt(1.5)], R, 2, dash);
          tag([sqrt(2), 0], 'a₁', B);
          tag([1 / sqrt(2), sqrt(1.5)], 'a₂', G);
          info('在两向量张成的平面内看', note);
          break;
        }
        if (has(247, 251, 256, 437)) {
          let x = id === 256 ? [2, -1, 2] : [0, 1, 1],
            y = id === 256 ? [1, 2, 2] : [sqrt(2), 0, 0];
          sz = id === 256 ? 42 : 68;
          oy = 156;
          if (id === 247)
            target =
              t < 0.5
                ? [sin(pi * t), cos(pi * t), 1]
                : [sqrt(2) * cos(((1 - t) * pi) / 2), 0, sqrt(2) * sin(((1 - t) * pi) / 2)];
          else target = plus(scale(x, 1 - t), y, t);
          axes(190, oy, sz, false);
          if (id === 437) {
            out = '';
            axes(210, 125, 54);
            ellipse(O, 3, 2, B);
            vec(O, [3, 0], B);
            vec(O, [0, 2], G);
            mark([3 * cos(t * 2 * pi), 2 * sin(t * 2 * pi)]);
            info('单位圆的像', '横轴是第一方向，纵轴是第三方向。半轴长为 3 和 2。');
            break;
          }
          vec(O, project(x), B);
          vec(O, project(y), G);
          if (id !== 247) seg(project(x), project(y), R, 2, dash);
          mark(project(target));
          info(id === 247 ? '两次平面旋转' : '反射前后的连线', '橙点 (' + target.map(f).join(', ') + ')');
          break;
        }
        axes(ox, oy, sz, false);
        for (let i = 0; i <= 6; i++) {
          let h = (fact * i) / 6;
          for (let [u, v] of [
            [a, b],
            [b, a],
          ])
            seg(project(scale(u, h)), project(plus(scale(u, h), v, fact)), dim, 1.3);
        }
        shade([O, project(scale(a, fact)), project(scale(plus(a, b), fact)), project(scale(b, fact))], B);
        vec(O, project(a), B);
        vec(O, project(b), G);
        if (has(38, 138, 70))
          seg(
            project([target[0], target[1], id === 70 ? 0 : 2]),
            project([target[0], target[1], target[0] + target[1]]),
            R,
            1.5,
            dash,
          );
        vec(O, project(target), R);
        mark(project(target));
        info('空间中的向量', note);
        break;
      }
      case 'project': {
        if (has(246, 255)) {
          axes(65, 211, 46);
          let a = Math.atan2(4, 3),
            q = rot([5, 0], a * (1 - t));
          trace((v) => rot([5, 0], a * v), dim);
          vec(O, [3, 4], B);
          vec(O, q, G);
          mark(q);
          seg([3, 4], [5, 0], R, 1.7, dash);
          tag([3, 4], '(3, 4)');
          tag([5, 0], '(5, 0)', G);
          info('沿圆弧旋转', '绿箭头长度恒为 5　·　纵坐标 ' + f(q[1]), id === 255);
          break;
        }
        let x = [3, 2],
          u = [1, 0],
          k = 1 + 3 * t,
          note = '',
          real = has(119, 127, 140, 143, 144, 438);
        if (!has(145, 148, 293)) axes(97, 180, 48);
        if (has(145, 148, 293)) {
          axes(98, 193, 50);
          let v = [3 * (1 - t), 2.7],
            s = [3, 2.7];
          vec(O, [3, 0], B);
          vec(O, s, G);
          seg(s, v, R, 2, dash);
          vec(O, v, R);
          mark(v);
          tag(s, 'a₂', G);
          tag([3, 0], 'a₁', B, 0, 20);
          info(
            '从第二列减去第一列的投影',
            '橙色余项与第一列的点积 ' + f(9 * (1 - t)) + '　·　降到 0 时正交。',
            false,
          );
          break;
        }
        if (id === 146) {
          let w = 1 + t;
          vec(O, [3, 2]);
          seg([3, 2], [3, 0], R, 2, dash);
          mark([3, 0]);
          vec(O, [w, 0], G);
          tag([w, 0], 'u', G, 0, 19);
          info(
            '方向变长，落点不动',
            '方向长度 ' + f(w) + '　·　投影系数 ' + f(3 / w) + '　·　两者之积恒为 3。',
            false,
          );
          break;
        }
        if (has(124, 176, 369, 373)) {
          let s = has(373, 124) ? 1 : 0,
            h = 2 * (1 - t),
            v = [3 - 2 * s + s * h, h];
          seg([0, 0], [6, 0], G, 2);
          vec(O, x, B);
          seg(x, [3 - 2 * s, 0], R, 2, dash);
          vec(O, [3 - 2 * s, 0], G);
          mark(v);
          info(
            '沿固定方向投到横轴',
            '橙点 (' + v.map(f).join(', ') + ')　·　落在横轴上后再投一次，位置不变。',
            false,
          );
          break;
        }
        if (has(142, 301, 139, 371)) {
          let z = [1 + 2 * t, 0],
            h = [3, 0];
          shade([x, h, z], G);
          seg([0, 0], [6, 0], G, 2);
          seg(x, h, V, 2, dash);
          vec(O, x, B);
          vec(z, x, R);
          mark(z, G);
          tag(x, 'x', B);
          tag(z, '候选点', G, -6, 22);
          info(
            '把误差拆成两段',
            '误差平方 ' + f(4 + (2 - 2 * t) ** 2) + ' ＝ 垂距平方 4 ＋ 偏移平方 ' + f((2 - 2 * t) ** 2),
            false,
          );
          break;
        }
        if (has(127, 140)) {
          let s = id === 127 ? t : t < 0.5 ? 2 * t : 3 - 4 * t;
          k = 3 - 2 * s;
          note = '方向 (' + f(s) + ', 1)　·　落点 (' + f(k) + ', 0)　·　距离 ' + f(Math.hypot(3 - k, 2));
          real = id === 140;
        }
        if (id === 268) {
          out = '';
          axes(75, 200, 42);
          let s = 1 - 0.5 * t;
          u = [1, 1];
          x = [4, 0];
          k = 4 * s;
          note = '左逆 (' + f(s) + ', ' + f(1 - s) + ')　·　演示输入 (4,0)';
        }
        if (id === 144) {
          out = '';
          axes(84, 126, 39);
          x = [4, 0];
          u = [1, 1];
          let w = 1 + 2 * t;
          k = 4 / (1 + w);
          let d = (4 - k) ** 2 + w * k * k;
          ellipse(x, sqrt(d), sqrt(d / w), R, 2);
          mark([2, 2], V, 4);
          tag([2, 2], '普通垂足', V, -10, -14);
          note = '纵向权重 ' + f(w) + '　·　切点系数 ' + f(k) + '　·　误差平方 ' + f(d);
        }
        if (id === 143) {
          out = '';
          axes(121, 119, 52);
          x = [3, 1];
          u = [1, -2];
          k = 1 - 0.8 * t;
          note = '系数 ' + f(k) + '　·　残差与 u 的点积 ' + f(1 - 5 * k);
        }
        if (id === 119) {
          out = '';
          axes(83, 211, 42);
          x = [3, 4];
          u = [2, 0];
          k = 3 * t;
          note = 't＝' + f(k) + '　·　距离平方 ' + f(16 + (3 - 2 * k) ** 2) + '　·　最小值 16';
        }
        if (id === 438) {
          out = '';
          axes(84, 217, 46);
          seg([0, 4], [4, 0], G, 3);
          let q = [4 - 2 * t, 2 * t];
          vec(O, q);
          mark(q);
          tag([2, 2], '(2, 2)', G);
          info('全部最小二乘解', '沿解直线走向垂足　·　当前长度 ' + f(Math.hypot(...q)));
          break;
        }
        if (has(248, 249, 250)) {
          out = '';
          axes(70, 125, 54);
          x = [3, 1.7];
          vec(O, x, B);
          seg([0, 0], [6, 0], G, 3);
          seg(x, [3, -1.7], R, 2, dash);
          vec(O, [3, 1.7 - 3.4 * t], R);
          mark([3, 0], G);
          info('沿法线翻到对面', '从原向量减去 ' + f(2 * t) + ' 倍法向投影。', false);
          break;
        }
        if (!note) {
          k = 1 + 2 * t;
          note = '试取横坐标 ' + f(k) + '　·　误差长度 ' + f(Math.hypot(3 - k, 2));
        }
        let q = mul(u, k);
        seg(mul(u, -8), mul(u, 10), G, 2);
        vec(O, x, B);
        tag(x, 'x', B);
        vec(O, q, G);
        vec(q, x, R);
        mark(q, G);
        tag(q, 'P', G, -11, 16);
        info(
          has(144) ? '误差椭圆与直线相切' : has(140, 127) ? '沿指定方向投影' : '移动直线上的候选点',
          note || '候选点 (' + q.map(f).join(', ') + ')　·　误差长度 ' + f(Math.hypot(...add(x, q, -1))),
          real,
        );
        break;
      }
      case 'area': {
        let a = id === 111 ? 2 : id === 118 ? 1 : 2.5,
          x = has(112, 113, 115, 131, 132) ? 0 : id === 111 ? 3 : id === 118 ? 1 : 1.3,
          h = id === 111 ? 4 : 2;
        axes(52, 208, id === 111 ? 44 : 78);
        if (id === 107) {
          out = '';
          axes(165, 157, 77);
          let q = scale([1.5, 1.5], mix(1, 1 / Math.sqrt(4.5), t));
          ellipse(O, 1, 1, G);
          vec(O, q);
          mark(q);
          info('单位化', '当前长度 ' + f(Math.hypot(...q)), false);
          break;
        }
        if (has(110, 238, 243)) {
          out = '';
          axes(205, 125, 48);
          let angle = id === 110 ? pi * t : pi * 0.6,
            w = id === 110 ? 0 : pi * t;
          ellipse(O, 2, 2, dim);
          vec(O, rot([2, 0], w));
          vec(O, rot([2, 0], w + angle), G);
          trace((q) => rot([0.53, 0], w + q * angle), R);
          info('夹角与内积', '夹角 ' + f((angle * 180) / pi) + '°　·　内积 ' + f(4 * cos(angle)), false);
          break;
        }
        let q = [x, h],
          v = [a * t, 0];
        shade([O, v, add(v, q), q], B);
        seg(q, add(q, v), B);
        seg(v, add(q, v), G);
        vec(O, q, G);
        vec(O, [a, 0]);
        seg([x, h], [x, 0], R, 2, dash);
        mark([x, 0]);
        tag([x, h / 2], '高 ' + h, R);
        tag([a * 0.46, 0], '底 ' + a, B, 0, 22);
        info(
          '底与垂直高度',
          '扫过面积 ' + f(a * t * h) + '　·　完整面积 ' + a * h + '　·　面积平方 ' + (a * h) ** 2,
          has(111, 118),
        );
        break;
      }
      case 'curve': {
        axes(210, 145, 76);
        let fn =
            id === 150
              ? (x) => 3 * x * x + 2 * x
              : id === 54
                ? (x) => x
                : id === 212
                  ? (x) => 2 * x * x + x + 1
                  : (x) => x * x,
          gn =
            id === 150
              ? (x) => 3 * x * x - 1
              : id === 54
                ? (x) => 1 - x
                : id === 147
                  ? (x) => x * x - 1 / 3
                  : has(174, 189, 196)
                    ? (x) => 2 * x
                    : (x) => fn(x);
        if (has(150, 212)) {
          out = '';
          axes(210, 181, 31);
        } else if (has(174, 189, 196)) {
          out = '';
          axes(210, 125, 48);
        } else if (id === 54) {
          out = '';
          axes(210, 157, 70);
        }
        for (let [fnc, c] of [
          [fn, B],
          [gn, G],
        ])
          trace(
            (v) => {
              let x = v * 4 - 2;
              return [x, fnc(x)];
            },
            c,
            2.4,
          );
        let x = 2 * t - 1,
          y = gn(x);
        seg([x, 0], [x, y], R, 1.7, dash);
        mark([x, y]);
        mark([x, fn(x)], B, 3);
        info(
          '沿横轴读函数值',
          (has(150, 147)
            ? '绿线为扣除投影后的余项'
            : id === 54
              ? '两条直线相加恒为 1'
              : has(174, 189, 196)
                ? '蓝线为平方函数，绿线为导数'
                : '橙点沿曲线移动') +
            '　·　横坐标 ' +
            f(x) +
            '　纵坐标 ' +
            f(y),
          has(147, 150, 54, 161, 212),
        );
        break;
      }
      case 'motion': {
        let angle = has(217, 244, 563, 594, 239, 240, 354, 356) ? ((t * pi) / 2) * (id === 594 ? -1 : 1) : 0;
        let a = [1, 0],
          b = [0, 1],
          real = false,
          desc = '观察两根基向量怎样带动整张网格。';
        if (has(217, 244, 563, 594, 239, 240, 354, 356)) {
          a = rot([id === 244 ? 2 : 1, 0], angle);
          b = rot([0, 1], angle);
          desc = '转角 ' + f((angle * 180) / pi) + '°　·　蓝色第一轴，绿色第二轴';
          real = has(217, 244, 563, 594);
        } else if (has(431, 432, 433, 434, 435, 436, 473, 357, 332, 374, 173, 192)) {
          let mat = {
            473: [
              [1, 0],
              [2, 2],
            ],
            357: [
              [1, 0],
              [1, 2],
            ],
            332: [
              [-2, 0],
              [0, 1],
            ],
            374: [
              [5, 0],
              [0, 0],
            ],
            433: [
              [2, 0],
              [0, 0],
            ],
            192: [
              [0, 1],
              [-1, 0],
            ],
          }[id] || [
            [2, 0],
            [0, 0.6],
          ];
          [a, b] = mat.map((v, i) => add(mul([a, b][i], 1 - t), v, t));
          real = has(473, 357);
          desc = has(332, 374)
            ? '以特征方向为坐标轴，观察最终伸缩。'
            : '虚线是单位圆，橙色曲线是当前变换下的像。';
        } else if (has(351, 344, 180)) {
          a = rot([1, 0], t * pi * 0.7);
          b = rot([0, 1], t * pi * 0.7);
        } else if (id === 162) {
          a = [1, 2 * t];
          b = [0, 1 - t];
          desc = '压向直线 y＝2x，原有纵坐标的信息消失。';
          real = true;
        } else {
          b = [has(151, 152, 159, 187, 184) ? t : 0, 1 - t];
          desc = '网格逐渐变扁，观察哪些不同的输入会重合。';
        }
        axes(210, 125, has(374) ? 21 : has(473) ? 33 : has(244, 162) ? 45 : id === 357 ? 37 : 48, false);
        for (let k = -4; k <= 4; k++) {
          let u = mul(a, k / 4),
            v = mul(b, k / 4);
          seg(add(u, b, -1), add(u, b), B, 1, css(0.4));
          seg(add(v, a, -1), add(v, a), G, 1, css(0.4));
        }
        ellipse(O, 1, 1, dim, 1.8, dash);
        trace((q) => add(mul(a, cos(2 * pi * q)), b, sin(2 * pi * q)), R, 2);
        vec(O, a);
        vec(O, b, G);
        info('变换前后的单位圆', desc, real);
        break;
      }
      case 'norm': {
        axes(210, 125, 96);
        let q = t * 2 * pi,
          v = [cos(q), sin(q)],
          one = (x) => abs(x[0]) + abs(x[1]),
          inf = (x) => Math.max(...x.map(abs));
        if (has(475, 477, 478, 479, 480)) {
          let w = id === 480 ? [2, 1] : [5, has(479) ? 2 : 1],
            x = has(477) ? rot(v, -pi / 4) : v,
            val = w[0] * x[0] ** 2 + w[1] * x[1] ** 2;
          ellipse(O, 1, 1, B);
          vec(O, v, G);
          mark(v);
          emit(rect(360, 219 - val * 38, 24, val * 38, R, 0.6), label(372, 205 - val * 38, f(val), R));
          info(
            '单位方向上的二次型',
            (id === 480 ? '约束平面内的坐标' : '方向') +
              ' (' +
              v.map(f).join(', ') +
              ')　·　当前值 ' +
              f(val),
            has(477, 480),
          );
          break;
        }
        if (has(96, 99, 101, 102, 105, 106, 443, 450)) {
          let g =
            id === 105
              ? (v) => (v[0] - v[1]) ** 2 + 3 * v[1] ** 2
              : id === 450
                ? (v) => (abs(v[0] + v[1]) + abs(2 * v[0] + v[1])) ** 2
                : (v) => v[0] ** 2 + 3 * v[1] ** 2;
          if (id === 450) {
            out = '';
            axes(210, 125, 51);
          }
          let xy = (a) => {
            let w = [cos(a), sin(a)];
            return mul(w, 1 / sqrt(g(w)));
          };
          ellipse(O, 1, 1, dim, 1.6, dash);
          trace((k) => xy(k * 2 * pi), G);
          vec(O, xy(q));
          mark(xy(q));
          info(
            '各方向上的单位长度',
            id === 450 ? '取 a＝2，比较不同方向到边界的距离。' : '虚线为欧氏单位圆，绿线为加权单位边界。',
            id === 105,
          );
          break;
        }
        if (id === 448) {
          out = '';
          axes(179, 149, 61);
          mark([2, 0], B);
          mark([1.2, 1.2], G);
          tag([2, 0], 's₁', B);
          tag([1.2, 1.2], 's₂', G);
          let radius = [2, 1.2 * sqrt(2), 1.2][stage] * (0.2 + 0.8 * clamp((3 * t - stage) * 1.6)),
            norm = [one, (x) => Math.hypot(...x), inf][stage];
          trace((k) => {
            let x = rot([1, 0], k * 2 * pi);
            return mul(x, radius / norm(x));
          }, R);
          info(
            '最近邻与距离',
            ['一范数', '二范数', '无穷范数'][stage] + '　·　橙色边界半径 ' + f(radius) + '　·　看先碰到谁',
          );
          break;
        }
        ellipse(O, 1, 1, G);
        for (let [norm, c] of [
          [one, B],
          [inf, V],
        ]) {
          trace((k) => {
            let v = rot([1, 0], k * 2 * pi);
            return mul(v, 1 / norm(v));
          }, c);
          mark(mul(v, 1 / norm(v)), c, 4);
        }
        vec(O, v, R);
        info(
          '同一射线上的三种边界',
          '单位圆上的点　·　一范数 ' + f(one(v)) + '　·　二范数 1　·　无穷范数 ' + f(inf(v)),
          id === 444,
        );
        break;
      }
      case 'disc': {
        let s = 1 + (id === 514 ? 1 : 3) * t,
          h = id === 509 ? (t < 0.5 ? 1 + 2 * t : 3.5 - 3 * t) : 1,
          ds = {
            494: [
              [1, 0, 0.13],
              [0, 1, 0.15],
              [0.5, 0, 0.03],
            ],
            496: [
              [2, 0, 3],
              [3, 0, 3],
              [10, 0, 2],
              [0, 6, 2],
            ],
            503: [
              [2, 0, 0.75],
              [4, 0, 0.75],
              [6, 0, 0.75],
              [8, 0, 0.75],
            ],
            505: [
              [2, 0, 1],
              [4, 0, 0.75],
              [6, 0, 0.75],
              [8, 0, 0.75],
            ],
            497: [
              [0, 0, 0.4],
              [1, 0, 0.9],
            ],
            499: [
              [2, 0, 0.8],
              [4, 0, 1],
            ],
            500: [
              [2, 0, 1],
              [4, 0, 1],
            ],
            501: [
              [1, 0, 0.6],
              [4, 0, 1],
              [8, 0, 1],
            ],
            502: [
              [1, 0, 0.6],
              [4, 0, 1],
              [8, 0, 1],
            ],
            504: [
              [9, 0, 4],
              [8, 0, 2],
              [4, 0, 1],
              [1, 0, 1],
            ],
            506: [
              [2, 0, 0.75],
              [4, 0, 0.75],
              [6, 0, 0.75],
              [8, 0, 0.75],
            ],
            507: [
              [-4, 0, 1],
              [1, 0, 0.5],
              [5, 0, 1],
            ],
            509: [
              [9, 0, 2 * h],
              [0, 1, 1 + 1 / h],
              [3, 0, 1 + 1 / h],
            ],
            510: [
              [0, 0, s],
              [0, 0, 1 / s],
            ],
            513: [
              [0, 0, 4 / s],
              [3, 0, s / 4],
            ],
            514: [
              [0, 0, 6 / s],
              [6, 0, s],
            ],
          }[id] || [
            [1, 0, 1.3 / s],
            [4, 0, 0.4 * s],
            [8, 0, 1],
          ];
        const moving = id >= 508,
          fac = moving ? 1 : clamp(t * 1.6),
          [x, y, u] = {
            494: [125, 205, 160],
            496: [75, 176, 14],
            497: [114, 125, 104],
            504: [39, 125, 26],
            503: [41, 125, 38],
            505: [41, 125, 38],
            506: [41, 125, 38],
            507: [190, 125, 31],
            509: [73, 125, 24],
            510: [210, 125, 28],
            513: [169, 125, 29],
            514: [125, 125, 18],
          }[id] || [43, 125, 38];
        axes(x, y, u);
        ds.forEach(([a, b, r], j) => {
          let c = colors[j];
          emit(dot(p([a, b]), r * u * fac, c, css(0.1)));
          ellipse([a, b], r * fac, r * fac, c);
          mark([a, b], c, 3.6);
          tag([a, b], 'D' + (j + 1), c, 5, j % 2 ? 18 : -8);
        });
        if (id === 497 && t > 0.62) for (let sign of [-1, 1]) mark([0.5, sign * sqrt(0.11)], R);
        info(
          '复平面上的闭圆盘',
          (id === 509 ? 't＝' + f(h) : moving ? '缩放 ' + f(s) : '绘制 ' + Math.round(fac * 100) + '%') +
            '　·　半径 ' +
            ds.map((d) => f(d[2] * fac)).join(' / '),
          has(494, 496, 497, 504, 507, 509, 510, 513, 514),
        );
        break;
      }
      case 'power': {
        if (id <= 237) {
          axes(210, 125, 92);
          let k = Math.min(5, Math.floor(t * 6)),
            x = id === 233 ? [1, 0] : [1, 1],
            mu = 1;
          for (let j = 0; j <= k; j++) {
            if (j) {
              let [a, b] = x,
                y = id === 233 ? [a + 2 * b, 3 * a + 4 * b] : has(237, 234) ? [-4 * a, 2 * b] : [3 * a, b];
              mu = Math.max(...y.map(abs));
              x = mul(y, 1 / mu);
            }
            vec(O, x, j === k ? B : dim);
            mark(x, j === k ? R : G, 3);
          }
          info(
            '幂法的方向轨迹',
            '第 ' + k + ' 轮　·　归一化后 (' + x.map(f).join(', ') + ')' + (k ? '　·　除数 ' + f(mu) : ''),
            has(233, 236, 237),
          );
          break;
        }
        if (id === 599) {
          axes(35, 217, 44);
          const q = 1.1 * t;
          for (let [fn, c] of [
            [(v) => (2 + v) * Math.exp(-v), B],
            [(v) => (Math.exp(2 * v) - 1) / 2, R],
          ]) {
            const xy = (v) => [v * 6, fn(v)];
            trace((s) => xy(s * q), c);
            mark(xy(q), c);
            tag(xy(q), f(fn(q)), c, 8, -5);
          }
          info('两个独立分量', '时间 ' + f(q) + '　·　蓝色为第一分量，橙色为第二分量');
          break;
        }
        let n = has(552, 554, 550) ? 9 : 12,
          k = Math.floor(t * n),
          val = (j) =>
            id === 492
              ? 20 * j * 0.5 ** (j - 1)
              : id === 530
                ? 4 * (1 - 0.5 ** j)
                : id === 529
                  ? (1 - (-0.65) ** j) / 1.65
                  : has(550, 552, 554)
                    ? 2 * 0.5 ** (j + 1)
                    : id === 596
                      ? j
                      : 0.72 ** j,
          top = Math.max(...sample(n, (s) => val(Math.round(s * n))));
        let xy = (j) => [35 + (340 * j) / n, 209 - (155 * val(j)) / top];
        emit(line([24, 209], [400, 209], dim));
        for (let j = 0; j <= k; j++) {
          let [x, y] = xy(j);
          if (j) emit(line(xy(j - 1), xy(j), B, 2));
          emit(dot([x, y], 4, j === k ? R : G), label(x, 230, j, ink, 13));
        }
        info(
          '按次数观察变化',
          'k＝' +
            k +
            '　·　' +
            (has(492, 530)
              ? '右上角'
              : has(550, 552, 554)
                ? '保留到 k 次的尾和上界'
                : id === 529
                  ? 'a＝−0.65 时右上角'
                  : id === 596
                    ? '单位根二阶块的上方元素'
                    : '示例 0.72ᵏ') +
            ' ＝ ' +
            f(val(k)),
          has(492, 530, 554),
        );
        break;
      }
      case 'chain': {
        if (
          id === 422 ||
          id === 420 ||
          id === 421 ||
          id === 225 ||
          id === 418 ||
          id === 415 ||
          id === 230 ||
          id === 411
        ) {
          let sizes =
            id === 418
              ? [3, 1]
              : id === 230
                ? t < 0.5
                  ? [1, 1]
                  : [2]
                : id === 411
                  ? t < 0.5
                    ? [3, 1]
                    : [2, 2]
                  : has(422, 420)
                    ? [4, 3, 1]
                    : id === 421
                      ? t < 0.5
                        ? [2, 2]
                        : [2, 1, 1]
                      : id === 225
                        ? [[1, 1, 1], [2, 1], [3]][stage]
                        : [3, 2, 1];
          let levels = Math.max(...sizes),
            k = has(225, 230) ? 1 : id === 411 ? 2 : Math.min(levels, Math.floor(t * (levels + 1))),
            total = 0;
          sizes.forEach((n, i) => {
            let x = 93 + i * 104;
            emit(label(x, 233, '链 ' + (i + 1), colors[i]));
            for (let j = 1; j <= n; j++) {
              if (j <= k) total++;
              emit(
                rect(x - 41, 207 - 45 * j, 82, 39, j <= k ? colors[i] : dim, j <= k ? 0.22 : 0.28),
                label(x, 233 - 45 * j, j <= k ? '进入核' : '·', j <= k ? colors[i] : ink, 14),
              );
            }
          });
          let added = sizes.filter((s) => s >= k && k > 0).length;
          info(
            '链长与核维数',
            'k＝' + k + '　·　新增 ' + added + ' 格　·　核维数 ' + total + '　·　每列是一条链',
            has(422, 225, 421, 418, 230, 411),
          );
          break;
        }
        let n = has(35, 231, 429, 548, 549, 574) ? 2 : 3,
          step = Math.min(n, Math.floor((n + 1) * t)),
          series = has(571, 573, 574, 577, 578, 586, 587, 322),
          value = (i, j) => {
            let d = j - i;
            if (!series) return d === step ? (id === 429 && d === 1 ? 3 : 1) : 0;
            if (d < 0 || d > step) return 0;
            if (id === 587) return ['½', '−¼', '⅛'][d];
            if (id === 322) return [1, -1, 1][d];
            if (id === 578) return [1, 0, '−½'][d];
            if (has(577, 586)) return [1, 't', 't²/2'][d];
            if (id === 574) return ['cos(2t)', '−t sin(2t)'][d];
            return ['f(λ)', 'f′(λ)', 'f″(λ)/2'][d];
          };
        let mat = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => value(i, j)));
        cells(mat, 67, 49, 286, 154, (r, j) => (mat[r][j] !== 0 ? (j - r === step ? R : B) : false));
        emit(
          label(
            210,
            30,
            series
              ? has(577, 586)
                ? '已提出 e²ᵗ　·　逐阶相加'
                : id === 578
                  ? 'cos J 只留下偶数次'
                  : '逐条填入超对角线'
              : step === 0
                ? 'N⁰ ＝ I'
                : step === n
                  ? 'N 的 ' + n + ' 次幂归零'
                  : 'N 的 ' + step + ' 次幂',
            B,
            17,
          ),
        );
        info(
          '幂零部分的移位',
          step === n
            ? '再乘一次越过右边界，高阶项全部消失。'
            : '第 ' + step + ' 次幂　·　向右移动 ' + step + ' 格。',
          has(35, 322, 429, 548, 574, 577, 578, 586, 587),
        );
        break;
      }
      case 'spectrum': {
        let [roots, values, expr] = has(331, 340, 362)
          ? [[1, 4], [1, '4¹⁰⁰'], 'z¹⁰⁰']
          : has(572, 585)
            ? [['1', '1 处导数', '2'], ['sin 1', 'cos 1', 'sin 2'], '匹配 sin z']
            : has(575, 589)
              ? [['1', '1 处导数', '2'], ['e', 'e', 'e²'], '匹配 exp z']
              : {
                  343: [['1', '−1'], ['3 维', '4 维'], '给定迹 −1 与总维数 7'],
                  368: [['−1', 0, 2], [0, 1, 0], '选取零特征空间'],
                  570: t < 0.5 ? [[1, '−1'], [1, '−1'], 'sin(πz/2)'] : [[1, '−1'], [0, 0], 'cos(πz/2)'],
                  360: [[1, 1, -2], [1, 1, 0], '选取根一的投影'],
                  366: [[5, 0, 0], ['5ᵏ', 0, 0], 'zᵏ　(k ≥ 1)'],
                  566: [[1, 2], ['sin 1', 'sin 2'], 'sin z'],
                  592: [['0', '0 处一阶', '0 处二阶', '1'], ['½', '¼', '¼', '1'], '匹配 1/(2−z)'],
                  170: [['A⁰', 'A¹', 'A²'], ['I', 'A', '−I−A'], '每三次幂循环一次'],
                  488: [[1, '2i'], [1, 2], '取复数的模'],
                  526: [['λ₁', 'λ₂'], ['cλ₁', 'cλ₂'], '乘以参数 c'],
                  223: [['−1', 2, 2], [4, 4, 4], 'z² − z ＋ 2'],
                  317: [[1, 1, '−2'], [3, 3, 0], 'z² ＋ 2z'],
                  318:
                    t < 0.5
                      ? [[1, 1, 'i', '−i'], [3, 3, 1, 1], 'z² ＋ 2']
                      : [[1, 1, 'i', '−i'], [2, 2, 0, 0], 'z² ＋ 1'],
                  324: [[1, 3], [1, 27], 'z³'],
                  329: [[3, 3, -6], [0, 0, 0], '(z−3)(z＋6)'],
                  367: [[2, 3], ['2ᵏ', '3ᵏ'], 'zᵏ'],
                  363: [[5, 0, 0], ['5ᵏ', 0, 0], 'zᵏ　(k ≥ 1)'],
                  559: [['π', '−π', 0, 0], [-1, -1, 1, 1], 'cos z'],
                  569: [[4, 2], ['e⁴ᵗ', 'e²ᵗ'], 'exp(tz)'],
                  591: [[1, 2], ['eᵗ', 'e²ᵗ'], 'exp(tz)　·　根一还要匹配导数'],
                  598: [[0, 5], [1, 'e⁵ᵗ'], 'exp(tz)'],
                }[id] || [[1, 2, 3], [1, 4, 9], 'z²'];
        let v = has(318, 570) ? (t < 0.5 ? t * 2 : 2 * t - 1) : t;
        emit(label(210, 29, expr, V, 20));
        roots.forEach((a, i) => {
          let x = 210 + (i - (roots.length - 1) / 2) * 94,
            d = clamp(v * roots.length - i);
          emit(
            rect(x - 37, 48, 74, 39, B, 0.11),
            label(x, 74, a, B, 18),
            arrow([x, 94], [x, 94 + d * 64], G, 2, 8),
            rect(x - 37, 167, 74, 39, G, 0.12),
            label(x, 194, d > 0.78 ? values[i] : '·', values[i] === 0 ? R : G, 19),
          );
        });
        info(
          id === 170 ? '按三次循环' : id === 343 ? '正负特征方向' : '在谱点逐一代入',
          id === 343
            ? '维数之和为七，维数之差等于迹。'
            : id === 170
              ? '用 A³＝I 把指数按三取余。'
              : has(572, 585, 575, 589, 592)
                ? '重复节点要匹配导数，填入泰勒系数时还要除以阶乘。'
                : id === 318
                  ? t < 0.5
                    ? '第一问　·　四个输出相乘。'
                    : '第二问　·　两个零根，秩还要用核和子式确认。'
                  : '上行是谱点，下行是函数值。非对角项还需另查。',
          has(
            170,
            223,
            317,
            318,
            324,
            329,
            331,
            340,
            343,
            360,
            362,
            363,
            366,
            368,
            559,
            566,
            569,
            570,
            572,
            575,
            585,
            589,
            591,
            592,
            598,
            488,
            526,
          ),
        );
        break;
      }
      default:
        throw new Error('Unknown scene ' + mode);
    }
    return { drawing: svg(out, 420, 250, 'ff-canvas', name + '。' + caption), name, caption, exact };
  };
};
