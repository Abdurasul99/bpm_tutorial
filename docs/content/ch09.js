/* Chapter 9 — Managing flow variability: process control and capability.
   Running case: Overhead Door Corporation, residential garage doors. */
(function () {
  'use strict';
  const PL = window.PL;
  /* dev hook for screenshots: window.__T forces the step time */
  function L(id, def) {
    def.steps.forEach((st) => {
      const b = st.text && st.text.body;
      if (b) st.text.body = b.map((p) => (/^<(strong|em|b)\b/.test(p) ? `<p>${p}</p>` : p));
      if (typeof st.objs === 'function') { const f = st.objs; st.objs = (t, s) => f(window.__T != null ? window.__T : t, s); }
    });
    return PL.lesson(id, def);
  }

  PL.words({
    c9_line: 'Door line', c9_insp: 'Inspection', c9_andon: 'Andon', c9_good: 'In spec', c9_reject: 'Rejected',
    c9_light: 'Too light', c9_heavy: 'Too heavy', c9_cost: 'Cost', c9_resp: 'Response time', c9_custom: 'Customization',
    c9_service: 'Service quality', c9_door: 'Door quality', c9_ease: 'Ease of operation', c9_durab: 'Durability', c9_other: 'Other',
    c9_day: 'Day', c9_avg: 'avg', c9_hi: 'high', c9_lo: 'low', c9_target: 'Target', c9_month: 'month', c9_errors: 'errors',
    c9_orders: 'Order desk', c9_defect: 'defective', c9_mill: 'Supplier mill', c9_sheet: 'Sheet metal', c9_super: 'Supervisor',
    c9_pay: 'Paid on quota', c9_thermo: 'Thermostat', c9_funnel: 'Funnel', c9_spec: 'Spec 75–85 kg', c9_stop: 'Investigate!',
    c9_ok: 'Leave it alone', c9_mileage: 'mpg', c9_shooterA: 'Accurate, imprecise', c9_shooterB: 'Precise, inaccurate',
    c9_design: 'Quality of design', c9_conform: 'Quality of conformance', c9_loss: 'loss', c9_parts: 'parts', c9_works: 'works',
    c9_kit: 'Common platform', c9_check: 'Checklist', c9_robust: 'Robust design', c9_plan: 'Plan', c9_act: 'Correct',
    c9_measure: 'Measure', c9_roller: 'roller', c9_complaints: 'complaints',
    c9_equip: 'Equipment', c9_maint: 'lack of maintenance', c9_mat: 'Material', c9_matsub: 'sheet metal, vendor', c9_proc: 'Procedure', c9_procsub: 'documents, specs',
    c9_pers: 'Personnel', c9_perssub: 'incentives, training', c9_problem: 'Garage door problem', c9_why: 'Why',
    c9_w1: 'Doors too heavy', c9_w1b: 'sheet metal too thick', c9_w2: 'Metal too thick', c9_w2b: 'mill rollers set wrong', c9_w3: 'Rollers wrong', c9_w3b: 'supplier lacks expertise', c9_w4: 'Wrong supplier', c9_w4b: 'supervisor too busy to help pick', c9_w5: 'Too busy', c9_w5b: 'paid on production quotas', c9_dq: 'specs = wishes?', c9_cq: 'doors = specs?', c9_dw: 'door weight', c9_fa2: 'false alarm?', c9_fa: 'false alarm', c9_ms: 'missed signal', c9_adj: 'adjust!', c9_inctl: 'in control', c9_dm: 'design → make', c9_d3: 'doors ±3σ', c9_x3: 'X̄ ±3σ/√5', c9_vop: 'voice of process 6σ', c9_rc: 'root cause = incentives', c9_stable: 'stable ≠ good enough', c9_muin: 'μ in spec ≠ doors in spec',
  });

  const bdg = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const sign = (id, x, y, z, text, sub, tone) => ({ type: 'sign', id, x, y, z, text, sub, tone });

  /* normal distribution */
  function Phi(z) {
    const s = z < 0 ? -1 : 1, x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
    const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return 0.5 * (1 + s * y);
  }
  const inSpec = (mu, sd) => Phi((85 - mu) / sd) - Phi((75 - mu) / sd);

  /* Overhead Door data (Table 9.1): five doors per day, 20 days. */
  const W = [
    [81, 73, 85, 90, 80], [82, 87, 88, 78, 84], [80, 83, 76, 84, 82], [74, 81, 91, 75, 83], [75, 86, 82, 84, 75],
    [81, 86, 83, 88, 81], [83, 82, 76, 77, 78], [86, 83, 82, 79, 85], [88, 79, 86, 84, 85], [82, 84, 89, 84, 80],
    [86, 84, 81, 81, 87], [86, 83, 78, 80, 83], [88, 79, 83, 83, 82], [72, 86, 80, 79, 87], [84, 85, 81, 88, 81],
    [76, 82, 83, 84, 79], [74, 86, 83, 89, 83], [85, 85, 82, 77, 77], [82, 84, 83, 92, 84], [89, 80, 90, 83, 77],
  ];
  const avg = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const HIST = { 72: 1, 73: 1, 74: 2, 75: 3, 76: 3, 77: 4, 78: 3, 79: 5, 80: 6, 81: 8, 82: 10, 83: 14, 84: 11, 85: 6, 86: 8, 87: 3, 88: 5, 89: 3, 90: 2, 91: 1, 92: 1 };

  /* ---------- scene builders ---------- */
  const KX = (kg) => -6.7 + (kg - 71) * 0.58;   // x position of a weight bin
  /* doors sorted on the floor into 1-kg bins; counts {kg: n} */
  function bins(counts, o) {
    o = o || {};
    const out = [];
    if (o.spec !== false) {
      out.push({ type: 'zone', id: 'zl', x: KX(70.5), y: -1.2, w: KX(74.5) - KX(70.5), d: 4.2, style: 'red' });
      out.push({ type: 'zone', id: 'zs', x: KX(74.5), y: -1.2, w: KX(85.5) - KX(74.5), d: 4.2, style: 'green', label: '{c9_spec}' });
      out.push({ type: 'zone', id: 'zh', x: KX(85.5), y: -1.2, w: KX(95.5) - KX(85.5), d: 4.2, style: 'red' });
    }
    for (let kg = 71; kg <= 95; kg++) {
      const n = counts[kg] || 0;
      const bad = kg < 75 || kg > 85;
      out.push({ type: 'pile', id: 'b' + kg, unit: 'door', x: KX(kg), y: -0.6, cols: 1, rows: 2, max: 22, n, mat: o.mono ? 'm-white' : (bad ? 'm-red' : 'm-white'), snap: false });
    }
    (o.marks || []).forEach((kg) => out.push(bdg('k' + kg, KX(kg), 3.9, 0.1, `${kg} kg`, 'soft')));
    return out.concat(o.extra || []);
  }
  function normalCounts(mu, sd, total) {
    const c = {};
    for (let kg = 71; kg <= 95; kg++) c[kg] = (total || 100) * (Phi((kg + 0.5 - mu) / sd) - Phi((kg - 0.5 - mu) / sd));
    if (true) { c[71] += (total || 100) * Phi((70.5 - mu) / sd); c[95] += (total || 100) * (1 - Phi((95.5 - mu) / sd)); }
    return c;
  }
  /* door line with inspection station and andon board */
  function plant(o) {
    o = o || {};
    return [
      { type: 'machine', id: 'press', look: 'press', x: -5.4, y: 0, label: '{c9_line}', sub: o.lineSub, status: 'run', crew: 1, crewAt: [0, -0.9] },
      { type: 'belt', id: 'belt', path: [[-4.6, 0], [-1, 0]], w: 0.6 },
      { type: 'flow', id: 'doors', unit: 'door', path: [[-4.6, 0, 0.32], [-1, 0, 0.32]], gap: 0.9, speed: 0.5, mat: o.flowMat },
      { type: 'machine', id: 'scale', look: 'scale', x: 0, y: 0, label: '{c9_insp}', sub: o.sub, crew: 1, crewAt: [0.2, -0.8], status: o.status || 'run', tone: o.tone },
      { type: 'machine', id: 'andon', look: 'board', x: 2.6, y: -2.2, w: 1.2, h: 0.8, cols: [], andon: [o.andon || 'run'], label: '{c9_andon}', sub: o.andonSub, tone: o.andon === 'alert' ? 'red' : undefined },
      ...(o.extra || []),
    ];
  }
  /* sample of doors on the inspection table, with weights */
  function sample(ws, o) {
    o = o || {};
    const out = [];
    ws.forEach((w, i) => {
      const x = (o.x == null ? -2.2 : o.x) + i * 1.05, y = o.y == null ? 2.2 : o.y;
      const bad = o.lo != null && (w < o.lo || w > o.hi);
      out.push({ type: 'pile', id: 's' + i, unit: 'door', x, y, n: 1, mat: o.mat ? o.mat[i] : (bad ? 'm-red' : 'm-white') });
      if (o.labels !== false) out.push(bdg('sw' + i, x, y, 0.95 + (i % 2) * 0.35, typeof w === 'number' ? `${w}` : w, bad ? 'red' : 'soft'));
    });
    return out;
  }
  /* complaint slips sorted into bins */
  function slips(list, o) {
    o = o || {};
    const out = [];
    list.forEach(([id, label, n, tone], i) => {
      const x = -5 + i * 2.4;
      out.push({ type: 'pile', id: 'p' + id, unit: 'doc', x, y: -0.4, cols: 1, rows: 1, n, per: o.per || 1, mat: tone === 'red' ? 'm-red' : 'm-white', snap: false });
      out.push(sign('l' + id, x, 2.0, 0.3, label, o.counts ? `${o.counts[i]}` : null, tone === 'red' ? 'red' : undefined));
    });
    return out.concat(o.extra || []);
  }

  /* ================================================================
   * 1 — Quality and performance variability
   * ================================================================ */
  const spreadA = normalCounts(80, 4.2, 40), spreadB = normalCounts(87, 1.2, 40);
  L('c9-quality', {
    part: 'ch9', order: 10,
    title: 'Quality and performance variability',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'concept',
        objs: bins(Object.fromEntries(Object.keys(spreadA).map((k) => [k, spreadA[k]])), { extra: [bdg('a', 0, -1.5, 2.6, 'μ = 80, σ = 4.2', 'accent', true)] }),
        text: {
          label: 'The customer feels the spread',
          body: [
            'Overhead Door makes garage doors that should weigh between <strong>75 and 85 kg</strong>. Every finished door is placed in the row for its weight.',
            'Here the doors are centred nicely at 80 kg, but they are spread wide: some are too light (red, left), some too heavy (red, right).',
            'A customer buys one door, not the average. "You can drown in a lake that is on average 5 feet deep."',
          ],
          note: { title: 'Variability', text: 'The gap between actual and expected performance. It brings higher cost, longer flow times, lower quality and unhappy customers.' },
        },
      },
      {
        kind: 'concept', dur: 8,
        objs: (t) => { const c = t < 0.5 ? spreadA : spreadB; return bins(c, { extra: [bdg('a', 0, -1.5, 2.6, t < 0.5 ? '{c9_shooterA}' : '{c9_shooterB}', 'accent', true)] }); },
        text: {
          label: 'The sharpshooter: accuracy vs. precision',
          body: [
            'Think of each door as a shot at the target of 80 kg.',
            '<strong>First half:</strong> shots centred on the bull\'s-eye but widely spread: <em>accurate but imprecise</em>.',
            '<strong>Second half:</strong> shots tightly clustered at 87 kg, away from the target: <em>precise but inaccurate</em>.',
            'The second shooter is easier to fix: just adjust the aim (later: a mean shift). Reducing spread is much harder.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: plant({ sub: '75–85 kg', extra: [sign('d1', -4.2, 3, 0.3, '{c9_design}', '{c9_dq}'), sign('d2', 2.6, 3, 0.3, '{c9_conform}', '{c9_cq}', 'accent')] }),
        text: {
          label: 'Two kinds of quality',
          body: [
            '<strong>Quality of design:</strong> do the specifications reflect what customers want (features, looks, performance, reliability, durability, serviceability)? QFD, the "House of Quality", turns the voice of the customer into specs like material, size and weight.',
            '<strong>Quality of conformance:</strong> does each product actually meet the chosen specs? A well-made Camry beats a poorly made Lexus on conformance; the Lexus wins on design.',
            'Conformance measures: fraction of doors within spec, % of flights more than 15 min late, bags lost per 1,000, errors per 1,000 lines of code. This chapter is about conformance.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const w = 80 + PL.keys([0, 0], [0.5, 5], [1, -5])(t);
          const d = w - 80;
          return [
            ...plant({ sub: `${w.toFixed(1)} kg` }),
            { type: 'pile', id: 'loss', unit: 'coin', x: 3.2, y: 1.2, cols: 3, rows: 3, n: d * d * 2, max: 60, mat: 'm-red' },
            bdg('lv', 3.6, 1.6, 1.6, `{c9_loss} ∝ (${d.toFixed(1)})² = ${(d * d).toFixed(1)}`, 'red'),
            bdg('tg', 0, -3, 2.6, '{c9_target} 80 kg', 'accent', true),
          ];
        },
        text: {
          label: 'Taguchi: loss grows with the square of the miss',
          body: [
            '<span class="f">loss ∝ (actual − target)²</span>',
            'Play it: the door being weighed drifts from 80 kg to 85 and then to 75. One kilo off costs little; five kilos off costs 25 times as much (red coins).',
            'So "inside the spec limits" is not all equally good: every step away from the target loses value.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: plant({ sub: '75–85 kg', status: 'alert', tone: 'red', andon: 'alert' }),
        text: {
          label: 'Watch out: the cost of quality',
          body: [
            '"A stitch in time saves nine": a defect caught early at the factory is cheap; a defect found in the customer\'s garage is expensive. Toyota\'s 2009 recall of 8 million vehicles for unintended acceleration also cost it market share.',
            '"Quality is free": preventing defects is cheapest of all.',
            'Five gaps cause dissatisfaction: customer wants vs. design, design vs. what the process can make, what it can make vs. what it does make, expected vs. actual performance, actual vs. perceived performance.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: bins(spreadB, { extra: [bdg('a', 0, -1.5, 2.6, '?', 'accent', true)] }),
        text: {
          label: 'Task: which is quicker to fix?',
          body: ['All doors weigh 86–89 kg: tightly clustered, but too heavy. <strong>What is the quickest fix?</strong>'],
          choices: ['Buy a more precise machine', 'Shift the aim: set the process to make doors lighter', 'Inspect every door and scrap the heavy ones'],
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => bins(normalCounts(87 - 7 * t, 1.2, 40), { extra: [bdg('a', 0, -1.5, 2.6, 'μ: 87 → 80 kg', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            'The process is precise but off target. Moving the mean (e.g. a thinner sheet setting) brings all doors into spec without new equipment. Scrapping heavy doors only hides the problem.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 2 — Check sheets and Pareto
   * ================================================================ */
  const CAT = [['c', '{c9_cost}', 12], ['r', '{c9_resp}', 9], ['u', '{c9_custom}', 5], ['s', '{c9_service}', 17], ['d', '{c9_door}', 24]];
  const SORTED = [['d', '{c9_door}', 24, 'red'], ['s', '{c9_service}', 17], ['c', '{c9_cost}', 12], ['r', '{c9_resp}', 9], ['u', '{c9_custom}', 5]];
  L('c9-pareto', {
    part: 'ch9', order: 20,
    title: 'Check sheets and Pareto analysis',
    floor: [-6.6, -2, 12.4, 5.4],
    steps: [
      {
        kind: 'example', dur: 12,
        objs: (t) => slips(CAT.map(([id, l, n]) => [id, l, n * t]), {}),
        text: {
          label: 'Example 9.1: the check sheet',
          body: [
            'Overhead Door\'s quality team surveyed <strong>1,000</strong> current and past customers on five aspects: cost, response time, customization, service quality and door quality.',
            'Any "unsatisfactory" rating makes that order a <em>defective</em> flow unit. Each complaint slip is dropped into the bin for its type: that tally is a <strong>check sheet</strong>.',
            'Play it: the slips pile up in five bins.',
          ],
          note: { title: 'Numbers', text: 'The book shows the counts only in a figure. The pile sizes here are illustrative; the order of the piles is the book\'s.' },
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => slips(t < 0.4 ? CAT : SORTED, { extra: t >= 0.4 ? [bdg('f', -3.8, -1.6, 2.4, '2 / 5 {c9_complaints} types ≈ 60–80%', 'red', true)] : [] }),
        text: {
          label: 'Pareto: sort the piles',
          body: [
            'A <strong>Pareto analysis</strong> simply re-arranges the bins from biggest to smallest.',
            'Book order: <strong>door quality</strong>, service quality, cost, response time, customization.',
            '<span class="f">80–20 rule: about 20% of problem types cause about 80% of complaints</span>',
            '"Vital few, trivial many." Better still: weight each count by how costly that problem is.',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: (t) => slips([['e', '{c9_ease}', 13 * Math.min(1, t * 1.5), 'red'], ['b', '{c9_durab}', 8 * Math.min(1, t * 1.5), 'red'], ['o', '{c9_other}', 3 * Math.min(1, t * 1.5)]], { extra: [sign('dw', 3.6, -1.4, 1.6, '{c9_dw}', '75–85 kg', 'accent')] }),
        text: {
          label: 'Drill down into the biggest pile',
          body: [
            'Open the door-quality bin and sort again: <strong>ease of operation</strong> comes first, then <strong>durability</strong>.',
            'Both trace back to one variable: <strong>door weight</strong>. Too heavy, and the door is hard and unsafe to operate; too light, and it buckles, breaks or fails to close.',
            'Design spec: weight between <strong>LS = 75 kg and US = 85 kg</strong>. The team will sample 100 of the ~2,000 doors made per month.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: slips(SORTED.map(([id, l, n, tn], i) => [id, l, i === 0 ? 12 : n, tn]), {}),
        text: {
          label: 'Watch out: Pareto is a moving target',
          body: [
            'Halving the tallest pile (door quality) removes more complaints than wiping out a small one (response time or cost).',
            'After fixing the top problem, collect new data: a different pile may now be the tallest. Pareto is a repeated, dynamic tool, not a one-time ranking.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 0 },
        objs: slips([['a', 'A', 50, 'red'], ['b', 'B', 25], ['c', 'C', 15], ['d', 'D', 6], ['e', 'E', 4]], { per: 2, counts: [50, 25, 15, 6, 4] }),
        text: {
          label: 'Task: where to start?',
          body: ['A check sheet of 100 complaints shows types A 50, B 25, C 15, D 6, E 4. Fixing any one type costs the same. <strong>Which plan removes the most complaints?</strong>'],
          choices: ['Halve type A', 'Eliminate D and E completely', 'Eliminate C completely'],
        },
      },
      {
        kind: 'solution',
        objs: slips([['a', 'A', 25, 'red'], ['b', 'B', 25], ['c', 'C', 15], ['d', 'D', 6], ['e', 'E', 4]], { per: 2, counts: ['50 → 25', 25, 15, 6, 4] }),
        text: {
          label: 'Solution',
          body: [
            'Halving A removes <strong>25</strong> complaints. Eliminating D and E removes 10; eliminating C removes 15.',
            'After the fix, A and B are tied: collect new data and attack the next tallest pile.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 3 — Histogram, run chart, multi-vari
   * ================================================================ */
  function pallets(day, o) {
    o = o || {};
    const out = [];
    for (let d = 0; d < 20; d++) {
      const x = -6 + (d % 10) * 1.3, y = d < 10 ? -1.2 : 1.8;
      const shown = d < day;
      out.push({ type: 'zone', id: 'pz' + d, x: x - 0.55, y: y - 0.3, w: 1.1, d: 0.9, style: d === day - 1 ? 'glow' : 'fill' });
      if (shown) out.push({ type: 'pile', id: 'pd' + d, unit: 'door', x, y, cols: 1, rows: 1, n: 5, mats: W[d].map((w) => (w < 75 || w > 85 ? 'm-red' : 'm-white')) });
    }
    return out.concat(o.extra || []);
  }
  L('c9-histogram', {
    part: 'ch9', order: 30,
    title: 'Histograms, run charts and multi-vari',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'example', dur: 14,
        objs: (t) => { const k = Math.floor(t * 100.99); const c = {}; let i = 0; W.flat().forEach((w) => { if (i++ < k) c[w] = (c[w] || 0) + 1; }); return bins(c, { extra: [bdg('n', 0, -1.5, 2.6, `${Math.min(k, 100)} / 100`, 'accent', true)] }); },
        text: {
          label: 'Example 9.3: 100 doors sorted by weight',
          body: [
            'For 20 days the team weighed 5 doors a day (9 am, 11 am, 1 pm, 3 pm, 5 pm): 100 doors. Play it: each door is placed in the row for its weight.',
            'The rows form a <strong>histogram</strong> on the floor. The biggest row is 83 kg (14 doors = 14%), 81 kg has 8.',
            '<span class="f">mean X̄ = 82.5 kg, standard deviation s = 4.2 kg</span>',
          ],
        },
      },
      {
        kind: 'formula',
        objs: bins(HIST, { spec: false, mono: true, marks: [], extra: [
          { type: 'zone', id: 's3', x: KX(69.9), y: -1.2, w: KX(95.1) - KX(69.9), d: 4.2, style: 'fill', label: '±3σ 99.73%' },
          { type: 'zone', id: 's2', x: KX(74.1), y: -1.1, w: KX(90.9) - KX(74.1), d: 4.0, style: 'blue', label: '±2σ 95.44%' },
          { type: 'zone', id: 's1', x: KX(78.3), y: -1.0, w: KX(86.7) - KX(78.3), d: 3.8, style: 'green', label: '±1σ 68.26%' },
          bdg('m', KX(82.5), -1.5, 2.6, 'X̄ = 82.5   s = 4.2', 'accent', true),
        ] }),
        text: {
          label: 'Mean and standard deviation on the floor',
          body: [
            'Treat the weights as roughly normal with μ = 82.5 and σ = 4.2:',
            '<span class="f">±1σ: 78.3 – 86.7 kg holds 68.26% of doors</span>',
            '<span class="f">±2σ: 74.1 – 90.9 kg holds 95.44%</span>',
            '<span class="f">±3σ: 69.9 – 95.1 kg holds 99.73%</span>',
            'A higher mean moves the whole floor pattern right; a higher σ makes it wider.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bins(HIST, { extra: [bdg('m', 0, -1.5, 2.6, 'Day 21: 82.5 or 85.25 ?', 'red', true)] }),
        text: {
          label: 'Watch out: a histogram forgets time',
          body: [
            'Suppose weights had crept up steadily from 80 to 85 kg over the 20 days (+0.25 kg per day). The floor pattern could look exactly the same, with mean 82.5.',
            'The histogram would predict 82.5 kg for day 21; the trend says <strong>85.25 kg</strong>. That is why we also track performance <strong>over time</strong>.',
          ],
        },
      },
      {
        kind: 'example', dur: 14,
        objs: (t) => { const d = Math.max(1, Math.ceil(t * 20)); const w = W[d - 1]; return pallets(d, { extra: [bdg('dd', 0, -1.6, 2.6, `{c9_day} ${d}: {c9_hi} ${Math.max(...w)}  {c9_lo} ${Math.min(...w)}  {c9_avg} ${avg(w).toFixed(1)}`, 'accent', true)] }); },
        text: {
          label: 'Run chart and multi-vari: day by day',
          body: [
            '<strong>Run chart</strong> (Example 9.4): the same 100 doors kept in time order, one pallet per day. It shows trends or seasonality (structural variability) as opposed to pure noise.',
            '<strong>Multi-vari</strong> (Example 9.5): for each day note the high, low and average. The spread inside a day shows variability among doors made at the same time; the movement of the averages shows variability across time.',
            'Red doors are outside 75–85 kg.',
          ],
        },
      },
      {
        kind: 'example',
        objs: pallets(20, { extra: [bdg('dd', 0, -1.6, 2.6, 'avg 79.2 … 85.0   ranges 6 … 17', 'accent', true)] }),
        text: {
          label: 'What the multi-vari shows',
          body: [
            'Daily averages stay between 79.2 and 85.0 kg: no trend and no "Monday morning" or "Friday afternoon" effect.',
            'Ranges inside a day vary much more (from 6 to 17 kg). So look for causes that are common to <strong>all</strong> days, not for something that happened on one day.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 85.25, tol: 0.05 },
        objs: pallets(20, { extra: [bdg('dd', 0, -1.6, 2.6, '80 kg + 0.25 kg/{c9_day} → {c9_day} 21 = ?', 'accent', true)] }),
        text: {
          label: 'Task: follow the trend',
          body: [
            'Suppose door weights started at 80 kg and rose by 0.25 kg every day for 20 days (mean over the period 82.5 kg).',
            '<strong>What weight does the trend predict for day 21?</strong>',
          ],
          unit: 'kg',
        },
      },
      {
        kind: 'solution',
        objs: pallets(20, { extra: [bdg('dd', 0, -1.6, 2.6, '80 + 0.25 × 21 = 85.25 kg', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">80 + 0.25 × 21 = 85.25 kg</span>',
            'Above the 85 kg upper spec, while the histogram alone would have said 82.5. Always look at data in time order too.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 4 — Feedback control, normal vs abnormal variability
   * ================================================================ */
  L('c9-feedback', {
    part: 'ch9', order: 40,
    title: 'Feedback control: normal vs. abnormal variability',
    floor: [-6.6, -3, 12.4, 6.4],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => plant({ sub: `${(82.5 + 3 * Math.sin(t * 12)).toFixed(1)} kg`, extra: [
          { type: 'mover', id: 'info', unit: 'doc', path: [[0, 1.2], [-5.4, 1.2]], at: (t * 2) % 1, label: '{c9_measure}' },
          bdg('pl', -5.4, 2.4, 0.3, '{c9_plan} → {c9_line} → {c9_measure} → {c9_act}', 'accent'),
        ] }),
        text: {
          label: 'The feedback loop',
          body: [
            'Feedback control has two steps: (1) collect information on a key performance measure over time; (2) take corrective action to steer it back.',
            'Plan → process (hit by disturbances) → performance → information → decision → back to the process. A thermostat and cruise control work this way; so does Plan-Do-Check-Act.',
            'Here the inspector weighs doors and sends the result back to the line.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: plant({ sub: '82.5 ± noise', extra: sample([81, 73, 85, 90, 80], {}) }),
        text: {
          label: 'Normal variability: many small causes',
          body: [
            '<strong>Normal variability</strong> is statistically predictable: either structural (trend, seasonality) or <strong>stochastic</strong> from random (common) causes: many causes, each with a small effect, built into the process.',
            'With only these causes the process is <strong>in control</strong>: stable mean and variance. Day 1\'s doors (81, 73, 85, 90, 80) are just noise.',
            'Reducing it means redesigning the process: better equipment, materials, training. That takes time and is <strong>management\'s job</strong>.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: plant({ sub: '92 kg!', status: 'alert', tone: 'red', andon: 'alert', andonSub: '{c9_stop}', extra: sample([92, 93, 91, 94, 92], { lo: 75, hi: 85 }) }),
        text: {
          label: 'Abnormal variability: a few big causes',
          body: [
            '<strong>Abnormal variability</strong> comes from <strong>assignable (special) causes</strong>: few causes with a big effect that change the process itself: a bad batch of sheet metal, a machine set wrong, a sick operator.',
            'They can be found and removed quickly, locally and cheaply. That is the <strong>line operator\'s job</strong>.',
            'Short-run goal: estimate normal variability, accept it, detect abnormal variability, remove its cause.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const k = Math.floor(t * 8), miss = [2, -3, 1, -2, 3, -1, 2, -3][k];
          const tamper = k % 2 === 1;
          return [
            ...plant({ sub: tamper ? '{c9_adj}' : `${(80 + miss).toFixed(0)} kg`, status: tamper ? 'alert' : 'run', tone: tamper ? 'red' : undefined }),
            bdg('tp', 0, -3, 2.6, 'next = noise + (− last miss)', 'red', true),
          ];
        },
        text: {
          label: 'Tampering makes it worse',
          body: [
            'Deming\'s funnel: drop marbles through a funnel at a target. If after every miss you move the funnel the opposite way to "correct" it, the scatter <strong>grows</strong>:',
            '<span class="f">next result = new noise − last miss  →  variance doubles</span>',
            'Adjusting the process to chase normal variability <em>creates</em> abnormal variability. Aim at the target and leave it alone; in the long run lower the funnel, use a less bouncy marble.',
          ],
          note: { title: 'Deming', text: 'Rewarding or punishing workers for month-to-month swings caused by the system is like rewarding them by lottery.' },
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 2 },
        objs: plant({ sub: '81 kg', extra: sample([84, 79, 81], { x: -1.2 }) }),
        text: {
          label: 'Task: react or not?',
          body: ['The process is in control around 82.5 kg. The last three doors weighed 84, 79 and 81 kg. The supervisor wants to adjust the machine after every door "to stay on target". <strong>What should happen?</strong>'],
          choices: ['Adjust after every door, as suggested', 'Stop the line and call maintenance', 'Leave it alone: this is normal variability'],
        },
      },
      {
        kind: 'solution',
        objs: plant({ sub: '{c9_ok}', tone: 'green', extra: sample([84, 79, 81], { x: -1.2 }) }),
        text: {
          label: 'Solution',
          body: ['These swings are noise from common causes. Adjusting after each door is tampering and would increase the spread. Act only on signals of abnormal variability, and reduce normal variability by redesigning the process.'],
        },
      },
    ],
  });

  /* ================================================================
   * 5 — Control limits, Type I and II errors
   * ================================================================ */
  L('c9-limits', {
    part: 'ch9', order: 50,
    title: 'Control limits and Type I / II errors',
    floor: [-6.6, -3, 12.4, 6.4],
    steps: [
      {
        kind: 'concept', dur: 12,
        objs: (t) => { const temp = 20 + 2.6 * Math.sin(t * 9); const on = temp < 19; return [
          { type: 'machine', id: 'house', look: 'building', x: -2, y: 0, w: 3.6, d: 2.6, h: 1.6, label: '{c9_thermo}', sub: `${temp.toFixed(1)} °C` },
          { type: 'machine', id: 'furn', look: 'tank', x: 2.6, y: 0.4, w: 0.9, h: 1.2, fill: on ? 0.9 : 0.1, fillColor: '#e2553f', label: on ? 'ON' : 'OFF', tone: on ? 'red' : undefined },
          bdg('band', -2, 3.2, 0.3, '18 °C ← 20 °C → 22 °C', 'accent', true),
        ]; },
        text: {
          label: 'A control band',
          body: [
            'A <strong>control-limit policy</strong>: inside the band, variation is normal; leave the process alone. Outside, it is a signal; investigate and act.',
            'Thermostat set at 20 °C: furnace on at 18 °C, off at 22 °C. A more precise (and more expensive) thermostat keeps a tighter band and switches more often.',
            'Car: average 25 mpg; visit the mechanic if it drops below 20 mpg. The same logic: reorder points in inventory, opening a server when the line hits a limit, stop-loss orders.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => { const z = PL.keys([0, 1], [0.5, 2], [1, 3])(t); return [
          ...bins(normalCounts(82.5, 4.2, 100), { spec: false, mono: true, marks: [] }),
          { type: 'zone', id: 'band', x: KX(82.5 - z * 4.2), y: -1.2, w: KX(82.5 + z * 4.2) - KX(82.5 - z * 4.2), d: 4.2, style: 'green', label: 'μ ± zσ' },
          bdg('f', 0, -1.5, 2.6, `z = ${z.toFixed(1)}:  ${(82.5 - z * 4.2).toFixed(1)} – ${(82.5 + z * 4.2).toFixed(1)}   {in} ${((2 * Phi(z) - 1) * 100).toFixed(1)}%`, 'accent', true),
        ]; },
        text: {
          label: 'Limits: μ ± z σ',
          body: [
            '<span class="f">LCL = μ − zσ        UCL = μ + zσ</span>',
            'Play it: the green band widens from z = 1 to z = 3. At z = 3 it covers 99.73% of normal output, so a normal process falls outside only <strong>0.27%</strong> of the time.',
            'Convention: <strong>z = 3</strong>. Extra rule: 7 points in a row on one side of the mean also means investigate (0.5⁷ is tiny).',
          ],
        },
      },
      {
        kind: 'concept',
        objs: plant({ sub: 'z ↓ / z ↑', andon: 'alert', andonSub: '{c9_fa2}', tone: 'red', extra: [sign('e1', -4.2, 3, 0.3, 'Type I (α)', '{c9_fa}'), sign('e2', 2.6, 3, 0.3, 'Type II (β)', '{c9_ms}', 'red')] }),
        text: {
          label: 'Two ways to be wrong',
          body: [
            '<strong>Type I error (α):</strong> a false alarm. Normal variability falls outside the band, and people chase a cause that does not exist.',
            '<strong>Type II error (β):</strong> a missed signal. Something is really wrong, but the point lands inside the band.',
            'Car: mileage can drop below 20 mpg by chance (Type I), or the car needs a tune-up but still gets 21 mpg (Type II).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: plant({ sub: 'z = 3' }),
        text: {
          label: 'Watch out: how tight to control?',
          body: [
            'Small z: frequent useless investigations (more Type I) but fast detection (less Type II). Large z: the reverse.',
            'The best band and monitoring frequency balance the cost of control against the cost of defects. Monitor high-risk processes more often (a heart patient vs. a healthy person).',
            'The long-run challenge (Toyota): make control cheaper so limits can be tighter.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 0.27, tol: 0.02 },
        objs: plant({ sub: 'μ ± 3σ' }),
        text: {
          label: 'Task: false alarms',
          body: ['A process is in control and normally distributed; limits are set at μ ± 3σ. <strong>What percentage of points will fall outside the limits anyway (false alarms)?</strong>'],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: plant({ sub: 'μ ± 3σ', andonSub: '0.27%' }),
        text: {
          label: 'Solution',
          body: ['<span class="f">100% − 99.73% = 0.27%</span>', 'About 3 false alarms per 1,000 checks: the Type I error of the usual 3-sigma limits.'],
        },
      },
    ],
  });

  /* ================================================================
   * 6 — X-bar and R charts
   * ================================================================ */
  const XL = 76.87, XU = 88.13;
  function xbarDay(d, o) {
    o = o || {};
    const w = o.ws || W[d - 1], a = avg(w), r = Math.max(...w) - Math.min(...w);
    const out = a < XL || a > XU || r > 20.6;
    return plant({ sub: `X̄ ${a.toFixed(1)}  R ${r}`, andon: out ? 'alert' : 'run', andonSub: out ? '{c9_stop}' : '76.87–88.13', tone: out ? 'red' : undefined, status: out ? 'alert' : 'run',
      extra: [...sample(w, {}), bdg('dd', -1.2, -3.2, 2.8, o.title || `{c9_day} ${d}`, 'accent', true)] });
  }
  L('c9-xbar', {
    part: 'ch9', order: 60,
    title: 'X̄ and R charts for door weights',
    floor: [-6.6, -3, 12.4, 6.4],
    steps: [
      {
        kind: 'concept',
        objs: xbarDay(1),
        text: {
          label: 'Watch averages, not single doors',
          body: [
            'Every two hours the inspector weighs a sample of <strong>n = 5</strong> doors and writes down two numbers: the sample average <strong>X̄</strong> and the range <strong>R</strong> = heaviest − lightest.',
            'Day 1: 81, 73, 85, 90, 80 → X̄ = 81.8 kg, R = 17 kg.',
            'Averages vary much less than single doors (central limit theorem), and they are close to normal even if single weights are not.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => [
          ...bins(normalCounts(82.5, 4.2, 100), { spec: false, mono: true, marks: [] }),
          { type: 'zone', id: 'ind', x: KX(69.9), y: -1.2, w: KX(95.1) - KX(69.9), d: 4.2, style: 'fill', label: '{c9_d3}' },
          { type: 'zone', id: 'avg', x: KX(82.5 - 5.63 * Math.min(1, t * 1.5 + 0.2)), y: -1.1, w: 2 * (KX(88.13) - KX(82.5)) * Math.min(1, t * 1.5 + 0.2), d: 4, style: 'green', label: '{c9_x3}' },
          bdg('f', 0, -1.5, 2.6, '82.5 ± 3 × 4.2 / √5 = 76.87 … 88.13', 'accent', true),
        ],
        text: {
          label: 'X̄ chart limits: X̿ ± z s / √n',
          body: [
            '<span class="f">LCL, UCL = X̿ ± z × s ÷ √n</span>',
            'Example 9.6: grand mean X̿ = 82.5 kg, s = 4.2 kg, n = 5, z = 3:',
            '<span class="f">82.5 ± 3 × 4.2 ÷ √5 = 82.5 ± 5.63 → 76.87 … 88.13 kg</span>',
            'Single doors spread over ±12.6 kg (grey band), sample averages only over ±5.63 kg (green). Dividing by √n is why sampling 5 doors makes the alarm sharper.',
          ],
        },
      },
      {
        kind: 'sim', dur: 20,
        objs: (t) => xbarDay(Math.max(1, Math.ceil(t * 20))),
        text: {
          label: 'Twenty days on the andon',
          body: [
            'Play it: day by day the inspector weighs the sample and checks both numbers against the limits.',
            '<span class="f">R chart: R̄ ± z sR = 10.1 ± 3 × 3.5 → LCL 0, UCL 20.6</span>',
            'All 20 averages stay inside 76.87–88.13 and all ranges below 20.6: the andon stays green. The process is <strong>in control</strong>.',
          ],
          note: { title: 'Day 19', text: 'X̄ = 85.0, the highest so far, 3.8 kg above day 18. Inside the limits: no action. Day 20 fell back to 83.8.' },
        },
      },
      {
        kind: 'edge',
        objs: xbarDay(0, { ws: [80, 81, 79, 80, 81], title: 'R = 2 < ?' }),
        text: {
          label: 'Watch out: the R chart',
          body: [
            'A negative lower limit is set to <strong>0</strong>: a range cannot be negative (10.1 − 10.5 → 0).',
            'A range far <em>below</em> normal is good news: find out why, reward it, make it standard.',
            'You need <strong>both</strong> charts: the average can look fine while the spread explodes. (Classic SPC estimates σ from R̄ with tabled constants; the book uses s directly.)',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: xbarDay(0, { ws: [91, 89, 88, 92, 90], title: '{c9_day} 21 ?' }),
        text: {
          label: 'Task: day 21',
          body: ['Day 21\'s sample weighs 91, 89, 88, 92 and 90 kg. Limits: X̄ 76.87–88.13, R 0–20.6. <strong>What should the inspector do?</strong>'],
          choices: ['Nothing: every door is within 3σ of 82.5', 'Investigate: X̄ = 90 is above the UCL', 'Investigate: the range is too big'],
        },
      },
      {
        kind: 'solution',
        objs: xbarDay(0, { ws: [91, 89, 88, 92, 90], title: 'X̄ = 90 > 88.13' }),
        text: {
          label: 'Solution',
          body: ['<span class="f">X̄ = (91+89+88+92+90) ÷ 5 = 90 > 88.13</span>', 'R = 92 − 88 = 4 is fine, but the average is out: an assignable cause (e.g. thicker sheet metal) is likely. The andon turns red.'],
        },
      },
    ],
  });

  /* ================================================================
   * 7 — p chart
   * ================================================================ */
  const PD = [1, 0, 0, 2, 1, 1, 0, 1, 2, 1, 2, 1, 1, 2, 1, 0, 3, 0, 1, 0];
  function pSample(d, defects, o) {
    const mats = [0, 1, 2, 3, 4].map((i) => (i < defects ? 'm-red' : 'm-white'));
    return plant({ sub: `${defects}/5 = ${(defects / 5).toFixed(1)}`, andonSub: 'UCL 0.737', andon: defects / 5 > 0.7366 ? 'alert' : 'run',
      extra: [...sample(['', '', '', '', ''], { mat: mats, labels: false }), bdg('dd', -1.2, -3.2, 2.8, o || `{c9_day} ${d}`, 'accent', true)] });
  }
  L('c9-pchart', {
    part: 'ch9', order: 70,
    title: 'p chart: fraction defective',
    floor: [-6.6, -3, 12.4, 6.4],
    steps: [
      {
        kind: 'sim', dur: 20,
        objs: (t) => { const d = Math.max(1, Math.ceil(t * 20)); return pSample(d, PD[d - 1]); },
        text: {
          label: 'Good or defective, nothing in between',
          body: [
            'Sometimes we only record whether a unit is <strong>defective</strong> or not. Overhead Door classified the doors of its 20 samples of 5 that way.',
            'Defectives per sample: 1, 0, 0, 2, 1, 1, 0, 1, 2, 1, 2, 1, 1, 2, 1, 0, 3, 0, 1, 0 — <strong>20</strong> out of 100 doors.',
            'Play it: red doors are defective.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: pSample(0, 1, 'p̄ = 20/100 = 0.2'),
        text: {
          label: 'p chart limits',
          body: [
            'The number of defectives in a sample is binomial, so the sample fraction P has mean p and variance p(1 − p)/n:',
            '<span class="f">LCL, UCL = p̄ ± z × √( p̄ (1 − p̄) ÷ n )</span>',
            '<span class="f">p̄ = 0.2,  √(0.2 × 0.8 ÷ 5) = 0.179</span>',
            '<span class="f">UCL = 0.2 + 3 × 0.179 = 0.737;  LCL = 0.2 − 0.537 < 0 → 0</span>',
            'In a sample of 5 doors, 1 defective (0.2) is the average; 4 or more (0.8) would trigger the alarm.',
          ],
        },
      },
      {
        kind: 'example',
        objs: pSample(17, 3),
        text: {
          label: 'The worst sample',
          body: [
            'Day 17 had 3 defectives: P = 0.6. That is below 0.737, so even this sample is normal variability: the process is <strong>in control</strong>.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: pSample(0, 0, 'LCL = 0'),
        text: {
          label: 'Watch out: small samples',
          body: [
            'A negative LCL is clipped to 0: fractions cannot be negative.',
            'With n = 5, one defective already means 20%, so the band is very wide and the chart is slow to react. Larger samples give tighter, more useful limits.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 0.6, tol: 0.005 },
        objs: pSample(0, 2, 'n = 25, p̄ = 0.2'),
        text: {
          label: 'Task: a bigger sample',
          body: ['Suppose the team samples <strong>25</strong> doors at a time; the average fraction defective stays p̄ = 0.2. <strong>What is the UCL (z = 3)?</strong>'],
        },
      },
      {
        kind: 'solution',
        objs: pSample(0, 2, 'UCL = 0.2 + 3 × 0.08 = 0.6'),
        text: {
          label: 'Solution',
          body: ['<span class="f">√(0.2 × 0.8 ÷ 25) = √0.0064 = 0.08</span>', '<span class="f">UCL = 0.2 + 3 × 0.08 = 0.6;  LCL = 0.2 − 0.24 → 0</span>', 'Five times more doors per sample shrinks the band from 0.737 to 0.6.'],
        },
      },
    ],
  });

  /* ================================================================
   * 8 — c chart
   * ================================================================ */
  const CE = [3, 1, 0, 4, 6, 2, 1, 2, 0, 1, 3, 2];
  function months(k, o) {
    o = o || {};
    const out = [{ type: 'machine', id: 'desk', look: 'desk', x: -5.4, y: -1.6, crew: 1, crewAt: [0, -0.75], label: '{c9_orders}', status: 'run' }];
    for (let m = 0; m < 12; m++) {
      const x = -3.4 + (m % 6) * 1.7, y = m < 6 ? -1.4 : 1.4;
      out.push({ type: 'zone', id: 'mz' + m, x: x - 0.6, y: y - 0.5, w: 1.3, d: 1.3, style: m === k - 1 ? 'glow' : 'fill' });
      if (m < k) {
        const n = (o.vals || CE)[m];
        out.push({ type: 'pile', id: 'me' + m, unit: 'doc', x, y: y - 0.1, cols: 1, rows: 1, n, mat: 'm-red' });
        out.push(bdg('mb' + m, x, y + 0.6, 0.2, `${n}`, n > 6.41 ? 'red' : 'soft'));
      }
    }
    return out.concat(o.extra || []);
  }
  L('c9-cchart', {
    part: 'ch9', order: 80,
    title: 'c chart: number of defects',
    floor: [-6.6, -3, 12.4, 6],
    steps: [
      {
        kind: 'example', dur: 12,
        objs: (t) => months(Math.max(1, Math.ceil(t * 12)), { extra: [bdg('t', 0, -2.6, 2.6, 'c̄ = 25 / 12 = 2.08', 'accent', true)] }),
        text: {
          label: 'Counting errors, not defective units',
          body: [
            'An order form can contain several errors. Overhead Door counted <strong>order-processing errors per month</strong> for 12 months: 3, 1, 0, 4, 6, 2, 1, 2, 0, 1, 3, 2 — 25 in total.',
            'Play it: each month\'s tray collects its red error slips.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: months(12, { extra: [bdg('t', 0, -2.6, 2.6, '2.08 ± 3 × 1.44 → 0 … 6.41', 'accent', true)] }),
        text: {
          label: 'c chart limits: c̄ ± z √c̄',
          body: [
            'Many chances for an error, each unlikely: the count is approximately <strong>Poisson</strong>, whose variance equals its mean c.',
            '<span class="f">LCL, UCL = c̄ ± z × √c̄</span>',
            '<span class="f">c̄ = 2.083,  √2.083 = 1.443</span>',
            '<span class="f">UCL = 2.083 + 3 × 1.443 = 6.413;  LCL = 2.083 − 4.330 → 0</span>',
          ],
        },
      },
      {
        kind: 'edge',
        objs: months(12, { extra: [bdg('t', 0, -2.6, 2.6, '6 < 6.41 → in control', 'green', true)] }),
        text: {
          label: 'Watch out: close calls and good surprises',
          body: [
            'Month 5 had 6 errors, close to the limit but below 6.413: still normal variability. All 12 months are in control.',
            'A point above the UCL signals deterioration; a point below the LCL (impossible here, LCL = 0) would signal better-than-usual performance to recognize and reward. Either way, look for the assignable cause.',
          ],
          note: { title: 'Not circular', text: 'Limits are estimated from the data and then used to test it. Treat the chart as ongoing: stabilize, re-estimate the limits, keep monitoring.' },
        },
      },
      {
        kind: 'task', task: { answer: 10, tol: 0.05 },
        objs: months(12, { vals: [4, 3, 5, 4, 3, 4, 4, 5, 3, 4, 4, 5], extra: [bdg('t', 0, -2.6, 2.6, 'c̄ = 4  → UCL = ?', 'accent', true)] }),
        text: {
          label: 'Task: another department',
          body: ['Another office averages <strong>c̄ = 4</strong> errors per month. <strong>What is its UCL with z = 3?</strong>'],
          unit: 'errors',
        },
      },
      {
        kind: 'solution',
        objs: months(12, { vals: [4, 3, 5, 4, 3, 4, 4, 5, 3, 4, 4, 5], extra: [bdg('t', 0, -2.6, 2.6, '4 + 3 × √4 = 10', 'green', true)] }),
        text: {
          label: 'Solution',
          body: ['<span class="f">UCL = 4 + 3 × √4 = 4 + 6 = 10</span>', 'LCL = 4 − 6 < 0 → 0. A month with 11 or more errors should be investigated.'],
        },
      },
    ],
  });
  /* ================================================================
   * 9 — Cause–effect and scatter
   * ================================================================ */
  function bones(o) {
    o = o || {};
    const B = [['eq', -4.8, -1.6, '{c9_equip}', '{c9_maint}'], ['ma', -4.8, 2.0, '{c9_mat}', '{c9_matsub}'], ['pr', 0.6, -1.6, '{c9_proc}', '{c9_procsub}'], ['pe', 0.6, 2.0, '{c9_pers}', '{c9_perssub}']];
    const out = [{ type: 'pile', id: 'bad', unit: 'door', x: 5.4, y: 0.2, n: 1, mat: 'm-red' }, sign('eff', 5.4, 0.2, 1.2, '{c9_problem}', null, 'red'), { type: 'path', id: 'spine', path: [[-6, 0.2], [5, 0.2]] }];
    B.forEach(([id, x, y, l, sub]) => {
      out.push({ type: 'zone', id: 'z' + id, x: x - 1.4, y: y - 0.8, w: 3.4, d: 1.6, style: o.hi === id ? 'red' : 'fill' });
      out.push({ type: 'path', id: 'p' + id, path: [[x + 1.6, y], [x + 2.6, 0.2]] });
      out.push(sign('s' + id, x + 0.3, y + 0.2, 0.3, l, sub, o.hi === id ? 'red' : undefined));
    });
    return out.concat(o.extra || []);
  }
  const WHY = [
    ['{c9_w1}', '{c9_w1b}'],
    ['{c9_w2}', '{c9_w2b}'],
    ['{c9_w3}', '{c9_w3b}'],
    ['{c9_w4}', '{c9_w4b}'],
    ['{c9_w5}', '{c9_w5b}'],
  ];
  function whys(k, o) {
    o = o || {};
    const st = [
      { type: 'pile', id: 'w0', unit: 'door', x: 5.2, y: 0, n: 3, mat: 'm-red' },
      { type: 'pile', id: 'w1', unit: 'sheet', x: 2.4, y: -0.2, cols: 2, rows: 2, n: 8 },
      { type: 'machine', id: 'w2', look: 'press', x: -0.4, y: 0, crew: 0 },
      { type: 'machine', id: 'w3', look: 'desk', x: -3.2, y: 0, crew: 1, crewAt: [0, -0.75] },
      { type: 'pile', id: 'w4', unit: 'coin', x: -5.8, y: -0.2, cols: 2, rows: 2, n: 8, mat: 'm-yellow' },
    ];
    const xs = [5.2, 2.6, -0.4, -3.2, -5.6];
    const out = st.map((s, i) => Object.assign({}, s, { dim: i > k }));
    for (let i = 0; i < Math.min(k, 5); i++) out.push(bdg('wb' + i, xs[i], 0, 1.5, `{c9_why} ${i + 1}`, 'soft'));
    const j = Math.min(k, 4);
    out.push(sign('wy', xs[j], 1.6, 1.4, `{c9_why} ${j + 1}: ${WHY[j][0]}`, `→ ${WHY[j][1]}`, j === 4 ? 'red' : 'accent'));
    return out.concat(o.extra || []);
  }
  L('c9-cause', {
    part: 'ch9', order: 90,
    title: 'Cause–effect diagrams and scatter plots',
    floor: [-6.6, -3, 13, 6.2],
    steps: [
      {
        kind: 'concept',
        objs: bones(),
        text: {
          label: 'Where could the problem come from?',
          body: [
            'A <strong>cause–effect (fishbone, Ishikawa) diagram</strong> lists possible causes of a problem, grouped into families that all point to the effect.',
            'For heavy and light garage doors the team listed: <strong>Equipment</strong> (lack of maintenance), <strong>Material</strong> (sheet metal, vendor), <strong>Procedure</strong> (documentation, specifications), <strong>Personnel</strong> (schedule demands, incentives, lack of training).',
            'Here the families are four areas of the plant floor; the problem door is at the head.',
          ],
        },
      },
      {
        kind: 'formula', dur: 15,
        objs: (t) => whys(Math.floor(t * 4.99)),
        text: {
          label: 'Ask "why?" five times',
          body: [
            'Walk upstream from the symptom, one "why" at a time:',
            '<ol><li>Doors are heavy because the sheet metal is too thick.</li><li>The metal is too thick because the supplier\'s mill rollers are set wrong.</li><li>The rollers are wrong because the supplier lacks the expertise for our specs.</li><li>We chose that supplier because our supervisor was too busy "getting product out" to join vendor selection.</li><li>He was too busy because he is <strong>paid on production quotas</strong>.</li></ol>',
            'Root cause: the <strong>incentive system</strong>, far from the press where the symptom shows.',
          ],
        },
      },
      {
        kind: 'example', dur: 10,
        objs: (t) => {
          const set = [0.6, 0.7, 0.8, 0.9, 1.0];
          const k = Math.min(4, Math.floor(t * 5));
          const out = [{ type: 'machine', id: 'mill', look: 'press', x: -5, y: 0, label: '{c9_mill}', sub: `{c9_roller} ${set[k].toFixed(1)} mm`, status: 'run' }];
          set.forEach((s, i) => {
            if (i > k) return;
            const x = -2.8 + i * 2.3;
            out.push({ type: 'pile', id: 'sh' + i, unit: 'sheet', x, y: -1.2, cols: 1, rows: 1, n: Math.round(s * 10) - 3 });
            out.push({ type: 'pile', id: 'dr' + i, unit: 'door', x, y: 1.2, n: 1 });
            out.push(bdg('dk' + i, x, 1.2, 1.0, `${74 + i * 3} kg`, i === 4 || i === 0 ? 'red' : 'soft'));
            out.push(bdg('dm' + i, x, -1.2, 0.8, `${s.toFixed(1)} mm`, 'blue'));
          });
          return out;
        },
        text: {
          label: 'Scatter: does the roller setting drive weight?',
          body: [
            'A <strong>scatter plot</strong> pairs a controllable process variable with the result. The team compared the supplier\'s roller (sheet thickness) setting with door weight.',
            'The relationship is <strong>positive</strong>: thicker sheet, heavier door. So the roller setting is a lever for moving the average weight.',
            'Play it: as the setting goes up, each door comes out heavier. (The book gives no data points; the weights here are illustrative.)',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bones({ hi: 'pe' }),
        text: {
          label: 'Watch out',
          body: [
            'Root causes are often hard to prove. Toyota\'s sudden-acceleration problem (2009): the electronic cause was ruled out only in Feb 2011. BP\'s Gulf spill (2010: 11 dead, 4.9 million barrels): a faulty blowout-preventer design was identified in March 2011.',
            'Being "in control" only means the process is stable inside. It does <strong>not</strong> mean the output satisfies customers: that is capability, next.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 2 },
        objs: whys(4),
        text: {
          label: 'Task: the real fix',
          body: ['Based on the five whys, <strong>which action removes the root cause of heavy doors?</strong>'],
          choices: ['Re-set the supplier\'s rollers this week', 'Inspect every door and scrap heavy ones', 'Change the supervisor\'s incentives so quality and vendor work count, not only output'],
        },
      },
      {
        kind: 'solution',
        objs: whys(4, { extra: [bdg('rc', 0, -3, 2.6, '{c9_rc}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: ['Re-setting the rollers is a useful quick fix, but the same chain will produce the next problem. Fixing the incentive system removes the root cause.'],
        },
      },
    ],
  });

  /* ================================================================
   * 10 — Process capability: fraction within spec
   * ================================================================ */
  const capBins = (mu, sd, extra, opt) => bins(normalCounts(mu, sd, 100), Object.assign({ extra: [
    sign('ls', KX(75), 3.6, 0.2, 'LS 75'), sign('us', KX(85), 3.6, 0.2, 'US 85'),
    ...(extra || []),
  ] }, opt || {}));
  L('c9-capability', {
    part: 'ch9', order: 100,
    title: 'Process capability: fraction within specifications',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'concept',
        objs: bins(HIST, { extra: [bdg('c', 0, -1.5, 2.6, '73 / 100 {c9_good}', 'accent', true)] }),
        text: {
          label: 'Can the process meet the customer\'s specs?',
          body: [
            '<strong>Specification limits</strong> (LS = 75, US = 85 kg) are the customer\'s tolerance for <em>each single door</em>. <strong>Control limits</strong> are the process\'s own tolerance for sample <em>averages</em>.',
            '<strong>Capability</strong> asks how much output falls within the specs. Measure it only once the process is in control, so μ and σ are reliable.',
            '<strong>Example 9.7, by counting:</strong> 73 of the 100 weighed doors lie between 75 and 85 kg (white rows). The process is "73% capable", 27% defective.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: capBins(82.5, 4.2, [bdg('c', 0, -1.5, 2.6, '0.7242 − 0.0371 = 0.6871', 'accent', true)]),
        text: {
          label: 'Fraction in spec with the normal curve',
          body: [
            '<span class="f">P(LS ≤ X ≤ US) = P(X ≤ US) − P(X ≤ LS)</span>',
            'With μ = 82.5 and σ = 4.2 (Excel NORMDIST):',
            '<span class="f">P(X ≤ 85) = 0.7242     P(X ≤ 75) = 0.0371</span>',
            '<span class="f">P(75 ≤ X ≤ 85) = 0.6871 → 68.7% good, 31.3% defective</span>',
            'The floor shows 100 doors spread as the normal curve predicts: white rows in spec, red rows rejected, most rejects on the heavy side.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: capBins(82.5, 4.2, [bdg('c', 0, -1.5, 2.6, '{c9_muin}', 'red', true)]),
        text: {
          label: 'Watch out',
          body: [
            'The mean 82.5 kg is inside the specs, but that is irrelevant: specs apply to single doors, and any customer has a 31.3% chance of a bad one. "The company may celebrate the average, but customers are bothered by the variance."',
            'Never draw spec limits and control limits on the same chart: one is for single units, the other for sample averages.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 27.6, tol: 0.2 },
        objs: capBins(82.5, 4.2, [bdg('c', 0, -1.5, 2.6, 'P(X > 85) = ?', 'accent', true)]),
        text: {
          label: 'Task: too heavy',
          body: ['With μ = 82.5 kg, σ = 4.2 kg and P(X ≤ 85) = 0.7242, <strong>what percentage of doors are too heavy?</strong>'],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: capBins(82.5, 4.2, [bdg('c', 0, -1.5, 2.6, '1 − 0.7242 = 27.6%', 'green', true)]),
        text: {
          label: 'Solution',
          body: ['<span class="f">P(X > 85) = 1 − 0.7242 = 0.2758 = 27.6%</span>', 'Only 3.7% are too light. Most of the 31.3% defects are heavy doors, a hint that the mean sits too high.'],
        },
      },
    ],
  });

  /* ================================================================
   * 11 — Cp and Cpk
   * ================================================================ */
  const cpk = (mu, sd) => Math.min(85 - mu, mu - 75) / (3 * sd);
  L('c9-cpk', {
    part: 'ch9', order: 110,
    title: 'Capability ratios: Cp and Cpk',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'formula', dur: 10,
        objs: (t) => { const mu = 82.5 - 2.5 * Math.min(1, t * 1.4); return capBins(mu, 4.2, [
          { type: 'zone', id: 'arm', x: KX(mu - 12.6), y: 2.6, w: KX(mu + 12.6) - KX(mu - 12.6), d: 0.4, style: 'blue', label: '6σ = 25.2 kg' },
          bdg('c', 0, -1.5, 2.6, `μ = ${mu.toFixed(1)}:  Cpk = min(${(85 - mu).toFixed(1)}, ${(mu - 75).toFixed(1)}) ÷ 12.6 = ${cpk(mu, 4.2).toFixed(3)}`, 'accent', true),
        ]); },
        text: {
          label: 'Cpk: room to the nearest spec ÷ 3σ',
          body: [
            '<span class="f">Cpk = min[(US − μ), (μ − LS)] ÷ 3σ</span>',
            'Compare the distance from the mean to the <em>nearer</em> spec limit with half the natural spread of the process (3σ). Cpk ≥ 1 is called capable.',
            '<strong>Example 9.8:</strong> min[(85 − 82.5), (82.5 − 75)] ÷ (3 × 4.2) = min[0.198, 0.595] = <strong>0.198</strong>.',
            'Play it: centring the mean at 80 kg doubles it to 0.397.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: capBins(80, 4.2, [
          { type: 'zone', id: 'arm', x: KX(80 - 12.6), y: 2.6, w: KX(80 + 12.6) - KX(80 - 12.6), d: 0.4, style: 'blue', label: '{c9_vop}' },
          bdg('c', 0, -1.5, 2.6, 'Cp = (85 − 75) ÷ (6 × 4.2) = 0.397', 'accent', true),
        ]),
        text: {
          label: 'Cp: voice of the customer ÷ voice of the process',
          body: [
            'For a centred process:',
            '<span class="f">Cp = (US − LS) ÷ 6σ</span>',
            'The spec width (10 kg, the green zone) divided by the natural tolerance of the process (6σ = 25.2 kg, the blue strip): <strong>0.397</strong>. The process is far wider than the customer allows.',
          ],
        },
      },
      {
        kind: 'example',
        objs: capBins(80, 1.282, [bdg('c', 0, -1.5, 2.6, 'σ = 1.282 → Cp = 1.3 → 100 ppm', 'green', true)]),
        text: {
          label: 'From Cp to defect rates (centred process)',
          body: [
            'Table 9.4: Cp 0.86 → 10,000 ppm · 1 → 3,000 · 1.1 → 1,000 · 1.3 → 100 · 1.47 → 10 · 1.63 → 1 ppm · 2 → 2 per billion.',
            'Used in reverse: to make at most 100 defective doors per million (0.01%) we need Cp = 1.3, i.e. σ = 10 ÷ (6 × 1.3) = <strong>1.282 kg</strong>.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: capBins(82.5, 4.2, [bdg('c', 0, -1.5, 2.6, 'Cpk 0.198 ≠ 19.8% good', 'red', true)]),
        text: {
          label: 'Watch out',
          body: [
            'Cpk = 0.198 does <strong>not</strong> mean 19.8% of doors meet spec; the real figure is about 69%. Ratios map to defect rates only through tables like 9.4, which assume a centred normal process.',
            'One-sided specs (cost, delivery time, errors): use only the relevant term, usually (US − μ) ÷ 3σ.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 0.667, tol: 0.005 },
        objs: capBins(80, 2.5, [bdg('c', 0, -1.5, 2.6, 'μ = 80, σ = 2.5:  Cpk = ?', 'accent', true)]),
        text: {
          label: 'Task: an improved process',
          body: ['After improvements the doors have μ = 80 kg and σ = 2.5 kg; specs are still 75–85 kg. <strong>What is Cpk?</strong>'],
        },
      },
      {
        kind: 'solution',
        objs: capBins(80, 2.5, [bdg('c', 0, -1.5, 2.6, 'min(5, 5) ÷ 7.5 = 0.667', 'green', true)]),
        text: {
          label: 'Solution',
          body: ['<span class="f">Cpk = min(85 − 80, 80 − 75) ÷ (3 × 2.5) = 5 ÷ 7.5 = 0.667</span>', 'Centred, so Cp = Cpk = 0.67. Still below 1: not yet "capable".'],
        },
      },
    ],
  });

  /* ================================================================
   * 12 — Six sigma
   * ================================================================ */
  function products(n, works, o) {
    const mats = []; for (let i = 0; i < 100; i++) mats.push(i < works ? 'm-green' : 'm-red');
    return [
      { type: 'pile', id: 'prod', unit: 'crate', x: -4.6, y: -1.2, cols: 14, rows: 8, n: 100, mats },
      bdg('pn', 0, -2.8, 2.6, o || `0.99^${n} = ${(Math.pow(0.99, n) * 100).toFixed(1)}% {c9_works}`, 'accent', true),
    ];
  }
  L('c9-sigma', {
    part: 'ch9', order: 120,
    title: 'Six sigma and defects per million',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'formula',
        objs: capBins(82.5, 4.2, [bdg('c', 0, -1.5, 2.6, 'S = min(2.5, 7.5) ÷ 4.2 = 0.595', 'accent', true)]),
        text: {
          label: 'Sigma capability S',
          body: [
            '<span class="f">S = min[(US − μ), (μ − LS)] ÷ σ</span>',
            'How many standard deviations fit between the mean and the nearer spec limit (= 3 × Cpk).',
            '<strong>Example 9.9:</strong> doors now: min(2.5, 7.5) ÷ 4.2 = <strong>0.595</strong>. Centred at 80: S = (85 − 75) ÷ (2 × 4.2) = <strong>1.19</strong>.',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: (t) => { const sd = 4.2 - (4.2 - 0.833) * t; return capBins(80, sd, [bdg('c', 0, -1.5, 2.6, `σ = ${sd.toFixed(2)} → S = ${(5 / sd).toFixed(2)}`, 'accent', true)]); },
        text: {
          label: 'What six sigma demands of the doors',
          body: [
            'Centred 3-sigma process: Cp = 1, 99.73% in spec. Centred 6-sigma: Cp = 2, about <strong>2 defects per billion</strong>.',
            'For the doors to reach six sigma: σ = (85 − 75) ÷ (2 × 6) = <strong>0.833 kg</strong>, about one-fifth of today\'s 4.2 kg. Play it: the spread shrinks to a thin band around 80 kg.',
            'Motorola allows the mean to drift ±1.5σ; then six sigma means <strong>3.4 defects per million</strong> (DPMO). With that shift: 3σ → 66,810 ppm, 4σ → 6,210, 5σ → 233, 6σ → 3.4.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => { const n = Math.max(1, Math.round(PL.keys([0, 1], [1, 100])(t))); return products(n, Math.round(100 * Math.pow(0.99, n))); },
        text: {
          label: 'Why so strict? Parts in series',
          body: [
            'A product works only if <em>all</em> its parts work. With n parts, each good with probability p:',
            '<span class="f">P(product works) = pⁿ</span>',
            'Play it: 100 garages, each built from more and more parts that are 99% reliable. With 100 parts only <strong>0.99¹⁰⁰ = 36.6%</strong> work (green).',
            'Going 3σ → 4σ cuts defects ~10×, 4σ → 5σ ~30×, 5σ → 6σ ~70×. An average firm runs near 4σ; the best aim for 6σ.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: products(100, 37, '36.6%'),
        text: {
          label: 'Benchmarks and caveats',
          body: [
            'US airline baggage handling is about 4σ (≈7 mishandled bags per 1,000); crash safety is better than 6σ. AT&T dial tone: 99.999% (down 5.26 min per year). Mumbai\'s dabbawalas: 5,000 workers, 200,000 lunch boxes a day, about 1 error in 16 million trips.',
            'A capability margin works like safety stock or safety capacity: output stays in spec even if the mean drifts.',
            'Taguchi\'s criticism: treating everything inside spec as equally good ignores <strong>tolerance stacking</strong>: two parts at opposite ends of their specs may not fit.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 1.25, tol: 0.005 },
        objs: capBins(80, 1.25, [bdg('c', 0, -1.5, 2.6, '4σ centred: σ = ?', 'accent', true)]),
        text: {
          label: 'Task: a 4-sigma door line',
          body: ['Specs 75–85 kg, process centred at 80 kg. <strong>What standard deviation gives a 4-sigma process?</strong>'],
          unit: 'kg',
        },
      },
      {
        kind: 'solution',
        objs: capBins(80, 1.25, [bdg('c', 0, -1.5, 2.6, 'σ = 10 ÷ (2 × 4) = 1.25 kg', 'green', true)]),
        text: {
          label: 'Solution',
          body: ['<span class="f">S = (US − LS) ÷ 2σ → σ = 10 ÷ (2 × 4) = 1.25 kg</span>', 'Cp = 4 ÷ 3 = 1.33, about 6,210 defective doors per million with Motorola\'s 1.5σ drift.'],
        },
      },
    ],
  });

  /* ================================================================
   * 13 — Capability vs control
   * ================================================================ */
  const cc = (o) => plant({ sub: 'X̄ 76.87–88.13', andonSub: '{c9_inctl}', extra: [
    { type: 'pile', id: 'good', unit: 'door', x: 3.6, y: 0.8, cols: 3, rows: 4, n: o.good, per: 3, mat: 'm-white' },
    { type: 'pile', id: 'rej', unit: 'door', x: 3.6, y: 3, cols: 3, rows: 2, n: o.rej, per: 3, mat: 'm-red' },
    sign('gs', 6, 1.6, 0.6, '{c9_good}', `${o.good}%`, 'green'), sign('rs', 6, 3.6, 0.4, '{c9_reject}', `${o.rej}%`, 'red'),
    ...(o.extra || []),
  ] });
  L('c9-capcontrol', {
    part: 'ch9', order: 130,
    title: 'Capability vs. control',
    floor: [-6.6, -3, 13.6, 7],
    steps: [
      {
        kind: 'concept',
        objs: cc({ good: 69, rej: 31 }),
        text: {
          label: 'Green andon, red pile',
          body: [
            'Example 9.6 found the door process <strong>in control</strong>: every daily average and range inside its limits. The andon is green.',
            'Example 9.7 found only about <strong>69%</strong> of doors within the 75–85 kg spec. The red pile is real.',
            'Both are true at once. Control is about the process being stable and predictable; capability is about meeting the customer\'s needs.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: cc({ good: 69, rej: 31, extra: [bdg('f', -1.6, -3, 2.8, 'control: X̄ ± 3σ/√n    capability: LS ≤ X ≤ US', 'accent', true)] }),
        text: {
          label: 'Two different yardsticks',
          body: [
            '<span class="f">Control limits: X̿ ± 3 s/√n = 76.87 … 88.13  (sample averages, set by the process)</span>',
            '<span class="f">Spec limits: 75 … 85  (single doors, set by the customer)</span>',
            'A process can be in control but not capable (doors today), capable but out of control (a precise process with an occasional big upset), both, or neither.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: cc({ good: 69, rej: 31 }),
        text: {
          label: 'Watch out: control comes first',
          body: [
            'Control is <strong>necessary but not sufficient</strong>. Only when the process is in control are μ and σ stable, so capability numbers like 69% or Cpk = 0.198 can be trusted.',
            'Order of work: remove abnormal variability (get in control, short run), then centre the process and reduce normal variability (improve capability, long run).',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: cc({ good: 69, rej: 31 }),
        text: {
          label: 'Task: what does the green andon prove?',
          body: ['All control-chart points are inside the limits. <strong>What can you conclude?</strong>'],
          choices: ['Nearly all doors meet the customer specs', 'The process is stable; its capability still has to be measured against the specs', 'Nothing: control charts say nothing useful'],
        },
      },
      {
        kind: 'solution',
        objs: cc({ good: 69, rej: 31, extra: [bdg('f', -1.6, -3, 2.8, '{c9_stable}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: ['In control = stable and predictable. Whether it is good enough is a separate question: here 31% of doors are still out of spec.'],
        },
      },
    ],
  });

  /* ================================================================
   * 14 — Improvement by mean shift
   * ================================================================ */
  L('c9-meanshift', {
    part: 'ch9', order: 140,
    title: 'Improving capability: shift the mean',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'example', dur: 10,
        objs: (t) => { const mu = 82.5 - 2.5 * Math.min(1, t * 1.3); return capBins(mu, 4.2, [bdg('c', 0, -1.5, 2.6, `μ = ${mu.toFixed(1)}:  ${(inSpec(mu, 4.2) * 100).toFixed(1)}% {c9_good}`, 'accent', true)]); },
        text: {
          label: 'Example 9.10: thinner sheet, lighter doors',
          body: [
            'The scatter plot showed that the supplier\'s roller setting drives door weight. Turning it down moves the mean from 82.5 to <strong>80 kg</strong>, with σ still 4.2.',
            'Play it: the whole floor pattern slides left and fewer doors land in the heavy red rows.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: capBins(80, 4.2, [bdg('c', 0, -1.5, 2.6, '0.8831 − 0.1169 = 0.7661', 'green', true)]),
        text: {
          label: 'The new fraction in spec',
          body: [
            '<span class="f">P(75 ≤ X ≤ 85) = P(X ≤ 85) − P(X ≤ 75) = 0.88307 − 0.11693 = 0.7661</span>',
            'Up from 0.6871 to <strong>0.7661</strong>, and Cpk rises from 0.198 to <strong>0.397</strong>.',
            'Centring is the best you can do with this spread: moving further in either direction loses more on one side than it gains on the other.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: capBins(80, 4.2, [bdg('c', 0, -1.5, 2.6, 'σ = 4.2 still', 'red', true)]),
        text: {
          label: 'Watch out',
          body: [
            'A mean shift is quick and cheap: a worker or supervisor can do it. But once the process is in control and centred, any further gain must come from reducing normal variability.',
            'Exception: lowering a <em>mean time</em> (processing or waiting time) can itself need capacity investment.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 75.3, tol: 0.4 },
        objs: capBins(81, 4.2, [bdg('c', 0, -1.5, 2.6, 'μ = 81: in spec = ?', 'accent', true)]),
        text: {
          label: 'Task: a partial shift',
          body: [
            'Suppose the supplier only manages μ = 81 kg (σ = 4.2). Use P(X ≤ 85) = 0.8295 and P(X ≤ 75) = 0.0766.',
            '<strong>What percentage of doors is within spec?</strong>',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: capBins(81, 4.2, [bdg('c', 0, -1.5, 2.6, '0.8295 − 0.0766 = 75.3%', 'green', true)]),
        text: {
          label: 'Solution',
          body: ['<span class="f">0.8295 − 0.0766 = 0.7529 = 75.3%</span>', 'Between 68.7% (μ = 82.5) and 76.6% (μ = 80): the closer to the centre, the better.'],
        },
      },
    ],
  });

  /* ================================================================
   * 15 — Variability reduction and re-setting limits
   * ================================================================ */
  L('c9-varreduce', {
    part: 'ch9', order: 150,
    title: 'Reducing variability and re-setting control limits',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'example', dur: 10,
        objs: (t) => { const sd = 4.2 - 1.7 * Math.min(1, t * 1.3); return capBins(80, sd, [bdg('c', 0, -1.5, 2.6, `σ = ${sd.toFixed(2)}:  ${(inSpec(80, sd) * 100).toFixed(1)}% {c9_good}`, 'accent', true)]); },
        text: {
          label: 'Example 9.11: σ from 4.2 to 2.5 kg',
          body: [
            'Better equipment, training or a more reliable supplier cut the spread to σ = 2.5 kg, with μ = 80.',
            'Play it: the doors crowd into the green zone. The specs now sit exactly at ±2σ, so <strong>95.44%</strong> are good (up from 76.61%). Cp = 10 ÷ (6 × 2.5) = 0.67.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: capBins(80, 1.938, [bdg('c', 0, -1.5, 2.6, '2.58 σ = 5 kg → σ = 1.938', 'green', true)]),
        text: {
          label: 'How small must σ be for 99%?',
          body: [
            '99% of a normal distribution lies within ±2.58σ. The specs give 5 kg on each side of 80, so',
            '<span class="f">2.58 σ = 5  →  σ = 1.938 kg</span>',
            '<span class="f">Cp = 10 ÷ (6 × 1.938) = 0.86</span>',
            'Matches Table 9.4: Cp 0.86 ↔ 10,000 ppm = 1% defective.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => { const sd = t < 0.5 ? 4.2 : 2.5; const h = 3 * sd / Math.sqrt(5); return plant({ sub: `80 ± 3 × ${sd} / √5`, andonSub: `${(80 - h).toFixed(2)}–${(80 + h).toFixed(2)}`, extra: [bdg('f', -1.6, -3, 2.8, `σ = ${sd}: ${(80 - h).toFixed(2)} … ${(80 + h).toFixed(2)}`, 'accent', true)] }); },
        text: {
          label: 'Example 9.12: new process, new control limits',
          body: [
            'After every change in μ or σ, re-compute the X̄ limits (n = 5, z = 3):',
            '<span class="f">mean shift only: 80 ± 3 × 4.2 ÷ √5 = 74.36 … 85.63</span>',
            '<span class="f">mean shift + σ 2.5: 80 ± 3 × 2.5 ÷ √5 = 76.65 … 83.35</span>',
            'A more precise process earns tighter limits, so smaller upsets are caught.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: capBins(80, 2.5),
        text: {
          label: 'Watch out',
          body: [
            'Variability reduction takes time and investment: <strong>management\'s responsibility</strong>, unlike the quick mean shift.',
            'Old limits after an improvement would hide new problems. And still: never draw control and spec limits on the same chart.',
            'The path: (a) out of control → (b) in control, abnormal causes removed (short run) → (c) centred with less normal variability (long run).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 83.35, tol: 0.02 },
        objs: plant({ sub: 'μ = 80, σ = 2.5, n = 5', andonSub: 'UCL = ?' }),
        text: {
          label: 'Task: the new UCL',
          body: ['After both improvements μ = 80 kg, σ = 2.5 kg. Samples of n = 5, z = 3. <strong>What is the new UCL of the X̄ chart?</strong>'],
          unit: 'kg',
        },
      },
      {
        kind: 'solution',
        objs: plant({ sub: '80 + 3 × 2.5 / √5', andonSub: 'UCL 83.35', tone: 'green' }),
        text: {
          label: 'Solution',
          body: ['<span class="f">UCL = 80 + 3 × 2.5 ÷ √5 = 80 + 3.354 = 83.35 kg</span>', 'LCL = 76.65 kg. A sample average of 84 kg, harmless before, is now a signal.'],
        },
      },
    ],
  });

  /* ================================================================
   * 16 — Design for producibility, robust and integrated design
   * ================================================================ */
  L('c9-design', {
    part: 'ch9', order: 160,
    title: 'Design for producibility and robust design',
    floor: [-7.2, -1.8, 14.8, 6.4],
    steps: [
      {
        kind: 'formula', dur: 10,
        objs: (t) => { const n = Math.max(1, Math.round(PL.keys([0, 100], [1, 30])(t))); return products(n, Math.round(100 * Math.pow(0.99, n)), `n = ${n} {c9_parts}: 0.99^${n} = ${(Math.pow(0.99, n) * 100).toFixed(1)}%`); },
        text: {
          label: 'Simplify: fewer parts, fewer failures',
          body: [
            '<span class="f">P(success) = pⁿ</span>',
            'Success falls geometrically with the number of parts or steps n. Play it: cutting a product from 100 to 30 parts (each 99% good) raises the share of working products from 36.6% to <strong>74%</strong>.',
            'Ways to simplify: common parts and modular platforms (a sedan and a minivan on one platform; Swatch\'s shared insides), removing needless steps and hand-offs (wrong drug, wrong kidney). Keep it simple.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: plant({ sub: '{c9_check}', extra: sample(['', '', '', '', ''], { labels: false }) }),
        text: {
          label: 'Standardize and mistake-proof',
          body: [
            '<strong>Standardization:</strong> add only features customers will pay for; use proven standard parts and procedures: checklists (aviation, military), surgical time-outs that confirm name, birth date and procedure.',
            '<strong>Mistake-proofing:</strong> assembly is about 2/3 of manufacturing cost and a big source of defects. Use self-locking parts instead of fasteners, make mating parts perfectly symmetric or obviously asymmetric, give workers space and clear sight, use colour and bar codes, RFID, electronic records.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: capBins(80, 1.5, [bdg('c', 0, -1.5, 2.6, '{c9_robust}: noise in, spec out', 'green', true)]),
        text: {
          label: 'Robust design',
          body: [
            'Design the product so it performs well <strong>despite</strong> variability in production or in the customer\'s environment.',
            'Example: a cookie mix that comes out fine despite storage conditions, recipe mistakes and poor ovens.',
            'Method: choose design parameters that protect performance from internal (process) and external (environment) noise, using planned experiments that cross design factors with noise levels (Taguchi).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: plant({ sub: '{c9_dm}' }),
        text: {
          label: 'Watch out: design decides most of it',
          body: [
            '<strong>70–90%</strong> of product cost is locked in at the design stage, and <strong>60–80%</strong> of product problems trace back to poor design.',
            '<strong>Sequential design</strong> throws the design "over the wall" like a relay race: gaps, redesigns, delays. <strong>Integrated design</strong> works like a team: customers, designers, suppliers and producers together early (QFD). Barriers: different languages, turf, the need for team incentives. The Boeing 787 shows how hard coordinating a global team can be.',
            'TQM principles: customer focus, integrated design, built-in quality, supplier and employee involvement, continuous improvement with data, long-term investment.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 60.5, tol: 0.2 },
        objs: products(50, 61, '50 {c9_parts} × 0.99 = ?'),
        text: {
          label: 'Task: a simpler door opener',
          body: ['A garage-door opener has <strong>50</strong> parts, each working with probability <strong>0.99</strong>. <strong>What percentage of openers work?</strong>'],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: products(50, 61, '0.99^50 = 60.5%'),
        text: {
          label: 'Solution',
          body: ['<span class="f">0.99⁵⁰ = 0.605 = 60.5%</span>', 'Halving the parts from 100 to 50 lifts reliability from 36.6% to 60.5%, before any part gets better.'],
        },
      },
    ],
  });
})();
