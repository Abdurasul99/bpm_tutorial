/* Forecasting — naive method, simple moving average, weighted moving average, exponential smoothing,
   choosing the window / α (Cachon & Terwiesch, Matching Supply with Demand, ch. 13.3).
   Data: flu-related patients per week, average U.S. hospital, weeks 1–10 of 2014. */
(function () {
  'use strict';
  const PL = window.PL;

  PL.words({
    fc_hosp: 'Hospital', fc_flu: 'flu patients', fc_next: 'Week 11 = ?', fc_old: 'Old forecast', fc_fcst: 'Forecast',
    fc_naive: 'Naive', fc_sma: '4-wk MA', fc_wma: 'WMA', fc_es1: 'ES α=0.1', fc_es4: 'ES α=0.4', fc_actual: 'actual',
    fc_new: 'New forecast', fc_err: 'error', fc_jump: 'Demand jumps', fc_ma8: '8-wk MA',
  });

  /* ---------------- data ---------------- */
  const Y = [333, 392, 417, 379, 396, 393, 383, 399, 419, 404];      // weeks 1..10
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const ma = (w, T) => sum(Y.slice(w - T, w)) / T;                     // forecast for week w+1
  function es(alpha) {                                                // F[k] = forecast for week k, F[1] = 333 (naive start)
    const F = [null, 333];
    for (let k = 1; k <= 10; k++) F[k + 1] = alpha * Y[k - 1] + (1 - alpha) * F[k];
    return F;
  }
  const ES1 = es(0.1), ES4 = es(0.4);
  const F2 = (n) => PL.F(n, 2);
  const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));

  /* ---------------- layout: two rows (W1–W5 back, W6–W10 + W11 front) ---------------- */
  const POS = (w) => (w <= 5 ? [2 * w, -4.0] : [2 * (w - 5), 0]);   // W11 → [12, 0]
  const FLOOR = [0.8, -5.6, 15.6, 9.3];
  const FM = [6.6, 3.0, 0];        // big formula badge (front-left, empty floor)
  const SUB = [6.6, 3.0, -1.0];    // second line under it

  function weeks(o) {
    o = o || {};
    const out = [];
    for (let w = 1; w <= 10; w++) {
      const [x, y] = POS(w);
      const n = o.n && o.n[w] != null ? o.n[w] : Y[w - 1];
      out.push({ type: 'week', id: 'w' + w, x, y, n, per: 30, label: 'W' + w, text: o.text && o.text[w], tone: o.tone && o.tone[w], dim: o.dim ? o.dim(w) : false });
    }
    return out;
  }
  const hospital = (walk) => [
    { type: 'machine', id: 'hosp', look: 'building', icon: 'cross', x: 14.7, y: -4.4, w: 2.4, d: 1.8, h: 1.3, label: '{fc_hosp}' },
    walk ? { type: 'flow', id: 'walk', unit: 'person', path: [[14.7, 0.6], [14.7, -2.6], [14.7, -3.3]], gap: 0.6, speed: 0.8 } : null,
  ].filter(Boolean);
  const pads = (ws, style) => ws.map((w) => { const [x, y] = POS(w); return { type: 'zone', id: 'pad' + w, x: x - 0.98, y: y - 0.78, w: 1.96, d: 1.56, style: style || 'glow' }; });
  const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
  const ghost = (n, text, tone) => ({ type: 'week', id: 'g11', x: 12, y: 0, n, per: 30, ghost: true, label: 'W11', text, tone, big: true });
  const big = (text, tone) => ({ type: 'badge', id: 'fm', x: FM[0], y: FM[1], z: FM[2], text, tone: tone || 'accent', big: true });
  const sub = (text, tone) => ({ type: 'badge', id: 'fs', x: SUB[0], y: SUB[1], z: SUB[2], text, tone: tone || 'soft' });
  const tag = (w, text, tone, id) => { const [x, y] = POS(w); return { type: 'badge', id: id || 'tag' + w, x, y: y - 0.4, z: 2.6, text, tone: tone || 'blue' }; };

  /* pour shares one after another into the W11 ghost */
  function pour(t, shares, opts) {
    opts = opts || {};
    const m = shares.length, end = opts.end || 0.85;
    const out = [];
    let acc = 0;
    shares.forEach((s, j) => {
      const p = seg(t, (j / m) * end, ((j + 1) / m) * end);
      acc += s.n * p;
      out.push({ type: 'week', id: s.id, x: s.from[0], y: s.from[1], n: s.n * (1 - p), per: 30, label: s.label, tone: s.tone || 'green', ghost: s.ghost, text: F2(s.n * (1 - p)) });
      const lane = s.from[1] < -0.5 ? [[s.from[0] + 0.9, s.from[1]], [12, s.from[1]], [12, -0.6]] : [[s.from[0], s.from[1] + 0.7], [s.from[0], 1.05], [12, 1.05], [12, 0.6]];
      out.push({ type: 'flow', id: s.id + 'f', unit: 'person', mat: 'm-red', path: lane, gap: 0.5, speed: 2.4, on: p > 0 && p < 1 });
    });
    out.push(ghost(acc, F2(acc)));
    return out;
  }

  /* =================================================================== *
   *  1 · Naive forecast
   * =================================================================== */
  PL.lesson('fc-naive', {
    part: 'fc', order: 10,
    title: 'Naive forecast',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 10,
        objs: (t) => [...hospital(true), ...weeks({ dim: (w) => w > Math.ceil(t * 10.01) }), ghost(0, '?'), big('{fc_next}')],
        text: {
          label: 'How many flu patients next week?',
          body: [
            'An average U.S. hospital, first 10 weeks of 2014. Each platform is one week; the crowd on it is the number of <strong>flu-related patients</strong> who came that week (one figure ≈ 30 patients):',
            '<span class="f">333, 392, 417, 379, 396, 393, 383, 399, 419, 404</span>',
            'The manager must schedule nurses for <strong>week 11</strong> now, before anyone arrives. The translucent red platform is the forecast we have to fill.',
            'All methods in this part are <em>time-series</em> forecasts: they use nothing but these old weekly numbers.',
          ],
          note: { title: 'Notation', text: 'y<sub>t</sub> = actual patients in week t. ŷ<sub>t+1</sub> ("y-hat") = forecast for next week, made at the end of week t.' },
        },
      },
      {
        kind: 'formula', dur: 7,
        objs: (t) => [
          ...hospital(), ...weeks({ dim: (w) => w < 10 }), ...pads([10]),
          tag(10, 'y10', 'blue'),
          ghost(404 * seg(t, 0.15, 0.85), t < 0.15 ? '?' : F2(404 * seg(t, 0.15, 0.85))),
          { type: 'flow', id: 'cpf', unit: 'person', mat: 'm-red', path: [[10, 0.7], [10, 1.05], [12, 1.05], [12, 0.6]], gap: 0.5, speed: 2.2, on: t > 0.15 && t < 0.85 },
          big('ŷ11 = y10 = 404'),
        ],
        text: {
          label: 'Next week = this week',
          body: [
            'The simplest forecast copies the last actual value:',
            '<span class="f">ŷ<sub>t+1</sub> = y<sub>t</sub> &nbsp;&nbsp;→&nbsp;&nbsp; ŷ<sub>11</sub> = y<sub>10</sub> = 404</span>',
            'Play: the whole week-10 crowd is copied, person by person, onto week 11. Nothing else is looked at — weeks 1–9 are ignored completely.',
          ],
        },
      },
      {
        kind: 'example', dur: 13,
        objs: (t) => {
          const k = Math.min(9, 1 + Math.floor(t * 9));      // forecast for k+1 = y_k
          const f = Y[k - 1], a = Y[k], e = f - a;
          return [
            ...hospital(), ...weeks({ dim: (w) => w > k + 1 }), ...pads([k]),
            tag(k + 1, `ŷ${k + 1} = ${f}`, 'red', 'fk'),
            ghost(0, '?'),
            big(`ŷ${k + 1} = ${f}  ·  y${k + 1} = ${a}`), sub(`{fc_err} = ${f} − ${a} = ${e > 0 ? '+' : ''}${e}`, Math.abs(e) > 30 ? 'red' : 'soft'),
          ];
        },
        text: {
          label: 'The forecast jumps with every week',
          body: [
            'Play: the one-week window walks forward. Each week the naive forecast for the next week is simply this week\'s crowd — and is then compared with what really came.',
            'Errors: 333 vs 392 → <b>−59</b>; 392 vs 417 → −25; 417 vs 379 → <b>+38</b>; 379 vs 396 → −17; … 399 vs 419 → −20.',
            'The book defines <span class="f">forecast error = forecast − actual</span>. Part of each week\'s crowd is pure chance — <strong>statistical noise</strong> that no method could predict — and the naive method passes all of it straight into the next forecast.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: (t) => {
          const n = { 10: 404 + 96 * seg(t, 0.1, 0.4) };
          const v = n[10];
          return [...hospital(), ...weeks({ n, dim: (w) => w < 10, tone: { 10: 'red' } }), ...pads([10], 'red'), ghost(v, F2(v), 'red'), big('y10 = 500 (one odd week) → ŷ11 = 500', 'red'), sub('4-wk MA would say 430.25', 'soft')];
        },
        text: {
          label: 'One odd week ruins the forecast',
          body: [
            'Imagine week 10 had been a freak week with <strong>500</strong> patients (say a bus of tourists with flu; illustrative). The naive forecast for week 11 jumps straight to 500 and the hospital over-staffs.',
            'A 4-week average would have moved only to (383 + 399 + 419 + 500) ÷ 4 = 430.25 — the odd week is diluted by the others.',
          ],
          note: { title: 'Book verdict', text: 'The naive method is "very vulnerable to noise"; Cachon & Terwiesch see no reason to use it in practice. It is the baseline: a moving average with a 1-week window, and exponential smoothing with α = 1.' },
        },
      },
      {
        kind: 'task', task: { answer: -20, tol: 0.01 },
        objs: [...hospital(), ...weeks({ dim: (w) => w < 8 || w > 9 }), ...pads([8]), tag(9, 'ŷ9 = ?', 'red', 'fk'), big('{fc_err} = ŷ9 − y9 = ?')],
        text: {
          label: 'Task: naive forecast error',
          body: [
            'At the end of week 8 (399 patients) the hospital uses the naive method to forecast week 9. Week 9 then brings 419 patients.',
            '<strong>What is the forecast error for week 9</strong> (forecast − actual)?',
          ],
          unit: 'patients',
        },
      },
      {
        kind: 'solution', dur: 7,
        objs: (t) => [...hospital(), ...weeks({ dim: (w) => w < 8 || w > 9, tone: { 9: 'red' } }), ...pads([8]), tag(9, `ŷ9 = 399`, 'red', 'fk'), big('399 − 419 = −20', 'accent'), sub(PL.after(0.4, '20 patients more than planned', ' ')(t), 'red')],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ŷ<sub>9</sub> = y<sub>8</sub> = 399</span>',
            '<span class="f">error = ŷ<sub>9</sub> − y<sub>9</sub> = 399 − 419 = −20</span>',
            'A negative error means the forecast was too low: 20 patients came whom nobody had planned nurses for.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  2 · Simple moving average
   * =================================================================== */
  function level(t, ws, target, a, b) {
    const lv = seg(t, a, b);
    const n = {}; ws.forEach((w) => { n[w] = Y[w - 1] + (target - Y[w - 1]) * lv; });
    return n;
  }

  PL.lesson('fc-sma', {
    part: 'fc', order: 20,
    title: 'Simple moving average',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: [...hospital(), ...weeks({ dim: (w) => w < 7 }), ...pads([7, 8, 9, 10]), ...[7, 8, 9, 10].map((w) => tag(w, '× ¼')), ghost(0, '?'), big('T = 4 {wk} window')],
        text: {
          label: 'Average away the noise',
          body: [
            'Maybe last week was special. Instead of trusting one week, take the <strong>average of the last T weeks</strong>. The glowing pads are the <em>forecast window</em>, here T = 4 weeks.',
            'Every week inside the window gets the same weight (¼ each). Every week outside the window gets weight 0 — it is simply forgotten.',
          ],
          note: { title: 'Name', text: 'Moving average (MA): the window moves forward one week at a time.' },
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => {
          const cp = seg(t, 0.65, 0.9);
          return [
            ...hospital(), ...weeks({ n: level(t, [7, 8, 9, 10], 401.25, 0.1, 0.6), dim: (w) => w < 7 }), ...pads([7, 8, 9, 10]),
            ...[[7, 'y7'], [8, 'y8'], [9, 'y9'], [10, 'y10']].map(([w, s]) => tag(w, s)),
            ghost(401.25 * cp, cp > 0 ? F2(401.25 * cp) : '?'),
            big('(383 + 399 + 419 + 404) ÷ 4'), sub(t < 0.6 ? 'Σ = 1605' : '1605 ÷ 4 = 401.25', 'accent'),
          ];
        },
        text: {
          label: 'Moving average = level the crowds',
          body: [
            '<span class="f">ŷ<sub>t+1</sub> = (y<sub>t</sub> + y<sub>t−1</sub> + … + y<sub>t−T+1</sub>) ÷ T</span>',
            '<span class="f">ŷ<sub>11</sub> = (404 + 419 + 399 + 383) ÷ 4 = 1605 ÷ 4 = 401.25</span>',
            'Watch the picture: patients step from the crowded weeks (419) to the thin ones (383) until all four platforms hold the same crowd — <strong>401.25</strong>. That common level is the average, and it is copied onto week 11.',
          ],
          note: { title: 'Symbols', text: 'Blue tags y7 … y10 = the four actual crowds; T = 4 = number of platforms in the window; the red platform = ŷ11.' },
        },
      },
      {
        kind: 'example', dur: 14,
        objs: (t) => {
          const k = Math.min(10, 4 + Math.floor(t * 7));
          const f = ma(k, 4);
          return [
            ...hospital(), ...weeks({ dim: (w) => w > k + 1 }), ...pads(range(k - 3, k)),
            k < 10 ? tag(k + 1, `ŷ${k + 1} = ${F2(f)}`, 'red', 'fk') : null,
            ghost(k < 10 ? 0 : f, k < 10 ? '?' : F2(f)),
            big(`W${k - 3}–W${k} → ŷ${k + 1} = ${F2(f)}`), sub(k < 10 ? `y${k + 1} = ${Y[k]}` : '{fc_next}'),
          ].filter(Boolean);
        },
        text: {
          label: 'The window moves forward (Table 13.8)',
          body: [
            'Each week the newest week enters the window and the oldest drops out. Press play:',
            '<ul><li>W1–W4 → week 5: <b>380.25</b> (actual 396)</li><li>W2–W5 → week 6: <b>396</b></li><li>W3–W6 → week 7: <b>396.25</b></li><li>W4–W7 → week 8: <b>387.75</b></li><li>W5–W8 → week 9: <b>392.75</b></li><li>W6–W9 → week 10: <b>398.5</b></li><li>W7–W10 → week 11: <b>401.25</b></li></ul>',
            'Compare with the naive forecasts (333, 392, 417, 379 …): the moving average moves in small, calm steps.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: (t) => {
          const ph = t < 0.5 ? 0 : 1;
          return ph === 0
            ? [...hospital(), ...weeks({ dim: (w) => w < 7 }), ...pads([7, 8, 9, 10]), ghost(401.25, '401.25'), big('min 383 ≤ ŷ ≤ max 419'), sub('MA stays inside the window')]
            : [...hospital(), ...weeks({ dim: (w) => w < 7 }), ...pads([7, 8, 9, 10]), tag(7, '30 {wk} ago?', 'red'), ghost(401.25, '401.25'), big('{fc_old} = new? equal weight', 'red'), sub('→ weighted average (next lesson)')];
        },
        text: {
          label: 'What a moving average cannot do',
          body: [
            '<b>It always lies between the smallest and the largest week in the window.</b> If flu cases are rising every week (a trend) or January is always higher than July (a season), the moving average lags behind — it can never forecast a new record.',
            '<b>Equal weights.</b> A 30-week moving average is allowed, but it says that a week from 30 weeks ago tells as much about next week as last week does. Usually not true — which leads to weighted averages and exponential smoothing.',
          ],
          note: { title: 'Window length', text: 'How long T should be is a separate lesson ("Choosing the window and α").' },
        },
      },
      {
        kind: 'task', task: { answer: 407.33, tol: 0.02 },
        objs: [...hospital(), ...weeks({ dim: (w) => w < 8 }), ...pads([8, 9, 10]), ghost(0, '?'), big('T = 3 → ŷ11 = ?')],
        text: {
          label: 'Task: a 3-week moving average',
          body: [
            'Use a <strong>3-week</strong> moving average on the same data (weeks 8, 9, 10 = 399, 419, 404).',
            '<strong>What is the forecast for week 11?</strong> Round to two decimals.',
          ],
          unit: 'patients',
        },
      },
      {
        kind: 'solution', dur: 9,
        objs: (t) => {
          const A = 1222 / 3, cp = seg(t, 0.6, 0.9);
          return [...hospital(), ...weeks({ n: level(t, [8, 9, 10], A, 0.05, 0.55), dim: (w) => w < 8 }), ...pads([8, 9, 10]), ghost(A * cp, cp > 0 ? F2(A * cp) : '?'), big('(399 + 419 + 404) ÷ 3 = 407.33')];
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ŷ<sub>11</sub> = (404 + 419 + 399) ÷ 3 = 1222 ÷ 3 = 407.33</span>',
            'Higher than the 4-week value (401.25) because the low week 7 (383) has dropped out of the window.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  3 · Weighted moving average
   * =================================================================== */
  function wmaScene(t, ws, wks) {
    const shrink = seg(t, 0, 0.3), tp = seg(t, 0.32, 1);
    const objs = [...hospital(), ...pads(wks)];
    for (let w = 1; w <= 10; w++) {
      if (wks.includes(w)) continue;
      const [x, y] = POS(w);
      objs.push({ type: 'week', id: 'w' + w, x, y, n: Y[w - 1], per: 30, label: 'W' + w, dim: true });
    }
    wks.forEach((w, j) => objs.push(tag(w, `× ${ws[j]}`)));
    if (t < 0.32) {
      wks.forEach((w, j) => { const [x, y] = POS(w); const v = Y[w - 1] * (1 - (1 - ws[j]) * shrink); objs.push({ type: 'week', id: 'w' + w, x, y, n: v, per: 30, label: 'W' + w, tone: 'green', text: F2(v) }); });
      objs.push(ghost(0, '?'));
    } else {
      objs.push(...pour(tp, wks.map((w, j) => ({ id: 'w' + w, from: POS(w), n: Y[w - 1] * ws[j], label: 'W' + w }))));
    }
    return objs;
  }

  PL.lesson('fc-wma', {
    part: 'fc', order: 30,
    title: 'Weighted moving average',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: [...hospital(), ...weeks({ dim: (w) => w < 7 }), ...pads([7, 8, 9, 10]), ...[[7, '0.1'], [8, '0.2'], [9, '0.3'], [10, '0.4']].map(([w, s]) => tag(w, `× ${s}`)), ghost(0, '?'), big('0.1 + 0.2 + 0.3 + 0.4 = 1')],
        text: {
          label: 'Recent weeks should count more',
          body: [
            'The simple moving average gives week 7 (almost a month old) the same say as week 10 (fresh news). Most managers believe recent weeks tell more about next week.',
            'A <strong>weighted moving average (WMA)</strong> keeps the window but gives each week its own weight — larger for recent weeks. The manager chooses the weights; here 0.4, 0.3, 0.2, 0.1 for weeks 10, 9, 8, 7.',
          ],
          note: { title: 'Source', text: 'Cachon & Terwiesch motivate this ("the older a demand, the less of an impact it should have") but give no WMA example. The weights here are illustrative.' },
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => [...wmaScene(t, [0.1, 0.2, 0.3, 0.4], [7, 8, 9, 10]), big(t < 0.32 ? '0.4·404 + 0.3·419 + 0.2·399 + 0.1·383' : '161.6 + 125.7 + 79.8 + 38.3 = 405.4')],
        text: {
          label: 'Keep a share of each crowd, then add',
          body: [
            '<span class="f">ŷ<sub>t+1</sub> = w<sub>1</sub>·y<sub>t</sub> + w<sub>2</sub>·y<sub>t−1</sub> + w<sub>3</sub>·y<sub>t−2</sub> + w<sub>4</sub>·y<sub>t−3</sub>, &nbsp; w<sub>1</sub> + … + w<sub>4</sub> = 1</span>',
            'Play: first each crowd shrinks to its share (blue tag = weight): week 10 keeps 40% of 404 = <b>161.6</b>, week 9 keeps 30% of 419 = 125.7, week 8 20% of 399 = 79.8, week 7 10% of 383 = 38.3. Then the shares walk to week 11 one after another:',
            '<span class="f">ŷ<sub>11</sub> = 161.6 + 125.7 + 79.8 + 38.3 = 405.4</span>',
          ],
          note: { title: 'Compare', text: 'Plain 4-week MA: 401.25. The WMA is higher because the two most recent weeks (419, 404) were high and now count more.' },
        },
      },
      {
        kind: 'example', dur: 10, loop: true,
        objs: (t) => {
          const ph = t < 0.5 ? 0 : 1;
          const ws = ph === 0 ? { 10: 1, 9: 0, 8: 0, 7: 0 } : { 10: 0.25, 9: 0.25, 8: 0.25, 7: 0.25 };
          const f = ph === 0 ? 404 : 401.25;
          return [
            ...hospital(), ...weeks({ dim: (w) => w < 7 || ws[w] === 0 }), ...pads(ph === 0 ? [10] : [7, 8, 9, 10]),
            ...[7, 8, 9, 10].map((w) => tag(w, `× ${ws[w]}`)),
            ghost(f, F2(f)),
            big(ph === 0 ? 'w = 1, 0, 0, 0 → {fc_naive} 404' : 'w = ¼, ¼, ¼, ¼ → MA 401.25'),
          ];
        },
        text: {
          label: 'The WMA contains the other two',
          body: [
            '<ul><li>All weight on the last week (1, 0, 0, 0) → the <b>naive forecast</b>, 404.</li><li>Equal weights (¼ each) → the <b>simple moving average</b>, 401.25.</li></ul>',
            'Every weight set in between is the manager\'s choice. Heavier recent weights react faster to a real change but also pass on more noise; flatter weights are calmer but slower.',
          ],
          note: { title: 'Practical tip', text: 'Try several weight sets on past weeks and keep the one with the smallest forecast errors.' },
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: (t) => {
          const wrong = 525.5, fixd = 525.5 / 1.3, p = seg(t, 0.55, 0.85), v = wrong + (fixd - wrong) * p;
          return [
            ...hospital(), ...weeks({ dim: (w) => w < 7 }), ...pads([7, 8, 9, 10], 'red'),
            ...[[7, '0.2'], [8, '0.3'], [9, '0.4'], [10, '0.4']].map(([w, s]) => tag(w, `× ${s}`, 'red')),
            ghost(v, F2(v), p > 0.9 ? 'green' : 'red'),
            big(t < 0.55 ? 'Σw = 1.3 → ŷ11 = 525.5 ✗' : '525.5 ÷ 1.3 = 404.23 ✓', t < 0.55 ? 'red' : 'green'),
          ];
        },
        text: {
          label: 'Weights must add up to 1',
          body: [
            'A manager picks 0.4, 0.4, 0.3, 0.2 "because recent weeks matter". They add up to <strong>1.3</strong>:',
            '<span class="f">0.4·404 + 0.4·419 + 0.3·399 + 0.2·383 = 525.5</span>',
            '525.5 patients — more than in <em>any</em> week so far. The forecast is inflated by 30% only because of the weights. Fix: divide by the sum of the weights (or rescale them):',
            '<span class="f">525.5 ÷ 1.3 = 404.23</span>',
          ],
          note: { title: 'Check every time', text: 'Σ weights = 1. Then the WMA is a true average and lies between the lowest and the highest week of the window.' },
        },
      },
      {
        kind: 'task', task: { answer: 407.5, tol: 0.05 },
        objs: [...hospital(), ...weeks({ dim: (w) => w < 8 }), ...pads([8, 9, 10]), ...[[8, '0.2'], [9, '0.3'], [10, '0.5']].map(([w, s]) => tag(w, `× ${s}`)), ghost(0, '?'), big('0.5 / 0.3 / 0.2 → ŷ11 = ?')],
        text: {
          label: 'Task: a 3-week weighted average',
          body: [
            'A 3-week WMA with weights <strong>0.5</strong> for week 10, <strong>0.3</strong> for week 9 and <strong>0.2</strong> for week 8 (data: 404, 419, 399).',
            '<strong>What is the forecast for week 11?</strong>',
          ],
          unit: 'patients',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => [...wmaScene(t, [0.2, 0.3, 0.5], [8, 9, 10]), big(t < 0.32 ? '0.5·404 + 0.3·419 + 0.2·399' : '202 + 125.7 + 79.8 = 407.5')],
        text: {
          label: 'Solution',
          body: [
            'Check: 0.5 + 0.3 + 0.2 = 1 ✓',
            '<span class="f">ŷ<sub>11</sub> = 0.5·404 + 0.3·419 + 0.2·399 = 202 + 125.7 + 79.8 = 407.5</span>',
            'Slightly above the plain 3-week average (407.33): the heaviest weight sits on the recent weeks.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  4 · Exponential smoothing
   * =================================================================== */
  const OLD = [12, -1.9];   // old forecast platform, behind week 11
  function esScene(t, alpha, actual, old) {
    const shrink = seg(t, 0, 0.3), tp = seg(t, 0.32, 1);
    const objs = [...hospital(), ...weeks({ dim: () => true }).filter((o) => o.id !== 'w10')];
    objs.push(tag(10, `α = ${alpha}`));
    objs.push({ type: 'badge', id: 'oa', x: OLD[0] + 1.9, y: OLD[1] + 1.0, z: 0.3, text: `1 − α = ${PL.F(1 - alpha, 2)}`, tone: 'blue' });
    const a = actual * alpha, b = old * (1 - alpha);
    if (t < 0.32) {
      const v1 = actual - (actual - a) * shrink, v2 = old - (old - b) * shrink;
      objs.push({ type: 'week', id: 'w10', x: 10, y: 0, n: v1, per: 30, label: 'W10', tone: 'green', text: F2(v1) });
      objs.push({ type: 'week', id: 'old', x: OLD[0], y: OLD[1], n: v2, per: 30, ghost: true, text: F2(v2) });
      objs.push(ghost(0, '?'));
    } else {
      objs.push(...pour(tp, [{ id: 'w10', from: [10, 0], n: a, label: 'W10' }, { id: 'old', from: OLD, n: b, label: '', tone: 'accent', ghost: true }]));
    }
    return objs;
  }
  /* a forecast platform that travels along with the weeks */
  function travel(t, F, alpha, idp) {
    const k = Math.min(11, 1 + Math.floor(t * 11));
    const [x, y] = k === 11 ? [12, 0] : POS(k);
    const objs = [];
    if (k < 11) objs.push({ type: 'week', id: idp || 'trav', x, y: y + 1.9, n: F[k], per: 30, ghost: true, text: `ŷ${k} ${F2(F[k])}`, tone: 'accent' });
    return { k, objs };
  }
  function esRow(t, F, alpha) {
    const { k, objs } = travel(t, F, alpha);
    return [
      ...hospital(), ...weeks({ dim: (w) => w !== k }), ...objs,
      k === 11 ? ghost(F[11], F2(F[11])) : ghost(0, '?'),
      big(k <= 1 ? 'ŷ1 = y1 = 333 (start)' : `${alpha}·${Y[k - 2]} + ${PL.F(1 - alpha, 1)}·${F2(F[k - 1])} = ${F2(F[k])}`),
      sub(k <= 10 ? `W${k}: y = ${Y[k - 1]}, ŷ = ${F2(F[k])}` : `ŷ11 = ${F2(F[11])}`),
    ];
  }

  PL.lesson('fc-es', {
    part: 'fc', order: 40,
    title: 'Exponential smoothing',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: [...hospital(), ...weeks({ dim: (w) => w < 10 }), { type: 'week', id: 'old', x: OLD[0], y: OLD[1], n: 370, per: 30, ghost: true, text: '{fc_old} 370' }, ghost(0, '?'), big('{fc_new} = mix of {fc_actual} + {fc_old}')],
        text: {
          label: 'Only two crowds are needed',
          body: [
            'A moving average either counts a week fully or ignores it. <strong>Exponential smoothing</strong> mixes just two numbers:',
            '<ul><li>this week\'s <b>actual</b> crowd (week 10: 404 patients),</li><li>last week\'s <b>forecast</b> for this week (the translucent platform: 370).</li></ul>',
            'The old forecast already carries all earlier weeks inside it, so no long table is needed — only the newest number and the last forecast.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => [...esScene(t, 0.1, 404, 370), big(t < 0.32 ? '0.1 × 404 + 0.9 × 370' : '40.4 + 333 = 373.4')],
        text: {
          label: 'α of the actual + (1 − α) of the old forecast',
          body: [
            '<span class="f">ŷ<sub>t+1</sub> = α · y<sub>t</sub> + (1 − α) · ŷ<sub>t</sub></span>',
            'α (alpha, the <strong>smoothing parameter</strong>) is between 0 and 1. Book example: α = 0.1, actual week 10 = 404, old forecast for week 10 = 370.',
            'Play: the actual crowd keeps only 10% (<b>40.4</b> patients), the old-forecast crowd keeps 90% (<b>333</b>). Both walk to week 11 and form the new forecast:',
            '<span class="f">ŷ<sub>11</sub> = 0.1 × 404 + 0.9 × 370 = 40.4 + 333 = 373.4</span>',
          ],
          note: { title: 'Why so low?', text: 'With α = 0.1 the past dominates — including the quiet first week (333). 373.4 is far below the naive 404 and the 4-week average 401.25.' },
        },
      },
      {
        kind: 'example', dur: 16,
        objs: (t) => esRow(t, ES1, 0.1),
        text: {
          label: 'Smoothing week by week (Table 13.9)',
          body: [
            'Start with a naive forecast ŷ<sub>1</sub> = 333, then apply the rule once per week. The red platform in front of each week is the forecast that was made for it:',
            '<span class="f">333 → 333 → 338.9 → 346.71 → 349.94 → 354.55 → 358.39 → 360.85 → 364.67 → 370.10 → 373.49</span>',
            'With α = 0.1 the forecast creeps up slowly and stays well below the actual weeks (≈ 400): it trusts the past and reacts slowly.',
          ],
          note: { title: 'Rounding', text: 'The table has 370.10 for week 10, so week 11 = 0.1·404 + 0.9·370.10 = 373.49. The text example rounds the old forecast to 370 → 373.4.' },
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: (t) => {
          const p = seg(t, 0.1, 0.8);
          return [
            ...hospital(), ...weeks({ dim: (w) => w > 1 }),
            { type: 'week', id: 'trav', x: 2, y: -1.7, n: 333, per: 30, ghost: true, text: 'ŷ1 = 333' },
            big('start: ŷ1 = y1 = 333 ({fc_naive})'),
            sub(`weight of start after 9 {wk}: 0.9⁹ = 0.39  ·  0.6⁹ = 0.01`, p > 0.5 ? 'red' : 'soft'),
          ];
        },
        text: {
          label: 'How to start',
          body: [
            'The rule needs an old forecast, so the very first one has to come from somewhere. The book: use the <strong>naive method</strong> — the first forecast equals the first actual week, ŷ<sub>1</sub> = 333.',
            'Each week the starting value loses a factor (1 − α) of its influence. After 9 weeks it still carries 0.9⁹ ≈ <b>39%</b> of the forecast with α = 0.1, but only 0.6⁹ ≈ <b>1%</b> with α = 0.4.',
            'That is why the α = 0.1 forecast is still dragged down by the quiet week 1. Start early enough, or use a larger α, so the arbitrary start washes out.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 403.275, tol: 0.02 },
        objs: [...hospital(), ...weeks({ dim: (w) => w < 10 }), tag(10, 'α = 0.5'), { type: 'week', id: 'old', x: OLD[0], y: OLD[1], n: 402.55, per: 30, ghost: true, text: '{fc_old} 402.55' }, ghost(0, '?'), big('α = 0.5 → ŷ11 = ?')],
        text: {
          label: 'Task: one smoothing step',
          body: [
            'A planner uses exponential smoothing with <strong>α = 0.5</strong>. The old forecast for week 10 was <strong>402.55</strong>; week 10 actually brought <strong>404</strong> patients.',
            '<strong>What is the forecast for week 11?</strong> (two decimals)',
          ],
          unit: 'patients',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => [...esScene(t, 0.5, 404, 402.55), big(t < 0.32 ? '0.5 × 404 + 0.5 × 402.55' : '202 + 201.28 = 403.28')],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ŷ<sub>11</sub> = 0.5 × 404 + (1 − 0.5) × 402.55 = 202 + 201.275 = 403.275 ≈ 403.28</span>',
            'With α = 0.5 the new forecast lies exactly halfway between the actual (404) and the old forecast (402.55).',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  5 · Choosing the window and α
   * =================================================================== */
  /* hypothetical jump scene: steady 400, then 500 from week B1 on */
  const J = [400, 400, 400, 400, 500, 500];             // weeks A1..A4 = 400, J1, J2 = 500
  const JX = (i) => [2 + 2 * i, 0];
  function jumpScene(fc, label, show) {
    const objs = [{ type: 'machine', id: 'hosp', look: 'building', icon: 'cross', x: 14.7, y: -4.4, w: 2.4, d: 1.8, h: 1.3, label: '{fc_hosp}' }];
    J.forEach((v, i) => { const [x, y] = JX(i); objs.push({ type: 'week', id: 'j' + i, x, y, n: v, per: 30, label: i < 4 ? `W${i + 1}` : `W${i + 1}`, tone: i >= 4 ? 'red' : undefined }); });
    fc.forEach((v, i) => { if (v == null || i > show) return; const [x, y] = JX(i); objs.push({ type: 'week', id: 'jf' + i, x, y: y - 2.0, n: v, per: 30, ghost: true, text: F2(v) }); });
    objs.push({ type: 'badge', id: 'jl', x: 3, y: -2.9, z: 1.6, text: label, tone: 'accent' });
    return objs;
  }

  PL.lesson('fc-choose', {
    part: 'fc', order: 50,
    title: 'Choosing the window and α',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 12, loop: true,
        objs: (t) => {
          const ph = Math.min(3, Math.floor(t * 4));
          const cfg = [[10, 10, 404], [9, 10, 411.5], [7, 10, 401.25], [3, 10, 398.75]][ph];
          return [...hospital(), ...weeks(), ...pads(range(cfg[0], cfg[1]), ph === 3 ? 'blue' : 'glow'), ghost(cfg[2], F2(cfg[2])), big(`T = ${cfg[1] - cfg[0] + 1} → ŷ11 = ${F2(cfg[2])}`)];
        },
        text: {
          label: 'Noise versus reaction',
          body: [
            'Same data, four window lengths (the scene cycles):',
            '<ul><li><b>T = 1</b> → 404 (naive)</li><li><b>T = 2</b> → (419 + 404) ÷ 2 = <b>411.5</b></li><li><b>T = 4</b> → 401.25</li><li><b>T = 8</b> → 3190 ÷ 8 = <b>398.75</b></li></ul>',
            'A <b>long window</b> (or a small α) averages away more noise but reacts slowly when demand really changes. A <b>short window</b> (or a large α) reacts fast but also chases every lucky or unlucky week.',
          ],
          note: { title: 'The trade-off', text: 'You cannot have both. Pick the balance that fits how fast your demand really changes.' },
        },
      },
      {
        kind: 'example', dur: 16,
        objs: (t) => esRow(t, ES4, 0.4),
        text: {
          label: 'Larger α reacts faster (α = 0.4)',
          body: [
            'The same flu data with α = 0.4 (Table 13.9, right):',
            '<span class="f">333 → 333 → 356.6 → 380.76 → 380.06 → 386.43 → 389.06 → 386.64 → 391.58 → 402.55 → 403.13</span>',
            'The forecast reaches the real level (≈ 390) within three weeks — with α = 0.1 it was still at 358 in week 6. But it also wiggles with noisy weeks (386.64 after the low week 7). Week 11: 0.4·404 + 0.6·402.549 = <strong>403.13</strong>.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: (t) => {
          const ph = t < 0.5 ? 0 : 1, f = ph === 0 ? 404 : 370;
          return [
            ...hospital(), ...weeks({ dim: (w) => w < 10 || ph === 1 }),
            { type: 'week', id: 'old', x: OLD[0], y: OLD[1], n: 370, per: 30, ghost: true, text: '{fc_old} 370', dim: ph === 0 },
            tag(10, ph === 0 ? 'α = 1' : 'α = 0', ph === 0 ? 'blue' : 'red'),
            ghost(f, F2(f)),
            big(ph === 0 ? 'α = 1 → ŷ11 = 404 = {fc_naive}' : 'α = 0 → ŷ11 = 370 (frozen)', ph === 0 ? 'accent' : 'red'),
          ];
        },
        text: {
          label: 'The extremes of α',
          body: [
            '<ul><li><b>α = 1</b>: the forecast takes 100% of the actual week — it <em>is</em> the naive forecast (404), with all its noise.</li><li><b>α = 0</b>: the forecast never learns anything new and stays frozen at its first value forever.</li></ul>',
            'Book guidance: in a fast-changing world use <b>0.2 < α < 0.4</b>; to be conservative (more weight on the past) use <b>0.05 < α < 0.2</b>. Likewise a 1-week window is the naive method and an endless window never reacts.',
          ],
          note: { title: 'Pick by history', text: 'No theory gives the best α or T. Treat each value as its own forecaster, run it on past weeks and keep the one with the smallest mean squared error (MSE) or mean absolute error (MAE).' },
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const ph = t < 0.5 ? 0 : 1;
          const fc = ph === 0 ? [null, null, null, null, 400, 410] : [null, null, null, null, 400, 440];
          return jumpScene(fc, ph === 0 ? 'ES α = 0.1: 400 → 410' : 'ES α = 0.4: 400 → 440', 5)
            .concat([{ type: 'badge', id: 'fm', x: FM[0], y: FM[1], z: 0, big: true, tone: ph === 0 ? 'red' : 'green', text: ph === 0 ? 'ŷ6 = 0.1·500 + 0.9·400 = 410' : 'ŷ6 = 0.4·500 + 0.6·400 = 440' }]);
        },
        text: {
          label: 'When demand really changes',
          body: [
            'Illustrative: a hospital has seen a steady <b>400</b> patients a week, and the forecast is 400. In week 5 a new flu strain arrives and demand jumps to <b>500</b> — and stays there.',
            'After the first 500-week: α = 0.1 moves the forecast only to <b>410</b>; α = 0.4 moves it to <b>440</b>. A 4-week MA would say (400 + 400 + 400 + 500) ÷ 4 = 425.',
            'Each week the forecast closes the share α of the remaining gap, so after k weeks of the new level the gap left is:',
            '<span class="f">gap left = (1 − α)<sup>k</sup> × jump &nbsp;→&nbsp; α = 0.1: 0.9 × 100 = 90 &nbsp;·&nbsp; α = 0.4: 0.6 × 100 = 60</span>',
            'Small α / long windows were right to ignore noise — but here the change is real, and they leave the hospital short of nurses for many weeks.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 464, tol: 0.5 },
        objs: () => jumpScene([null, null, null, null, 400, 440], 'ES α = 0.4', 5).concat([{ type: 'week', id: 'jg', x: 14, y: 0, n: 0, per: 30, ghost: true, label: 'W7', text: '?', big: true }, { type: 'badge', id: 'fm', x: FM[0], y: FM[1], z: 0, big: true, tone: 'accent', text: 'ŷ7 = ?' }]),
        text: {
          label: 'Task: catching up with a jump',
          body: [
            'Continue the example. With α = 0.4 the forecast for week 6 was <b>440</b>; week 6 again brought <b>500</b> patients.',
            '<strong>What is the exponential-smoothing forecast for week 7?</strong>',
          ],
          unit: 'patients',
        },
      },
      {
        kind: 'solution', dur: 10,
        objs: (t) => {
          const p = seg(t, 0.2, 0.8), v = 464 * p;
          return jumpScene([null, null, null, null, 400, 440], 'ES α = 0.4', 5).concat([
            { type: 'week', id: 'jg', x: 14, y: 0, n: v, per: 30, ghost: true, label: 'W7', text: F2(v), big: true },
            { type: 'flow', id: 'jfl', unit: 'person', mat: 'm-red', path: [[12, 0.7], [12, 1.1], [14, 1.1], [14, 0.7]], gap: 0.5, speed: 2, on: p > 0 && p < 1 },
            { type: 'badge', id: 'fm', x: FM[0], y: FM[1], z: 0, big: true, tone: 'accent', text: '0.4·500 + 0.6·440 = 464' },
          ]);
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ŷ<sub>7</sub> = 0.4 × 500 + 0.6 × 440 = 200 + 264 = 464</span>',
            'Two weeks after the jump the α = 0.4 forecast has closed 64% of the gap (400 → 464). With α = 0.1 it would be only at 0.1·500 + 0.9·410 = 419; the 4-week MA would be at 450.',
            'Rule of thumb: the gap left after k weeks is (1 − α)<sup>k</sup> of the jump — 0.6² = 36% for α = 0.4, 0.9² = 81% for α = 0.1.',
          ],
        },
      },
      {
        kind: 'summary',
        objs: () => {
          const items = [['{fc_naive}', 404], ['{fc_sma}', 401.25], ['{fc_wma}', 405.4], ['{fc_es1}', ES1[11]], ['{fc_es4}', ES4[11]]];
          return [
            ...hospital(),
            ...items.map(([lab, v], i) => ({ type: 'week', id: 's' + i, x: 2 + i * 2.4, y: -0.5, n: v, per: 30, ghost: true, label: lab, text: F2(v) })),
            big('5 forecasts for week 11'),
          ];
        },
        text: {
          label: 'Five forecasts for week 11',
          body: [
            'Same 10 weeks, five answers: naive <b>404</b>, 4-week MA <b>401.25</b>, WMA 0.4/0.3/0.2/0.1 <b>405.4</b>, exponential smoothing <b>373.49</b> (α = 0.1) and <b>403.13</b> (α = 0.4).',
            '<ul><li><b>Naive</b> — copies noise; a baseline only.</li><li><b>Moving average</b> — averages noise; choose T.</li><li><b>Weighted MA</b> — recent weeks count more; weights sum to 1.</li><li><b>Exponential smoothing</b> — needs only the last actual and last forecast; choose α.</li></ul>',
            'All are backward-looking: none can forecast above the highest or below the lowest past value, so none sees a trend or a seasonal peak — those need the more advanced methods of the next sections of the book.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  Forecasting test
   * =================================================================== */
  const q = (label, body, task, objs, explain, extra) => Object.assign({ kind: 'quiz', task, objs, text: Object.assign({ label, body, explain }, extra || {}) });
  PL.lesson('fc-quiz', {
    part: 'fc', order: 999, quiz: true,
    title: 'Forecasting test',
    floor: FLOOR,
    steps: [
      q('Q1 · Naive forecast', ['Using the naive method, what is the forecast for <strong>week 7</strong>, made at the end of week 6?'], { answer: 393, tol: 0.5 },
        [...hospital(), ...weeks({ dim: (w) => w !== 6 }), ...pads([6]), tag(7, 'ŷ7 = ?', 'red', 'fk')],
        'Naive: ŷ<sub>t+1</sub> = y<sub>t</sub>, so ŷ<sub>7</sub> = y<sub>6</sub> = <b>393</b>.', { unit: 'patients' }),
      q('Q2 · Forecast error', ['The naive forecast for week 4 was made at the end of week 3. Week 4 brought 379 patients. What is the forecast error (forecast − actual)?'], { answer: 38, tol: 0.5 },
        [...hospital(), ...weeks({ dim: (w) => w !== 3 && w !== 4 }), ...pads([3]), tag(4, 'ŷ4 = 417', 'red', 'fk')],
        'ŷ<sub>4</sub> = y<sub>3</sub> = 417; error = 417 − 379 = <b>+38</b>: the forecast was 38 patients too high.', { unit: 'patients' }),
      q('Q3 · Two-week window', ['What is the <strong>2-week</strong> moving average forecast for week 11?'], { answer: 411.5, tol: 0.05 },
        [...hospital(), ...weeks({ dim: (w) => w < 9 }), ...pads([9, 10]), ghost(0, '?')],
        '(419 + 404) ÷ 2 = 823 ÷ 2 = <b>411.5</b>.', { unit: 'patients' }),
      q('Q4 · Moving window', ['What was the <strong>4-week</strong> moving average forecast for <strong>week 9</strong> (made at the end of week 8)?'], { answer: 392.75, tol: 0.05 },
        [...hospital(), ...weeks({ dim: (w) => w < 5 || w > 8 }), ...pads([5, 6, 7, 8]), tag(9, 'ŷ9 = ?', 'red', 'fk')],
        'Weeks 5–8: (396 + 393 + 383 + 399) ÷ 4 = 1571 ÷ 4 = <b>392.75</b> (book Table 13.8).', { unit: 'patients' }),
      q('Q5 · Special case', ['A moving average with a window of <strong>one week</strong> is the same as…'], { choices: [0, 1, 2, 3], answer: 1 },
        [...hospital(), ...weeks(), ...pads([10]), ghost(404, '404')],
        'Averaging one week just copies it: the <b>naive forecast</b>. (Exponential smoothing with α = 1 is the same.)',
        { choices: ['exponential smoothing with α = 0.5', 'the naive forecast', 'a weighted average with equal weights', 'the average of all 10 weeks'] }),
      q('Q6 · Weighted average', ['A manager uses weights <strong>0.6</strong> for week 10 and <strong>0.4</strong> for week 9. What is the WMA forecast for week 11?'], { answer: 410, tol: 0.05 },
        [...hospital(), ...weeks({ dim: (w) => w < 9 }), ...pads([9, 10]), tag(9, '× 0.4'), tag(10, '× 0.6'), ghost(0, '?')],
        '0.6 × 404 + 0.4 × 419 = 242.4 + 167.6 = <b>410</b>.', { unit: 'patients' }),
      q('Q7 · Weights check', ['A planner sets weights 0.5, 0.3 and 0.3 for the last three weeks. What happens?'], { choices: [0, 1, 2, 3], answer: 2 },
        [...hospital(), ...weeks({ dim: (w) => w < 8 }), ...pads([8, 9, 10], 'red'), tag(8, '× 0.3', 'red'), tag(9, '× 0.3', 'red'), tag(10, '× 0.5', 'red'), ghost(0, '?', 'red')],
        'The weights add up to 1.1, so the forecast comes out about <b>10% too high</b> — above every week in the window. Weights must sum to 1 (or divide by their sum).',
        { choices: ['Nothing — any weights work', 'The forecast reacts more slowly', 'The forecast is inflated by about 10%', 'The forecast equals the naive one'] }),
      q('Q8 · One smoothing step', ['Exponential smoothing with <strong>α = 0.2</strong>. The old forecast for week 10 was <strong>390</strong>; week 10 brought 404. What is the forecast for week 11?'], { answer: 392.8, tol: 0.05 },
        [...hospital(), ...weeks({ dim: (w) => w < 10 }), tag(10, 'α = 0.2'), { type: 'week', id: 'old', x: OLD[0], y: OLD[1], n: 390, per: 30, ghost: true, text: '{fc_old} 390' }, ghost(0, '?')],
        '0.2 × 404 + 0.8 × 390 = 80.8 + 312 = <b>392.8</b>.', { unit: 'patients' }),
      q('Q9 · The extreme α', ['Exponential smoothing with <strong>α = 1</strong> gives…'], { choices: [0, 1, 2, 3], answer: 0 },
        [...hospital(), ...weeks({ dim: (w) => w < 10 }), tag(10, 'α = 1'), ghost(404, '404')],
        'ŷ<sub>t+1</sub> = 1·y<sub>t</sub> + 0·ŷ<sub>t</sub> = y<sub>t</sub>: the <b>naive forecast</b>. α = 0 would freeze the forecast instead.',
        { choices: ['the naive forecast', 'a forecast that never changes', 'the 4-week moving average', 'the average of the actual and the old forecast'] }),
      q('Q10 · Catching a jump', ['Demand and forecast were steady at 400. Then demand jumps to 500 and stays. With <strong>α = 0.5</strong>, what is the forecast after <strong>two</strong> weeks at 500?'], { answer: 475, tol: 0.5 },
        () => jumpScene([null, null, null, null, 400, 450], 'ES α = 0.5', 5),
        'Week 1: 0.5·500 + 0.5·400 = 450. Week 2: 0.5·500 + 0.5·450 = <b>475</b>. Gap left = 0.5² × 100 = 25.', { unit: 'patients' }),
      q('Q11 · Noise vs reaction', ['Flu demand is changing fast this season. Which setting reacts fastest to a real change?'], { choices: [0, 1, 2, 3], answer: 3 },
        [...hospital(), ...weeks(), ...pads(range(3, 10), 'blue'), ghost(398.75, '398.75')],
        'Short windows and large α give recent weeks more weight, so they react fast (at the price of more noise). The book suggests 0.2 < α < 0.4 for a fast-changing world.',
        { choices: ['8-week moving average', 'Exponential smoothing with α = 0.05', 'Exponential smoothing with α = 0', 'Exponential smoothing with α = 0.4'] }),
      q('Q12 · Limits', ['Flu cases rise every week to a new record. Which of the four methods can forecast a value <strong>above</strong> every past week?'], { choices: [0, 1, 2, 3], answer: 3 },
        [...hospital(), ...weeks(), ghost(0, '?')],
        'Naive, moving averages, weighted averages and exponential smoothing are all backward-looking compromises of past values. <b>None</b> can exceed the highest past week — trends need other methods.',
        { choices: ['Naive', 'Weighted moving average', 'Exponential smoothing with α = 0.4', 'None of them'] }),
      {
        kind: 'result',
        objs: () => [...hospital(true), ...weeks(), ghost(401.25, '401.25'), big('{fc_next}')],
        text: { label: 'Your result', body: ['Naive copies the last week; moving averages level the last T weeks; weighted averages let recent weeks count more (weights sum to 1); exponential smoothing mixes α of the actual with 1 − α of the old forecast. Short windows / large α react fast but pass on noise.'] },
      },
    ],
  });
})();
