'use strict';
// A deterministic frame function keeps playback, scrubbing and replay in sync.
window.createMatrixBoard = function ({
  LabDefs,
  labDefaults,
  plot,
  artLab,
  labBox,
  labTable,
  add,
  mul,
  arrow,
  line,
  txt,
  dot,
  poly,
  plane,
  range,
  sample,
  dash,
  dim,
  ink,
  blue,
  aqua,
  orange,
  lilac,
  quiet,
  round,
  turn,
  trig,
  deg,
  textAt,
}) {
  const O = [0, 0],
    pi = Math.PI,
    lerp = (a, b, t) => a + (b - a) * t,
    cap = (t) => Math.max(0, Math.min(1, t));
  const legend = (...items) =>
    items.map((item, i) => [[blue, aqua, orange, lilac][i], item]).filter(([, t]) => t);
  const label = (x, y, t, c = ink, s = 16) => txt([x, y], t, c, s, 'middle', 'font-weight="600"');
  const group = (s, v) => `<g opacity="${cap(v)}">${s}</g>`;
  const box = (x, y, w, t, c = blue) => labBox(x, y, w, 39, t, c, false, 17);
  const grid = (g, fn, c = blue, n = 3) =>
    group(
      range(2 * n + 1, (i) =>
        [false, true]
          .map((swap) =>
            g.join(
              sample(32, (t) => fn(...(swap ? [i - n, 2 * n * t - n] : [2 * n * t - n, i - n]))),
              c,
              1.1,
            ),
          )
          .join(''),
      ),
      0.34,
    );
  const square = (g, f, c) =>
    poly(
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ].map((p) => g.to(f(...p))),
      c,
      2,
      c,
      'fill-opacity=".12"',
    );
  const dashLine = (g, a, b, c = quiet) => g.segment(a, b, c, 1.7, dash);
  const coord = (v) => '(' + v.map((x) => round(x, 2)).join(', ') + ')';
  const ball = (g, v, c, r = 5) => g.point(v, c, r);
  const circle = (g, c = quiet) => g.loop(trig, c, 1.7, 'none', dash);
  const vec = (g, x, c, start = O) => g.vec(x, c, '', start, [0, 0], 3.2);
  const custom = (s, read, keys) => ({ drawing: artLab(s, read), read, legend: keys });
  const graph = (g, s, read, keys) => custom(g.grid + s, read, keys);
  function frame(id, j, t) {
    const seq = (...a) => lerp(a[j], a[j + 1], t),
      pick = (...a) => a[j],
      integer = (...a) => Math.round(seq(...a));
    const lab = (key, v, read) => {
      const d = LabDefs[key],
        r = d.render({ ...labDefaults(d), ...v });
      return { drawing: r.drawing, legend: r.legend, read };
    };
    const g = plot(3.1, [224, 182], ['209', '211', '320'].includes(id) ? 62 : 43),
      V = (p, c = blue, a = O) => vec(g, p, c, a),
      point = (p, c) => ball(g, p, c),
      tag = (p, s, c, dx = 0, dy = -13) => textAt(add(g.to(p), [dx, dy]), s, c, 17);
    const end = (s, read, ...keys) => graph(g, s, read, legend(...keys));
    switch (id) {
      case '001': {
        const i = +(j === 2),
          k = +(j > 0),
          a = [
            [1, -2, 3],
            [0, 2, -1],
          ][i],
          b = [
            [1, 4, 2],
            [3, -1, 1],
          ][k];
        const n = Math.min(3, Math.floor(t * 3.8)),
          r = lab(
            'entry',
            { i, j: k },
            '第 ' + (i + 1) + ' 行 × 第 ' + (k + 1) + ' 列　·　已累加 ' + n + ' / 3 项',
          );
        const mask = range(3, (h) =>
          h < n ? '' : `<rect x="${25 + 108 * h}" y="245" width="88" height="50" fill="var(--paper)"/>`,
        );
        r.drawing = r.drawing.replace(
          '</svg>',
          mask +
            box(
              428,
              270,
              85,
              a.reduce((s, x, h) => (h < n ? s + x * b[h] : s), 0),
              lilac,
            ).replace(/^/, '<rect x="384" y="245" width="90" height="50" fill="var(--paper)"/>') +
            '</svg>',
        );
        return r;
      }
      case '002': {
        let k = seq(0, 1, 0, -0.55);
        return lab('shear', { k }, '剪切量 k = ' + round(k, 2) + '　·　体积 = 1');
      }
      case '003': {
        let a = +round(seq(3, 2, 1, 1), 2),
          b = +round(seq(3, 3, 3, 2), 2),
          y = a === 1 ? 0 : (b - 2) / (a - 1),
          p = [2 - y, y];
        return end(
          g.segment([-9, 11], [9, -7], blue, 3) +
            g.segment([-9, (b + 9) / a], [9, (b - 9) / a], aqua, 3, dash) +
            (a > 1 && y < 3.8 ? point(p, orange) + tag(p, coord(p), orange, 36, -16) : ''),
          'a = ' +
            round(a, 2) +
            '　b₂ = ' +
            round(b, 2) +
            '　·　' +
            (a > 1 ? '唯一解' : b > 2 ? '无解' : '无穷多解'),
          'x + y = 2',
          'x + ay = b₂',
          '交点',
        );
      }
      case '101': {
        let z = pick(2 + t, 2 * (1 - t), 2 - 4 * t),
          x = 218 + 67 * z,
          s = '';
        for (const [y, c, name] of [
          [101, blue, '普通坐标  z'],
          [230, aqua, '正数  u = 2 的 z 次方'],
        ]) {
          s +=
            label(250, y - 55, name, c, 18) +
            arrow([22, y], [481, y], quiet, 1.3) +
            range(6, (i) => {
              let u = 84 + 67 * i;
              return (
                line([u, y - 6], [u, y + 6], quiet, 1.5) +
                label(
                  u,
                  y + 29,
                  y === 101 ? i - 2 : ['¼', '½', '1', '2', '4', '8'][i],
                  i === 2 ? orange : ink,
                )
              );
            });
        }
        s +=
          line([218, 75], [218, 248], orange, 2, dash) +
          line([x, 101], [x, 230], lilac, 2, dash) +
          dot([x, 101], 7, blue) +
          dot([x, 230], 7, aqua);
        return custom(
          s,
          'z = ' + round(z, 2) + '　·　u ≈ ' + round(2 ** z, 3),
          legend('加法坐标', '乘法下的正数', '零向量位置'),
        );
      }
      case '102': {
        let a = seq(-2, 1.5, 1.5, 1.5),
          b = seq(0, 0, 2, 2),
          v = trig(deg(seq(60, 60, 60, 0))),
          p = [a, 0],
          q = add(p, v, b);
        return end(
          group(
            grid(g, (x, y) => add([x, 0], v, y), aqua, 5),
            j ? 1 : 0,
          ) +
            g.segment([-8, 0], [8, 0], blue, 1.8, dash) +
            V(p) +
            V(mul(v, b), aqua, p) +
            point(q, lilac) +
            tag(q, 'au + bv', lilac),
          'a = ' + round(a, 2) + '　b = ' + round(b, 2) + '　·　终点 ' + coord(q),
          'au',
          'bv',
          null,
          '线性组合',
        );
      }
      case '103': {
        const h = seq(1, 1, 1, 0),
          u = [-1, h],
          v = [2, h],
          a = seq(1, 1, 0, -1),
          b = seq(0, 1, 0, 1),
          p = mul(u, a),
          q = add(p, v, b);
        return end(
          g.segment([-8, h], [8, h], blue, 3) +
            point(u, blue) +
            point(v, blue) +
            tag(u, 'u', blue) +
            tag(v, 'v', blue) +
            V(p, aqua) +
            V(mul(v, b), aqua, p) +
            point(q, orange),
          '直线 y = ' + round(h, 2) + '　·　组合的高度 ' + round(q[1], 2),
          '集合中的点',
          '线性组合的两步',
          '结果',
        );
      }
      case '104': {
        const p = j === 0 ? [2 * (1 - t), 0] : [2, j === 1 ? t : 1],
          u = [p[0], 0];
        return end(
          (j === 2 ? group(plane(g.to([-6, -4]), [516, 0], [0, -344], lilac, 24, 0.7), t) : '') +
            g.segment([-8, 0], [8, 0], blue, 3) +
            g.segment([0, -6], [0, 6], aqua, 3) +
            (j ? V([2, 0], blue) + V([0, p[1]], aqua, u) + dashLine(g, [0, 1], p, aqua) : '') +
            point(p, lilac) +
            tag(p, coord(p), lilac, 34, -14),
          pick('交集只含原点', '两轴的并集不封闭', '和空间张成整个平面'),
          'U',
          'W',
          null,
          '观察点',
        );
      }
      case '105': {
        let p = [pick(2, 0, 2), pick(2, 2 - 4 * t, -2 + 4 * t)],
          q = [p[0], j ? 0 : 2 * (1 - t)];
        return end(
          (j
            ? g.segment([p[0], -5], [p[0], 5], blue, 2, dash)
            : grid(g, (x, y) => [x, y * (1 - t)], blue, 5)) +
            g.segment([-8, 0], [8, 0], aqua, 3) +
            dashLine(g, p, q, orange) +
            V(p, blue) +
            point(q, aqua),
          '输入 ' + coord(p) + '　·　' + (j === 0 && t < 1 ? '压缩中' : '输出 ' + coord(q)),
          '输入',
          '像空间',
          '被消掉的分量',
        );
      }
      case '106': {
        let h = j === 2 ? 1 - t : 1,
          w = [2, h],
          p = mul(w, j === 1 ? 1 - t : 1),
          y = j === 0 ? t : h;
        return end(
          V([2, 0]) +
            V([0, y], aqua, [2, 0]) +
            group(V(w, lilac), j ? 1 : t) +
            (j === 1 ? V(mul(w, -t), orange, w) + point(p, orange) : '') +
            tag(w, 'w', lilac),
          'v = ' + coord([0, h]) + '　·　秩 = ' + (h === 0 ? 1 : 2),
          '2u',
          'v',
          '−w',
          'w',
        );
      }
      case '107':
      case '111': {
        let basis = id === '107',
          a = basis ? seq(0, 0, 0.5, 1) : seq(-0.5, 0.5, -0.6, -0.6),
          p = [2, 2],
          u = [2 - 2 * a, 0],
          v = [a, 1];
        let s = basis
          ? grid(g, (x, y) => [x + a * y, y], aqua, 6)
          : g.segment(mul(v, -6), mul(v, 6), orange, 2, dash) + g.segment([-8, 0], [8, 0], aqua, 2);
        const k = basis && !j ? t : 1;
        s +=
          V(mul(u, cap(k * 2)), aqua) +
          V(mul(v, 2 * cap(2 * k - 1)), orange, u) +
          dashLine(g, [0, 0], p, blue) +
          point(p, blue) +
          tag(p, 'x = (2, 2)', blue, 15, -15) +
          point(u, aqua);
        if (!basis && j === 2) s += V(add(p, mul(v, -2 * t)), lilac);
        return end(
          s,
          'a = ' + round(a, 2) + '　·　' + (basis ? '新坐标 ' : '横轴分量 ') + coord([u[0], basis ? 2 : 0]),
          '固定终点',
          '横向分量',
          '第二分量',
          basis ? null : '投影过程',
        );
      }
      case '108': {
        let angle = seq(0, 90, 90, 0),
          o = [250, 155],
          u = [153, 39],
          v = [-71, 59],
          w = add(mul(v, Math.cos(deg(angle))), [0, -104], Math.sin(deg(angle)));
        function patch(b, c) {
          let a = add(add(o, u, -1), b, -1);
          return (
            poly([a, add(a, u, 2), add(add(a, u, 2), b, 2), add(a, b, 2)], c, 1.6, c, 'fill-opacity=".14"') +
            plane(a, mul(u, 2), mul(b, 2), c, 10, 0.38)
          );
        }
        let s = patch(v, blue) + patch(w, aqua) + line(add(o, u, -1), add(o, u), orange, 3) + dot(o, 4, ink);
        for (const [d, c, name, off] of [
          [u, orange, 'e₁', [18, 5]],
          [v, blue, 'e₂', [-13, 17]],
          [w, aqua, angle === 90 ? 'e₃' : 'v', [14, -9]],
        ])
          s += group(
            arrow(o, add(o, d), c, 3, 10) + label(...add(add(o, d), off), name, c, 18),
            j === 1 && d !== u ? 0.25 + 0.75 * t : 1,
          );
        return custom(
          s,
          '夹角 ' + round(angle, 1) + '°　·　交 ' + (angle ? 1 : 2) + ' 维　·　和 ' + (angle ? 3 : 2) + ' 维',
          legend('平面 U', '平面 W', '公共轴'),
        );
      }
      case '109': {
        let h = seq(0.5, 1, 4, 0.25);
        return lab(
          'metric',
          { h },
          'h = ' + round(h, 2) + '　·　夹角 ' + round((Math.acos((1 - h) / (1 + h)) * 180) / pi, 1) + '°',
        );
      }
      case '110':
      case '402': {
        let ang = id === '110' ? seq(44, 44, 90, 180) : seq(0, 45, 90, 45),
          r = id === '110' ? seq(1.55, 1, 1, 1) : j === 2 ? 1 - t : 1,
          p = mul(trig(deg(ang)), r),
          h = [p[0], 0],
          z = plot(1.55, [250, 166], 85),
          m = Math.max(...p.map(Math.abs));
        let s =
          circle(z, blue) +
          vec(z, p, blue) +
          vec(z, h, orange) +
          dashLine(z, h, p, orange) +
          ball(z, p, blue);
        if (id === '402')
          s += z.join(
            [
              [-m, -m],
              [m, -m],
              [m, m],
              [-m, m],
              [-m, -m],
            ],
            aqua,
            2,
          );
        else s += vec(z, [1, 0], aqua) + vec(z, h, orange);
        return graph(
          z,
          s,
          id === '110'
            ? '夹角 ' + round(ang, 1) + '°　·　水平投影 ' + round(p[0], 2)
            : '二范数 ' + round(r, 3) + '　·　无穷范数 ' + round(m, 3),
          legend('向量与单位圆', id === '110' ? '参考方向' : '等无穷范数边界', '横向分量'),
        );
      }
      case '112':
      case '204': {
        const four = id === '112',
          h = seq(1, 0, 0, 1),
          a = four ? seq(1, 1, -1, -1) : seq(0.5, 0.5, 1.5, 1.5),
          b = four ? seq(0, 1, 1, 1) : 1 - a;
        const u = [120, 161],
          v = [380, 161],
          left = ([x, y]) => add(u, [x * 44, -y * 44]),
          right = ([x, y]) => add(v, [x * 44, -y * 44]);
        const f = four ? (x, y) => [x, x] : (x, y) => [x + y, x + (1 + h) * y];
        let p = left([a, b]),
          q = right(f(a, b)),
          s =
            label(120, 34, '输入空间', blue, 18) +
            label(380, 34, '输出空间', aqua, 18) +
            arrow([230, 161], [267, 161], quiet, 2, 8) +
            label(249, 146, 'A');
        for (let map of [left, right])
          s +=
            plane(map([-2, -2]), [176, 0], [0, -176], dim, 8, 0.9, 1) +
            line(map([-2.2, 0]), map([2.2, 0]), quiet) +
            line(map([0, -2.2]), map([0, 2.2]), quiet);
        if (four) {
          s +=
            line(left([0, -2]), left([0, 2]), orange, 2.2, dash) +
            line(left([-2, 0]), left([2, 0]), blue, 2.4) +
            line(right([-2, 2]), right([2, -2]), orange, 2.2, dash) +
            line(right([-2, -2]), right([2, 2]), aqua, 2.7);
          if (j === 2) {
            const z = right([-1 + t, -1 - t]);
            s += arrow(q, z, orange, 3, 8) + dot(z, 5, orange) + label(z[0] + 15, z[1], 'b', orange);
          }
        } else
          s +=
            line(left([-1, 2]), left([2, -1]), orange, 2, dash) +
            plane(right(f(-0.7, -0.7)), [61.6, -61.6], [61.6, -61.6 * (1 + h)], aqua, 8, 0.62, 1.4);
        return custom(
          s +
            arrow(u, p, blue, 3, 10) +
            arrow(v, q, aqua, 3, 10) +
            dot(p, 5, blue) +
            dot(q, 5, aqua) +
            label(120, 291, 'x = ' + coord([a, b]), blue) +
            label(380, 291, 'Ax = ' + coord(f(a, b)), aqua),
          four
            ? pick('竖直分量进入核', '像落在 y = x 上', '橙色偏差无法消去')
            : '行差 h = ' + round(h, 2) + '　·　秩 ' + (h ? 2 : 1) + '　·　零度 ' + (h ? 0 : 1),
          legend('输入', '输出', four ? '正交补方向' : '输入之和为 1'),
        );
      }
      case '113': {
        const z = plot(3, [135, 234], 69),
          a = seq(-1, 0.6, 4, 2),
          w = [a, 0],
          x = [2, 2],
          p = [2, 0],
          d = Math.hypot(a - 2, 2);
        const s =
          poly([x, p, w].map(z.to), orange, 1, orange, 'fill-opacity=".09"') +
          z.segment([-4, 0], [8, 0], aqua, 3) +
          dashLine(z, x, p, quiet) +
          z.join(
            [
              [2, 0.19],
              [2.19, 0.19],
              [2.19, 0],
            ],
            quiet,
            1.7,
          ) +
          z.segment(w, x, orange, 3.2) +
          ball(z, x, blue, 6) +
          ball(z, p, quiet, 4) +
          ball(z, w, aqua, 6) +
          textAt(add(z.to(x), [0, -18]), 'x = (2, 2)', blue, 18) +
          textAt(add(z.to(w), [0, 38]), Math.abs(a - 2) < 0.08 ? 'w = p' : 'w', aqua, 18) +
          textAt(add(z.to([(2 + a) / 2, 1]), [a < 2 ? -46 : 46, 0]), 'd ≈ ' + round(d, 2), orange, 17);
        return graph(
          z,
          s,
          's = ' + round(a, 2) + '　·　距离平方 = 4 + ' + round((a - 2) ** 2, 2),
          legend('目标点 x', '候选点 w', '误差长度 d'),
        );
      }
      case '114': {
        let a = seq(2, 1, 1, 1),
          b = seq(1, 1, 0, 0),
          c = seq(2, 2, 2, 1),
          s =
            V([2, 0]) +
            V([a, 0], aqua) +
            dashLine(g, [1, 2], [1, 0]) +
            dashLine(g, [0, 2], [1, 2]) +
            V([b, c], j === 2 ? aqua : lilac) +
            tag([a, 0], 'q₁', aqua, 0, 35) +
            tag([b, c], pick('a₂', 'v₂', 'q₂'), j === 2 ? aqua : lilac);
        if (j === 1) s += V([b - 1, 0], orange, [1, 2]);
        return end(
          s,
          '第一列长度 ' + round(a, 2) + '　·　第二列 ' + coord([b, c]),
          '原第一列',
          '单位化',
          '扣除投影',
          '第二列',
        );
      }
      case '201': {
        let s = label(110, 40, '输入 X', blue, 18) + label(390, 40, '输出 Y', aqua, 18);
        for (let i = 0; i < 3; i++) {
          let y = 85 + 75 * i,
            dy = j === 1 && i === 1 ? -75 * t : 0,
            k = j ? 0.99 : cap(3 * t - i),
            c = i === 1 ? orange : blue;
          s +=
            arrow([135, y], [135 + 230 * k, y + dy * k], c, 2.4, 10) +
            dot([110, y], 21, 'var(--bsoft)') +
            label(110, y + 6, i + 1, blue) +
            dot([390, y], 21, 'var(--gsoft)') +
            label(390, y + 6, 'abc'[i], aqua);
          if (j === 2) s += dot([135 + 230 * t, y], 5, c);
        }
        if (j === 2)
          s += group(
            dot([390, 293], 20, 'var(--osoft)') +
              label(390, 299, 'd', orange) +
              label(270, 298, '没有原像', orange),
            t,
          );
        return custom(
          s,
          pick('查每个输出的原像', 'a 有两条来路时不再单射', '增加 d 后不再满射'),
          legend('输入', '输出', '追踪第二个输入'),
        );
      }
      case '202':
      case '309': {
        let k = id === '202' ? integer(1, 2, 3, 5) : integer(1, 2, 3, 4),
          r = lab('modpow', { k }, 'k = ' + k + '　·　系数 (' + (2 ** k - 1) + ', ' + (2 - 2 ** k) + ')');
        if (id === '309' && j === 2)
          return matrixSteps(
            t,
            ['由特征多项式开始', '移项并提取 A', '两边除以 2'],
            ['A² − 3A + 2I = 0', 'A (3I − A) = 2I', 'A⁻¹ = (3I − A) / 2'],
          );
        return r;
      }
      case '203':
      case '209':
      case '211':
      case '320': {
        let f,
          read,
          s = '',
          keys = legend('第一方向', '第二方向', '标记点');
        if (id === '203') {
          let h = seq(0, 1, 1, 1),
            k = j === 2 ? t : 0;
          f = (x, y) => [(1 + h) * x + h * y + k * y * y, y];
          read =
            j === 2
              ? '二次项系数 ' + round(k, 2) + '　·　检查 F(2e₂)'
              : '第一列 ' + coord(f(1, 0)) + '　第二列 ' + coord(f(0, 1));
        } else if (id === '209') {
          let h = seq(0, 0, 1.6, -1);
          f = (x, y) => [x + h * y, y];
          read = '剪切量 h = ' + round(h, 2) + '　·　特征空间 ' + (h ? 1 : 2) + ' 维';
        } else if (id === '211') {
          let a = deg(seq(0, 72, 0, 117));
          f = (x, y) => turn([x, j === 2 ? -y : y], a);
          read =
            j === 2
              ? '镜面与横轴夹角 ' + round((a * 90) / pi, 1) + '°　·　行列式 −1'
              : '转角 ' + round((a * 180) / pi, 1) + '°　·　行列式 1';
        } else {
          let a = deg(seq(0, -35, -35, -35)),
            b = deg(seq(0, 0, 0, 35)),
            m = seq(1, 1, 2, 2),
            n = seq(1, 1, 0.5, 0.5);
          f = (x, y) => {
            let [u, v] = turn([x, y], a);
            return turn([u * m, v * n], b);
          };
          read = pick(
            '转入右奇异基 ' + round((a * 180) / pi, 1) + '°',
            '轴向倍率 ' + round(m, 2) + ' 和 ' + round(n, 2),
            '输出旋转 ' + round((b * 180) / pi, 1) + '°',
          );
        }
        s = grid(g, f, aqua, 5) + square(g, f, blue);
        if (['211', '320'].includes(id))
          s +=
            circle(g) +
            g.loop((a) => f(...trig(a)), blue, 2.6, blue, 'fill-opacity=".08"') +
            point(f(...trig(0.4)), orange) +
            point(f(...trig(1.9)), orange);
        let u = f(1, 0),
          v = f(0, 1);
        s += V(u, blue) + V(v, aqua);
        if (id === '320' && j > 0) {
          const a = deg(seq(0, 0, 0, 35));
          s += V(turn([seq(1, 1, 2, 2), 0], a), lilac) + V(turn([0, seq(1, 1, 0.5, 0.5)], a), lilac);
          keys.push([lilac, '主轴']);
        }
        if (id === '203' && j === 1) s += V(mul(v, t), aqua, u) + V(mul(add(u, v), t), orange);
        if (id === '203' && j === 2) keys = legend('第一列方向', '第二列方向', 'F(2e₂)', '2F(e₂)');
        if (id === '203' && j === 2)
          s +=
            point(f(0, 2), orange) +
            point(mul(v, 2), lilac) +
            tag(f(0, 2), 'F(2e₂)', orange, -18, -17) +
            tag(mul(v, 2), '2F(e₂)', lilac, 15, 27);
        if (id === '209') s += V(f(...trig(j ? 1 : pi * t)), orange);
        return graph(g, s, read, keys);
      }
      case '205':
      case '207': {
        const a = id === '207' ? seq(0, 1, 1, 1) : seq(0, 1, 0, 1),
          b = id === '207' ? seq(0, 0, 1, 1) : pick(0, 1 - Math.abs(2 * t - 1), t),
          c = id === '207' ? seq(0, 0, 0, 1) : pick(0, cap(2 * t - 1), 1),
          x = id === '205' && j === 1 ? cap(1 - 2 * t) : a;
        return lab(
          'poly',
          { a: x, b, c },
          '系数 ' + coord([x, b, c]) + '　·　取值 ' + coord([x - b + c, x, x + b + c]),
        );
      }
      case '206': {
        const a = pick(t, 1, t),
          b = j === 1 ? 1 + t : 1,
          x = pick(1 + t, 2 * b, 4),
          y = 1,
          d = j === 2 ? x - a : x;
        let s =
          grid(g, (u, v) => [u + (j === 1 ? 0 : a) * v, v], aqua, 6) + V([x, 1], blue) + point([x, 1], blue);
        if (j !== 1) s += V([j === 0 ? 1 : d, 0], aqua) + V([a, 1], orange, [j === 0 ? 1 : d, 0]);
        s += tag([x, 1], coord([x, y]), blue);
        return end(
          s,
          pick(
            '基的倾斜量 ' + round(a, 2) + '　·　旧坐标 ' + coord([x, y]),
            '应用 A　·　横向倍率 ' + round(b, 2),
            '输出的新坐标 ' + coord([d, 1]),
          ),
          '向量',
          '第一分量',
          '第二分量',
        );
      }
      case '208': {
        let a = seq(50, 0, 90, 90),
          b = seq(1, 1, 1, -1),
          u = trig(deg(a)),
          v = [2 * u[0], b * u[1]];
        return end(
          circle(g) +
            g.loop((t) => [2 * Math.cos(t), b * Math.sin(t)], aqua, 2.6, aqua, 'fill-opacity=".1"') +
            dashLine(g, mul(u, -4), mul(u, 4)) +
            V(v, orange) +
            V(u) +
            point(v, orange),
          '输入 ' + coord(u) + '　·　输出 ' + coord(v),
          '输入',
          '单位圆的像',
          '输出',
        );
      }
      case '210': {
        let k = j === 2 ? Math.floor(t * 8) : integer(0, 2, 7, 8),
          a = j === 2 ? -2 : 2,
          u = trig(Math.atan2(1, a ** k)),
          z = plot(1.4, [250, 165], 108);
        return graph(
          z,
          circle(z) +
            range(k, (i) => group(vec(z, trig(Math.atan2(1, a ** i)), aqua), 0.36)) +
            vec(z, u, blue) +
            ball(z, u, blue),
          '第 ' + k + ' 次　·　方向 ' + coord(u) + '　·　主根 ' + a,
          legend('归一化方向', '此前方向'),
        );
      }
      case '212': {
        let a = Math.atan2(4, 3),
          x = [3, 4],
          z = plot(6, [202, 178], 40),
          f = (p) => turn(p, -a * (j === 0 ? t : 1)),
          w = [-1, 2],
          h = (p, t) => add(p, w, (-2 * t * (-p[0] + 2 * p[1])) / 5),
          y = j === 0 ? f(x) : h(x, j === 1 ? t : 1),
          aux = [-2, 1.5];
        let s = dashLine(z, O, x) + vec(z, y, blue) + ball(z, y, blue);
        if (!j)
          s += z.join(
            sample(60, (k) => turn(x, -a * k * t)),
            aqua,
            2,
            dash,
          );
        if (j)
          s +=
            dashLine(z, [-9, -4.5], [9, 4.5], quiet) +
            dashLine(z, x, [5, 0], orange) +
            ball(z, [4, 2], orange);
        if (j === 2) s += vec(z, mul(f(aux), t), aqua) + vec(z, mul(h(aux, 1), t), orange);
        return graph(
          z,
          s,
          '目标向量的当前像 ' + coord(y),
          legend(
            '变换中的向量',
            pick('旋转轨迹', null, '旋转后的辅助向量'),
            pick(null, '法向分量', '反射后的辅助向量'),
          ),
        );
      }
      case '301': {
        const a = j === 0 ? 1 - t : 0,
          b = j === 0 ? 1 : j === 1 ? 1 - t : 0,
          h = 2 * t - 1;
        const values = [
          [1, round(2 * b, 2)],
          [round(2 * a, 2), round(4 * a, 2)],
        ];
        if (j === 2)
          return end(
            g.segment([1, -6], [1, 6], aqua, 2.6) +
              V([1, h], aqua) +
              V([1 - 2 * h, h], blue) +
              point([1 - 2 * h, h], blue) +
              tag([1, h], 'y', aqua) +
              tag([1 - 2 * h, h], 'x', blue, 0, 26),
            'b = (1, 2)　·　y = ' + coord([1, h]) + '　·　x = ' + coord([1 - 2 * h, h]),
            '原坐标 x',
            '自由变量 y₂',
          );
        return custom(
          label(250, 46, j ? '列变换　C₂ − 2t C₁' : '行变换　R₂ − 2t R₁', ink, 19) +
            labTable(191, 120, 118, 78, values, (i, k) => ((j ? k : i) ? orange : blue)) +
            label(250, 284, 't = ' + round(t, 2) + '　　　　秩始终为 1', aqua, 17),
          '第 ' + (j + 1) + ' 步　·　' + (j ? '消去冗余输入' : '消去重复行'),
          legend('保留', '', '变化中的元素'),
        );
      }
      case '302':
      case '314': {
        let s = id === '302' ? seq(0.25, 0.75, 1, 0.5) : seq(0.5, 1, 0.1, 0.5);
        return lab('left', { s }, 's = ' + round(s, 2) + '　·　BA = 1　·　tr(AB) = 1');
      }
      case '303': {
        let n = integer(0, 3, 4, 4);
        if (j === 2) {
          let k = Math.min(3, Math.floor(t * 4)),
            a = [
              [1, 1],
              [2, 3],
              [1, 2],
            ],
            b = [
              [1, 2, 0, 1],
              [0, 0, 1, -1],
            ],
            c = a.map(([x, y]) => [x * b[0][k] + y * b[1][k]]);
          return custom(
            label(101, 64, 'B · 原列', blue) +
              label(277, 64, 'C · 坐标', aqua) +
              label(449, 64, 'a' + ['₁', '₂', '₃', '₄'][k], orange) +
              labTable(70, 118, 58, 54, a, () => blue) +
              label(163, 179, '×') +
              labTable(207, 145, 46, 54, b, (i, x) => (x === k ? aqua : '')) +
              label(391, 179, '=') +
              labTable(446, 118, 58, 54, c, () => orange),
            '恢复原矩阵的第 ' + (k + 1) + ' 列',
            legend('独立列', '当前坐标', '乘积'),
          );
        }
        return lab('eliminate', { s: n }, '消元第 ' + n + ' 步　·　按主元位置选原列');
      }
      case '304':
      case '315':
      case '316': {
        const key = id === '304' ? 'lu' : 'smithops',
          k = id === '304' ? integer(0, 1, 2, 3) : integer(0, 1, 3, 4);
        const r = lab(
          key,
          { k, t: id === '316' ? Math.round(4 * (1 - (j + t) / 3)) / 4 : 0 },
          key === 'lu' ? 'L × 当前矩阵 = A' : '消元步骤 ' + k + ' / 4　·　多项式秩为 2',
        );
        if (id === '304') {
          const [i, h] = [
            [1, 0],
            [2, 0],
            [2, 1],
          ][j];
          const x = 315 + 58 * h - (315 - 69) * t,
            y = 128 + 51 * i - 32 * Math.sin(t * pi);
          r.drawing = r.drawing.replace(
            '</svg>',
            group(labBox(x, y, 46, 38, [2, -1, 3][j], orange, false, 19), Math.sin(t * pi)) + '</svg>',
          );
        }
        return r;
      }
      case '305': {
        let a = +round(seq(0.2, 1, 2, 2.7), 2);
        return lab(
          'chol',
          { a, t: 135 },
          'a = ' + round(a, 2) + '　·　最后的开方项 ' + round(2 - (a * a) / 2, 3),
        );
      }
      case '306': {
        let m = seq(-0.8, 1, 1, 1),
          c = seq(0.5, 0.5, 2, 2);
        if (j === 2) c += Math.sin(t * pi);
        return lab(
          'fit',
          { h: 4, m, c },
          '斜率 ' + round(m, 2) + '　·　截距 ' + round(c, 2) + '　·　最小误差平方 6',
        );
      }
      case '307': {
        let k = integer(0, 1, 4, 12);
        return lab('qr', { k }, '第 ' + k + ' 步　·　迹 4　·　行列式 3');
      }
      case '308':
      case '312': {
        let h = id === '312' ? seq(0.4, 2, 0, -2) : seq(0.3, 2, -2, -0.5),
          mode = +(id === '308' && j === 2);
        if (mode) {
          const u = [0, 1],
            v = [h, 1];
          return end(
            grid(g, (x, y) => [x + h * y, y], aqua, 5) +
              g.segment([-6, 0], [7, 0], blue, 3) +
              V(u, aqua) +
              V(v, orange) +
              dashLine(g, u, v, orange) +
              tag(v, 'Te₂', orange) +
              tag(u, 'e₂', aqua, 17, -12),
            'T 的右上角 ' + round(h, 2) + '　·　只剩一条特征直线',
            '特征方向',
            '原向量',
            '变换后的像',
          );
        }
        return lab('schur', { h, mode }, '对角元 1、2　·　右上角 ' + round(h, 2));
      }
      case '310':
      case '318':
      case '319': {
        const parts = id === '310' ? [3, 1] : id === '318' ? [3, 2, 1] : [3],
          k = j + Number(t >= 0.99),
          sum = parts.reduce((u, n) => u + Math.min(n, k), 0);
        let s = label(250, 39, '每作用一次 N，沿箭头向左一格', ink, 18);
        parts.forEach((n, i) => {
          let y = 160 + (i - (parts.length - 1) / 2) * 71;
          s += label(48, y + 6, n + ' 阶块', quiet, 15) + label(113, y + 6, '0', quiet, 18);
          for (let a = 1; a <= n; a++) {
            let x = 113 + 103 * a,
              c = a <= k ? aqua : blue;
            s +=
              arrow([x - 25, y], [x - 79, y], quiet, 1.5, 7) +
              dot([x, y], 22, c, 'fill-opacity=".1" stroke="' + c + '" stroke-width="2"') +
              label(x, y + 6, 'v' + ['', '₁', '₂', '₃'][a], c, 18);
            if (a > j && t < 0.99) s += dot([x - 25 - 54 * t, y], 5, orange);
          }
        });
        return custom(
          s +
            label(
              250,
              304,
              '已归零 ' + sum + ' 个　·　尚余 ' + (parts.reduce((a, b) => a + b) - sum) + ' 个',
              ink,
              17,
            ),
          '作用 ' + k + ' 次　·　核维数 ' + sum,
          legend('尚未归零', '进入核', '作用方向'),
        );
      }
      case '311':
      case '313':
      case '415': {
        let [a, b] =
          id === '311'
            ? [seq(1, 1, 2, 4), seq(1, 1, 0.5, 0.25)]
            : id === '313'
              ? [seq(1, 1, 1, 4), seq(1, 0, 1, 0.25)]
              : [seq(1, 2, 4, 3), seq(1, -1, 1, 0)];
        if (id === '313' && j === 2) {
          a = t < 0.5 ? 1 + 2 * t : 4 * t;
          b = t < 0.5 ? 1 - t : 0.75 - 0.5 * t;
        }
        let angle = id === '311' && !j ? 25 + t * 55 : 80;
        const u = trig(pi / 6),
          v = trig((2 * pi) / 3),
          x = trig(deg(angle)),
          p = mul(u, a * Math.cos(deg(angle - 30))),
          q = mul(v, b * Math.sin(deg(angle - 30))),
          y = add(p, q),
          z = plot(2.7, [181, 203], 61);
        let axes = dashLine(z, mul(u, -6), mul(u, 6), aqua) + dashLine(z, mul(v, -6), mul(v, 6), orange);
        let result =
          axes +
          vec(z, x, blue) +
          vec(z, p, aqua) +
          vec(z, q, orange, p) +
          ball(z, y, lilac) +
          textAt(add(z.to(y), [20, -12]), '输出', lilac);
        return graph(
          z,
          result,
          '绿色方向 × ' + round(a, 2) + '　·　橙色方向 × ' + round(b, 2),
          legend('输入', '第一份', '第二份', '输出'),
        );
      }
      case '317': {
        let s = '',
          x = (i) => 87 + i * 51;
        for (let i = 0; i < 8; i++) s += label(x(i), 48, 'd' + (i + 1), quiet, 15);
        [[1, 2, 3], [2]].forEach((row, i) => {
          let y = 102 + 70 * i,
            c = i ? aqua : blue;
          s += label(37, y + 6, i ? '根 2' : '根 0', c, 15);
          for (let h = 0; h < 8; h++) s += labBox(x(h), y, 44, 48, '0', quiet, true, 16);
          row.forEach((d, h) => {
            const u = x(h) + (8 - row.length) * 51 * (j === 0 ? 0 : j === 1 ? t : 1);
            s += group(
              `<rect x="${u - 23}" y="${y - 25}" width="46" height="50" fill="var(--paper)"/>` +
                labBox(u, y, 44, 48, d, c, false, 19),
              j ? 1 : cap(5 * t - h - i * 3),
            );
          });
        });
        if (j === 2)
          for (let i = 0; i < 8; i++)
            s += group(
              label(
                x(i),
                237,
                i < 5 ? '1' : i === 5 ? 'z' : i === 6 ? 'z²' : 'z³(z−2)²',
                lilac,
                i === 7 ? 12 : 16,
              ),
              cap(9 * t - i),
            );
        return custom(
          s + label(250, 290, pick('格中写指数', '最高次数靠右对齐', '每列相乘，得到不变因子'), ink, 17),
          '八阶矩阵　·　每一行代表一个特征根',
          legend('零根的指数', '根 2 的指数', null, '不变因子'),
        );
      }
      case '401': {
        let p = j === 2 ? 1 / (1 / 16 + (2 - 1 / 16) * t) : seq(1, 2, 16),
          z = plot(1.4, [250, 160], 116),
          f = (a) => {
            let u = trig(a);
            return mul(u, (Math.abs(u[0]) ** p + Math.abs(u[1]) ** p) ** (-1 / p));
          };
        return graph(
          z,
          z.join(
            [
              [-1, -1],
              [1, -1],
              [1, 1],
              [-1, 1],
              [-1, -1],
            ],
            aqua,
            1.7,
            dash,
          ) +
            z.loop(f, blue, 2.8, blue, 'fill-opacity=".14"') +
            z.segment([1, 0], [0, 1], quiet, 1.6, dash) +
            ball(z, [0.5, 0.5], orange) +
            ball(z, f(pi / 4), blue),
          'p = ' + round(p, 2) + '　·　对角线交点 ' + coord(f(pi / 4)),
          legend('p 的单位边界', '无穷范数单位球', '两轴端点的中点'),
        );
      }
      case '403': {
        let [d, a, b] = [seq(0, 1, 1, 1), seq(1, 1, 1, 3), seq(0, 0, -2, -2)].map(
          (x) => Math.round(x * 4) / 4,
        );
        return lab(
          'matnorm',
          { a, b, c: 0, d },
          '列和最大值 ' + round(Math.max(a, Math.abs(b) + d), 2) + '　·　行和最大值 ' + round(a - b, 2),
        );
      }
      case '404': {
        let p = j === 0 ? [-1 + 2 * t, 1] : j === 1 ? [1, 1 - t] : [1, -t],
          f = ([x, y]) => [2 * x - y, x + y],
          q = f(p),
          shape = [
            [-1, -1],
            [-1, 1],
            [1, 1],
            [1, -1],
            [-1, -1],
          ],
          z = plot(3.7, [250, 160], 42);
        return graph(
          z,
          z.join(
            shape.map((u) => mul(u, 3)),
            quiet,
            1.6,
            dash,
          ) +
            z.join(shape, blue, 2.5) +
            z.join(shape.map(f), aqua, 2.5) +
            vec(z, p, blue) +
            vec(z, q, aqua) +
            ball(z, q, orange),
          '输入 ' +
            coord(p) +
            '　·　输出 ' +
            coord(q) +
            '　·　放大 ' +
            round(Math.max(...q.map(Math.abs)), 2),
          legend('单位边界', '边界的像', '当前输出'),
        );
      }
      case '405': {
        let angle = seq(0, 45, 90, 0);
        return lab(
          'ray',
          { t: angle },
          'θ = ' + round(angle, 1) + '°　·　R = ' + round(5 * Math.cos(deg(angle)) ** 2 - 1, 3),
        );
      }
      case '406': {
        let k = seq(1, 0.8, 0.05, 0.05),
          mode = +(j === 2),
          h = mode ? Math.round(t * 50) / 10 : 5;
        return lab('condition', { k, h, mode }, 'σ = ' + round(k, 3) + '　·　条件数 ' + round(1 / k, 2));
      }
      case '407':
      case '410': {
        let a = id === '407' ? (j === 2 ? 0 : 0.8) : j ? 1 : 0.8,
          h = id === '407' ? seq(0, 2, 2, 2) : pick(2, 0, 1),
          k = id === '407' ? pick(1, Math.round(1 + 23 * t), Math.round(2 * t)) : Math.round(24 * t);
        return lab(
          'transient',
          { a, h, k },
          'k = ' + k + '　·　λ = ' + a + '　·　右上角 ' + round(k ? k * h * a ** (k - 1) : 0, 3),
        );
      }
      case '408':
      case '409': {
        let a = id === '408' ? +round(seq(0.08, 0.45, 0.94, 0.48), 2) : 0.69,
          s = id === '408' ? 1 : +round(seq(0.9, 1, 1.85, 1.4), 2),
          total = a * s + (2 * a) / s;
        return lab(
          'discs',
          { a, s },
          'a = ' +
            round(a, 2) +
            '　d = ' +
            round(s, 2) +
            '　·　半径和 ' +
            round(total, 3) +
            (total < 2 ? ' < 2' : ' ≥ 2'),
        );
      }
      case '411':
      case '412': {
        let a = id === '411' ? pick(1, 1, -1) : pick(0.8, 1, 1),
          p = id === '411' && j ? 1 : 2,
          b = id === '412' && j !== 1 ? 1 : 0,
          k = Math.round(4 + t * 62);
        const result = lab(
          'series',
          { a, p, b, k },
          'λ = ' + a + '　·　超对角元 ' + b + '　·　前 ' + k + ' 项',
        );
        if (!b) result.legend = result.legend.slice(0, 1);
        return result;
      }
      case '413': {
        let q = seq(0.5, 0.5, 0.5, 0.9),
          k = integer(0, 3, 12, 12);
        return lab('geom', { q, k }, 'q = ' + round(q, 2) + '　·　保留到第 ' + k + ' 次幂');
      }
      case '414':
      case '416': {
        let rot = id === '414',
          time = rot ? seq(0, pi / 2, pi, 2 * pi) : seq(0, 1, 2, 3);
        return lab(
          'exp',
          { mode: rot ? 0 : 4, t: time },
          't = ' +
            round(time, 2) +
            '　·　' +
            (rot ? '第一列 ' + coord(trig(time)) : '去掉指数后 ' + coord([(time * time) / 2, time])),
        );
      }
      case '417': {
        let v = seq(0.4, 1, 0.6, 1);
        return lab(
          'jets',
          { mode: j, t: v },
          't = ' + round(v, 2) + '　·　' + pick('两个单节点', '一个二重节点', '二重节点和单节点'),
        );
      }
      case '418': {
        let b = j ? 2 : 0,
          time = pick(4 * t, 2 * t, 2 + 2 * t);
        return lab(
          'flow',
          { a: -1, b, x: -1, t: time },
          't = ' + round(time, 2) + '　·　x(t) ≈ ' + round(b - (1 + b) * Math.exp(-time), 3),
        );
      }
      default:
        throw new Error('缺少动画 ' + id);
    }
  }
  function matrixSteps(t, labels, equations) {
    const k = Math.min(2, Math.floor(3 * t));
    return custom(
      equations
        .map((s, i) =>
          group(
            box(250, 65 + i * 92, 336, s, [blue, aqua, lilac][i]) +
              (i ? arrow([250, 92 * i], [250, 129 + 92 * (i - 1)], quiet, 1.8, 8) : ''),
            i < k ? 1 : i === k ? 0.3 + 0.7 * cap(t * 3 - i) : 0.08,
          ),
        )
        .join(''),
      labels[k],
      [],
    );
  }
  return frame;
};
