/* Chapter 7 — Managing flow variability: safety inventory (GE Lighting Paris, Big George). */
(function () {
  'use strict';
  const PL = window.PL;
  const F = (n, d) => (window.PL_FMT ? PL.F(n, d) : Number(n).toLocaleString('en-US', { maximumFractionDigits: d || 0 }));

  PL.words({
    c7_plant: 'GE plant', c7_wh: 'Paris warehouse', c7_cust: 'Customers', c7_day: 'day', c7_lamps: 'lamps',
    c7_short: 'short', c7_ordered: 'ordered', c7_safety: 'safety', c7_store: 'Big George store', c7_tvs: 'TVs',
    c7_salvage: 'Salvage', c7_lost: 'turned away', c7_forecast: 'forecast', c7_actual: 'actual', c7_central: 'Central warehouse',
    c7_dye: 'Dye', c7_sew: 'Assemble', c7_review: 'Review', c7_cycles: 'cycles', c7_demand: 'demand', c7_wk: 'week',
    c7_red: 'red', c7_blue: 'blue', c7_green: 'green', c7_total: 'total', c7_ocean: 'ocean', c7_road: 'road',
    c7_lineA: 'A: dye first', c7_lineB: 'B: dye last', c7_white: 'white', c7_distributor: 'Distributor',
  });

  const badge = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const sign = (id, x, y, z, text, sub, tone) => ({ type: 'sign', id, x, y, z, text, sub, tone });
  const frac = (v) => v - Math.floor(v);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ------------------------------------------------------------------ *
   *  GE Lighting Paris warehouse
   *  o.n (yellow, cycle stock), o.safe (green), o.truckAt, o.lost, o.clock
   * ------------------------------------------------------------------ */
  function ge(o) {
    return [
      { type: 'machine', id: 'plant', look: 'building', icon: 'chimney', x: -6.4, y: -0.9, w: 2.2, d: 2, h: 1.2, label: '{c7_plant}' },
      { type: 'path', id: 'road', path: [[-5.2, 2.4], [0.6, 2.4]] },
      { type: 'zone', id: 'wh', x: -1.4, y: -2.4, w: 4.4, d: 3.4, label: '{c7_wh}' },
      { type: 'pile', id: 'cyc', unit: 'box', mat: 'm-yellow', x: -0.8, y: -1.9, cols: 6, rows: 3, n: o.n || 0, per: 500, max: 120, count: o.count === undefined ? (n) => `${F(n)}` : o.count, tone: o.tone || 'amber' },
      { type: 'pile', id: 'safe', unit: 'box', mat: 'm-green', x: -0.8, y: -0.3, cols: 5, rows: 2, n: o.safe || 0, per: 500, max: 60, count: o.safe ? (o.safeCount || ((n) => `{c7_safety} ${F(n)}`)) : null, tone: 'green' },
      { type: 'flow', id: 'out', unit: 'person', mat: 'm-green', path: [[3.2, -0.9], [5.6, -0.9]], gap: 0.9, speed: 0.6, on: o.served !== false },
      { type: 'flow', id: 'lost', unit: 'person', mat: 'm-red', path: [[3.0, 0.4], [5.4, 2.2]], gap: 0.8, speed: 0.7, on: !!o.lost },
      { type: 'machine', id: 'cust', look: 'building', x: 6.8, y: -1.1, w: 2, d: 1.8, h: 1.0, label: '{c7_cust}', sub: o.custSub || '2,000 {c7_lamps}/{c7_day}' },
      ...(o.truckAt != null ? [{ type: 'mover', id: 'truck', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: o.truckAt, label: o.truckLabel }] : []),
      ...(o.clock ? [badge('clk', 0.6, -3.6, 2.9, o.clock, o.clockTone || 'soft', true)] : []),
      ...(o.extra || []),
    ];
  }
  const GEF = [-8, -3.2, 16, 6.8];

  /* ------------------------------------------------------------------ *
   *  1. Forecasts
   * ------------------------------------------------------------------ */
  const ACT = [1700, 2300, 2100, 1600];
  const WX = [-5.4, -2.2, 1.0, 4.2];
  function weeks(o) {
    const out = [];
    WX.forEach((x, i) => {
      out.push({ type: 'week', id: 'g' + i, x, y: -1.6, n: 2000, per: 250, ghost: true, text: o.gtext ? o.gtext[i] : '2,000' });
      out.push({ type: 'week', id: 'a' + i, x, y: 0.8, n: o.act ? o.act[i] : ACT[i], per: 250, label: `{c7_wk} ${i + 1}`, text: o.atext ? o.atext[i] : undefined });
    });
    return out.concat(o.extra || []);
  }

  PL.lesson('c7-forecast', {
    part: 'ch7', order: 10, title: 'Four facts about forecasts',
    floor: [-7.2, -3.2, 14, 6],
    steps: [
      {
        kind: 'concept',
        objs: () => weeks({ atext: ACT.map((a) => F(a)) }),
        text: {
          label: 'Every stock decision starts with a forecast',
          body: [
            'The pale red crowds at the back are the <strong>forecast</strong> of weekly demand; the blue crowds in front are what actually came. Forecasting methods:',
            '<ul><li><strong>Subjective</strong>: judgment, customer surveys, expert opinion.</li><li><strong>Objective</strong>: from data. <em>Causal models</em> explain demand by other factors (price, promotions); <em>time-series</em> methods use only past demand.</li></ul>',
            'Both try to separate the <strong>systematic</strong> part (level, trend, seasonality) from random <strong>noise</strong>. The noise never goes away, and that is why we need safety stock.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => weeks({ atext: ['1,700 (−300)', '2,300 (+300)', '2,100 (+100)', '1,600 (−400)'] }),
        text: {
          label: 'Facts 1 and 2: forecasts are wrong, so state the error',
          body: [
            '<strong>1. Forecasts are usually wrong.</strong> The plan said 2,000 every week; reality gave 1,700, 2,300, 2,100, 1,600. Planning on the single number 2,000 means either leftovers or empty shelves.',
            '<strong>2. Every forecast needs a measure of its error.</strong> "2,000 ± 300" is far more useful than "2,000". The bigger the error, the more safety stock you need for the same protection.',
            'Forecasting is "as much an art as a science": add judgment about events the data cannot know.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const act = WX.map((_, i) => 2000 + 450 * Math.sin(2 * Math.PI * (t * (2 + i) + i * 0.27)));
          return weeks({ act, atext: act.map((a) => `${a >= 2000 ? '+' : '−'}${F(Math.abs(a - 2000))}`), extra: [badge('eq', -0.6, -3.6, 3.2, 'demand = forecast + error', 'accent', true)] });
        },
        text: {
          label: 'Demand = forecast + error',
          body: [
            'Press play: the forecast crowds stay put, the real crowds keep changing. The badge on each blue platform is the <strong>forecast error</strong> of that week.',
            '<span class="f">actual demand = forecast + error</span>',
            'A good forecast has errors that are small and average out to zero. The typical size of the error (its standard deviation, σ) is what the next lessons turn into a safety stock.',
          ],
        },
      },
      {
        kind: 'example', dur: 12, loop: true,
        objs: (t) => {
          const r = 100 + 30 * Math.sin(2 * Math.PI * 2 * t), b = 100 + 30 * Math.sin(2 * Math.PI * (3 * t + 0.4)), g = 100 + 30 * Math.sin(2 * Math.PI * (5 * t + 0.7));
          const pile = (id, x, n, mat, lab) => ({ type: 'pile', id, unit: 'box', mat, x, y: -1.4, cols: 3, rows: 3, n, per: 10, max: 20, label: lab, count: `${F(n)}`, tone: 'soft' });
          return [
            pile('pr', -5.6, r, 'm-red', '{c7_red} ±30%'), pile('pb', -3.0, b, 'm-blue', '{c7_blue} ±30%'), pile('pg', -0.4, g, 'm-green', '{c7_green} ±30%'),
            { type: 'pile', id: 'pt', unit: 'box', x: 3.4, y: -1.6, cols: 5, rows: 3, n: r + b + g, per: 10, max: 50, label: '{c7_total} ±17%', count: `${F(r + b + g)}`, tone: 'green' },
            badge('rel', 0, 1.8, 0.1, 'each color 100 ± 30 · total 300 ± 52', 'accent'),
          ];
        },
        text: {
          label: 'Fact 3: aggregate forecasts are more accurate',
          body: [
            'A store sells sweaters in three colors. Each color swings a lot week to week (here ±30%). But a strong week for red is often a weak week for blue, so the <strong>total</strong> swings much less <em>relative to its size</em> (about ±17%).',
            'Forecast the total and you are much closer. This is the basis of <strong>pooling</strong> (one stock for many locations or products) later in this chapter.',
          ],
          note: { title: 'Illustration', text: 'The ±30% and ±17% are our illustration (three independent colors: √3 × 30 ≈ 52 on 300). The book gives the sweater idea without numbers.' },
        },
      },
      {
        kind: 'edge',
        objs: () => weeks({ gtext: ['± 300', '± 500', '± 700', '± 900'], atext: ['next week', 'in 2 weeks', 'in 3 weeks', 'in 4 weeks'] }).map((o) => (/^g[23]$/.test(o.id) ? Object.assign({}, o, { dim: true }) : o)),
        text: {
          label: 'Fact 4: long-range forecasts are less accurate',
          body: [
            'Tomorrow\'s weather is easier to predict than next week\'s. The further ahead you forecast, the larger the error (the numbers on the forecast crowds are illustrative).',
            'Consequence: anything that lets you decide <em>later</em>, closer to the moment of demand, cuts the error you must protect against. This is the basis of <strong>postponement</strong>, and of short lead times and short review periods.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['Red sweaters, next week', 'All sweaters, next week', 'Red sweaters, in 3 months', 'All sweaters, in 3 months'], answer: 1 },
        objs: () => weeks({ atext: ['?', '?', '?', '?'] }),
        text: {
          label: 'Task: which forecast is best?',
          body: ['All four forecasts are made today with the same method. <strong>Which one will typically have the smallest error relative to its size?</strong>'],
          choices: ['Red sweaters, next week', 'All sweaters, next week', 'Red sweaters, in 3 months', 'All sweaters, in 3 months'],
        },
      },
      {
        kind: 'solution',
        objs: () => weeks({ atext: ['all · next wk ✓', 'red · next wk', 'all · 3 mo', 'red · 3 mo'] }),
        text: {
          label: 'Solution',
          body: [
            '<strong>All sweaters, next week</strong>: it uses both fact 3 (aggregate) and fact 4 (short range). Red sweaters in 3 months breaks both and is the least accurate.',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  2. Service level measures
   * ------------------------------------------------------------------ */
  function cycles(o) {
    const out = [];
    for (let i = 0; i < 10; i++) {
      const x = -6.4 + (i % 5) * 2.0, y = i < 5 ? -2.4 : 0.0;
      const bad = (o.bad || [3, 7]).includes(i);
      out.push({ type: 'zone', id: 'c' + i, x, y, w: 1.7, d: 1.7, style: o.show === false ? undefined : (bad ? 'red' : 'green') });
      out.push({ type: 'pile', id: 'cp' + i, unit: 'box', mat: 'm-yellow', x: x + 0.45, y: y + 0.45, cols: 3, rows: 2, n: bad ? 0 : 3 + ((i * 7) % 4) });
      if (bad) out.push({ type: 'person', id: 'cr' + i, x: x + 0.85, y: y + 0.85, mat: 'm-red' });
    }
    return out.concat(o.extra || []);
  }

  PL.lesson('c7-measures', {
    part: 'ch7', order: 20, title: 'Cycle service level vs fill rate',
    floor: [-7.2, -3.2, 15.4, 6.2],
    steps: [
      {
        kind: 'concept',
        objs: () => cycles({ show: false, extra: [badge('h', 0, 2.8, 0.1, 'each square = 10 replenishment cycles', 'soft')] }),
        text: {
          label: 'Safety stock, stockouts and two ways to score them',
          body: [
            '<strong>Safety inventory</strong> is stock held above the average (forecast) demand, as a cushion. When the cushion is not enough we have a <strong>stockout</strong>: the sale is lost, or the customer waits (backlog).',
            'Stockouts are common and costly: retail out-of-stock rates average about <strong>8.3%</strong>, a typical retailer loses about <strong>4% of sales</strong>, which for a grocer means about <strong>4.8% of earnings per share</strong>.',
            'Two ways to measure service:',
            '<ul><li><strong>Cycle service level</strong>: the share of replenishment cycles with no stockout at all.</li><li><strong>Fill rate</strong>: the share of all demand served from stock.</li></ul>',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => cycles({ extra: [badge('csl', 2.4, 2.8, 0.1, 'cycle SL = 80 / 100 = 80%', 'green', true)] }),
        text: {
          label: 'Example 7.2: count the cycles',
          body: [
            'A store tracked <strong>100 cycles</strong>. In <strong>20</strong> of them it ran out at some point (red squares; each square is 10 cycles).',
            '<span class="f">cycle service level = 80 / 100 = 80%</span>',
            'The measure only asks <em>whether</em> a cycle had a stockout, not how big it was.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => cycles({
          extra: [
            { type: 'pile', id: 'served', unit: 'person', mat: 'm-green', x: 6.6, y: -1.6, dir: [-1, 0], gap: 0.45, cols: 5, n: Math.min(9, Math.floor(t * 11)), count: (n) => `${F(n * 1500)} served`, tone: 'green' },
            { type: 'pile', id: 'short', unit: 'person', mat: 'm-red', x: 6.6, y: 1.0, dir: [-1, 0], gap: 0.45, cols: 5, n: t > 0.85 ? 1 : 0, count: () => '1,500 short', tone: 'red' },
            badge('fr', 2.4, 2.8, 0.1, t > 0.85 ? 'fill rate = 13,500 / 15,000 = 90%' : 'each figure = 1,500 units', t > 0.85 ? 'green' : 'soft', true),
          ],
        }),
        text: {
          label: 'Fill rate = 1 − short / demand',
          body: [
            'Now count units. Over the 100 cycles customers asked for <strong>15,000 units</strong>; the store could not supply <strong>1,500</strong> of them. Each figure on the right is 1,500 units of demand.',
            '<span class="f">fill rate = expected sales / expected demand = 13,500 / 15,000 = 90%</span><span class="f">= 1 − expected short / expected demand = 1 − 1,500 / 15,000</span>',
            'Same history, two scores: 80% of cycles were clean, but 90% of units were delivered.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => cycles({ extra: [badge('csl', 2.4, 2.8, 0.1, '80% cycles · 90% units', 'amber', true)] }),
        text: {
          label: 'Watch out: which number to use',
          body: [
            '<ul><li>Fill rate is usually <strong>higher</strong>: even a cycle with a stockout serves most of its demand.</li><li>Fill rate needs the <strong>true demand</strong>, but a retailer rarely sees the customers who left an empty shelf. Cycle service level only needs "did we run out?"</li><li>So the book uses cycle service level and calls it simply <strong>service level (SL)</strong>.</li><li>Whether 80% or 90% is good enough depends on the product, the margin and the competition.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 97, tol: 0.05 },
        objs: () => cycles({ bad: [6], extra: [badge('q', 2.4, 2.8, 0.1, 'fill rate = ?', 'accent', true)] }),
        text: {
          label: 'Task: a second store',
          body: [
            'Another store had <strong>50</strong> cycles, with a stockout in <strong>5</strong> of them. Total demand over the 50 cycles: <strong>10,000</strong> units; units short: <strong>300</strong>.',
            '<strong>What is the fill rate, in %?</strong> (Its cycle service level is 45/50 = 90%.)',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: () => cycles({ bad: [6], extra: [badge('q', 2.4, 2.8, 0.1, '1 − 300 / 10,000 = 97%', 'green', true)] }),
        text: {
          label: 'Solution',
          body: ['<span class="f">fill rate = 1 − 300 / 10,000 = 0.97 = 97%</span>', 'Cycle SL 90%, fill rate 97%: again the unit measure is higher.'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  3. Reorder point → service level (GE Paris)
   * ------------------------------------------------------------------ */
  const LTDS = [18000, 26000, 21000, 15000, 23000, 19000, 27500, 22000, 17000, 20500];

  PL.lesson('c7-rop-sl', {
    part: 'ch7', order: 30, title: 'Reorder point and service level (GE Paris)',
    floor: GEF,
    steps: [
      {
        kind: 'concept',
        objs: () => ge({ n: 20000, truckAt: 0, truckLabel: '10 {days}', clock: 'ROP 20,000 · L = 10 {days}' }),
        text: {
          label: 'GE Lighting\'s Paris warehouse',
          body: [
            'Example 7.1. The warehouse ships about <strong>2,000 flood lamps a day</strong>. The manager orders <strong>Q = 28,000</strong> (a 14-day supply); each order arrives <strong>10 days</strong> later. He reorders when stock falls to <strong>20,000</strong>. Holding one lamp for a year costs <strong>€20</strong>.',
            '20,000 is exactly the <em>average</em> demand during the 10-day lead time (10 × 2,000): the <strong>lead-time demand LTD</strong>. Each yellow box is 500 lamps.',
          ],
        },
      },
      {
        kind: 'sim', dur: 10,
        objs: (t) => {
          const d = 10 * t;
          return ge({ n: 20000 - 1500 * d, truckAt: t, truckLabel: '28,000', clock: `{c7_day} ${F(d, 1)} · {c7_demand} 1,500/{c7_day}`, clockTone: 'green' });
        },
        text: {
          label: 'A quiet lead time',
          body: [
            'The order goes out at 20,000. During these 10 days customers take only <strong>1,500 a day</strong>: 15,000 in total. When the truck arrives, <strong>5,000</strong> lamps are still on the shelf. No problem, just a little extra stock.',
          ],
        },
      },
      {
        kind: 'sim', dur: 10,
        objs: (t) => {
          const d = 10 * t, short = Math.max(0, 2500 * d - 20000);
          return ge({ n: Math.max(0, 20000 - 2500 * d), truckAt: t, truckLabel: '28,000', lost: short > 0, served: short <= 0, tone: short > 0 ? 'red' : 'amber', clock: `{c7_day} ${F(d, 1)} · {c7_short}: ${F(short)}`, clockTone: short > 0 ? 'red' : 'soft' });
        },
        text: {
          label: 'A busy lead time',
          body: [
            'Same reorder point, but now customers want <strong>2,500 a day</strong>. The shelf is empty on day 8, two days before the truck. In those two days <strong>5,000 lamps</strong> of demand are lost (red customers leave).',
            'Lead-time demand actually swings between about 15,000 and 25,000. It is never exactly 20,000.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: (t) => {
          const used = 20000 * t;
          return ge({
            n: Math.max(0, 20000 - used), safe: 4000, truckAt: t, truckLabel: '28,000', count: (n) => `LTD ${F(n)}`, safeCount: () => 'I_safety 4,000',
            clock: 'ROP = LTD + I_safety = 20,000 + 4,000 = 24,000', clockTone: 'accent',
          });
        },
        text: {
          label: 'ROP = LTD + I_safety',
          body: [
            'Example 7.3: the manager now reorders at <strong>24,000</strong>. Picture the shelf at the moment of ordering as two piles: <strong>yellow = 20,000</strong>, the average lead-time demand; <strong>green = 4,000</strong>, the extra cushion.',
            '<span class="f">I<sub>safety</sub> = ROP − LTD = 24,000 − 20,000 = 4,000</span>',
            'Play: in an average lead time customers eat the yellow pile; the green pile is still there when the truck arrives. It is touched only in busy lead times.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const k = Math.min(9, Math.floor(t * 10)), ph = frac(t * 10), L = LTDS[k];
          const used = L * ph, ok = LTDS.slice(0, k + (ph > 0.95 ? 1 : 0)).filter((v) => v <= 24000).length, done = k + (ph > 0.95 ? 1 : 0);
          return ge({
            n: Math.max(0, 20000 - used), safe: clamp(24000 - Math.max(used, 20000), 0, 4000), truckAt: ph, truckLabel: `LTD ${F(L)}`, lost: used > 24000, served: used <= 24000,
            clock: `cycle ${k + 1}: ${F(L)} → ${L > 24000 ? 'STOCKOUT' : 'ok'} · ${ok}/${done} ok`, clockTone: L > 24000 && used > 24000 ? 'red' : 'soft',
            extra: [badge('z', 0.8, 2.9, 0.1, 'z = 4,000 / 5,000 = 0.8 → SL = 78.81%', 'accent')],
          });
        },
        text: {
          label: 'SL = Prob(LTD ≤ ROP), z = I_safety / σ_LTD',
          body: [
            'Play ten lead times. Lead-time demand averages 20,000 with standard deviation <strong>σ<sub>LTD</sub> = 5,000</strong>. Only when it exceeds 24,000 does the green pile run out.',
            'Measure the cushion in standard deviations:',
            '<span class="f">z = I<sub>safety</sub> / σ<sub>LTD</sub> = 4,000 / 5,000 = 0.8</span>',
            'From the normal table, Prob(Z ≤ 0.8) = 0.7881: in <strong>78.81%</strong> of cycles there is no stockout. (Excel: NORMDIST(24000, 20000, 5000, TRUE).) Here 8 of 10 cycles were clean, close to that.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const d = 14 * t;
          return ge({
            n: 28000 - 2000 * d, safe: 4000, count: (n) => `${F(n)}`, truckAt: d > 13 ? 1 : (d > 4 ? (d - 4) / 9 : 0), truckLabel: '28,000',
            clock: `I = 28,000/2 + 4,000 = 18,000 · {c7_day} ${F(d, 0)}`,
            extra: [badge('cost', 0.8, 2.9, 0.1, '€20 × 18,000 = €360,000/{yr} · T = 18,000/2,000 = 9 {days}', 'amber')],
          });
        },
        text: {
          label: 'I = Q/2 + I_safety',
          body: [
            'Over a 14-day cycle the yellow pile goes from 28,000 down to about 0 (cycle stock, average Q/2 = 14,000); the green 4,000 stays on average.',
            '<span class="f">I = Q/2 + I<sub>safety</sub> = 14,000 + 4,000 = 18,000 lamps</span><span class="f">holding cost = €20 × 18,000 = €360,000 per year</span><span class="f">flow time T = I / R = 18,000 / 2,000 = 9 days</span>',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => ge({ n: 20000, truckAt: 0, truckLabel: '10 {days}', clock: 'ROP = LTD → SL = 50%', clockTone: 'red', extra: [badge('a', 0.8, 2.9, 0.1, '15,000 … 25,000: half the time above 20,000', 'red')] }),
        text: {
          label: 'Watch out: "average" protection = 50%',
          body: [
            'With the original ROP of 20,000 there is no safety stock. If lead-time demand is symmetric around 20,000, it exceeds 20,000 in half of all cycles: <strong>service level 50%</strong>, a stockout every second cycle.',
            'Stockout risk exists <strong>only during the lead time</strong>: between ordering and delivery. That is why the cushion is sized on lead-time demand. Note: the stock on hand just before a delivery averages I<sub>safety</sub>; it is higher in quiet cycles and lower (even zero) in busy ones.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 88.49, tol: 0.05 },
        objs: () => ge({ n: 20000, safe: 6000, truckAt: 0, truckLabel: '10 {days}', clock: 'ROP 26,000 → SL = ?', clockTone: 'accent' }),
        text: {
          label: 'Task: raise the reorder point',
          body: [
            'The manager raises the reorder point to <strong>26,000</strong>. LTD is still 20,000 with σ<sub>LTD</sub> = 5,000.',
            'Normal table: Prob(Z ≤ 1.0) = 0.8413, Prob(Z ≤ 1.2) = 0.8849, Prob(Z ≤ 1.4) = 0.9192.',
            '<strong>What service level (in %) does he get?</strong>',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: () => ge({ n: 20000, safe: 6000, truckAt: 0, truckLabel: '10 {days}', clock: 'z = 6,000 / 5,000 = 1.2 → 88.49%', clockTone: 'green' }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">I<sub>safety</sub> = 26,000 − 20,000 = 6,000</span><span class="f">z = 6,000 / 5,000 = 1.2 → SL = 88.49%</span>',
            'Average stock rises to 14,000 + 6,000 = 20,000 lamps (€400,000 a year).',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  4. Safety stock for a target service level
   * ------------------------------------------------------------------ */
  const SLT = [['85%', 1.04, 5200, 15], ['90%', 1.28, 6406, 10], ['95%', 1.65, 8246, 5], ['99%', 2.33, 11686, 1]];
  function sl4(o) {
    const out = [];
    SLT.forEach(([lab, z, I, miss], i) => {
      const x = -5.6 + i * 3.6;
      out.push({ type: 'zone', id: 'sz' + i, x: x - 0.4, y: -2.2, w: 2.8, d: 2.4, style: o.hi === i ? 'green' : undefined });
      out.push({ type: 'pile', id: 'sp' + i, unit: 'box', mat: 'm-green', x, y: -1.8, cols: 5, rows: 2, n: o.grow != null ? I * o.grow : I, per: 500, max: 40, label: lab, count: `z ${z} · ${F(I)}`, tone: o.hi === i ? 'green' : 'soft' });
      out.push(badge('sm' + i, x + 1.0, 1.2 + (i % 2) * 0.9, 0.1, `${miss} / 100 {c7_cycles} short`, miss > 5 ? 'red' : 'soft'));
    });
    return out.concat(o.extra || []);
  }

  PL.lesson('c7-target', {
    part: 'ch7', order: 40, title: 'Safety stock for a target service level',
    floor: [-7, -3.2, 15.2, 6],
    steps: [
      {
        kind: 'concept',
        objs: () => ge({ n: 20000, safe: 5200, truckAt: 0, truckLabel: '10 {days}', clock: 'SL → z → I_safety → ROP', clockTone: 'accent' }),
        text: {
          label: 'Work backwards from the service you want',
          body: [
            'Usually managers set the service level first and ask how much stock it takes. Reverse the last lesson:',
            '<ol><li>Find z with Prob(Z ≤ z) = SL (table, or Excel NORMSINV(SL)).</li><li>I<sub>safety</sub> = z × σ<sub>LTD</sub>.</li><li>ROP = LTD + I<sub>safety</sub> (or directly NORMINV(SL, LTD, σ<sub>LTD</sub>)).</li></ol>',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => ge({ n: 20000, safe: 5200, truckAt: 0, truckLabel: '10 {days}', clock: '85% → z 1.04 → 5,200 → ROP 25,200', clockTone: 'green' }),
        text: {
          label: 'Example 7.4: GE wants 85%',
          body: [
            'GE Paris wants no stockout in 85% of cycles. Table: z = 1.04.',
            '<span class="f">I<sub>safety</sub> = 1.04 × 5,000 = 5,200 lamps</span><span class="f">ROP = 20,000 + 5,200 = 25,200</span>',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => sl4({ grow: Math.min(1, t * 1.2), extra: [badge('lay', 0, 2.9, 0.1, 'one layer = σ_LTD = 5,000 · layers = z', 'accent', true)] }),
        text: {
          label: 'I_safety = z × σ_LTD',
          body: [
            'On each green pile one full layer (10 boxes of 500) is exactly <strong>one σ<sub>LTD</sub> = 5,000 lamps</strong>. So z is simply the number of layers. Play: the piles grow to their z.',
            '<span class="f">85%: 1.04 × 5,000 = 5,200 · 90%: 1.28 → 6,406</span><span class="f">95%: 1.65 → 8,246 · 99%: 2.33 → 11,686</span>',
            'The red badges show how many cycles in 100 still run short.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => sl4({ hi: 3, extra: [badge('d', 0, 2.9, 0.1, '+1,206 · +1,840 · +3,440 for each next step', 'red', true)] }),
        text: {
          label: 'Watch out: the last percent is the most expensive',
          body: [
            'Safety stock grows <strong>faster than</strong> the service level:',
            '<ul><li>85% → 90%: +1,206 lamps.</li><li>90% → 95%: +1,840 lamps.</li><li>95% → 99%: +3,440 lamps.</li></ul>',
            'Each extra percent of service costs more than the previous one. Choosing the point is a strategic decision about how you want to compete, not a technical detail.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 29800, tol: 1 },
        objs: () => ge({ n: 20000, safe: 9800, safeCount: () => '?', truckAt: 0, truckLabel: '10 {days}', clock: 'SL 97.5% (z = 1.96) → ROP = ?', clockTone: 'accent' }),
        text: {
          label: 'Task: 97.5% service',
          body: [
            'GE Paris wants a <strong>97.5%</strong> service level (z = 1.96). LTD = 20,000, σ<sub>LTD</sub> = 5,000.',
            '<strong>What reorder point should it use?</strong>',
          ],
          unit: 'lamps',
        },
      },
      {
        kind: 'solution',
        objs: () => ge({ n: 20000, safe: 9800, truckAt: 0, truckLabel: '10 {days}', clock: '20,000 + 1.96 × 5,000 = 29,800', clockTone: 'green' }),
        text: {
          label: 'Solution',
          body: ['<span class="f">I<sub>safety</sub> = 1.96 × 5,000 = 9,800</span><span class="f">ROP = 20,000 + 9,800 = 29,800 lamps</span>', 'Almost twice the safety stock of the 85% policy, for 12.5 points more service.'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  5. Newsvendor — Big George
   * ------------------------------------------------------------------ */
  function store(o) {
    return [
      { type: 'zone', id: 'st', x: -3.6, y: -2.4, w: 5.6, d: 3.2, label: '{c7_store}' },
      { type: 'pile', id: 'tv', unit: 'crate', x: -3.0, y: -1.9, cols: 6, rows: 3, n: o.n, per: 5, max: 60, count: o.count || ((n) => `${F(n)} {c7_tvs}`), tone: o.tone || 'blue' },
      { type: 'flow', id: 'buy', unit: 'person', mat: 'm-green', path: [[2.4, -0.9], [5.8, -0.9]], gap: 1.0, speed: 0.6, on: o.served !== false },
      { type: 'flow', id: 'lost', unit: 'person', mat: 'm-red', path: [[2.4, 0.4], [5.4, 2.2]], gap: 0.8, speed: 0.7, on: !!o.lost },
      { type: 'mover', id: 'salv', unit: 'truck', path: [[-6.6, 2.0], [-2.2, 2.0], [-2.2, 2.01]], at: o.salvAt == null ? 0 : o.salvAt, label: o.salvLabel || '{c7_salvage} $1,700' },
      sign('px', 5.4, -2.6, 1.4, 'p $2,500 · c $1,800 · v $1,700', 'MB = $700 · MC = $100'),
      ...(o.clock ? [badge('clk', -0.6, -3.6, 2.9, o.clock, o.clockTone || 'soft', true)] : []),
      ...(o.extra || []),
    ];
  }
  const PCUM = { 100: 0.02, 110: 0.07, 120: 0.15, 130: 0.24, 140: 0.35, 150: 0.51, 160: 0.71, 170: 0.86, 180: 0.94, 190: 0.99, 200: 1 };
  const TABLE = '<table class="tbl"><tr><th>demand r</th><td>100</td><td>110</td><td>120</td><td>130</td><td>140</td><td>150</td><td>160</td><td>170</td><td>180</td><td>190</td><td>200</td></tr><tr><th>P(R = r)</th><td>.02</td><td>.05</td><td>.08</td><td>.09</td><td>.11</td><td>.16</td><td>.20</td><td>.15</td><td>.08</td><td>.05</td><td>.01</td></tr><tr><th>P(R ≤ r)</th><td>.02</td><td>.07</td><td>.15</td><td>.24</td><td>.35</td><td>.51</td><td>.71</td><td>.86</td><td>.94</td><td>.99</td><td>1</td></tr></table>';

  PL.lesson('c7-news', {
    part: 'ch7', order: 50, title: 'Newsvendor: how many TVs to order (Big George)',
    floor: [-7.6, -3.2, 15, 6.2],
    steps: [
      {
        kind: 'concept',
        objs: () => store({ n: 150, clock: 'one order · one season' }),
        text: {
          label: 'One order before uncertain demand',
          body: [
            'Fashion goods, newspapers, Christmas trees, a model that will be replaced next year: you order <strong>once</strong>, then the season decides. Too few, and customers leave; too many, and the leftovers are sold off cheaply. This is the <strong>newsvendor problem</strong>.',
            'Two numbers drive it:',
            '<ul><li><strong>MB = p − c</strong>: profit lost on each customer you turn away (underage cost).</li><li><strong>MC = c − v</strong>: loss on each unit left over, with v the salvage value (overage cost).</li></ul>',
            'Unlike EOQ there are no economies of scale here, only uncertainty.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => store({ n: 150, clock: 'mean demand 151.6' }),
        text: {
          label: 'Example 7.5: a 54" plasma TV',
          body: [
            'Big George Appliances sells the TV at <strong>p = $2,500</strong>, buys it at <strong>c = $1,800</strong>, and can dump leftovers at year end for <strong>v = $1,700</strong>. So MB = <strong>$700</strong>, MC = <strong>$100</strong>. Demand forecast:',
            TABLE,
            'Mean demand is <strong>151.6</strong>. Ordering about 150 gives a 49% chance of running out and a 51% chance of leftovers.',
          ],
        },
      },
      {
        kind: 'sim', dur: 10,
        objs: (t) => {
          const sold = 150 * Math.min(1, t / 0.7);
          const left = 180 - sold;
          return store({ n: t < 0.75 ? left : 30, served: t < 0.7, salvAt: t > 0.75 ? Math.min(1, (t - 0.75) * 5) : 0, salvLabel: t > 0.75 ? '30 × −$100' : undefined, clock: t < 0.7 ? `Q 180 · sold ${F(sold)}` : 'demand 150 → 30 left · −$3,000', clockTone: t < 0.7 ? 'soft' : 'amber' });
        },
        text: {
          label: 'Order 180, demand 150',
          body: [
            'Big George orders 180 and only 150 customers come. 30 TVs go to the salvage buyer at $1,700: a loss of <strong>$100 each, $3,000</strong> in total. Annoying, but small.',
          ],
        },
      },
      {
        kind: 'sim', dur: 10,
        objs: (t) => {
          const dem = 190 * t;
          const short = Math.max(0, dem - 150);
          return store({ n: Math.max(0, 150 - dem), lost: short > 0, served: short <= 0, tone: short > 0 ? 'red' : 'blue', clock: `Q 150 · demand ${F(dem)} · {c7_lost} ${F(short)}`, clockTone: short > 0 ? 'red' : 'soft' });
        },
        text: {
          label: 'Order 150, demand 190',
          body: [
            'Now he orders 150 and 190 customers come. 40 are turned away: <strong>40 × $700 = $28,000</strong> of profit lost. A missing TV hurts seven times more than a leftover one.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const k = Math.min(4, Math.floor(t * 5));
          const Q = [140, 150, 160, 170, 180][k], p = PCUM[Q];
          const go = p < 0.875;
          return store({
            n: Q, clock: `Q ${Q}: P(R ≤ ${Q}) = ${p.toFixed(2)} ${go ? '< 0.875 → add 10' : '≥ 0.875 → stop'}`, clockTone: go ? 'soft' : 'green',
            extra: [
              { type: 'pile', id: 'mb', unit: 'coin', mat: 'm-green', x: -6.4, y: -1.6, cols: 1, rows: 1, n: 7, label: 'MB $700', count: '7 coins', tone: 'green' },
              { type: 'pile', id: 'mc', unit: 'coin', mat: 'm-red', x: -6.4, y: 0.2, cols: 1, rows: 1, n: 1, label: 'MC $100', count: '1 coin', tone: 'red' },
              badge('cr', 3.0, 2.9, 0.1, 'SL* = MB / (MB + MC) = 700 / 800 = 0.875', 'accent', true),
            ],
          });
        },
        text: {
          label: 'Critical ratio: SL* = MB / (MB + MC)',
          body: [
            'Think about one more TV. It earns $700 if demand is larger than Q (probability P(R > Q)), and loses $100 if not (P(R ≤ Q)). Keep adding TVs while the expected gain beats the expected loss. They balance at:',
            '<span class="f">SL* = Prob(R ≤ Q*) = MB / (MB + MC) = 700 / (700 + 100) = 0.875</span>',
            'Play: Big George adds TVs ten at a time and reads the cumulative row of the table. At 170, P = 0.86 < 0.875, so add more; at 180, P = 0.94 ≥ 0.875: stop. <strong>Q* = 180</strong>.',
            'Seven green coins against one red: stock so that running short is 7 times less likely than having leftovers.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => store({
          n: 180, clock: 'Q* = 180 → E[profit] = $102,720', clockTone: 'green',
          extra: [badge('e1', -5.4, 2.6, 0.1, '170: $102,600', 'soft'), badge('e2', -1.6, 3.0, 0.1, '180: $102,720', 'green'), badge('e3', 2.0, 2.6, 0.1, '190: $102,200', 'soft')],
        }),
        text: {
          label: 'Check by brute force (Table 7.4)',
          body: [
            'The book also computes expected profit for every Q. At Q = 160, for example: if demand is 100 he earns 100 × 700 − 60 × 100 = $64,000 (probability 0.02), and so on; the weighted sum is $101,280.',
            '<span class="f">Q: 100 → $70,000 · 150 → $98,360 · 160 → $101,280</span><span class="f">170 → $102,600 · 180 → $102,720 · 190 → $102,200 · 200 → $101,280</span>',
            'The best is 180, the same answer as the critical ratio, with far less work.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => store({ n: 180, clock: 'order 180, not the mean 152', clockTone: 'amber' }),
        text: {
          label: 'Watch out',
          body: [
            '<ul><li><strong>Do not order the mean.</strong> The best quantity depends on prices, not only on demand. Here it is 28 TVs above the mean.</li><li>SL* depends <strong>only on MB and MC</strong>. Bigger margin → stock more; costlier leftovers → stock less. A cheap way to get rid of extras (a good salvage price) <em>raises</em> the right service level.</li><li>The profit curve is <strong>flat</strong> near the top (170, 180, 190 differ by a few hundred dollars), so small errors in Q cost little.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 150, tol: 0.5 },
        objs: () => store({ n: 150, count: () => 'Q* = ?', clock: 'v = $1,100 → MC = $700', clockTone: 'accent' }).map((o) => (o.id === 'px' ? Object.assign({}, o, { text: 'p $2,500 · c $1,800 · v $1,100', sub: 'MB = $700 · MC = $700' }) : o)),
        text: {
          label: 'Task: a worse salvage deal',
          body: [
            'The salvage buyer now pays only <strong>$1,100</strong> per leftover TV. Price and cost are unchanged, demand table as before.',
            '<strong>How many TVs should Big George order?</strong>',
          ],
          unit: 'TVs',
        },
      },
      {
        kind: 'solution',
        objs: () => store({ n: 150, clock: 'SL* = 700/1,400 = 0.5 → Q* = 150', clockTone: 'green' }).map((o) => (o.id === 'px' ? Object.assign({}, o, { text: 'p $2,500 · c $1,800 · v $1,100', sub: 'MB = $700 · MC = $700' }) : o)),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">MC = 1,800 − 1,100 = 700 → SL* = 700 / (700 + 700) = 0.5</span>',
            'Smallest Q with P(R ≤ Q) ≥ 0.5: P(R ≤ 140) = 0.35, P(R ≤ 150) = 0.51 → <strong>Q* = 150</strong>. Worse salvage, 30 fewer TVs.',
          ],
        },
      },
    ],
  });

  PL.lesson('c7-news-normal', {
    part: 'ch7', order: 55, title: 'Newsvendor with normal demand',
    floor: [-7.6, -3.2, 15, 6.2],
    steps: [
      {
        kind: 'concept',
        objs: () => store({ n: 152, clock: 'Q* = R + z × σ_R' }),
        text: {
          label: 'When demand is roughly normal',
          body: [
            'Often you know only the mean demand R and its standard deviation σ<sub>R</sub>. Then:',
            '<ol><li>Critical ratio SL* = MB / (MB + MC).</li><li>z = NORMSINV(SL*).</li><li><span class="f">Q* = R + z × σ<sub>R</sub></span> (Excel: NORMINV(SL*, R, σ<sub>R</sub>)).</li></ol>',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => store({ n: 177.41, clock: 'Q* = 151.6 + 1.15 × 22.44 = 177.41', clockTone: 'green' }),
        text: {
          label: 'Example 7.7: Big George, normal version',
          body: [
            'From the table: mean 151.6, variance 503.44, so <strong>σ<sub>R</sub> = 22.44</strong>. SL* = 0.875 gives <strong>z = 1.15</strong>.',
            '<span class="f">Q* = 151.6 + 1.15 × 22.44 = 177.41 TVs</span>',
            'Close to the exact 180; the gap comes from treating demand in steps of 10 as a smooth curve.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => store({
          n: 151.6, count: () => 'mean R = 151.6', clock: 'Q* = 151.6 + 25.8 = 177.4', clockTone: 'accent',
          extra: [{ type: 'pile', id: 'ss', unit: 'crate', mat: 'm-green', x: -3.0, y: -0.2, cols: 6, rows: 1, n: 25.8 * Math.min(1, t * 1.3), per: 5, label: 'z × σ_R = 1.15 × 22.44', count: (n) => `+${F(n, 1)}`, tone: 'green' }],
        }),
        text: {
          label: 'Q* = R + z × σ_R: a one-season safety stock',
          body: [
            'The blue pile is the average demand, 151.6 TVs. The green row added in front is <strong>z × σ<sub>R</sub> = 1.15 × 22.44 ≈ 25.8 TVs</strong>: the single-period version of safety stock.',
            'Q* grows with the critical ratio, with mean demand, and (as long as SL* > 50%) with σ<sub>R</sub>: more uncertainty, bigger cushion.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: (t) => store({
          n: 151.6 - 18.8 * Math.min(1, t * 1.3), count: (n) => `${F(n, 1)}`, tone: 'red', clock: 'MB < MC → z < 0 → order below the mean', clockTone: 'red',
        }).map((o) => (o.id === 'px' ? Object.assign({}, o, { text: 'p $2,000 · c $1,800 · v $1,000', sub: 'MB = $200 · MC = $800', tone: 'red' }) : o)),
        text: {
          label: 'Watch out: negative safety stock',
          body: [
            'If a leftover costs more than a lost sale (MB < MC), then SL* < 50%, z is negative, and you should order <strong>less than the mean</strong>.',
            'Our illustration: price $2,000, salvage $1,000 → MB = $200, MC = $800, SL* = 0.2, z ≈ −0.84, Q* = 151.6 − 0.84 × 22.44 ≈ <strong>132.7</strong>.',
            'The book lists many newsvendor decisions: choosing a phone data plan (200 MB for $35 vs 5 GB for $60), Netflix buying Blu-ray discs, a health savings account amount, Delta overbooking a 350-seat flight, Amgen\'s capacity for Enbrel.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 163.3, tol: 0.3 },
        objs: () => store({ n: 163.3, count: () => 'Q* = ?', clock: 'v = $1,500 · z(0.70) = 0.52', clockTone: 'accent' }).map((o) => (o.id === 'px' ? Object.assign({}, o, { text: 'p $2,500 · c $1,800 · v $1,500', sub: 'MB = ? · MC = ?' }) : o)),
        text: {
          label: 'Task: salvage at $1,500',
          body: [
            'Salvage value drops to <strong>$1,500</strong>. Use the normal approximation: mean 151.6, σ<sub>R</sub> = 22.44. Hint: the z for 0.70 is 0.52.',
            '<strong>What is Q*?</strong> (one decimal)',
          ],
          unit: 'TVs',
        },
      },
      {
        kind: 'solution',
        objs: () => store({ n: 163.3, clock: '151.6 + 0.52 × 22.44 = 163.3', clockTone: 'green' }).map((o) => (o.id === 'px' ? Object.assign({}, o, { text: 'p $2,500 · c $1,800 · v $1,500', sub: 'MB = $700 · MC = $300' }) : o)),
        text: {
          label: 'Solution',
          body: ['<span class="f">MC = 1,800 − 1,500 = 300 → SL* = 700 / 1,000 = 0.70 → z = 0.52</span><span class="f">Q* = 151.6 + 0.52 × 22.44 ≈ 163.3 TVs</span>'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  6. Fixed lead time
   * ------------------------------------------------------------------ */
  function days(t, n) {
    const out = [];
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const d = 2000 + 1500 * Math.sin(2 * Math.PI * (t * (1 + (i * 0.37) % 1.3) + i * 0.29));
      sum += d;
      const x = -6.6 + i * 1.0;
      out.push({ type: 'pile', id: 'd' + i, unit: 'box', mat: 'm-yellow', x, y: -1.6 + (i % 2) * 0.9, cols: 2, rows: 2, n: d, per: 250, max: 20 });
    }
    out.push({ type: 'pile', id: 'sum', unit: 'box', mat: 'm-yellow', x: 4.2, y: -2.0, cols: 6, rows: 4, n: sum, per: 500, max: 80, label: `${n} {days}`, count: `${F(sum)}`, tone: 'accent' });
    return { objs: out, sum };
  }

  PL.lesson('c7-lead', {
    part: 'ch7', order: 60, title: 'Longer lead time, more safety stock',
    floor: GEF,
    steps: [
      {
        kind: 'concept',
        objs: () => ge({ n: 20000, safe: 8246, truckAt: 0.2, truckLabel: '10 {days}', clock: 'LTD = L × R = 10 × 2,000 = 20,000' }),
        text: {
          label: 'Lead time decides what you must cover',
          body: [
            'Safety stock protects against surprises <em>during the lead time</em>. A longer lead time means more days of demand to cover, and more room for surprises.',
            'If daily demands are independent, with mean R and standard deviation σ<sub>R</sub>:',
            '<span class="f">LTD = L × R</span><span class="f">σ<sub>LTD</sub> = √L × σ<sub>R</sub></span>',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const r = days(t, 10);
          return r.objs.concat([badge('b1', -2.2, 1.6, 0.1, 'each day: 2,000 ± 1,581', 'soft'), badge('b2', 3.4, 2.4, 0.1, '10 days: 20,000 ± 5,000 (= √10 × 1,581), not ± 15,810', 'accent', true)]);
        },
        text: {
          label: 'σ_LTD = √L × σ_R',
          body: [
            'Ten small piles are ten days of demand at GE Paris: each is 2,000 on average with σ<sub>R</sub> = <strong>1,581</strong>. The big pile is their sum, the lead-time demand. Play and watch the piles move.',
            'Busy days and quiet days partly cancel, so the sum swings far less than 10 × 1,581. Variances add, not standard deviations:',
            '<span class="f">σ<sub>LTD</sub> = √(10 × 1,581²) = √10 × 1,581 = 5,000</span>',
            'Read backwards, this is how the book gets σ<sub>R</sub> = 5,000 / √10 = 1,581.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => ge({ n: 40000, safe: 11666, truckAt: 0.1, truckLabel: '{c7_ocean}: 20 {days}', clock: 'σ = √20 × 1,581 = 7,070 → 1.65 × 7,070 = 11,666', clockTone: 'amber', extra: [{ type: 'pile', id: 'old', unit: 'box', mat: 'm-ghost', x: 1.6, y: -0.3, cols: 3, rows: 2, n: 8246, per: 500, count: 'was 8,246', tone: 'soft' }] }).map((o) => (o.id === 'cyc' ? Object.assign({}, o, { count: () => 'LTD 40,000' }) : o)),
        text: {
          label: 'Example 7.8: ship by sea?',
          body: [
            'A cheaper ocean carrier would double the lead time to Paris from 10 to <strong>20 days</strong>. At 95% service:',
            '<span class="f">σ<sub>LTD</sub> = √20 × 1,581 = 7,070</span><span class="f">I<sub>safety</sub> = 1.65 × 7,070 = 11,666 lamps</span>',
            'That is <strong>3,420 more</strong> than the 8,246 needed with a 10-day lead time: <strong>+41.4%</strong>.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => ge({ n: 40000, safe: 11666, truckAt: 0.5, truckLabel: '{c7_ocean}: 20 {days}', clock: 'L × 2 → safety × 1.41', clockTone: 'amber' }),
        text: {
          label: 'Watch out: judge the carrier on total cost',
          body: [
            '<ul><li>Safety stock grows with <strong>√L</strong>, not L: doubling the lead time multiplies it by about 1.41, not 2.</li><li>But it still grows. Also, the stock on the water (pipeline, R × L) doubles from 20,000 to 40,000 lamps.</li><li>Pick a transport mode or supplier on <strong>total cost</strong>: price + transport + inventory, never on the unit price alone.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 5833, tol: 15 },
        objs: () => ge({ n: 10000, safe: 5833, safeCount: () => '?', truckAt: 0.6, truckLabel: '5 {days}', clock: 'L = 5 {days} · σ_R = 1,581 · SL 95% (z 1.65)', clockTone: 'accent' }),
        text: {
          label: 'Task: a closer supplier',
          body: [
            'GE switches to a supplier only <strong>5 days</strong> away. Daily demand: mean 2,000, σ<sub>R</sub> = 1,581. Target 95% (z = 1.65).',
            '<strong>What safety stock is needed?</strong>',
          ],
          unit: 'lamps',
        },
      },
      {
        kind: 'solution',
        objs: () => ge({ n: 10000, safe: 5833, truckAt: 0.6, truckLabel: '5 {days}', clock: '1.65 × √5 × 1,581 ≈ 5,833', clockTone: 'green' }),
        text: {
          label: 'Solution',
          body: ['<span class="f">σ<sub>LTD</sub> = √5 × 1,581 ≈ 3,535</span><span class="f">I<sub>safety</sub> = 1.65 × 3,535 ≈ 5,833 lamps</span>', 'Halving the lead time cuts safety stock by about 29% (8,246 → 5,833).'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  7. Lead-time variability
   * ------------------------------------------------------------------ */
  PL.lesson('c7-leadvar', {
    part: 'ch7', order: 70, title: 'Unreliable lead times',
    floor: GEF,
    steps: [
      {
        kind: 'concept',
        objs: () => ge({ n: 20000, safe: 8246, truckAt: 0.4, truckLabel: '8 … 12 {days}', clock: 'L = 10 ± 2 {days}' }),
        text: {
          label: 'When the truck itself is unpredictable',
          body: [
            'So far the truck took exactly 10 days. Real suppliers are late or early. If the lead time varies (mean L, standard deviation σ<sub>L</sub>), lead-time demand varies for two reasons: daily demand, and the number of days you must cover.',
          ],
        },
      },
      {
        kind: 'sim', dur: 12,
        objs: (t) => {
          const d = 12 * t, used = 2000 * d, short = Math.max(0, used - 28246);
          return ge({ n: Math.max(0, 20000 - used), safe: clamp(28246 - Math.max(used, 20000), 0, 8246), truckAt: d / 12, truckLabel: 'late: 12 {days}', lost: short > 0, served: short <= 0, clock: `{c7_day} ${F(d, 1)} · ${F(used)} {c7_lamps} used`, clockTone: d > 10 ? 'red' : 'soft' });
        },
        text: {
          label: 'Two days late',
          body: [
            'Demand is a perfectly normal 2,000 a day, but the truck arrives on day 12 instead of 10. The extra two days eat 4,000 lamps of the cushion. Combine a late truck with a busy week and the shelf runs dry.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: () => [
          ...ge({ n: 0, count: null, safe: 0, served: false, clock: 'σ_LTD = √(L·σ_R² + R²·σ_L²)', clockTone: 'accent' }).filter((o) => !['cyc', 'safe'].includes(o.id)),
          { type: 'pile', id: 'v1', unit: 'box', mat: 'm-blue', x: -0.9, y: -2.1, cols: 5, rows: 5, n: 25, label: 'L·σ_R² = 10 × 1,581²', count: '25.0 M', tone: 'blue' },
          { type: 'pile', id: 'v2', unit: 'box', mat: 'm-yellow', x: 1.4, y: -2.1, cols: 4, rows: 4, n: 16, label: 'R²·σ_L² = 2,000² × 2²', count: '16.0 M', tone: 'amber' },
          { type: 'pile', id: 'v3', unit: 'box', mat: 'm-green', x: -0.9, y: 0.0, cols: 7, rows: 2, n: 41, label: 'sum 41.0 M → √ = 6,403', count: '6,403', tone: 'green' },
        ],
        text: {
          label: 'σ_LTD = √(L·σ_R² + R²·σ_L²)',
          body: [
            'Uncertainty adds up in <strong>squares</strong>. Each box is one million "lamps²":',
            '<ul><li>Blue square (5 × 5): demand noise, L·σ<sub>R</sub>² = 10 × 1,581² ≈ 25.0 million.</li><li>Yellow square (4 × 4): lead-time noise, R²·σ<sub>L</sub>² = 2,000² × 2² = 16.0 million.</li></ul>',
            'Together 41.0 million boxes, like the sides of a right triangle:',
            '<span class="f">σ<sub>LTD</sub> = √40,995,610 ≈ 6,403 lamps</span>',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => ge({ n: 20000, safe: 10565, truckAt: 0.4, truckLabel: '10 ± 2 {days}', clock: '1.65 × 6,403 = 10,565 (was 8,246)', clockTone: 'amber' }),
        text: {
          label: 'Example 7.9: the price of unreliability',
          body: [
            'L = 10 days, σ<sub>L</sub> = 2 days, R = 2,000/day, σ<sub>R</sub> = 1,581/day, target 95%:',
            '<span class="f">I<sub>safety</sub> = 1.65 × 6,403 ≈ 10,565 lamps</span>',
            'With a perfectly punctual 10-day supplier it was 8,246. Unreliability alone costs <strong>2,319 lamps</strong> of safety stock (and €46,000 a year at €20 each).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => ge({ n: 20000, safe: 10565, truckAt: 0.4, truckLabel: '10 ± 2 {days}', clock: 'SL · demand ± · lead time ±', clockTone: 'soft' }),
        text: {
          label: 'Watch out: forecasting is not a cure-all',
          body: [
            'Safety stock has three drivers:',
            '<ol><li>the service level you want;</li><li>the mean and uncertainty of demand;</li><li>the mean and uncertainty of the lead time.</li></ol>',
            'Better forecasting attacks only part of driver 2. Shorter and more reliable lead times matter just as much. A supplier who always delivers on time adds directly to your bottom line.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 8885, tol: 15 },
        objs: () => ge({ n: 20000, safe: 8885, safeCount: () => '?', truckAt: 0.4, truckLabel: '10 ± 1 {days}', clock: 'σ_L = 1 {day} → I_safety = ?', clockTone: 'accent' }),
        text: {
          label: 'Task: a more punctual supplier',
          body: [
            'The supplier improves: lead time 10 days with σ<sub>L</sub> = <strong>1 day</strong>. R = 2,000, σ<sub>R</sub> = 1,581 (L·σ<sub>R</sub>² ≈ 24,995,610), 95% (z = 1.65).',
            '<strong>What safety stock is needed?</strong>',
          ],
          unit: 'lamps',
        },
      },
      {
        kind: 'solution',
        objs: () => ge({ n: 20000, safe: 8885, truckAt: 0.4, truckLabel: '10 ± 1 {days}', clock: '1.65 × √28,995,610 ≈ 8,885', clockTone: 'green' }),
        text: {
          label: 'Solution',
          body: ['<span class="f">σ<sub>LTD</sub>² = 24,995,610 + 2,000² × 1² = 28,995,610 → σ<sub>LTD</sub> ≈ 5,385</span><span class="f">I<sub>safety</sub> = 1.65 × 5,385 ≈ 8,885 lamps</span>', 'Halving the lead-time spread saves about 1,680 lamps.'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  8. Pooling — seven warehouses
   * ------------------------------------------------------------------ */
  const PX = [-6.4, -3.4, -0.4, 2.6, -4.9, -1.9, 1.1], PY = [-2.4, -2.4, -2.4, -2.4, 0.6, 0.6, 0.6];
  function seven(o) {
    const out = [];
    for (let i = 0; i < 7; i++) {
      out.push({ type: 'machine', id: 'w' + i, look: 'building', x: PX[i], y: PY[i], w: 1.5, d: 1.2, h: 0.8, dim: o.dimAll || (o.only && i >= o.only) });
      out.push({ type: 'pile', id: 'wp' + i, unit: 'box', mat: 'm-green', x: PX[i] + 1.0, y: PY[i] - 0.5, cols: 2, rows: 3, n: o.each, per: 1000, max: 20, dim: o.only && i >= o.only });
    }
    if (o.central) {
      out.push({ type: 'machine', id: 'cw', look: 'building', x: 6.6, y: -0.6, w: 2.6, d: 2.2, h: 1.3, label: '{c7_central}', tone: 'green' });
      out.push({ type: 'pile', id: 'cp', unit: 'box', mat: 'm-green', x: 5.4, y: 1.0, cols: 6, rows: 2, n: o.central, per: 1000, max: 40, count: (n) => `${F(n)}`, tone: 'green' });
    }
    return out.concat(o.extra || []);
  }

  PL.lesson('c7-pool', {
    part: 'ch7', order: 80, title: 'Pooling: seven warehouses into one',
    floor: [-7.8, -3.4, 16.4, 6.6],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => {
          const a = 20000 + 5000 * Math.sin(2 * Math.PI * 2 * t), b = 20000 + 5000 * Math.sin(2 * Math.PI * (3 * t + 0.5));
          return [
            { type: 'machine', id: 'w0', look: 'building', x: -5.4, y: -1.2, w: 1.8, d: 1.4, h: 0.9, label: 'A' },
            { type: 'pile', id: 'pa', unit: 'box', mat: 'm-yellow', x: -4.2, y: -1.8, cols: 3, rows: 3, n: a, per: 1000, count: `${F(a)}` },
            { type: 'machine', id: 'w1', look: 'building', x: -1.4, y: -1.2, w: 1.8, d: 1.4, h: 0.9, label: 'B' },
            { type: 'pile', id: 'pb', unit: 'box', mat: 'm-yellow', x: -0.2, y: -1.8, cols: 3, rows: 3, n: b, per: 1000, count: `${F(b)}` },
            { type: 'pile', id: 'pab', unit: 'box', mat: 'm-green', x: 3.6, y: -1.9, cols: 5, rows: 4, n: a + b, per: 1000, max: 60, label: 'A + B', count: `${F(a + b)}`, tone: 'green' },
            badge('k', 0, 2.4, 0.1, 'each 20,000 ± 5,000 · together 40,000 ± 7,071 (not ± 10,000)', 'accent'),
          ];
        },
        text: {
          label: 'Ups and downs cancel',
          body: [
            'Two warehouses face independent lead-time demand of 20,000 ± 5,000 each. Play: when A is busy, B is often quiet. The combined demand swings by √2 × 5,000 ≈ 7,071, not 10,000.',
            '<strong>Principle of aggregation</strong>: the standard deviation of a sum is smaller than the sum of the standard deviations. One shared cushion can do the work of two.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => seven({ each: 8246, extra: [badge('s', 4.6, -3.4, 2.4, '7 × 8,246 = 57,722 {c7_lamps}', 'blue', true)] }),
        text: {
          label: 'Example 7.10: GE\'s seven warehouses',
          body: [
            'GE Lighting served Austria, Belgium, France, Germany, the Netherlands, Luxembourg and Switzerland from <strong>seven warehouses</strong>, each like Paris: LTD 20,000, σ<sub>LTD</sub> 5,000, 95% service → 8,246 lamps of safety stock each.',
            '<span class="f">decentralized safety stock = 7 × 8,246 = 57,722 lamps</span>',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => {
          const k = Math.min(1, t * 1.2);
          return seven({ each: 8246 * (1 - k), central: 21828 * k, dimAll: k > 0.5, extra: [badge('s', 4.6, -3.4, 2.4, k < 1 ? '57,722 → …' : '21,828 (−35,894, −62%)', k < 1 ? 'soft' : 'green', true)] });
        },
        text: {
          label: 'Centralized: I_safety = z × √N × σ_LTD',
          body: [
            'A task force proposed one central warehouse, same 10-day lead time. Play: the seven green piles move into one.',
            '<span class="f">central LTD = 7 × 20,000 = 140,000</span><span class="f">σ = √7 × 5,000 = 13,229</span><span class="f">I<sub>safety</sub> = 1.65 × 13,229 = 21,828 lamps</span>',
            'Saving: 35,894 lamps, <strong>62%</strong>, a factor √7 = 2.65. <strong>Square-root law</strong>: total safety stock grows with the square root of the number of stocking points.',
          ],
          note: { title: 'Bonus', text: 'Centralizing also cuts cycle inventory through bigger, more frequent orders (Chapter 6).' },
        },
      },
      {
        kind: 'edge',
        objs: () => seven({ each: 0, central: 21828, dimAll: true, extra: [badge('r', 0, 2.8, 0.1, 'ρ = 0 → ÷ √2 · ρ < 0 → more · ρ = 1 → no gain', 'red', true)] }),
        text: {
          label: 'Watch out: when pooling does not pay',
          body: [
            '<ul><li><strong>Correlated demand.</strong> For two sites the pooled cushion is z·√(2(1+ρ))·σ<sub>LTD</sub>. If demands move together (ρ → 1) the safety-stock gain disappears (scale economies in cycle stock remain). Negatively correlated demand (ρ < 0) makes pooling even better.</li><li><strong>Distance.</strong> A central warehouse is farther from customers: slower delivery, higher outbound shipping, possibly lost demand.</li><li><strong>Borders.</strong> Language, culture and regulation. GE finally chose a <strong>hybrid</strong> network.</li></ul>',
          ],
        },
      },
      {
        kind: 'concept', dur: 8, loop: true,
        objs: (t) => seven({ each: 8246, extra: [{ type: 'mover', id: 'tr', unit: 'truck', path: [[-3.4, -0.6], [2.6, -0.6]], at: t, label: 'transshipment' }, badge('v', 4.6, -3.4, 2.4, 'virtual pooling', 'green', true)] }),
        text: {
          label: 'Pooling without one big warehouse',
          body: [
            'Physical centralization is not required; what matters is <strong>shared access</strong> to stock:',
            '<ul><li><strong>Virtual centralization</strong>: stock stays local, but every site sees every other site\'s stock, and fast transshipment covers shortages (Okuma America\'s "Okumalink" for 46 distributors; W.W. Grainger).</li><li><strong>Specialization</strong>: each warehouse keeps all the safety stock of the products its region mostly buys.</li><li><strong>Component commonality</strong>: build to order from shared parts (Dell, HP, Apple); one parts stock serves many products, and parts are cheaper to hold. Works if customers accept the wait.</li><li><strong>Product substitution</strong>: a customer who accepts a similar product draws on another item\'s stock.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 16500, tol: 5 },
        objs: () => seven({ each: 8250, only: 4, extra: [badge('s', 4.6, -3.4, 2.4, '4 → 1: I_safety = ?', 'accent', true)] }),
        text: {
          label: 'Task: merge four warehouses',
          body: [
            'Four warehouses each face σ<sub>LTD</sub> = 5,000 (independent) and want 95% service (z = 1.65), so each holds 8,250.',
            '<strong>How much safety stock does one central warehouse need for all four?</strong>',
          ],
          unit: 'lamps',
        },
      },
      {
        kind: 'solution',
        objs: () => seven({ each: 0, only: 4, central: 16500, extra: [badge('s', 4.6, -3.4, 2.4, '1.65 × √4 × 5,000 = 16,500', 'green', true)] }),
        text: {
          label: 'Solution',
          body: ['<span class="f">I<sub>safety</sub> = 1.65 × √4 × 5,000 = 16,500 lamps</span>', 'Versus 4 × 8,250 = 33,000: half, a factor √4 = 2.'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  9. Postponement
   * ------------------------------------------------------------------ */
  function shirts(o) {
    const mix = o.mix || [1, 1, 1];
    const col = (id, x, y, n, mat) => ({ type: 'pile', id, unit: 'box', mat, x, y, cols: 2, rows: 2, n, max: 12 });
    return [
      sign('la', -6.6, -1.6, 1.4, '{c7_lineA}', null, 'red'),
      { type: 'machine', id: 'a1', look: 'station', x: -4.2, y: -1.6, mat: 'm-red', label: '{c7_dye}', sub: '1 {c7_wk}' },
      { type: 'flow', id: 'fa', unit: 'box', mat: 'm-blue', path: [[-3.4, -1.4], [-1.6, -1.4]], gap: 0.6, speed: 0.5 },
      { type: 'machine', id: 'a2', look: 'station', x: -0.8, y: -1.6, label: '{c7_sew}', sub: '1 {c7_wk}' },
      col('ar', 1.2, -2.3, o.aR == null ? 4 : o.aR, 'm-red'), col('ab', 2.4, -2.3, o.aB == null ? 4 : o.aB, 'm-blue'), col('ay', 3.6, -2.3, o.aY == null ? 4 : o.aY, 'm-yellow'),
      sign('lb', -6.6, 1.6, 1.4, '{c7_lineB}', null, 'green'),
      { type: 'machine', id: 'b1', look: 'station', x: -4.2, y: 1.6, label: '{c7_sew}', sub: '1 {c7_wk}' },
      { type: 'pile', id: 'bw', unit: 'box', mat: 'm-white', x: -2.6, y: 0.9, cols: 3, rows: 3, n: o.bW == null ? 9 : o.bW, label: '{c7_white}', tone: 'soft' },
      { type: 'machine', id: 'b2', look: 'station', x: 0.6, y: 1.6, mat: 'm-red', label: '{c7_dye}', sub: o.bSub || '1 {c7_wk}', status: 'run' },
      { type: 'flow', id: 'fb', unit: 'box', mat: o.bMat || 'm-red', path: [[1.4, 1.8], [3.6, 1.8]], gap: 0.6, speed: 0.5 },
      { type: 'flow', id: 'cust', unit: 'person', mat: 'm-red', path: [[6.6, 0], [4.8, 0]], gap: 0.8 / (mix[0] || 1), speed: 0.6 },
      ...(o.extra || []),
    ];
  }

  PL.lesson('c7-postpone', {
    part: 'ch7', order: 90, title: 'Postponement: decide the color last',
    floor: [-7.8, -3.2, 15, 6.2],
    steps: [
      {
        kind: 'concept',
        objs: () => shirts({}),
        text: {
          label: 'Delay the moment a product becomes specific',
          body: [
            'Two forecasting facts work together: forecasts for a <strong>total</strong> are better than for each variant, and <strong>short-range</strong> forecasts are better than long-range ones.',
            '<strong>Postponement (delayed differentiation)</strong> uses both: keep the product generic as long as possible and give it its specific form (color, voltage, language) as late and as close to the customer as possible.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => shirts({}),
        text: {
          label: 'The book\'s T-shirts',
          body: [
            '<ul><li><strong>Process A</strong> (top): dye the fabric (1 week), then sew (1 week). The color decision is made 2 weeks before sale, and each color needs its own forecast and its own safety stock.</li><li><strong>Process B</strong> (bottom): sew white shirts (1 week), then dye (1 week). Same 2-week total, but sewing needs only a forecast of <em>total</em> shirts, and the color forecast looks just 1 week ahead.</li></ul>',
            'Benetton pioneered this by dyeing finished sweaters.',
          ],
        },
      },
      {
        kind: 'sim', dur: 10,
        objs: (t) => shirts({ mix: [2.5], aR: Math.max(0, 4 - 6 * t), aB: 4, aY: 4, bW: 9 - 4 * t, extra: [badge('a', 2.4, -3.4, 2.4, t > 0.6 ? 'A: red sold out, blue & yellow left' : 'everyone wants red', t > 0.6 ? 'red' : 'soft'), badge('b', 2.4, 3.2, 0.1, 'B: dyes white shirts red', 'green')] }),
        text: {
          label: 'Red becomes the hit',
          body: [
            'Play: this season customers want red. Process A runs out of red while blue and yellow pile up; it cannot react for 2 weeks. Process B simply dyes more of its white shirts red, and the white stock serves whatever color sells.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: () => shirts({ aR: 8, aB: 8, aY: 8, bW: 9, extra: [badge('a', 2.4, -3.4, 2.4, '3 × 1.65 × 100 = 495', 'red'), badge('b', -2.2, 3.2, 0.1, '1.65 × √3 × 100 ≈ 286', 'green', true)] }),
        text: {
          label: 'One generic cushion: z × √N × σ instead of N × z × σ',
          body: [
            'Postponement is pooling across variants. Illustration (our numbers): three colors, each with weekly forecast error σ = 100 shirts, 95% service.',
            '<span class="f">A: three color cushions = 3 × 1.65 × 100 = 495 shirts</span><span class="f">B: one white cushion = 1.65 × √3 × 100 ≈ 286 shirts</span>',
            'And because B\'s color forecast is only 1 week ahead, its σ is smaller too. Both effects cut safety stock.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => shirts({ bMat: 'm-steel', bSub: 'power: 110V / 220V', extra: [sign('hp', 2.6, 3.0, 0.4, 'HP Deskjet', 'power supply fitted by the distributor')] }),
        text: {
          label: 'Real cases',
          body: [
            '<ul><li><strong>HP Deskjet</strong>: the 110V/220V power supply (North America vs Europe) was moved to the very end and is fitted by the distributor, so the plant builds one generic printer. Later models made color vs black-and-white a cartridge the <em>customer</em> inserts.</li><li><strong>Dade Behring</strong> (diagnostic instruments, $20,000–$200,000): a universal power supply replaced separate 110V/220V versions; EU rules (IVDD) require local-language manuals and labels, which are added at the distribution center, with language settings in software.</li></ul>',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => shirts({ extra: [badge('w', 0.6, 3.2, 0.1, 'dyeing finished shirts must be cheap and quick', 'amber')] }),
        text: {
          label: 'Watch out: postponement has a price',
          body: [
            '<ul><li>The product or process often has to be <strong>redesigned</strong> (dyeing finished garments, universal power supplies).</li><li>The late step must be <strong>fast and cheap</strong>, and must fit where it is moved (a distributor, a distribution center).</li><li>If a generic part is more expensive than the specific ones it replaces, the saving in stock must pay for it.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['Its total flow time is shorter', 'Sewing uses an aggregate forecast and the color forecast is shorter-range', 'White fabric is cheaper to store', 'It has fewer machines'], answer: 1 },
        objs: () => shirts({}),
        text: {
          label: 'Task: why does B need less safety stock?',
          body: ['Both processes take 2 weeks in total. <strong>Why does process B need less safety stock?</strong>'],
          choices: ['Its total flow time is shorter', 'Sewing uses an aggregate forecast and the color forecast is shorter-range', 'White fabric is cheaper to store', 'It has fewer machines'],
        },
      },
      {
        kind: 'solution',
        objs: () => shirts({ extra: [badge('b', -2.2, 3.2, 0.1, 'aggregate + short-range', 'green', true)] }),
        text: {
          label: 'Solution',
          body: ['Flow time is the same 2 weeks. B wins because (1) the first stage plans <strong>total</strong> shirts, an aggregate forecast, and (2) the color is chosen only <strong>1 week</strong> ahead, a short-range forecast.'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  10. Periodic review
   * ------------------------------------------------------------------ */
  function onHand(d) {
    return 34000 - (2000 * d + 2500 * Math.sin(Math.PI * d / 7)) + (d >= 10 ? 24000 : 0) + (d >= 24 ? 30000 : 0);
  }
  const desk = (st) => ({ type: 'machine', id: 'desk', look: 'desk', x: -3.4, y: -0.3, label: '{c7_review}', sub: 'every 14 {days}', crew: 1, crewAt: [0, -0.75], status: st || 'idle' });

  PL.lesson('c7-periodic', {
    part: 'ch7', order: 100, title: 'Periodic review with uncertain demand',
    floor: GEF,
    steps: [
      {
        kind: 'concept',
        objs: () => ge({ n: 20000, truckAt: 0, truckLabel: '10 {days}', clock: 'protect T_r + L = 14 + 10 = 24 {days}', extra: [desk('alert')] }),
        text: {
          label: 'Review every two weeks',
          body: [
            'Now GE Paris looks at stock only every <strong>T<sub>r</sub> = 14 days</strong> and orders up to a level (OUL). An order placed today must protect not just the 10-day lead time, but until the <em>next</em> order arrives: <strong>T<sub>r</sub> + L = 24 days</strong>. That is the protection interval.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => ge({ n: 48000, safe: 12779, truckAt: 0, truckLabel: '10 {days}', clock: 'R 2,000 · σ_R 1,581 · T_r 14 · L 10 · SL 95%', extra: [desk()] }),
        text: {
          label: 'Example 7.11: the data',
          body: [
            'R = 2,000 lamps/day, σ<sub>R</sub> = 1,581/day, review every 14 days, lead time 10 days, 95% service (z = 1.65).',
            '<span class="f">mean demand over 24 days = 2,000 × 24 = 48,000</span><span class="f">σ<sub>RLTD</sub> = √24 × 1,581 = 7,745</span><span class="f">I<sub>safety</sub> = 1.65 × 7,745 = 12,779</span>',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => ge({ n: 48000 * Math.min(1, t * 1.5), safe: t > 0.66 ? 12779 * Math.min(1, (t - 0.66) * 3.5) : 0, count: (n) => `R × 24 = ${F(n)}`, safeCount: () => 'z·√24·σ_R = 12,779', truckAt: 0, truckLabel: '10 {days}', clock: 'OUL = 48,000 + 12,779 = 60,779', clockTone: 'accent', extra: [desk()] }),
        text: {
          label: 'OUL = R × (T_r + L) + z × √(T_r + L) × σ_R',
          body: [
            'Play: the yellow pile is 24 days of average demand (48 boxes of 1,000 → shown at 500 each); the green pile is the cushion for 24 days of uncertainty.',
            '<span class="f">OUL = R(T<sub>r</sub> + L) + z·√(T<sub>r</sub> + L)·σ<sub>R</sub> = 48,000 + 12,779 = 60,779</span>',
            'Every 14 days, count the position (on hand + on order) and order the difference up to 60,779.',
          ],
        },
      },
      {
        kind: 'sim', dur: 14,
        objs: (t) => {
          const d = 28 * t;
          const ord = d < 14 ? 0 : 1;
          const rph = d % 14;
          return ge({
            n: onHand(d), truckAt: rph <= 10 ? rph / 10 : 1, truckLabel: ord ? 'Q = 30,000' : 'Q = 24,000',
            clock: `{c7_day} ${F(d, 0)} · ${rph < 1.2 ? (ord ? 'review: position 30,779 → order 30,000' : 'review: position 36,779 → order 24,000') : 'on hand ' + F(onHand(d))}`, clockTone: rph < 1.2 ? 'amber' : 'soft',
            extra: [desk(rph < 1.2 ? 'alert' : 'idle')],
          });
        },
        text: {
          label: 'Order sizes change, the level does not',
          body: [
            'Play 28 days. At each review the clerk orders "up to 60,779": after a quiet fortnight the order is small (24,000), after a busy one bigger (30,000), the book\'s "say" figures.',
            'On average each order equals 14 days of demand, <strong>28,000</strong>, so cycle stock is 14,000.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => ge({ n: 28000, safe: 12779, truckAt: 0, truckLabel: '10 {days}', clock: 'periodic 12,779 vs continuous 8,249', clockTone: 'red', extra: [desk()] }),
        text: {
          label: 'Watch out: not looking costs stock',
          body: [
            'With continuous review the same warehouse needs only 1.65 × √10 × 1,581 ≈ <strong>8,249</strong> lamps of cushion (protection = lead time only). Periodic review needs <strong>12,779</strong>: 55% more, because nobody notices a demand surge until the next review.',
            'IT that tracks stock in real time and cheaper ordering both allow shorter review periods, which cut cycle <em>and</em> safety stock.',
            'Book slip: Figure 7.5 labels the level 60,799; the correct value is <strong>60,779</strong>.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 44756, tol: 30 },
        objs: () => ge({ n: 34000, safe: 10756, truckAt: 0, truckLabel: '10 {days}', clock: 'T_r = 7 {days} → OUL = ?', clockTone: 'accent', extra: [desk('alert')] }),
        text: {
          label: 'Task: weekly review',
          body: [
            'GE Paris starts reviewing every <strong>7 days</strong>. L = 10 days, R = 2,000/day, σ<sub>R</sub> = 1,581/day, z = 1.65.',
            '<strong>What is the new order-up-to level?</strong>',
          ],
          unit: 'lamps',
        },
      },
      {
        kind: 'solution',
        objs: () => ge({ n: 34000, safe: 10756, truckAt: 0, truckLabel: '10 {days}', clock: '34,000 + 1.65 × √17 × 1,581 ≈ 44,756', clockTone: 'green', extra: [desk()] }),
        text: {
          label: 'Solution',
          body: ['<span class="f">R(T<sub>r</sub> + L) = 2,000 × 17 = 34,000</span><span class="f">I<sub>safety</sub> = 1.65 × √17 × 1,581 ≈ 1.65 × 6,519 ≈ 10,756</span><span class="f">OUL ≈ 34,000 + 10,756 = 44,756 lamps</span>', 'Safety stock drops by about 2,000 and cycle stock halves (orders of about 14,000).'],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  11. Levers
   * ------------------------------------------------------------------ */
  const LEV = [['start: L 10 ± 2 {days}', 10565], ['reliable supplier: σ_L = 0', 8246], ['closer supplier: L = 5', 5833], ['better forecast: σ_R −20%', 4667]];

  PL.lesson('c7-levers', {
    part: 'ch7', order: 110, title: 'Levers to cut safety stock',
    floor: GEF,
    steps: [
      {
        kind: 'concept',
        objs: () => ge({ n: 20000, safe: 8246, truckAt: 0.4, truckLabel: 'L ↓ · σ_L ↓', clock: '8 levers', extra: [badge('l1', 4.6, 2.6, 0.1, 'forecast ↑ · pool · substitute', 'green')] }),
        text: {
          label: 'Eight ways to need less cushion',
          body: [
            '<ol><li>Reduce demand variability (better forecasting).</li><li>Reduce the replenishment lead time.</li><li>Reduce the review period.</li><li>Reduce lead-time variability (reliable suppliers).</li><li>Pool safety stock across locations or products (physical or virtual centralization, specialization).</li><li>Exploit product substitution.</li><li>Use common components.</li><li>Postpone product differentiation closer to demand.</li></ol>',
            'Each also shortens flow time: less stock at the same throughput means T = I/R falls.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => seven({ each: 8246, central: 21828, extra: [badge('s', 4.6, -3.4, 2.4, 'GE recap: 8,246 · 11,666 · 10,565 · 21,828 · 12,779', 'blue', true)] }),
        text: {
          label: 'GE Lighting in numbers',
          body: [
            'Safety stock for 95% service, from this chapter:',
            '<ul><li>Base (L = 10 days, σ<sub>LTD</sub> 5,000): <strong>8,246</strong>.</li><li>Ocean freight, L = 20: <strong>11,666</strong>.</li><li>Lead time 10 ± 2 days: <strong>10,565</strong>.</li><li>Seven warehouses pooled: <strong>21,828</strong> instead of 57,722.</li><li>Periodic review every 14 days: <strong>12,779</strong>.</li></ul>',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const k = Math.min(3, Math.floor(t * 4));
          return ge({ n: 20000, safe: LEV[k][1], truckAt: 0.4, truckLabel: k >= 2 ? 'L = 5' : 'L = 10', clock: `${LEV[k][0]} → ${F(LEV[k][1])}`, clockTone: k ? 'green' : 'soft' });
        },
        text: {
          label: 'I_safety = z × √(L·σ_R² + R²·σ_L²)',
          body: [
            'Every lever attacks one symbol of this formula. Play: start from the unreliable 10 ± 2-day supplier and pull the levers one by one (95%, z = 1.65):',
            '<span class="f">σ_L 2 → 0: 10,565 → 8,246</span><span class="f">L 10 → 5: 8,246 → 5,833</span><span class="f">σ_R −20% (1,581 → 1,265): 5,833 → 4,667</span>',
            'Pooling divides σ by √N; a shorter review period shrinks T<sub>r</sub> + L; postponement and common parts shrink σ through aggregation. The only "lever" that adds stock is a higher z.',
          ],
          note: { title: 'Note', text: 'The last two figures (L = 5, σ_R −20%) are our illustration built on the book\'s data.' },
        },
      },
      {
        kind: 'edge',
        objs: () => ge({ n: 20000, safe: 8246, truckAt: 0.4, truckLabel: 'cheap but slow?', clock: 'every lever has a price', clockTone: 'amber' }),
        text: {
          label: 'Watch out: trade-offs',
          body: [
            '<ul><li>A shorter lead time may mean a pricier carrier or a nearer, more expensive supplier: compare total cost.</li><li>Centralization saves stock but moves it away from customers.</li><li>Postponement and common parts usually need product redesign.</li><li>Shorter review periods need IT and cheaper ordering.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['Pool the stock of four warehouses', 'Shorten the review period', 'Raise the service level target', 'Use a common component in two products'], answer: 2 },
        objs: () => ge({ n: 20000, safe: 8246, truckAt: 0.4, truckLabel: '10 {days}', clock: 'which lever adds stock?', clockTone: 'accent' }),
        text: {
          label: 'Task: the odd one out',
          body: ['<strong>Which of these does NOT reduce safety stock?</strong>'],
          choices: ['Pool the stock of four warehouses', 'Shorten the review period', 'Raise the service level target', 'Use a common component in two products'],
        },
      },
      {
        kind: 'solution',
        objs: () => ge({ n: 20000, safe: 11686, truckAt: 0.4, truckLabel: '10 {days}', clock: '95% → 99%: 8,246 → 11,686', clockTone: 'red' }),
        text: {
          label: 'Solution',
          body: ['A higher service level raises z, and safety stock grows faster than SL (95% → 99% adds 3,440 lamps). The other three cut σ or the protection interval.'],
        },
      },
    ],
  });
})();
