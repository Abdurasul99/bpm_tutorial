/* Chapter 10 — Lean operations: process synchronization and improvement (Anupindi et al.).
   The chapter has no worked numeric examples; every task number marked "illustrative" is designed for practice. */
(function () {
  'use strict';
  const PL = window.PL;

  PL.words({
    c10_cut: 'Cutting', c10_weld: 'Welding', c10_paint: 'Painting', c10_asm: 'Assembly', c10_pack: 'Packing', c10_cust: 'Customer',
    c10_demand: 'Demand', c10_p1: 'Process 1', c10_p2: 'Process 2', c10_p3: 'Process 3', c10_p4: 'Process 4', c10_p5: 'Process 5', c10_p6: 'Process 6',
    c10_prodA: 'Product A', c10_prodB: 'Product B', c10_units: 'units', c10_fg: 'Finished goods', c10_wip: 'WIP',
    c10_defect: 'Defects', c10_over: 'Overproduction', c10_inv: 'Inventory', c10_wait: 'Waiting', c10_proc: 'Extra processing',
    c10_move: 'Motion', c10_trans: 'Transport', c10_polish: 'Polish', c10_tools: 'Tools', c10_rework: 'Rework',
    c10_va: 'value-added', c10_flow: 'flow time', c10_ford: 'Model T, black only',
    c10_cycle: 'Cycle stock', c10_safety: 'Safety stock', c10_spare: 'Safety capacity', c10_inspect: 'Inspection',
    c10_brk: 'Breakdown', c10_setup: 'Long setup', c10_supp: 'Late supplier', c10_bad: 'Bad parts', c10_absent: 'Absenteeism',
    c10_press: 'Press', c10_saws: 'Saws', c10_lathes: 'Lathes', c10_welders: 'Welders', c10_cell: 'Cell',
    c10_tbatch: 'Transfer batch', c10_batch1: 'Batch 1 (one-piece flow)', c10_first: 'first unit out',
    c10_before: 'Before (2005)', c10_after: 'After (2006)',
  });

  /* ---------------- helpers ---------------- */
  const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const S = (id, x, y, label, sub, o) => {
    o = o || {};
    const m = { type: 'machine', id, look: o.look || 'station', x, y, label, sub, crew: o.crew == null ? 1 : o.crew, crewAt: o.crewAt || [0, -0.85], status: o.status == null ? 'run' : o.status, tone: o.tone, idle: o.idle, mat: o.mat, dim: o.dim };
    ['w', 'd', 'h', 'labelAt', 'n', 'unit', 'icon', 'axis', 'dir', 'cols', 'andon', 'crewMax', 'crewAxis'].forEach((k) => { if (o[k] != null) m[k] = o[k]; });
    return m;
  };
  const B = (id, x, y, n, o) => {
    o = o || {};
    return { type: 'pile', id, unit: o.unit || 'box', x, y, n, per: o.per || 1, cols: o.cols || 2, rows: o.rows || 2, max: o.max || 48, count: o.count, tone: o.tone, mat: o.mat, label: o.label, dim: o.dim };
  };
  const FL = (id, path, o) => { o = o || {}; return { type: 'flow', id, unit: o.unit || 'box', path, gap: o.gap || 0.8, speed: o.speed || 0.9, mat: o.mat, on: o.on }; };
  const BD = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const SG = (id, x, y, z, text, sub, tone) => ({ type: 'sign', id, x, y, z, text, sub, tone });
  const ZN = (id, x, y, w, d, style, label) => ({ type: 'zone', id, x, y, w, d, style, label });
  const cnt = (unit) => (n) => `${Math.round(n)} ${unit || '{c10_units}'}`;

  /* standard 4-station line along x: stations at 0, 3.4, 6.8, 10.2; flows in front (y 0.75); buffers between */
  const LX = [0, 3.4, 6.8, 10.2];
  function line(o) {
    o = o || {};
    const names = o.names || ['{c10_cut}', '{c10_weld}', '{c10_paint}', '{c10_asm}'];
    const out = [];
    LX.forEach((x, i) => {
      const so = Object.assign({}, (o.st && o.st[i]) || {});
      out.push(S('s' + i, x, 0, names[i], o.subs ? o.subs[i] : undefined, so));
      if (i < LX.length - 1) {
        const bn = o.buf ? o.buf[i] : 0;
        out.push(B('b' + i, x + 1.35, -0.45, bn || 0, { per: o.per || 1, tone: o.bufTone ? o.bufTone[i] : undefined, count: o.bufCount === false ? null : (bn ? cnt() : null), mat: o.bufMat }));
        if (o.flow !== false) out.push(FL('f' + i, [[x + 0.75, 0.75], [LX[i + 1] - 0.75, 0.75]], { gap: o.gap || 0.75, mat: o.mat, on: o.flowOn ? o.flowOn[i] : undefined }));
      }
    });
    out.push(FL('fin', [[-2.6, 0.75], [-0.75, 0.75]], { gap: o.gap || 0.75, mat: o.inMat || 'm-steel', unit: o.inUnit || 'part', on: o.inOn }));
    out.push(FL('fout', [[10.95, 0.75], [12.6, 0.75]], { gap: o.outGap || o.gap || 0.75, mat: 'm-green', on: o.outOn }));
    if (o.fg != null) out.push(B('fg', 11.4, -0.6, o.fg, { per: o.fgPer || 1, cols: 3, rows: 2, tone: 'red', count: o.fg ? cnt() : null, mat: 'm-green' }));
    out.push({ type: 'machine', id: 'truck', look: 'truck', x: 13.8, y: 0.6, axis: 'y', dir: 1 });
    if (o.demand) out.push(BD('dem', 13.8, 0.6, 1.9, o.demand, 'green'));
    return out;
  }
  const LINE_FLOOR = [-3, -2.3, 18.2, 4.9];

  /* =================================================================== *
   *  1 · Processing networks & the process ideal
   * =================================================================== */
  function network() {
    const P = { p1: [0, -2.0], p2: [3.6, -2.0], p3: [7.2, -2.0], p4: [0, 1.4], p5: [3.6, 1.4], p6: [7.2, 1.4] };
    const out = Object.entries(P).map(([k, [x, y]], i) => S(k, x, y, `{c10_p${i + 1}}`, undefined, { crew: 1 }));
    out.push(FL('aa', [[-2.4, -0.9], [-0.8, -0.9]], { unit: 'kit', mat: 'm-red', gap: 0.9 }));
    out.push(FL('a1', [[0.8, -0.9], [2.8, -0.9]], { unit: 'kit', mat: 'm-red', gap: 0.9 }));
    out.push(FL('a2', [[4.4, -0.9], [5.2, -0.9], [5.2, 0.9], [6.4, 0.9]], { unit: 'kit', mat: 'm-red', gap: 0.9 }));
    out.push(FL('a3', [[8.0, 0.9], [9.8, 0.9]], { unit: 'kit', mat: 'm-red', gap: 0.9 }));
    out.push(FL('bb', [[-2.4, 2.3], [-0.8, 2.3]], { unit: 'kit', mat: 'm-blue', gap: 1.1 }));
    out.push(FL('b1', [[0.8, 2.3], [2.8, 2.3]], { unit: 'kit', mat: 'm-blue', gap: 1.1 }));
    out.push(FL('b2', [[4.4, 2.3], [5.6, 2.3], [5.6, -0.6], [6.4, -0.6]], { unit: 'kit', mat: 'm-blue', gap: 1.1 }));
    out.push(FL('b3', [[8.0, -0.6], [9.8, -0.6]], { unit: 'kit', mat: 'm-blue', gap: 1.1 }));
    out.push(BD('la', -2.6, -0.9, 0.4, '{c10_prodA}', 'red'), BD('lb', -2.6, 2.3, 0.4, '{c10_prodB}', 'blue'));
    out.push({ type: 'machine', id: 'truck', look: 'truck', x: 11.2, y: 0.2, axis: 'y', dir: 1 });
    return out;
  }

  PL.lesson('c10-ideal', {
    part: 'ch10', order: 10,
    title: 'Processing networks & the process ideal',
    floor: LINE_FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: network(),
        text: {
          label: 'A processing network',
          body: [
            'Real operations are not one line. Products A (red) and B (blue) follow different routes through six interconnected processes. This web of material and information flows is a <strong>processing network</strong>.',
            'Inside one owner\'s walls it is a <em>plant</em> (factory, warehouse, service unit). Across firms with different owners it is a <em>supply chain</em> — e.g. detergent: chemical plants → chemical warehouses → detergent factories → distributors → wholesalers → retailers.',
            'The goal at both levels is the same: the right products, in the right quantities, at the right time and place — at the lowest cost.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: line({ subs: ['10/{h}', '10/{h}', '10/{h}', '10/{h}'], demand: '{c10_demand} 10/{h}', gap: 1.0 }),
        text: {
          label: 'The ideal: synchronized and efficient',
          body: [
            'The <strong>ideal process</strong> has two properties: it is <em>synchronized</em> with customer demand, and it is <em>efficient</em> (lowest total processing cost).',
            'Synchronized means the <strong>four "just rights"</strong> of just-in-time (JIT):',
            '<ul><li>exactly <b>what</b> is needed (no wrong or defective units),</li><li>exactly <b>how much</b> (no more, no less),</li><li>exactly <b>when</b> (not before, not after),</li><li>exactly <b>where</b> (not somewhere else).</li></ul>',
            'Here every station makes 10 units per hour, the customer takes 10 per hour, and no pile forms anywhere. Units flow smoothly, without stopping or accumulating.',
          ],
          note: { title: 'Ideal process', text: '"Infinitely capable, flexible, fast and frugal." A long-run direction to move toward, not something a real plant reaches.' },
        },
      },
      {
        kind: 'example',
        objs: line({ subs: ['14/{h}', '12/{h}', '11/{h}', '13/{h}'], buf: [30, 34, 26], per: 1, fg: 60, demand: '{c10_demand} 10/{h}', bufTone: ['red', 'red', 'red'] }),
        text: {
          label: 'The opposite: "everything, everywhere"',
          body: [
            'One way to never miss a customer order: produce ahead and keep large piles of everything at every stage. Demand is met — but the process is neither synchronized nor efficient.',
            'The piles cost capital, space and obsolescence, stretch the flow time, and hide defects and imbalances for weeks.',
            'Lean companies report what removing such cushions is worth: airline maintenance turnaround times <b>−30–50%</b>; Jefferson Pilot Financial <b>−26%</b> labor cost and <b>−40%</b> reissues caused by errors.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const sync = t > 0.6;
          const T = 8 * seg(t, 0, 0.55);
          return line({
            subs: ['10/{h}', sync ? '10/{h}' : '12/{h}', '10/{h}', '10/{h}'],
            st: [{}, { tone: sync ? 'green' : 'red' }, {}, {}],
            buf: [0, sync ? 16 : 2 * T, 0], bufTone: [null, 'red', null], demand: '{c10_demand} 10/{h}', gap: 1.0,
          }).concat([
            BD('fm', 5.1, 3.3, 0, sync ? 'R₁ = R₂ = R₃ = R₄ = D' : 'ΔI = R_in − R_out = 12 − 10 = +2/{h}', sync ? 'green' : 'accent', true),
            BD('clk', 5.1, -2.2, 2.6, sync ? '✓' : `${PL.F(T, 1)} {h}`, 'soft', true),
          ]);
        },
        text: {
          label: 'Synchronization in one line',
          body: [
            'A network is synchronized when the outflow of each stage equals the inflow of the next, and all of them equal end-customer demand D:',
            '<span class="f">R₁ = R₂ = R₃ = R₄ = D</span>',
            'Play: welding runs at 12 units/h while painting takes only 10/h. The difference stays between them:',
            '<span class="f">buffer growth = R<sub>in</sub> − R<sub>out</sub> = 12 − 10 = +2 units/h</span>',
            'After 8 hours 16 units are waiting. They are not "ahead of plan" — they are waste: money, space and flow time. Once welding is paced to demand (green), the pile stops growing.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: line({ names: ['{c10_cut}', '{c10_weld}', '{c10_paint}', '{c10_asm}'], subs: ['', '', '', ''], mat: 'm-dark', inMat: 'm-dark', gap: 0.9 }).concat([BD('fd', 5.1, 3.3, 0, '{c10_ford}', 'soft', true)]),
        text: {
          label: 'Ford\'s Rouge plant: synchronized, but no variety',
          body: [
            'In the 1910s Henry Ford\'s Rouge plant (Michigan) was fully integrated — it even had its own steel mill — and its moving assembly line synchronized all stations without buffers between them.',
            'The catch: it made one product, the Model T, in one colour, black (the fastest-drying paint). Synchronization is easy when nothing changes.',
            'The Toyota Production System kept Ford\'s flow but added what Ford lacked: the ability to synchronize <em>with variety</em> — many models on one line.',
          ],
          note: { title: 'Watch out', text: 'The ideal is a long-run goal. A plant that removes all buffers before it is flexible and reliable simply stops.' },
        },
      },
      {
        kind: 'task', task: { answer: 16, tol: 0.5 },
        objs: line({ subs: ['12/{h}', '10/{h}', '12/{h}', '10/{h}'], buf: [0, 0, 0], demand: '{c10_demand} 10/{h}' }).concat([BD('clk', 5.1, -2.2, 2.6, '8 {h} → ?', 'accent', true)]),
        text: {
          label: 'Task: a pile in front of a slow stage',
          body: [
            'Illustrative line: cutting makes 12 units/h, welding 10/h, painting 12/h, assembly 10/h. Demand is 10/h. The shift starts with empty buffers.',
            '<strong>How many units are waiting in front of welding after an 8-hour shift?</strong>',
          ],
          unit: 'units',
        },
      },
      {
        kind: 'solution', dur: 10,
        objs: (t) => {
          const T = 8 * seg(t, 0, 0.9);
          return line({ subs: ['12/{h}', '10/{h}', '12/{h}', '10/{h}'], st: [{}, {}, { idle: 1, status: 'idle' }, {}], buf: [2 * T, 0, 0], bufTone: ['red'], demand: '{c10_demand} 10/{h}' })
            .concat([BD('clk', 5.1, -2.2, 2.6, `(12 − 10) × ${PL.F(T, 1)} = ${PL.F(2 * T, 0)}`, 'accent', true)]);
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">growth = 12 − 10 = 2 units/h → 2 × 8 = 16 units</span>',
            'Painting can do 12/h but only gets 10/h from welding, so it is idle part of the time (white worker). Cutting\'s extra speed buys nothing but a pile: the line can never beat its slowest stage, and should not run faster than demand anyway.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  2 · The seven wastes
   * =================================================================== */
  function factory7(o) {
    o = o || {};
    const hi = o.hi || {};
    const tone = (k) => (hi[k] ? 'red' : undefined);
    const objs = [
      S('s0', 0, 0, '{c10_cut}', undefined, { tone: tone(5) }),
      B('b0', 1.35, -0.45, 14, { tone: tone(3), count: hi[3] ? cnt() : null }),
      S('s1', 3.4, 0, '{c10_weld}', '6 {min}/u', { tone: tone(4) }),
      B('rw', 3.0, 1.35, 6, { mat: 'm-red', cols: 3, rows: 1, tone: 'red', count: hi[1] ? (n) => `${n} {c10_defect}` : null }),
      S('s2', 6.8, 0, '{c10_paint}', '4 {min}/u', { idle: 1, status: 'idle', tone: tone(4) }),
      S('s3', 10.2, 0, '{c10_polish}', '{c10_proc}', { tone: hi[5] ? 'red' : undefined, status: 'run' }),
      B('fg', 11.6, -0.6, 36, { mat: 'm-green', cols: 3, rows: 2, tone: tone(2), count: hi[2] ? cnt() : null }),
      FL('f0', [[0.75, 0.75], [2.65, 0.75]], { gap: 1.0 }), FL('f1', [[4.15, 0.75], [6.05, 0.75]], { gap: 1.4 }), FL('f2', [[7.55, 0.75], [9.45, 0.75]], { gap: 1.4 }),
      { type: 'machine', id: 'rack', look: 'rack', x: 0.6, y: -3.4, n: 9, unit: 'part', label: '{c10_tools}' },
      { type: 'mover', id: 'walker', unit: 'worker', path: [[3.4, -0.9], [1.0, -2.7], [3.4, -0.9]], at: (t) => ((t * 3) % 1), mat: hi[6] ? 'm-red' : 'm-blue' },
      { type: 'mover', id: 'fork', unit: 'crate', path: [[-2.4, 2.4], [6.8, 2.4], [6.8, 1.6]], at: (t) => ((t * 2) % 1), mat: hi[7] ? 'm-red' : undefined },
      { type: 'machine', id: 'truck', look: 'truck', x: 14.2, y: 0.6, axis: 'y', dir: 1 },
    ];
    const tags = [
      [1, 3.4, 1.6, '1 {c10_defect}'], [2, 12.2, -0.4, '2 {c10_over}'], [3, 1.7, -0.3, '3 {c10_inv}'], [4, 6.8, 0, '4 {c10_wait}'],
      [5, 10.2, 0, '5 {c10_proc}'], [6, 2.0, -2.2, '6 {c10_move}'], [7, 1.5, 2.4, '7 {c10_trans}'],
    ];
    tags.forEach(([k, x, y, txt]) => { if (o.show && o.show(k)) objs.push(BD('w' + k, x, y, k === 4 || k === 5 ? 3.4 : 1.8, txt, hi[k] ? 'red' : 'amber')); });
    return objs;
  }
  const F7 = [-3, -4.3, 18.6, 7.2];

  PL.lesson('c10-waste', {
    part: 'ch10', order: 20,
    title: 'Waste: Ohno\'s seven wastes',
    floor: F7,
    steps: [
      {
        kind: 'concept', dur: 8, loop: true,
        objs: factory7({}),
        text: {
          label: 'Waste = any deviation from the ideal',
          body: [
            'Low efficiency means high cost; lack of synchronization means defects, high inventories, long delays and stockouts. The book calls every deviation from the ideal process <strong>waste</strong>: producing inefficiently, wrong or defective units, too much or too little, too early or too late.',
            'Look at this busy plant. Everybody seems to be working. Before going on, try to spot what a customer would refuse to pay for.',
          ],
        },
      },
      {
        kind: 'example', dur: 14, loop: false,
        objs: (t) => factory7({ show: (k) => t >= (k - 1) / 7.5 }),
        text: {
          label: 'Ohno\'s seven wastes',
          body: [
            'Taiichi Ohno (Toyota, 1988) listed seven wastes. Play the scene — they light up one by one:',
            '<ol><li><b>Defective products</b> — the red rework pile.</li><li><b>Producing too much</b> — finished goods nobody ordered yet.</li><li><b>Carrying inventory</b> — piles between stages.</li><li><b>Waiting</b> due to unbalanced workloads — the painter (4 min/unit) waits for the welder (6 min/unit).</li><li><b>Unnecessary processing</b> — polishing a surface the customer never sees.</li><li><b>Unnecessary motion</b> — a worker walking to a far tool rack for every unit.</li><li><b>Transporting materials</b> — crates driven across the plant.</li></ol>',
          ],
        },
      },
      {
        kind: 'concept',
        objs: factory7({ show: (k) => [1, 2, 3].includes(k), hi: { 1: 1, 2: 1, 3: 1 } }),
        text: {
          label: 'What the wastes cost',
          body: [
            '<ul><li><b>Defects</b> → unhappy customers plus the time and money to inspect, test, rework and return.</li><li><b>Too much / too early</b> → inventory: capital, storage, obsolescence, and longer flow time, so the plant reacts slowly to new tastes and designs.</li><li><b>Inventory between stages</b> also delays quality feedback, hides the root cause of a defect and blurs who is accountable.</li><li><b>Too little / too late</b> → stockouts, expediting cost, idle downstream stages.</li><li><b>Wrong product or wrong place</b> → a surplus of the wrong item and a shortage of the right one at the same time.</li></ul>',
          ],
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const H = 40 * t;   // hours in plant
          const legs = [[0, 0.5, 0], [0.5, 1.5, 1], [1.5, 13, 0], [13, 14, 1], [14, 39.5, 0], [39.5, 40, 1]];
          let va = 0; legs.forEach(([a, b, v]) => { if (v) va += Math.max(0, Math.min(H, b) - a); });
          const working = legs.some(([a, b, v]) => v && H >= a && H < b);
          const at = H / 40;
          return factory7({}).concat([
            { type: 'mover', id: 'unit', unit: 'box', path: [[-2.4, 1.3], [0, 1.3], [3.4, 1.3], [6.8, 1.3], [10.2, 1.3], [12.4, 1.3]], at, mat: working ? 'm-green' : 'm-red', label: working ? '{c10_va}' : '{c10_wait}', tone: working ? 'green' : 'red' },
            BD('fm', 5.1, 4.0, 0, `${PL.F(va, 1)} {h} ÷ ${PL.F(H, 1)} {h} = ${H > 0 ? PL.F((va / H) * 100, 0) : 0}%`, 'accent', true),
          ]);
        },
        text: {
          label: 'How much of the flow time is work?',
          body: [
            'Follow one unit through the plant (illustrative numbers). It is green only while a machine is adding value to it; red while it waits, is moved or is checked.',
            '<span class="f">flow-time efficiency = value-added time ÷ total flow time</span>',
            '<span class="f">= 2 h ÷ 40 h = 5%</span>',
            '95% of the unit\'s life in the plant is waste. Lean attacks the red part: shorter waits, fewer moves, no rework — the 2 hours of real work hardly change.',
          ],
          note: { title: 'Link', text: 'Same measure as in chapter 4 (flow-time analysis). Non-value-adding activities — transport, inspection, rework, waiting — raise flow time and cost without making the product better.' },
        },
      },
      {
        kind: 'edge',
        objs: factory7({ show: (k) => k === 2 || k === 4, hi: { 2: 1 } }).concat([BD('busy', 0, 0, 3.4, '100% busy', 'green')]),
        text: {
          label: 'Busy is not the same as productive',
          body: [
            'The cutting station runs all day at full speed and reports 100% utilization. But its extra output only becomes piles and, at the end, finished goods nobody has ordered.',
            '<b>Overproduction is the worst waste</b> because it hides the others: with a pile in front of every station, nobody notices the defects, the waiting or the imbalance.',
            'In a lean plant, a station that has nothing to do because the next station needs nothing should <em>stop</em> — idle time is cheaper than unwanted inventory.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['Transporting materials', 'Waiting due to unbalanced workloads', 'Unnecessary processing', 'Producing too much'], answer: 1 },
        objs: factory7({}),
        text: {
          label: 'Task: name the waste',
          body: [
            'The painter finishes each unit in 4 minutes and then stands for 2 minutes until the welder (6 min/unit) hands over the next one.',
            '<strong>Which of Ohno\'s wastes is this?</strong>',
          ],
          choices: ['Transporting materials', 'Waiting due to unbalanced workloads', 'Unnecessary processing', 'Producing too much'],
        },
      },
      {
        kind: 'solution',
        objs: factory7({ show: (k) => k === 4, hi: { 4: 1 } }),
        text: {
          label: 'Solution',
          body: [
            '<b>Waiting due to unbalanced workloads.</b> 6 − 4 = 2 minutes of every 6 the painter is idle (white figure): one third of his time.',
            'Fixes come from later lessons: balance the work (move a task from welding to painting), cross-train the two workers, or put them in one cell where they help each other.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  3 · Sources of waste — the river analogy
   * =================================================================== */
  function river(o) {
    const lvl = o.level;                      // inventory per buffer
    const objs = line({ buf: [lvl, lvl, lvl], per: 1, fg: o.fg == null ? lvl * 1.5 : o.fg, bufTone: ['blue', 'blue', 'blue'], bufMat: 'm-blue', st: o.st, subs: o.subs, outOn: o.outOn, flowOn: o.flowOn });
    const rocks = [[1.7, '{c10_brk}', 26], [5.1, '{c10_setup}', 18], [8.5, '{c10_bad}', 10], [12.0, '{c10_supp}', 4]];
    rocks.forEach(([x, txt, th], i) => {
      if (lvl <= th) objs.push(SG('rk' + i, x, -1.9, 1.3, txt, undefined, o.solved && o.solved(i) ? 'green' : 'red'));
    });
    return objs;
  }

  PL.lesson('c10-sources', {
    part: 'ch10', order: 30,
    title: 'Sources of waste & the river analogy',
    floor: LINE_FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: line({ buf: [12, 8, 0], st: [{}, {}, { crew: 2, idle: 1 }, {}], subs: ['', '', '', ''] }).concat([
          SG('l1', 1.6, -1.6, 2.2, '{c10_cycle}', 'big batches (ch. 6)'), SG('l2', 5.0, -1.6, 2.2, '{c10_safety}', 'variability (ch. 7)'),
          SG('l3', 6.8, -2.2, 3.4, '{c10_spare}', 'queues (ch. 8)'), BD('l4', 10.2, 0, 3.0, '{c10_inspect}', 'amber'),
        ]),
        text: {
          label: 'Where waste comes from',
          body: [
            'Every earlier chapter showed a cushion a process needs because it is imperfect:',
            '<ul><li><b>Long setups</b> → big batches → <em>cycle inventory</em> (ch. 6).</li><li><b>Uncertain demand and lead times</b> → <em>safety inventory</em> (ch. 7).</li><li><b>Variable arrivals and processing</b> → waiting → <em>safety capacity</em> (ch. 8).</li><li><b>Low capability</b> → defects → inspection, rework, process control (ch. 9).</li><li><b>Non-value-adding steps</b> — transport, inspection, rework — longer flow time (ch. 4).</li><li><b>Poor information</b> → wrong product in the wrong place.</li></ul>',
            'If demand were predictable and every stage flexible and variability-free, none of these buffers would be needed.',
          ],
        },
      },
      {
        kind: 'concept', dur: 14,
        objs: (t) => river({ level: 34 - 32 * seg(t, 0.05, 0.9) }),
        text: {
          label: 'Lower the water, see the rocks',
          body: [
            'The book\'s picture: a river. The <b>water level</b> is inventory and other cushions (safety stock, safety capacity, time allowances, inspection). The <b>rocks</b> on the riverbed are the problems: breakdowns, long setups, defective materials, unreliable suppliers, uneven schedules, poor layouts, absenteeism, rigid work rules.',
            'With high water the boat sails smoothly and nobody sees the rocks — or bothers to look. Play the scene: the blue inventory piles drop and the problems appear one after another.',
          ],
          note: { title: 'Three obstacles', text: '(1) High water hides the rocks. (2) Smooth sailing removes the incentive to look. (3) People may lack problem-solving skills.' },
        },
      },
      {
        kind: 'example', dur: 12,
        objs: (t) => river({ level: 10, solved: (i) => t > 0.2 + i * 0.25, fg: 12 }).concat([BD('fx', 5.1, 3.3, 0, t < 0.2 ? 'remove the rock, not add water' : 'fixed: ' + Math.min(2, Math.floor((t - 0.2) / 0.25) + 1) + ' / 2', 'green', true)]),
        text: {
          label: 'Cure, not cushion',
          body: [
            'Two ways to deal with a rock:',
            '<ul><li><b>Short term (tactical):</b> accept it and raise the water — batches, safety stock, safety capacity, inspection. Costs inventory, money and flow time.</li><li><b>Long term:</b> remove the rock — make the process flexible, predictable and stable, so the cushion is no longer needed.</li></ul>',
            'Play: once a problem is visible (red), the team fixes it (green) — then the water can drop a little more. Lower, find, fix, repeat.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const Sx = 100 - 75 * seg(t, 0.15, 0.7), Q = Math.sqrt(2 * Sx * 2000 / 10);
          return [
            S('press', 0, 0, '{c10_press}', `S = $${PL.F(Sx, 0)}`, { look: 'press', tone: 'accent' }),
            B('cyc', 2.2, -0.6, Q, { per: 10, cols: 4, rows: 3, count: (n) => `Q = ${PL.F(n, 0)}`, tone: 'blue', mat: 'm-blue' }),
            FL('use', [[4.6, 0.6], [8.6, 0.6]], { gap: 0.9, mat: 'm-blue' }),
            S('asm', 9.8, 0, '{c10_asm}', 'R = 2000/{yr}'),
            BD('h', 3, 1.8, 0.2, 'H = $10/u/{yr}', 'soft'),
            BD('fm', 5.1, 3.0, 0, `Q* = √(2·${PL.F(Sx, 0)}·2000 ÷ 10) = ${PL.F(Q, 0)}`, 'accent', true),
            BD('ci', 5.1, -2.4, 2.4, `{c10_cycle} = Q/2 = ${PL.F(Q / 2, 0)}`, 'blue', true),
          ];
        },
        text: {
          label: 'Lower the setup cost, the batch follows',
          body: [
            'Chapter 6\'s economic order quantity shows why removing a rock lowers the water by itself:',
            '<span class="f">Q* = √(2 · S · R ÷ H)</span>',
            'S = fixed cost per batch (setup), R = annual demand, H = holding cost per unit and year. Illustrative press: S = $100, R = 2000 units/yr, H = $10 → Q* = √40 000 = <b>200</b>; average cycle stock Q/2 = 100.',
            'Play: the team cuts the setup cost to $25. The optimal batch drops to √10 000 = <b>100</b> and the blue pile halves — nobody ordered "less inventory"; it falls because the setup rock got smaller.',
          ],
          note: { title: 'Square root', text: 'Batch size grows with √S: cutting setup cost to ¼ halves the batch, the cycle inventory and its flow time.' },
        },
      },
      {
        kind: 'edge', dur: 10,
        objs: (t) => {
          const lv = 34 - 33 * seg(t, 0.05, 0.25);
          const crash = t > 0.3;
          return river({ level: lv, fg: crash ? 0 : lv, st: crash ? [{}, { status: 'alert', tone: 'red' }, { status: 'idle', idle: 1 }, { status: 'idle', idle: 1 }] : undefined, outOn: !crash, flowOn: crash ? [true, false, false] : undefined })
            .concat([BD('cap', 5.1, 3.3, 0, crash ? '500 → 20 overnight: line starves' : 'WIP cap 20 ...', 'red', true)]);
        },
        text: {
          label: 'Lower the water slowly',
          body: [
            'The book\'s discussion case: an auto-parts maker sometimes has <b>more than 500 parts</b> between stages and decides to cap WIP at <b>20</b> per buffer — overnight.',
            'All the rocks surface at once. The first breakdown starves every stage downstream, output collapses, and the team has no time to fix anything. The boat hits the rocks.',
            'The rule: lower the water <em>gradually</em>, just enough to expose the top rock, remove it, then lower again. Inventory reduction is the means to find problems; process improvement is the goal.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 40, tol: 0.5 },
        objs: [
          S('press', 0, 0, '{c10_press}', 'S = $100 → $4', { look: 'press', tone: 'accent' }),
          B('cyc', 2.2, -0.6, 200, { per: 10, cols: 4, rows: 3, count: () => 'Q = 200 → ?', tone: 'blue', mat: 'm-blue' }),
          FL('use', [[4.6, 0.6], [8.6, 0.6]], { gap: 0.9, mat: 'm-blue' }),
          S('asm', 9.8, 0, '{c10_asm}', 'R = 2000/{yr}'),
          BD('h', 3, 1.8, 0.2, 'H = $10/u/{yr}', 'soft'),
          BD('fm', 5.1, 3.0, 0, 'Q* = ?', 'accent', true),
        ],
        text: {
          label: 'Task: batch size after setup reduction',
          body: [
            'Same press: R = 2000 units/yr, H = $10 per unit per year. A quick-changeover project cuts the setup cost from $100 to <strong>$4</strong> per batch.',
            '<strong>What is the new economic batch size Q*?</strong>',
          ],
          unit: 'units',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => {
          const Q = 200 - 160 * seg(t, 0.1, 0.8);
          return [
            S('press', 0, 0, '{c10_press}', 'S = $4', { look: 'press', tone: 'green' }),
            B('cyc', 2.2, -0.6, Q, { per: 10, cols: 4, rows: 3, count: (n) => `Q = ${PL.F(n, 0)}`, tone: 'green', mat: 'm-blue' }),
            FL('use', [[4.6, 0.6], [8.6, 0.6]], { gap: 0.9, mat: 'm-blue' }),
            S('asm', 9.8, 0, '{c10_asm}', 'R = 2000/{yr}'),
            BD('fm', 5.1, 3.0, 0, 'Q* = √(2·4·2000 ÷ 10) = √1600 = 40', 'accent', true),
          ];
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Q* = √(2 × 4 × 2000 ÷ 10) = √1600 = 40 units</span>',
            'Setup cost ÷ 25 → batch ÷ 5 (√25 = 5). Average cycle stock falls from 100 to 20 units, and so does the time a unit waits in that pile.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  4 · Cellular layout
   * =================================================================== */
  function functional(t) {
    const objs = [
      ZN('zs', -1.2, -3.2, 3.4, 2.4, 'fill', '{c10_saws}'), ZN('zl', 4.2, -3.2, 3.4, 2.4, 'fill', '{c10_lathes}'), ZN('zw', 9.6, -3.2, 3.4, 2.4, 'fill', '{c10_welders}'),
      S('sa1', -0.2, -2.0, '', undefined, { crewAt: [0, 0.8] }), S('sa2', 1.4, -2.0, '', undefined, { crewAt: [0, 0.8] }),
      S('la1', 5.2, -2.0, '', undefined, { crewAt: [0, 0.8] }), S('la2', 6.8, -2.0, '', undefined, { crewAt: [0, 0.8] }),
      S('we1', 10.6, -2.0, '', undefined, { crewAt: [0, 0.8] }), S('we2', 12.2, -2.0, '', undefined, { crewAt: [0, 0.8] }),
      B('ps', 0.2, 0.2, 16, { cols: 3, rows: 2 }), B('pl', 5.6, 0.2, 20, { cols: 3, rows: 2 }), B('pw', 11.0, 0.2, 12, { cols: 3, rows: 2 }),
      { type: 'path', id: 'route', path: [[-2.4, 1.8], [0.6, 1.8], [0.6, 1.4], [6.0, 1.4], [6.0, 1.8], [11.4, 1.8], [11.4, 1.4], [14, 1.4]] },
      { type: 'mover', id: 'cart', unit: 'crate', path: [[-2.4, 1.8], [0.6, 1.8], [0.6, 1.4], [6.0, 1.4], [6.0, 1.8], [11.4, 1.8], [11.4, 1.4], [14, 1.4]], at: (t * 1.0) % 1, label: '× 20' },
    ];
    return objs;
  }
  function cell(o) {
    o = o || {};
    const so = (i) => Object.assign({ crewAt: [0, -0.85], crew: o.crew || 1 }, (o.st && o.st[i]) || {});
    return [
      ZN('zc', 2.6, -1.4, 8.2, 2.8, 'green', '{c10_cell}'),
      S('c1', 3.6, -0.3, '{c10_saws}', so(0).sub, so(0)), S('c2', 6.7, -0.3, '{c10_lathes}', so(1).sub, so(1)), S('c3', 9.8, -0.3, '{c10_welders}', so(2).sub, so(2)),
      FL('cf', [[1.0, 0.6], [12.6, 0.6]], { gap: 0.8, unit: 'part', mat: o.mat }),
    ];
  }
  /* race: transfer batch vs one-piece flow. S stations, p min per unit, B batch, T minutes elapsed */
  function race(T, ns, p, Bt, opts) {
    opts = opts || {};
    const xs = []; for (let i = 0; i < ns; i++) xs.push(1.2 + i * (11 / Math.max(1, ns - 1)) * (ns > 1 ? 0.82 : 1));
    const yB = -1.7, y1 = 1.5;
    const objs = [BD('lb', -1.6, yB, 1.2, `{c10_tbatch} ${Bt}`, 'red'), BD('l1', -1.6, y1, 1.2, '{c10_batch1}', 'green')];
    const bt = Bt * p;   // minutes to process one batch at one station
    xs.forEach((x, s) => {
      const busyB = T >= s * bt && T < (s + 1) * bt;
      objs.push(S('rb' + s, x, yB, '', undefined, { status: busyB ? 'run' : 'idle', idle: busyB ? 0 : 1, crewAt: [0, -0.85] }));
      const done = busyB ? Math.floor((T - s * bt) / p) : 0;
      objs.push(B('pb' + s, x + 0.95, yB - 0.3, done, { cols: 2, rows: 3, mat: 'm-steel', unit: 'part' }));
      const busy1 = T >= s * p;
      objs.push(S('r1' + s, x, y1, '', undefined, { status: busy1 ? 'run' : 'idle', idle: busy1 ? 0 : 1, crewAt: [0, -0.85] }));
    });
    const xe = xs[ns - 1] + 2.2;
    const outB = T >= ns * bt ? Math.min(Bt, Math.floor((T - (ns - 1) * bt) / p)) : 0;
    const out1 = T >= ns * p ? Math.floor((T - ns * p) / p) + 1 : 0;
    objs.push(B('ob', xe, yB - 0.4, outB, { cols: 3, rows: 3, unit: 'part', mat: 'm-green', count: (n) => `${Math.round(n)}` }));
    objs.push(B('o1', xe, y1 - 0.4, out1, { cols: 3, rows: 3, unit: 'part', mat: 'm-green', count: (n) => `${Math.round(n)}`, max: 30 }));
    objs.push(FL('rf1', [[xs[0] - 1.6, y1 + 0.75], [xe - 0.3, y1 + 0.75]], { unit: 'part', gap: 1.1, speed: 0.8, on: T > 0.01 && T < (opts.Tmax || 1e9) - 0.01 }));
    if (outB > 0) objs.push(BD('tb', xe + 0.4, yB, 2.0, `{c10_first}: ${ns * bt} {min}`, 'red'));
    if (out1 > 0) objs.push(BD('t1', xe + 0.4, y1, 2.0, `{c10_first}: ${ns * p} {min}`, 'green'));
    objs.push(BD('clk', 5.8, -3.6, 2.4, `${PL.F(T, 0)} {min}`, 'soft', true));
    return objs;
  }

  PL.lesson('c10-cell', {
    part: 'ch10', order: 40,
    title: 'Cellular layout',
    floor: [-3, -4, 18, 7],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => functional(t),
        text: {
          label: 'Functional layout: grouped by skill',
          body: [
            'In a <strong>functional layout</strong> all machines of one type stand together: a saw department, a lathe department, a welding department. Each product travels between departments in its own route, usually in big lots on a cart.',
            '<b>Pros:</b> pooling — any free saw can take any job, so utilization stays high with many different products; easy training and measurement per skill; specialization. Ideal for a <em>job shop</em> (high variety, low volume).',
            '<b>Cons for flow:</b> long travel between departments, so moving small lots is expensive; jumbled, stop-and-go flow; piles everywhere; workers see only their own machine.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: cell(),
        text: {
          label: 'Cellular layout: grouped by product',
          body: [
            'A <strong>cell</strong> puts all the machines that do successive steps on one product family next to each other, in sequence. Units move one at a time from saw to lathe to welder.',
            '<ul><li>Little transport → batch size can drop to the ideal of <b>one</b>.</li><li>Each station produces only when the next one needs a unit.</li><li>Imbalances are visible at a glance, and a defect is reported at once to the person who just made it — better traceability and accountability.</li><li>Cross-trained workers help each other and adjust output to demand.</li></ul>',
            'Examples: Ford\'s Model T line, hospital trauma units, cancer centres, emergency rooms.',
          ],
        },
      },
      {
        kind: 'example', dur: 10, loop: true,
        objs: (t) => (t < 0.5
          ? functional(t * 2).concat([BD('lv', 5.8, 3.4, 0, '{c10_before}: 20–30 craftsmen · 8 {days} / bag', 'red', true)])
          : cell({ crew: 3 }).concat([BD('lv', 5.8, 3.4, 0, '{c10_after}: cell of 6–12 · 1 {day} / bag', 'green', true)])),
        text: {
          label: 'Louis Vuitton\'s "Reade" tote',
          body: [
            'The Reade tote sold for $680. In 2005 it was made by <b>20–30 craftsmen</b>, each specialised in one step, and one bag took about <b>8 days</b> to get through the workshop.',
            'After the 2006 lean transformation, clusters of <b>6–12 workers</b>, each trained in several tasks, assemble a bag in <b>a single day</b>.',
            'The leather, the skills and the stitches are the same. What changed is the layout and the size of the lots moving between steps.',
          ],
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => race(32 * t, 3, 1, 10, { Tmax: 32 }).concat([BD('fm', 5.8, 3.4, 0, 'first unit = stations × batch × time/unit', 'accent', true)]),
        text: {
          label: 'Why small transfer batches shorten flow time',
          body: [
            'Illustrative cell: 3 stations, 1 minute per unit at each. Back line moves parts in <b>batches of 10</b>; front line passes each part on as soon as it is done.',
            '<span class="f">first unit out = number of stations × batch size × time per unit</span>',
            '<span class="f">batch 10: 3 × 10 × 1 = 30 min &nbsp;&nbsp; batch 1: 3 × 1 × 1 = 3 min</span>',
            'Play: in the back line two of three stations are always idle (white) while one works through the batch. In the front line all three work at once, and after 30 minutes the one-piece line has already delivered 28 parts against 10.',
          ],
          note: { title: 'Note', text: 'Capacity is the same (1 unit/min) in both lines. Only flow time and the inventory sitting between stations change.' },
        },
      },
      {
        kind: 'edge',
        objs: cell({ st: [null, { sub: 'idle 40%', idle: 1, status: 'idle', tone: 'red' }] }).concat([BD('fr', 5.8, 3.4, 0, 'no pooling · free riders?', 'red', true)]),
        text: {
          label: 'When cells do not pay',
          body: [
            '<ul><li><b>Lost pooling.</b> A lathe dedicated to one cell cannot help another product family. If the family\'s volume is low, the machine idles. Without flexible, cross-trained resources, cells are justified only for high volume.</li><li><b>Free riders.</b> Team incentives let one member work less while others carry him. The book\'s remedy: peer pressure inside the team.</li><li><b>High variety, inflexible machines, long changeovers</b> (a job shop) → keep the functional layout.</li></ul>',
            'A common mix: cells for high-volume families with similar routings (autos, electronics), plus one very flexible cell for all the low-volume variety.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 40, tol: 0.5 },
        objs: () => race(0, 4, 2, 5),
        text: {
          label: 'Task: first unit out',
          body: [
            'Illustrative: a line of <strong>4 stations</strong>, each needs <strong>2 minutes</strong> per unit. Units move in full transfer batches of <strong>5</strong>, including release from the last station.',
            '<strong>After how many minutes does the first finished unit leave the line?</strong> (Start: all stations empty, the first batch is ready at station 1.)',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution', dur: 14,
        objs: (t) => race(44 * t, 4, 2, 5, { Tmax: 44 }).concat([BD('fm', 5.8, 3.4, 0, '4 × 5 × 2 = 40 {min}  vs  4 × 1 × 2 = 8 {min}', 'accent', true)]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">first unit = 4 stations × 5 units × 2 min = 40 min</span>',
            'Each station must finish all 5 units (10 min) before the batch moves on. With one-piece flow the first unit is out after 4 × 2 = <b>8 minutes</b> — five times faster, with the same machines.',
          ],
        },
      },
    ],
  });

  PL.words({
    c10_mrp: 'MRP plan', c10_forecast: 'Forecast', c10_super: 'Supermarket', c10_supplier: 'Supplier', c10_customer: 'Customer stage',
    c10_cards: 'cards', c10_kanban: 'Kanban', c10_seq: 'In car sequence', c10_trim: 'Trim options',
    c10_final: 'Final assembly', c10_sedanP: 'Sedan parts', c10_wagonP: 'Wagon parts', c10_suvP: 'SUV parts', c10_sedan: 'Sedan', c10_wagon: 'Wagon', c10_suv: 'SUV',
    c10_seats: 'Seats: batch 1', c10_fast: 'Fasteners: big boxes', c10_run: 'producing', c10_chg: 'changeover', c10_die: 'Next die',
    c10_andon: 'Andon', c10_sup: 'Supervisor', c10_stop: 'LINE STOPPED', c10_insp: 'Final inspection', c10_bad1: 'bad',
    c10_green: 'start', c10_yellow: '70%', c10_red: 'end', c10_shift1: 'Shift 1', c10_shift2: 'Shift 2', c10_maint: 'Maintenance / overtime',
  });

  /* =================================================================== *
   *  5 · Demand pull & kanban
   * =================================================================== */
  function push(t) {
    return line({ subs: ['', '', '', ''], buf: [10 + 12 * t, 8 + 16 * t, 6 + 10 * t], fg: 10 + 30 * t, bufTone: ['red', 'red', 'red'], demand: '{c10_demand} 10/{h}' }).concat([
      S('mrp', 5.1, -3.6, '{c10_mrp}', '{c10_forecast} 14/{h}', { look: 'desk', crew: 1, crewAt: [0, -0.75] }),
      ...LX.map((x, i) => FL('pd' + i, [[5.1, -3.1], [x, -3.1], [x, -0.7]], { unit: 'doc', gap: 1.2, speed: 0.8 })),
    ]);
  }
  /* kanban loop: supplier (x 0) → supermarket rack (x 5) → customer (x 10); containers circulate */
  const LOOP = [[0.9, 0.9], [4.2, 0.9], [5.8, 0.9], [9.1, 0.9], [10, 1.6], [10, 2.4], [0, 2.4], [0, 1.6]];
  function loopPt(u) { // u in [0,1)
    const segs = []; let L = 0;
    for (let i = 0; i < LOOP.length; i++) { const a = LOOP[i], b = LOOP[(i + 1) % LOOP.length]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([a, b, d]); L += d; }
    let s = (((u % 1) + 1) % 1) * L;
    for (const [a, b, d] of segs) { if (s <= d) { const k = s / d; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } s -= d; }
    return LOOP[0];
  }
  function kanbanScene(o) {
    o = o || {};
    const N = o.N || 4, inBuf = o.inBuf == null ? 2 : o.inBuf;
    const objs = [
      S('sup', 0, 0, '{c10_supplier}', o.supSub, { status: o.supStatus || 'run' }),
      { type: 'machine', id: 'mkt', look: 'rack', x: 5, y: -0.1, n: inBuf, unit: 'box', levels: 2, w: 1.6, d: 0.6, label: '{c10_super}', sub: o.mktSub },
      S('cus', 10, 0, '{c10_customer}', o.cusSub),
      { type: 'path', id: 'lp', path: LOOP.concat([LOOP[0]]) },
    ];
    (o.movers || []).forEach((m, i) => {
      const [x, y] = loopPt(m.u);
      const back = y > 1.5;
      objs.push({ type: 'mover', id: 'k' + i, unit: back ? 'card' : 'box', mat: back ? 'm-yellow' : undefined, path: [[x, y], [x, y]], at: 0 });
    });
    return objs;
  }

  PL.lesson('c10-pull', {
    part: 'ch10', order: 50,
    title: 'Demand pull & kanban',
    floor: [-3, -4.6, 18.2, 7.6],
    steps: [
      {
        kind: 'concept', dur: 12,
        objs: (t) => push(t),
        text: {
          label: 'Push: everyone follows the central plan',
          body: [
            'In a <strong>push</strong> system the availability of input triggers work: "keep everybody busy". The usual tool is <b>MRP</b> (material requirements planning): a forecast of finished goods is "exploded" backwards through the bill of materials, lead times and stock levels into a central plan telling each station what to make and when.',
            'Push synchronizes only if (1) all data — BOM, lead times, inventories — are accurate, (2) the finished-goods forecast is right, and (3) processing times do not vary. Here the forecast says 14/h, the customer takes 10/h: play, and every pile grows.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => kanbanScene({ movers: [0, 0.25, 0.5, 0.75].map((k) => ({ u: t + k })), inBuf: 2 }),
        text: {
          label: 'Pull: the supermarket',
          body: [
            'In a <strong>pull</strong> system the customer\'s demand triggers work. Ohno borrowed the idea from American <b>supermarkets</b>: the later process (customer) takes what it needs, when it needs it, from the shelf of the earlier process; the earlier process then makes exactly what was taken, to refill the shelf.',
            'Play: the customer takes a full box (brown); its <b>kanban card</b> (yellow) travels back to the supplier — that card is the only permission to produce. The supplier makes one box and puts it on the shelf.',
            'Requirements: every process has a well-defined customer and supplier, and produces only when signalled by its customer.',
          ],
        },
      },
      {
        kind: 'example', dur: 10, loop: true,
        objs: (t) => {
          const N = 4, inBuf = t < 0.5 ? 4 : 2;
          return kanbanScene({ N, inBuf, mktSub: `max ${N} = ${N} {c10_cards}`, supStatus: inBuf >= N ? 'idle' : 'run', supSub: inBuf >= N ? 'stops: no card' : 'card → make 1', movers: inBuf >= N ? [] : [{ u: 0.8 + t * 0.3 }, { u: 0.65 + t * 0.3 }] })
            .concat([{ type: 'machine', id: 'board', look: 'board', x: 5, y: 2.9, w: 2.4, h: 1.0, cols: [{ cards: Array(inBuf).fill('m-yellow') }, { cards: Array(N - inBuf).fill('m-red') }] }]);
        },
        text: {
          label: 'Kanban cards cap the buffer',
          body: [
            'A kanban is attached to each container in the buffer and lists the customer process, the supplier process, the part and the quantity per container. When the customer withdraws a container, the card goes back as an order for exactly that quantity.',
            'Because each card stands for a fixed quantity, the <b>number of cards sets the maximum buffer</b>. With 4 cards the shelf can never hold more than 4 containers: when all 4 are full (first half of the loop) the supplier must stop, even if its workers are free.',
            'End-customer demand triggers a chain of withdrawals and refills all the way upstream. (Chapter 6–7\'s reorder point + EOQ is also a pull system.)',
          ],
          note: { title: 'Two kinds', text: 'Real plants use withdrawal kanbans (move a container) and production kanbans (make a container). The book skips the details.' },
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => kanbanScene({ inBuf: 2, movers: [0, 1, 2, 3, 4, 5].map((k) => ({ u: t + k / 6 })), supSub: 'L = 2 {h}', cusSub: 'd = 60/{h}', mktSub: 'C = 20 / box' })
          .concat([BD('fm', 5, 4.0, 0, 'N = d × L ÷ C = 60 × 2 ÷ 20 = 6', 'accent', true), BD('lt', 5, 2.4, 0.6, 'card away for L = 2 {h}', 'amber')]),
        text: {
          label: 'How many kanban cards?',
          body: [
            'A common rule (illustrative — the book gives no formula): while a card is away being refilled, the customer keeps using parts. There must be enough containers in the loop to cover that time.',
            '<span class="f">N = d × L ÷ C</span>',
            'd = demand rate (60 parts/h), L = replenishment lead time of one card (2 h: back to supplier, make, return), C = parts per container (20).',
            '<span class="f">N = 60 × 2 ÷ 20 = 120 ÷ 20 = 6 cards</span>',
            'Play: six containers circulate; while one card is away, the other five keep the customer supplied. Plants often add a few extra cards as a safety factor for variability.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: (t) => [
          ...[0, 1, 2, 3, 4].map((i) => ({ type: 'machine', id: 'tr' + i, look: 'rack', x: 0.6 + i * 1.9, y: -2.8, n: 3, unit: 'box', levels: 1, w: 1.4, d: 0.5, h: 0.8, unitMat: ['m-red', 'm-blue', 'm-green', 'm-yellow', 'm-white'][i] })),
          BD('t10', 4.4, -2.8, 2.0, '10 {c10_trim} = 10 kanban loops', 'red'),
          { type: 'belt', id: 'belt', path: [[0, 0.8], [11, 0.8]], w: 0.6 },
          { type: 'flow', id: 'sq', unit: 'box', path: [[0, 0.8, 0.32], [11, 0.8, 0.32]], gap: 0.8, speed: 0.7, mat: ['m-red', 'm-blue', 'm-green'][Math.floor(t * 9) % 3] },
          BD('sqb', 5.5, 0.8, 1.5, '{c10_seq}: synchronized pull', 'green'),
          S('as', 12.6, 0.6, '{c10_final}', 'takes the head of the line'),
        ],
        text: {
          label: 'Many products: what to make next?',
          body: [
            'An inner-trim station must supply <b>1 of 10 options</b> for each car. Option A: a separate buffer and kanban loop for each option — <b>10 buffers, 10 sets of cards</b>, and the assembly station must know the exact car sequence to pick the right one.',
            'Option B, <strong>synchronized pull</strong>: if the supplier can respond faster than the time between freezing the car sequence and the car arriving, it simply delivers trims <em>in car sequence</em>. The assembler takes whatever is at the head of the line. Only the supplier needs the sequence — but it must be very capable and tightly coordinated.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 12, tol: 0.01 },
        objs: () => kanbanScene({ inBuf: 2, movers: [], supSub: 'L = 3 {h}', cusSub: 'd = 40/{h}', mktSub: 'C = 10 / box' }).concat([BD('fm', 5, 4.0, 0, 'N = ?', 'accent', true)]),
        text: {
          label: 'Task: size the kanban loop',
          body: [
            'Illustrative: the customer stage uses <strong>40 parts per hour</strong>. A card takes <strong>3 hours</strong> to come back as a full container. Each container holds <strong>10 parts</strong>.',
            '<strong>How many kanban cards are needed</strong> (no safety factor)?',
          ],
          unit: 'cards',
        },
      },
      {
        kind: 'solution', dur: 12, loop: true,
        objs: (t) => kanbanScene({ inBuf: 4, movers: Array.from({ length: 12 }, (_, k) => ({ u: t + k / 12 })), supSub: 'L = 3 {h}', cusSub: 'd = 40/{h}', mktSub: 'C = 10 / box' }).concat([BD('fm', 5, 4.0, 0, 'N = 40 × 3 ÷ 10 = 12', 'accent', true)]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">N = d × L ÷ C = 40 × 3 ÷ 10 = 120 ÷ 10 = 12 cards</span>',
            'During the 3 hours a card is away, the customer uses 120 parts = 12 containers. With fewer cards the customer would starve; every extra card adds 10 parts of maximum inventory.',
            'Removing one card at a time later is how lean plants "lower the water" (see the kaizen lesson).',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  6 · Batch-size reduction & level production (heijunka)
   * =================================================================== */
  const MAT = { S: 'm-red', W: 'm-blue', V: 'm-green' };
  function seqBelt(state, pattern, speed) {
    const x0 = -1.2, x1 = 11.4, g = 0.9, L = x1 - x0, N = Math.floor(L / g);
    const objs = [{ type: 'belt', id: 'belt', path: [[x0, 0.6], [x1, 0.6]], w: 0.7 }];
    const clock = (state && state.clock) || 0;
    for (let j = 0; j < N; j++) {
      const s = (clock * (speed || 0.7) + j * g) % (N * g);
      const k = Math.floor((clock * (speed || 0.7) + j * g) / (N * g));
      const ch = pattern[((j - k * N) % pattern.length + pattern.length * 1000) % pattern.length];
      objs.push({ type: 'mover', id: 'u' + j, unit: 'kit', mat: MAT[ch], path: [[x0 + s, 0.6, 0.32], [x0 + s, 0.6, 0.32]], at: 0 });
    }
    return objs;
  }
  function levelScene(state, pattern, sup, extra) {
    return [
      ...seqBelt(state, pattern),
      S('fa', 12.8, 0.5, '{c10_final}', undefined, { crew: 2, crewAt: [0, -0.9] }),
      ...sup.map((s, i) => S('sp' + i, 1 + i * 4.4, -2.6, s.label, s.sub, { status: s.on ? 'run' : 'idle', idle: s.on ? 0 : 1, tone: s.on ? undefined : 'red', crewAt: [0, -0.85] })),
      ...sup.map((s, i) => FL('spf' + i, [[1 + i * 4.4, -2.0], [1 + i * 4.4, 0.1]], { unit: 'part', gap: 0.6, mat: MAT[s.k], on: s.on })),
      ...(extra || []),
    ];
  }

  PL.lesson('c10-level', {
    part: 'ch10', order: 60,
    title: 'Batch-size reduction & level production',
    floor: [-2.6, -4.2, 17, 6.6],
    steps: [
      {
        kind: 'example', dur: 12, loop: true,
        objs: (t, st) => {
          const first = t < 0.5;
          return levelScene(st, first ? 'S' : 'W', [{ label: '{c10_sedanP}', k: 'S', on: first }, { label: '{c10_wagonP}', k: 'W', on: !first }],
            [BD('cal', 6, 3.2, 0, first ? 'day 1–10: 10,000 sedans' : 'day 11–20: 10,000 wagons', 'red', true)]);
        },
        text: {
          label: 'Big batches: half a month of one model',
          body: [
            'Book example: monthly demand is <b>10,000 sedans</b> and <b>10,000 station wagons</b>. The plant builds all sedans in the first half of the month, then all wagons.',
            'Play: in the first half the wagon-parts supplier stands idle; in the second half the sedan-parts supplier does. Dealers who sell wagons early in the month have nothing to sell. Production is not synchronized with demand, and suppliers get a feast-or-famine load.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t, st) => levelScene(st, 'SW', [{ label: '{c10_sedanP}', k: 'S', on: true }, { label: '{c10_wagonP}', k: 'W', on: true }], [BD('cal', 6, 3.2, 0, 'S W S W S W …', 'green', true)]),
        text: {
          label: 'The other extreme: one at a time',
          body: [
            'Alternate the two models one car at a time: sedan, wagon, sedan, wagon… Every day the plant builds what the market buys every day, and both suppliers work at a steady pace all month.',
            'This is <strong>level production</strong> (Japanese <em>heijunka</em>): produce small quantities of each product frequently, in the same mix as demand.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t, st) => levelScene(st, 'SSV', [{ label: '{c10_sedanP}', sub: '500/{day}', k: 'S', on: true }, { label: '{c10_suvP}', sub: '250/{day}', k: 'V', on: true }],
          [BD('fm', 6, 3.2, 0, '10,000 : 5,000 = 2 : 1 → S S V', 'accent', true)]),
        text: {
          label: 'Find the repeating mix',
          body: [
            'Book example: <b>10,000 sedans</b> and <b>5,000 SUVs</b> a month. Reduce the demand ratio to the smallest whole numbers — that is the repeating sequence:',
            '<span class="f">10,000 : 5,000 = 2 : 1 → sedan, sedan, SUV, repeat (cycle of 3 cars)</span>',
            'Illustrative daily view with 20 working days: 500 sedans and 250 SUVs every day, never 10,000 of one kind in a row. With stable demand this is perfectly synchronized, and the load on the line and on every supplier is even.',
          ],
          note: { title: 'Symbols on the scene', text: 'Red kits = sedans, green = SUVs. Count any three neighbours on the belt: always two red, one green.' },
        },
      },
      {
        kind: 'edge',
        objs: (t, st) => [
          ...seqBelt(st, 'SSV'),
          S('fa', 12.8, 0.5, '{c10_final}', undefined, { crew: 2, crewAt: [0, -0.9] }),
          { type: 'mover', id: 'seat', unit: 'truck', path: [[-2, -2.4], [11, -2.4]], at: ((st && st.clock) || 0) * 0.12 % 1, label: '{c10_seats}', tone: 'green' },
          B('fast', 9.0, -3.4, 40, { per: 1, cols: 4, rows: 2, label: '{c10_fast}', count: () => '1 delivery / week' }),
        ],
        text: {
          label: 'Batch of one is not always best',
          body: [
            'Small batches pay only if the fixed cost per batch (changeover, ordering, shipping) is small. Otherwise more batches simply mean more setups and higher total cost (chapter 6).',
            'Even in lean car plants: large, expensive parts such as <b>seats</b> arrive in batches of one, in car sequence; cheap, small items like <b>wipers and fasteners</b> come in big boxes. Rule: cut batch sizes for big, expensive inputs; stop when the cost of further reduction exceeds the benefit.',
            'Ways to lower the cost per batch in transport: one truck visits several suppliers for one plant, or serves several plants from one supplier, sharing the fixed cost of the trip.',
          ],
          note: { title: 'Prerequisite', text: 'Level production needs fast changeovers — the next lesson. JIT without them (and with high variability) fails: running without cycle and safety stock becomes uneconomical.' },
        },
      },
      {
        kind: 'task', task: { answer: 6, tol: 0.01 },
        objs: (t, st) => levelScene(st, 'S', [{ label: '{c10_sedanP}', sub: '12,000', k: 'S', on: true }, { label: '{c10_wagonP}', sub: '8,000', k: 'W', on: true }, { label: '{c10_suvP}', sub: '4,000', k: 'V', on: true }], [BD('fm', 6, 3.2, 0, 'shortest repeating cycle = ?', 'accent', true)]),
        text: {
          label: 'Task: a three-model mix',
          body: [
            'Illustrative month: <strong>12,000 sedans</strong>, <strong>8,000 wagons</strong> and <strong>4,000 SUVs</strong>.',
            '<strong>How many cars are in the shortest repeating sequence</strong> that matches this mix exactly?',
          ],
          unit: 'cars',
        },
      },
      {
        kind: 'solution', dur: 10, loop: true,
        objs: (t, st) => levelScene(st, 'SWSVSW', [{ label: '{c10_sedanP}', sub: '3 / 6', k: 'S', on: true }, { label: '{c10_wagonP}', sub: '2 / 6', k: 'W', on: true }, { label: '{c10_suvP}', sub: '1 / 6', k: 'V', on: true }], [BD('fm', 6, 3.2, 0, '12 : 8 : 4 = 3 : 2 : 1 → 6 cars', 'accent', true)]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">12,000 : 8,000 : 4,000 = 3 : 2 : 1 → 3 + 2 + 1 = 6 cars</span>',
            'Spread them out instead of grouping: S W S V S W, repeat. Every supplier then sees a steady trickle — sedan parts every second car, wagon parts every third, SUV parts every sixth.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  7 · Setup reduction (SMED)
   * =================================================================== */
  function smed(t, external) {
    // timeline of one cycle: run, then changeover. internal: worker walks to rack while press stops
    const runEnd = external ? 0.85 : 0.5;
    const running = t < runEnd;
    const walkAt = external ? seg(t, 0.15, 0.75) : seg(t, 0.5, 0.95);
    return [
      S('press', 3, 0, '{c10_press}', running ? '{c10_run}' : '{c10_chg}', { look: 'press', crew: 0, status: running ? 'run' : 'alert', tone: running ? 'green' : 'red' }),
      FL('pin', [[0, 0.6], [2.2, 0.6]], { unit: 'sheet', gap: 0.9, on: running }), FL('pout', [[3.8, 0.6], [6.4, 0.6]], { unit: 'part', gap: 0.9, on: running }),
      { type: 'machine', id: 'rack', look: 'rack', x: 10, y: -2.2, n: 6, unit: 'part', label: '{c10_tools}' },
      { type: 'mover', id: 'wk', unit: 'worker', path: [[3, -1.0], [9.2, -1.6], [3, -1.0]], at: walkAt },
      external ? { type: 'pile', id: 'die', unit: 'crate', x: 4.6, y: -1.4, n: walkAt > 0.5 ? 1 : 0, label: '{c10_die}' } : null,
    ].filter(Boolean);
  }

  PL.lesson('c10-smed', {
    part: 'ch10', order: 70,
    title: 'Setup reduction (SMED)',
    floor: [-1.4, -3.6, 13.6, 5.8],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => smed(t, false).concat([BD('fm', 5, 2.6, 0, t < 0.5 ? '{c10_run}' : '{c10_chg}: 0 parts', t < 0.5 ? 'green' : 'red', true)]),
        text: {
          label: 'A changeover produces nothing',
          body: [
            'To switch the press from one part to another, the old die comes out and a new one goes in. During this <strong>changeover</strong> (setup) the press makes nothing.',
            'Play: the press stops (red) and only then does the worker walk to the tool rack, fetch the die and come back. Because each changeover costs time and money, plants run big batches between changeovers — which creates cycle inventory and long flow times.',
            'Level production (previous lesson) is impossible until changeovers become short and cheap.',
          ],
        },
      },
      {
        kind: 'example', dur: 12, loop: true,
        objs: (t) => smed(t, true).concat([BD('fm', 5, 2.6, 0, t < 0.85 ? 'die fetched while running' : 'quick swap', 'green', true)]),
        text: {
          label: 'External setup: prepare while the machine runs',
          body: [
            'The key trick: do everything possible <em>while the machine is still running</em> — fetch the tools, pre-heat and pre-set the next die, stage it next to the press. This is called <b>externalizing</b> the setup. Only the actual swap is left as internal (machine-stopped) time.',
            'Further levers from the book: study and simplify the changeover, use special tools, customize the machines, keep an extra pre-set machine.',
            'Toyota and others cut changeover times and costs <b>by orders of magnitude</b>. <strong>SMED</strong> — single-minute exchange of dies — means changeovers under <b>10 minutes</b>.',
          ],
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const sm = t > 0.5, tt = sm ? seg(t, 0.5, 1) : seg(t, 0, 0.5);
          const n = 4, setup = sm ? 6 : 60, day = 480;
          const runPer = (day - n * setup) / n;
          const m = tt * day; let lost = 0, prod = 0, running = true;
          for (let i = 0; i < n; i++) {
            const a = i * (runPer + setup);
            prod += Math.max(0, Math.min(m, a + runPer) - a);
            lost += Math.max(0, Math.min(m, a + runPer + setup) - (a + runPer));
            if (m >= a + runPer && m < a + runPer + setup) running = false;
          }
          return [
            S('press', 3, 0, '{c10_press}', `setup ${setup} {min}`, { look: 'press', crew: 1, crewAt: [0, -0.9], status: running ? 'run' : 'alert', tone: sm ? 'green' : 'red' }),
            FL('pout', [[3.8, 0.6], [6.4, 0.6]], { unit: 'part', gap: 0.9, on: running }),
            { type: 'machine', id: 'tk1', look: 'tank', x: 8.2, y: 0, w: 1, h: 1.6, fill: prod / day, fillColor: '#3fae6a' },
            { type: 'machine', id: 'tk2', look: 'tank', x: 10.4, y: 0, w: 1, h: 1.6, fill: lost / day, fillColor: '#e0583a' },
            BD('b1', 8.2, 0, 2.3, `{c10_run} ${PL.F(prod, 0)}`, 'green'), BD('b2', 10.4, 0, 2.3, `{c10_chg} ${PL.F(lost, 0)}`, 'red'),
            BD('fm', 5, 2.6, 0, `4 × ${setup} = ${4 * setup} {min} lost of 480`, 'accent', true),
          ];
        },
        text: {
          label: 'Time lost = changeovers × setup time',
          body: [
            '<span class="f">time lost per day = number of changeovers × setup time</span>',
            'Illustrative press, one 480-minute shift, 4 changeovers a day. Watch the two tanks fill — green = producing minutes, red = changeover minutes:',
            '<span class="f">60-min setups: 4 × 60 = 240 min lost (half the day!)</span>',
            '<span class="f">SMED, 6-min setups: 4 × 6 = 24 min lost</span>',
            'The saved time can be spent on <em>more</em> changeovers instead: with 6-minute setups, 40 changeovers cost the same 240 minutes — batches ten times smaller at the same capacity.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: (t) => smed(0.9, false).concat([BD('fm', 5, 2.6, 0, 'smaller batches + same setup = less capacity', 'red', true)]),
        text: {
          label: 'Do not cut batches before cutting setups',
          body: [
            'If a manager orders smaller batches but the changeover still takes an hour, the press spends more and more of the day in changeover. Capacity falls, the press may become the bottleneck, and total cost rises.',
            'Order matters: <b>first</b> reduce the changeover time and cost, <b>then</b> reduce the batch size. The book calls changeover reduction the fundamental requirement of level production.',
          ],
          note: { title: 'Related tool', text: 'Flexible manufacturing systems (FMS) — reprogrammable machines that make a wide variety of parts — serve the same goal.' },
        },
      },
      {
        kind: 'task', task: { answer: 12, tol: 0.01 },
        objs: (t) => smed(0.2, true).concat([BD('fm', 5, 2.6, 0, '60 {min} ÷ 5 {min} = ? changeovers', 'accent', true)]),
        text: {
          label: 'Task: how many changeovers fit?',
          body: [
            'Illustrative: the plant allows <strong>60 minutes a day</strong> for changeovers on a press. Today a changeover takes 30 minutes, so the press runs 2 batches a day of 300 units (daily demand 600).',
            'After a SMED project a changeover takes <strong>5 minutes</strong>. <strong>How many changeovers fit into the same 60 minutes?</strong>',
          ],
          unit: 'changeovers',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => smed(t, true).concat([BD('fm', 5, 2.6, 0, '60 ÷ 5 = 12 → batch 600 ÷ 12 = 50', 'accent', true)]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">60 min ÷ 5 min = 12 changeovers per day</span>',
            'Batch size falls from 600 ÷ 2 = 300 to 600 ÷ 12 = <b>50 units</b> with no loss of capacity. Average cycle stock drops from 150 to 25 units — the press can now follow a level, mixed schedule.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  8 · Quality at source (jidoka, andon)
   * =================================================================== */
  function qline(o) {
    o = o || {};
    const objs = line({ buf: o.buf || [15, 15, 15], st: o.st, flowOn: o.flowOn, outOn: o.outOn, bufCount: o.bufCount, mat: o.mat });
    objs.push(S('insp', 12.6, -1.6, '{c10_insp}', undefined, { look: 'desk', crew: 1, crewAt: [0, -0.75] }));
    if (o.rework != null) objs.push(B('rw', 12.2, -3.0, o.rework, { mat: 'm-red', cols: 4, rows: 1, count: (n) => `${Math.round(n)} {c10_rework}`, tone: 'red' }));
    return objs;
  }
  function andonBoard(states) {
    return { type: 'machine', id: 'andon', look: 'board', x: 5.1, y: -3.0, w: 3.2, h: 0.7, andon: states, cols: [{ cards: [] }], label: '{c10_andon}' };
  }

  PL.lesson('c10-quality', {
    part: 'ch10', order: 80,
    title: 'Quality at source: jidoka & andon',
    floor: [-3, -4.4, 18.6, 7],
    steps: [
      {
        kind: 'concept', dur: 12,
        objs: (t) => qline({ rework: 30 * t, bufCount: false }).concat([B('bad', 7.6, 1.5, 12 * t, { mat: 'm-red', cols: 6, rows: 1, count: (n) => `${Math.round(n)} {c10_bad1} in WIP` })]),
        text: {
          label: 'Inspecting at the end is too late',
          body: [
            'Defective units raise flow time and cost (inspection, rework) and force extra safety stock in every buffer so that the next stage is not starved when a bad part turns up.',
            'Here quality is checked only at final inspection. Play: by the time the first bad unit is found, many more are already in the buffers, and the rework pile keeps growing.',
            'Lean plans and controls quality <strong>at the source</strong>: pass on only good units. Two ways — <b>prevent</b> defects, and <b>detect and fix</b> them immediately.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10,
        objs: (t) => {
          const halt = t > 0.4;
          return qline({ st: [{}, { status: halt ? 'alert' : 'run', tone: halt ? 'red' : undefined, label: '' }, {}, {}], flowOn: [!halt, !halt, !halt] }).concat([BD('jd', 3.4, 0, 3.2, halt ? 'jidoka: machine stops itself' : 'poka-yoke fixture', halt ? 'red' : 'green')]);
        },
        text: {
          label: 'Prevent: poka-yoke and jidoka',
          body: [
            '<ul><li><b>Poka-yoke</b> (mistake-proofing): design parts and fixtures so they cannot be assembled the wrong way.</li><li><b>Jidoka / autonomation</b>: machines halt automatically when anything deviates from the standard — play the scene: welding stops itself instead of making a pile of bad parts. Ohno: even on manual lines, workers push the stop button at any abnormality.</li><li>Simplify and standardize the work; document every step; design the product together with customers, engineers, suppliers and workers.</li></ul>',
            'Autonomation is the second pillar of the Toyota Production System, next to just-in-time.',
          ],
        },
      },
      {
        kind: 'example', dur: 14,
        objs: (t) => {
          const pulled = t > 0.15, stopped = t > 0.55 && t < 0.85, fixed = t >= 0.85;
          const st = (i) => (i === 1 ? { status: fixed ? 'run' : pulled ? 'alert' : 'run', tone: pulled && !fixed ? 'red' : undefined } : { status: stopped ? 'idle' : 'run' });
          const objs = qline({ st: [0, 1, 2, 3].map(st), flowOn: [!stopped, !stopped, !stopped], outOn: !stopped, bufCount: false });
          objs.push(andonBoard(['run', pulled && !fixed ? 'alert' : 'run', 'run', 'run']));
          objs.push({ type: 'mover', id: 'sup', unit: 'worker', mat: 'm-yellow', path: [[8.6, -2.4], [3.4, -1.3]], at: seg(t, 0.2, 0.45), label: '{c10_sup}' });
          objs.push(BD('msg', 5.1, 3.3, 0, fixed ? 'fixed — line restarts' : stopped ? '{c10_stop}' : pulled ? 'cord pulled → help!' : 'running', stopped ? 'red' : fixed ? 'green' : 'amber', true));
          return objs;
        },
        text: {
          label: 'Andon: pull the cord',
          body: [
            'At Toyota a worker who sees a problem pulls a rope next to the station. A lamp lights on the <b>andon</b> board above the line — like a flight attendant call light — and the supervisor comes to help.',
            'If the problem is not fixed quickly, <b>the whole line stops</b>, pulling in more and more people until it is solved. Play the scene.',
            'Real result: Allegheny General Hospital (Pittsburgh) applied quality at source and cut infections by <b>90% within 90 days</b>.',
          ],
          note: { title: 'Lean quality in three steps', text: '(1) Prevent through planning. (2) Make problems visible immediately. (3) Let the people on the spot solve them.' },
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const p = seg(t, 0.05, 0.9);           // first bad unit travels through 3 buffers of 15
          const made = 45 * p;
          const at = p;
          return qline({ bufCount: false, rework: 0 }).concat([
            { type: 'mover', id: 'first', unit: 'box', mat: 'm-red', path: [[0.8, 1.4], [3.4, 1.4], [6.8, 1.4], [10.2, 1.4], [12.0, 1.4]], at, label: '1st {c10_bad1}', tone: 'red' },
            B('badn', -2.6, -1.8, made, { mat: 'm-red', cols: 5, rows: 2, per: 1, count: (n) => `${Math.round(n)} more`, tone: 'red' }),
            BD('fm', 5.1, 3.3, 0, `bad units = rate × delay = WIP ahead = ${PL.F(made, 0)}`, 'accent', true),
          ]);
        },
        text: {
          label: 'Every unit of WIP is a unit of damage',
          body: [
            'Illustrative line, 1 unit per minute, 15 units in each of the 3 buffers. At minute 0 station 1 starts making bad units. The first bad unit must queue behind every unit in every buffer before final inspection sees it.',
            '<span class="f">bad units made before detection = production rate × detection delay</span>',
            '<span class="f">= WIP between the source and the check = 3 × 15 = 45</span>',
            'Play: while the red unit crawls to the end, station 1 keeps making bad units (pile on the left). With a check right at station 1 — or one-piece flow — the delay and the damage drop to about one unit.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: qline({ st: [{ status: 'idle' }, { status: 'alert', tone: 'red' }, { status: 'idle' }, { status: 'idle' }], flowOn: [false, false, false], outOn: false, bufCount: false }).concat([andonBoard(['run', 'alert', 'run', 'run']), BD('msg', 5.1, 3.3, 0, 'pulls per shift: 14', 'amber', true)]),
        text: {
          label: 'Stopping the line has a price',
          body: [
            'Every stop costs output. The trade-off: fixing a problem early (cheap, traceable, few bad units) against production lost while the line stands.',
            'Conventional plants protect utilization, avoid stoppages and let only managers act. Toyota accepts stops because each one exposes a problem that will then be removed for good — it even <b>counts rope pulls per shift</b> as a measure of how many problems are being surfaced.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 45, tol: 0.5 },
        objs: qline({ bufCount: true }).concat([BD('fm', 5.1, 3.3, 0, 'bad units before detection = ?', 'accent', true)]),
        text: {
          label: 'Task: damage before detection',
          body: [
            'The line runs steadily at 1 unit per minute with <strong>15 units in each of the 3 buffers</strong>. Station 1 starts making defective units; nobody notices until final inspection after station 4 (ignore the units being worked on at the stations).',
            '<strong>How many more defective units does station 1 make after the first bad one, before that first one reaches inspection?</strong>',
          ],
          unit: 'units',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => {
          const p = seg(t, 0.05, 0.9);
          return qline({ bufCount: false }).concat([
            { type: 'mover', id: 'first', unit: 'box', mat: 'm-red', path: [[0.8, 1.4], [3.4, 1.4], [6.8, 1.4], [10.2, 1.4], [12.0, 1.4]], at: p, label: '1st {c10_bad1}', tone: 'red' },
            B('badn', -2.6, -1.8, 45 * p, { mat: 'm-red', cols: 5, rows: 2, count: (n) => `${Math.round(n)}`, tone: 'red' }),
            BD('fm', 5.1, 3.3, 0, '3 buffers × 15 = 45', 'accent', true),
          ]);
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">delay = 45 units ahead ÷ 1 unit/min = 45 min → 45 × 1 = 45 bad units</span>',
            'At each buffer the bad unit waits while the 15 units ahead of it are used up — and meanwhile station 1 adds 15 more. Inventory between stages directly multiplies the cost of a defect; that is why lean pairs small buffers with quality at the source.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  9 · Standardized work & reducing variability
   * =================================================================== */
  function workChart(t, late) {
    const x0 = 0, x1 = 9;
    const carX = x0 + (x1 - x0) * t;
    const done = Math.min(1, late ? t * 0.8 : t / 0.7 * 0.7 + Math.max(0, t - 0.7) * 1.0);
    const pct = Math.round(Math.min(100, (late ? t * 0.85 : t) * 100));
    const atYellow = t >= 0.7;
    return [
      { type: 'belt', id: 'belt', path: [[-1.5, 0.3], [10.5, 0.3]], w: 0.8 },
      ZN('g', x0 - 0.1, -1.4, 0.2, 2.8, 'green'), ZN('y', x0 + 0.7 * (x1 - x0) - 0.1, -1.4, 0.2, 2.8, 'glow'), ZN('r', x1 - 0.1, -1.4, 0.2, 2.8, 'red'),
      BD('lg', x0, -1.6, 0.3, '{c10_green}', 'green'), BD('ly', x0 + 6.3, -1.6, 0.3, '{c10_yellow}', 'amber'), BD('lr', x1, -1.6, 0.3, '{c10_red}', 'red'),
      { type: 'mover', id: 'car', unit: 'kit', path: [[carX, 0.3, 0.32], [carX, 0.3, 0.32]], at: 0 },
      { type: 'mover', id: 'wk', unit: 'worker', mat: late && atYellow && pct < 70 ? 'm-red' : 'm-blue', path: [[carX - (late ? 0.9 : 0.3), -0.6], [carX, -0.6]], at: 0, label: `${pct}%`, tone: late && atYellow && pct < 70 ? 'red' : 'soft' },
    ];
    void done;
  }

  PL.lesson('c10-standard', {
    part: 'ch10', order: 90,
    title: 'Standardized work & reducing variability',
    floor: [-2, -2.8, 13.4, 5],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => [S('a', 1, 0, '{c10_asm}', `${Math.round(50 + 20 * Math.sin(t * 20))} s`, { tone: 'red' }), S('b', 5, 0, '{c10_paint}', 'breakdown!', { status: t % 0.5 > 0.3 ? 'alert' : 'run' }), S('c', 9, 0, '{c10_pack}', '60 s'), FL('f1', [[1.7, 0.75], [4.3, 0.75]], { gap: 0.8 }), FL('f2', [[5.7, 0.75], [8.3, 0.75]], { gap: 0.8, on: t % 0.5 <= 0.3 })],
        text: {
          label: 'Where processing variability comes from',
          body: [
            'Two big sources: <b>imprecise work specifications</b> (every worker does the job a bit differently, so times swing from cycle to cycle) and <b>equipment malfunctions and breakdowns</b>.',
            'An inventory-less lean line has no cushion against either, so both must be attacked directly: standardized work, preventive maintenance, and — for what cannot be controlled — safety capacity.',
          ],
        },
      },
      {
        kind: 'example', dur: 10, loop: true,
        objs: (t) => workChart(t, false),
        text: {
          label: 'Toyota\'s standardized work chart',
          body: [
            'Every Toyota station displays a standardized work chart: the flow time at the station, the sequence of activities and the timing of each for one car.',
            'On the floor three lines mark the station: <b>green</b> = start, <b>red</b> = end, and a <b>yellow</b> line in between by which <b>70%</b> of the work should be done. Play: the worker moves with the car and reaches the yellow line with 70% done — on schedule.',
          ],
          note: { title: 'Benefits', text: '(1) Less variability when people change. (2) Less cycle-to-cycle variability. (3) Waste becomes easier to see.' },
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: (t) => workChart(t, true).concat([BD('fm', 4.5, 2.8, 0, 'yellow point = 0.7 × 60 s = 42 s', 'accent', true)]),
        text: {
          label: 'The yellow line turns time into a place',
          body: [
            'Illustrative station with a 60-second cycle:',
            '<span class="f">yellow line = 0.7 × cycle time = 0.7 × 60 s = 42 s</span>',
            'Play: this worker is behind. When the car crosses the yellow line, less than 70% is done and the badge turns red. Nobody needs a stopwatch — the delay is visible from across the hall, 18 seconds before the car leaves the station, early enough to pull the andon cord and get help.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: [S('a', 1, 0, '{c10_asm}', 'PM tonight', { status: 'wait', crew: 2 }), S('b', 5, 0, '{c10_paint}', 'light check', { crew: 1 }), S('c', 9, 0, '{c10_pack}'), BD('pm', 5, 2.4, 0, 'preventive maintenance', 'green', true)],
        text: {
          label: 'Preventive maintenance',
          body: [
            'Without buffers a single breakdown stops the whole line, so <strong>preventive maintenance</strong> is a prerequisite of lean operations.',
            'In the TPS, workers do light maintenance (cleaning, checking, lubricating) continuously during their shift; full maintenance is done in off-hours, when the line is not scheduled.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10,
        objs: (t) => {
          const h = 24 * t;
          const shift = h < 8 ? '{c10_shift1}' : h < 16 ? '{c10_shift2}' : '{c10_maint}';
          return [S('a', 1, 0, '{c10_asm}', undefined, { status: h < 16 ? 'run' : 'wait' }), S('b', 5, 0, '{c10_paint}', undefined, { status: h < 16 ? 'run' : 'wait' }), S('c', 9, 0, '{c10_pack}', undefined, { status: h < 16 ? 'run' : 'wait' }),
            FL('f1', [[1.7, 0.75], [4.3, 0.75]], { on: h < 16 }), FL('f2', [[5.7, 0.75], [8.3, 0.75]], { on: h < 16 }),
            BD('clk', 5, 2.6, 0, `${PL.F(h, 0)}:00 — ${shift}`, h < 16 ? 'soft' : 'green', true)];
        },
        text: {
          label: 'Safety capacity for what you cannot control',
          body: [
            'Some variability cannot be engineered away: strikes, snowstorms, fires. There are only two remedies — <b>safety inventory</b> or <b>safety capacity</b>. Lean keeps inventory minimal (it hurts flow time and synchronization), so it holds <b>safety capacity</b>: extra machines, extra workers, overtime.',
            'Toyota does <b>not schedule all 24 hours</b>. Play the day: two shifts, then free hours used for maintenance — or for overtime if the day\'s production was not finished. Safety capacity should itself be flexible.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 20, tol: 0.5 },
        objs: [S('a', 1, 0, '{c10_asm}', '48 cars/{h}'), S('b', 5, 0, '{c10_paint}', 'stopped 25 {min}', { status: 'alert', tone: 'red' }), S('c', 9, 0, '{c10_pack}'), BD('fm', 5, 2.6, 0, 'cars to make in overtime = ?', 'accent', true)],
        text: {
          label: 'Task: how much overtime?',
          body: [
            'Illustrative: the line is paced at <strong>48 cars per hour</strong>. Today a breakdown stopped it for <strong>25 minutes</strong>. The daily plan must still be met using the unscheduled hours after the second shift.',
            '<strong>How many cars must be built in overtime?</strong>',
          ],
          unit: 'cars',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => [S('a', 1, 0, '{c10_asm}', '48 cars/{h}'), S('b', 5, 0, '{c10_paint}', 'overtime 25 {min}', { tone: 'green' }), S('c', 9, 0, '{c10_pack}'), FL('f1', [[1.7, 0.75], [4.3, 0.75]]), FL('f2', [[5.7, 0.75], [8.3, 0.75]]),
          B('ot', 10.4, -0.6, 20 * seg(t, 0.1, 0.9), { unit: 'kit', cols: 4, rows: 2, count: (n) => `${Math.round(n)} cars`, mat: 'm-green' }), BD('fm', 5, 2.6, 0, '48 × 25 ÷ 60 = 20 cars', 'accent', true)],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">lost cars = 48 cars/h × 25/60 h = 20 cars</span>',
            'At the same pace, 20 cars take the same 25 minutes of overtime. Because the plant left hours unscheduled, the breakdown costs a little overtime instead of a missed shipment — and no safety stock was needed.',
          ],
        },
      },
    ],
  });

  PL.words({
    c10_callc: 'Call center', c10_callers: 'callers', c10_repeat: 'call again', c10_vcb: 'Visual control board', c10_team: 'Team',
    c10_plant: 'Plant', c10_supA: 'Supplier A', c10_supB: 'Supplier B', c10_supC: 'Supplier C', c10_supD: 'Supplier D', c10_dock: 'Dock stock',
    c10_park: 'Supplier park', c10_seatsS: 'Seats', c10_doors: 'Doors (Lear)', c10_panels: 'Panels',
    c10_factory: 'Manufacturer', c10_distr: 'Distributor', c10_whole: 'Wholesaler', c10_retail: 'Retailer', c10_consumers: 'Consumers',
    c10_orders: 'orders', c10_target: 'target stock', c10_clerks: 'AP clerks', c10_ap: 'Accounts payable',
  });

  /* =================================================================== *
   *  10 · Visual management & performance from the customer's view
   * =================================================================== */
  function callCenter(t, fcr, o) {
    o = o || {};
    const objs = [
      ...[0, 1, 2].map((i) => S('d' + i, 6, -1.6 + i * 1.6, i === 0 ? '{c10_callc}' : '', undefined, { look: 'desk', crewAt: [0.75, 0], crewAxis: 'y' })),
      { type: 'pile', id: 'q', unit: 'person', x: 4.4, y: 0, dir: [-1, 0], gap: 0.5, cols: 8, n: o.q == null ? 8 : o.q },
      FL('ok', [[6.8, 2.4], [11, 2.4]], { unit: 'person', mat: 'm-green', gap: 2.4 * 0.6 / Math.max(0.2, fcr), speed: 1 }),
      FL('back', [[6.8, -2.6], [10, -2.6], [10, -3.4], [0.2, -3.4], [0.2, -0.6]], { unit: 'person', mat: 'm-red', gap: fcr >= 0.99 ? 99 : 1.2 / Math.max(0.05, 1 - fcr), speed: 1.4, on: fcr < 0.99 }),
      BD('rp', 5, -3.4, 1.2, `{c10_repeat}: ${Math.round((1 - fcr) * 100)}%`, 'red'),
      BD('okb', 9.5, 2.4, 1.3, `${Math.round(fcr * 100)}% resolved 1st call`, 'green'),
    ];
    return objs.concat(o.extra || []);
  }

  PL.lesson('c10-visual', {
    part: 'ch10', order: 100,
    title: 'Visual management & performance metrics',
    floor: [-1, -4.2, 13.6, 7.4],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => callCenter(t, 0.5, { extra: [BD('m', 6, 3.6, 0, 'avg call 3 {min} ✓ — but half call back', 'red', true)] }),
        text: {
          label: 'Measure what the customer feels',
          body: [
            'Lean asks for performance measures from the <strong>customer\'s perspective</strong> (book, citing Swank 2003):',
            '<ul><li>A call center that rewards <em>short average time per call</em> gets reps who rush customers off the phone — and the same customers call again (red loop).</li><li>Better: <b>% of customers whose problem is solved in a single call</b>.</li><li>A mail-order warehouse should track order-to-delivery time, which the customer sees, not its internal picking time.</li></ul>',
            'Goals should link across levels: a manager\'s metric must be directly moved by the metrics of the people below.',
          ],
        },
      },
      {
        kind: 'example', dur: 12,
        objs: (t) => {
          const day = Math.min(5, Math.floor(t * 5.99));
          const cols = [0, 1, 2, 3].map((m) => ({ cards: Array.from({ length: 5 }, (_, d) => (d < day ? (m === 2 && d >= 2 ? 'm-red' : 'm-green') : 'm-white')) }));
          return [
            { type: 'machine', id: 'vcb', look: 'board', x: 5, y: 0, w: 4.2, h: 1.4, cols, label: '{c10_vcb}', sub: `day ${day} / 5` },
            ...[0, 1, 2, 3].map((m) => ({ type: 'person', id: 'p' + m, x: 3.4 + m * 1.05, y: 1.4, mat: m === 2 ? 'm-red' : 'm-blue' })),
            { type: 'mover', id: 'help', unit: 'person', mat: 'm-yellow', path: [[9, 1.6], [6.0, 1.9]], at: seg(t, 0.6, 0.85) },
            BD('h', 5, 3.2, 0, day >= 3 ? 'member 3 behind → team helps' : 'daily % complete', day >= 3 ? 'amber' : 'soft', true),
          ];
        },
        text: {
          label: 'Wipro\'s visual control board',
          body: [
            'At Wipro (software services) each team keeps a <b>Visual Control Board</b>: a sheet in a central place with every member\'s name and daily assignments for the week. Each day members mark the % completed.',
            'Play the week: green = on track, red = behind. On day 3 everyone can see member 3 slipping, and help arrives before the deadline is missed. The board also shows at a glance whether work is spread fairly.',
            'Wipro\'s lean programme grew from a 2004 pilot to <b>772 lean projects</b> by June 2007.',
          ],
          note: { title: 'Purpose', text: 'Quick feedback and celebration, not blame: people see objective results they can track themselves.' },
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: (t) => callCenter(t, 0.6, { extra: [BD('m', 6, 3.6, 0, 'calls = 200 × (1 + 0.4) = 280', 'accent', true)] }),
        text: {
          label: 'Unresolved callers come back',
          body: [
            'Illustrative: if every caller not helped the first time calls exactly once more (and is then helped):',
            '<span class="f">total calls = callers × (1 + share not resolved at first call)</span>',
            'With 200 callers and 60% first-call resolution: 200 × (1 + 0.4) = <b>280 calls</b>. The red loop is pure rework — the queue is longer, waits grow, and the "fast" rep is in fact creating work.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: (t) => callCenter(t, 0.9, { q: 3, extra: [BD('m', 6, 3.6, 0, 'empowered reps fix it the first time', 'green', true)] }),
        text: {
          label: 'Involve the people who do the work',
          body: [
            'Visibility works only together with <strong>employee involvement</strong>. The Hawthorne experiments (Elton Mayo, Western Electric) showed that involvement raises motivation and productivity.',
            '<ul><li>Workers closest to the job have the most expertise and the newest information: train them, give them tools, and <b>empower</b> them — e.g. Toyota\'s authority to stop the line.</li><li>Quality circles, cross-training and job rotation; cell teams may even plan schedules, vacations, material orders and hiring.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 280, tol: 0.5 },
        objs: (t) => callCenter(t, 0.6, { extra: [BD('m', 6, 3.6, 0, '200 {c10_callers}, 60% at 1st call → calls = ?', 'accent', true)] }),
        text: {
          label: 'Task: count the calls',
          body: [
            'A rep is praised for short calls, but solves only <strong>60%</strong> of problems at the first call. This week <strong>200</strong> customers called; each unresolved customer calls exactly once more and is then helped.',
            '<strong>How many calls does the center handle?</strong>',
          ],
          unit: 'calls',
        },
      },
      {
        kind: 'solution', dur: 10, loop: true,
        objs: (t) => (t < 0.5 ? callCenter(t, 0.6, { extra: [BD('m', 6, 3.6, 0, '200 + 0.4 × 200 = 280', 'accent', true)] }) : callCenter(t, 0.9, { q: 4, extra: [BD('m', 6, 3.6, 0, '90%: 200 + 20 = 220', 'green', true)] })),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">calls = 200 + 0.4 × 200 = 200 + 80 = 280</span>',
            'A rep who takes a bit longer but solves 90% the first time causes only 200 + 20 = 220 calls — 60 fewer, with happier customers. Measure first-call resolution, not seconds per call.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  11 · Supplier management
   * =================================================================== */
  function plantScene(o) {
    o = o || {};
    const objs = [{ type: 'machine', id: 'plant', look: 'building', icon: 'chimney', x: 9.5, y: 0, w: 3.2, d: 2.4, h: 1.5, label: '{c10_plant}' }];
    (o.sups || []).forEach((s, i) => objs.push({ type: 'machine', id: 'sp' + i, look: 'building', x: s.x, y: s.y, w: 1.8, d: 1.4, h: 0.9, label: s.label, sub: s.sub }));
    return objs.concat(o.extra || []);
  }

  PL.lesson('c10-supplier', {
    part: 'ch10', order: 110,
    title: 'Supplier management',
    floor: [-1.5, -4.2, 15.2, 8],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => plantScene({
          sups: [{ x: 0.5, y: -2.8, label: '{c10_supA}', sub: '$9.80' }, { x: 3.6, y: -2.8, label: '{c10_supB}', sub: '$9.75' }, { x: 0.5, y: 1.6, label: '{c10_supC}', sub: '$9.90' }, { x: 3.6, y: 1.6, label: '{c10_supD}', sub: '$9.70' }],
          extra: [{ type: 'mover', id: 'tr', unit: 'truck', path: [[2, -0.4], [7.2, -0.4]], at: t, label: '× 2000' }, B('dock', 7.4, 1.4, 40, { cols: 4, rows: 2, per: 50, count: () => '2000 {c10_dock}', tone: 'red' }), S('insp', 7.0, -2.6, '{c10_inspect}', 'every box', { look: 'desk', crewAt: [0, -0.75] })],
        }),
        text: {
          label: 'Conventional purchasing',
          body: [
            'Purchased materials are a large share of cost and a major source of quality problems. The conventional approach:',
            '<ul><li><b>many suppliers</b> competing on price alone, closely monitored, an adversarial relationship;</li><li>large-volume buys to get quantity discounts → big, rare deliveries and big dock stock;</li><li>extensive incoming inspection of every delivery.</li></ul>',
            'With many suppliers and huge lots, synchronizing the plant with its suppliers is nearly impossible.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => plantScene({
          sups: [{ x: 2.0, y: -1.8, label: '{c10_supA}', sub: 'long-term partner' }],
          extra: [{ type: 'mover', id: 'tr', unit: 'truck', path: [[3.2, 0.6], [7.2, 0.6]], at: (t * 4) % 1, label: '× 50' }, B('dock', 7.4, 1.4, 2, { cols: 2, rows: 1, per: 25, count: () => '50 at point of use', tone: 'green' })],
        }),
        text: {
          label: 'Lean partnership',
          body: [
            '<ul><li><b>Few</b> capable, reliable suppliers in long-term, cooperative relationships;</li><li>shared information, help with training, technology and money; long-term contracts;</li><li>deliveries that are defect-free, <b>frequent, small</b> and go straight to the point of use — no incoming inspection, little dock stock.</li></ul>',
            'Consequences: suppliers locate close by, buying and paying become simple, the supplier\'s plant runs in step with the buyer\'s, and design changes are discussed openly.',
          ],
        },
      },
      {
        kind: 'example', dur: 10, loop: true,
        objs: (t) => plantScene({
          sups: [{ x: 9.5, y: -3.3, label: '{c10_seatsS}' }, { x: 5.4, y: 0, label: '{c10_doors}' }, { x: 13.4, y: 0.2, label: '{c10_panels}' }],
          extra: [FL('s1', [[9.5, -2.5], [9.5, -1.3]], { unit: 'kit', gap: 0.5 }), FL('s2', [[6.4, 0.3], [7.8, 0.3]], { unit: 'door', gap: 0.6 }), FL('s3', [[12.4, 0.3], [11.2, 0.3]], { unit: 'part', gap: 0.5 }), BD('bm', 9.5, 3.0, 0, 'GM Blue Macaw, Brazil · Chevrolet Celta', 'accent', true)],
        }),
        text: {
          label: 'GM\'s Blue Macaw plant',
          body: [
            'At GM\'s Blue Macaw plant in Brazil, supplier factories surround the assembly plant and make instrument panels, seats and other modules for the <b>Chevrolet Celta</b>.',
            'Suppliers design and engineer their components and even run part of the assembly line: <b>Lear Corporation</b> assembles the doors, including locks and windows. Ford and VW built similar supplier parks in Brazil, with significant savings.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const k = t < 0.5 ? 1 : 4, tt = t < 0.5 ? t * 2 : (t - 0.5) * 2;
          const Q = 400 / k, level = Q * (1 - ((tt * k) % 1));
          return plantScene({
            sups: [{ x: 2.0, y: -1.8, label: '{c10_seatsS}', sub: `${k} × ${Q} / {day}` }],
            extra: [{ type: 'mover', id: 'tr', unit: 'truck', path: [[3.2, 0.6], [7.2, 0.6]], at: ((tt * k) % 1) < 0.15 ? ((tt * k) % 1) / 0.15 : 1, label: `× ${Q}` },
              B('dock', 7.4, 1.4, level, { unit: 'kit', cols: 4, rows: 3, per: 10, count: (n) => `${Math.round(n)}`, tone: k === 1 ? 'red' : 'green' }),
              BD('fm', 6, 3.4, 0, `avg stock = Q/2 = ${Q}/2 = ${Q / 2}`, 'accent', true)],
          });
        },
        text: {
          label: 'Frequent small deliveries, small stock',
          body: [
            'Illustrative: the plant uses 400 seats a day, evenly. Stock jumps up when a truck arrives and drains to zero by the next delivery, so on average half a delivery is on hand:',
            '<span class="f">average inventory = Q ÷ 2, &nbsp; Q = daily use ÷ deliveries per day</span>',
            'Play: 1 delivery a day → Q = 400, average <b>200</b> seats. 4 deliveries a day → Q = 100, average <b>50</b>. Same seats, same usage, a quarter of the stock and of the floor space.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: plantScene({
          sups: [{ x: 2.0, y: -1.8, label: '{c10_supA}', sub: '200 → 900' }],
          extra: [B('sst', 0.6, 0.6, 900, { cols: 5, rows: 3, per: 30, tone: 'red', count: () => 'supplier 900' }), B('dock', 7.4, 1.4, 100, { cols: 4, rows: 2, per: 30, tone: 'green', count: () => 'plant 800 → 100' }), BD('fm', 6, 3.4, 0, 'total 1000 → 1000: nothing gained', 'red', true)],
        }),
        text: {
          label: 'Pitfall: pushing inventory onto suppliers',
          body: [
            '"Lean" is sometimes misread as forcing suppliers to hold the stock and deliver just in time. Illustrative: the plant cuts its stock from 800 to 100 — but the supplier must now keep 900 instead of 200 to never miss a call-off.',
            'Total chain inventory: 800 + 200 = 1000 before, 100 + 900 = 1000 after. The cost has only moved, and the supplier will price it in.',
            'The true goal is to reduce inventory in the <b>total</b> supply chain — by helping the supplier become flexible and reliable too.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 25, tol: 0.5 },
        objs: plantScene({ sups: [{ x: 2.0, y: -1.8, label: '{c10_seatsS}', sub: '8 deliveries / {day}' }], extra: [BD('fm', 6, 3.4, 0, '400/{day}, 8 trucks → avg stock = ?', 'accent', true)] }),
        text: {
          label: 'Task: stock with milk-run deliveries',
          body: [
            'The plant still uses <strong>400 seats a day</strong>. The seat supplier now delivers <strong>8 times a day</strong> in equal loads.',
            '<strong>What is the average number of seats in stock at the plant?</strong>',
          ],
          unit: 'seats',
        },
      },
      {
        kind: 'solution', dur: 10, loop: true,
        objs: (t) => {
          const Q = 50, level = Q * (1 - ((t * 8) % 1));
          return plantScene({ sups: [{ x: 2.0, y: -1.8, label: '{c10_seatsS}', sub: '8 × 50 / {day}' }], extra: [B('dock', 7.4, 1.4, level, { unit: 'kit', cols: 4, rows: 3, per: 5, count: (n) => `${Math.round(n)}`, tone: 'green' }), BD('fm', 6, 3.4, 0, 'Q = 400 ÷ 8 = 50 → avg 25', 'accent', true)] });
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Q = 400 ÷ 8 = 50 seats per delivery → average stock = 50 ÷ 2 = 25 seats</span>',
            'Eight times less stock than with one daily truck (200). It works only if every load arrives on time and defect-free — which is why lean buyers invest in few, close, reliable partners.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  12 · Supply chain: the bullwhip effect
   * =================================================================== */
  const CH = [['{c10_factory}', 0, 'chimney'], ['{c10_distr}', 4], ['{c10_whole}', 8], ['{c10_retail}', 12]];
  function chain(t, amps, o) {
    o = o || {};
    const objs = [];
    CH.forEach(([lab, x, icon], i) => objs.push({ type: 'machine', id: 'n' + i, look: 'building', icon, x, y: -1.2, w: 2.2, d: 1.6, h: 1.0, label: lab }));
    objs.push({ type: 'pile', id: 'cons', unit: 'person', x: 15.4, y: 0.4, dir: [0, -1], gap: 0.5, cols: 5, n: 8 });
    objs.push(BD('cl', 15.4, -0.5, 2.0, '{c10_consumers}', 'soft'));
    const vals = amps.map((a, i) => Math.round(100 + a * Math.sin(t * Math.PI * 4 - i * 0.9)));
    // orders flow upstream (right → left), shown as doc piles in front of each node
    vals.forEach((v, i) => {
      const x = i === 4 ? 15.4 : CH[3 - i][1];
      if (i < 4) objs.push(B('op' + i, x - 0.6, 0.9, v, { unit: 'doc', per: 10, cols: 3, rows: 2, tone: Math.abs(v - 100) > 30 ? 'red' : 'soft', count: (n) => `${Math.round(n)}` }));
    });
    objs.push(BD('cv', 15.4, 0.6, 2.9, `${vals[4] != null ? vals[4] : vals[0]}/{wk}`, 'green'));
    for (let i = 0; i < 3; i++) objs.push(FL('pf' + i, [[CH[i][1] + 1.2, -0.6], [CH[i + 1][1] - 1.2, -0.6]], { unit: 'box', gap: 0.8 }));
    for (let i = 0; i < 3; i++) objs.push(FL('of' + i, [[CH[i + 1][1] - 1.2, 0.3], [CH[i][1] + 1.2, 0.3]], { unit: 'doc', gap: 1.0, speed: 0.7 }));
    return objs.concat(o.extra || []);
  }

  PL.lesson('c10-bullwhip', {
    part: 'ch10', order: 120,
    title: 'Supply-chain coordination: the bullwhip effect',
    floor: [-1.8, -3.2, 18.6, 5.6],
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => chain(t, [0, 0, 0, 0, 0]),
        text: {
          label: 'Products flow down, orders flow up',
          body: [
            'A simple chain: manufacturer → distributor → wholesaler → retailer → consumers. Products (boxes) flow downstream; orders (papers) flow upstream; price and availability information flows down again.',
            'In a supply chain the plant-level ideas still apply, but three things make synchronization harder: <b>scale</b> (flow times and transport economies far larger), <b>multiple decision makers</b> with their own goals, and <b>asymmetric information</b> — each firm sees only its own data.',
            'Perfect synchronization: every stage orders exactly what consumers bought (here 100 a week everywhere).',
          ],
        },
      },
      {
        kind: 'example', dur: 12, loop: true,
        objs: (t) => chain(t, [12, 28, 50, 80, 5]),
        text: {
          label: 'The bullwhip effect',
          body: [
            'In reality the variability of orders <strong>grows at every step upstream</strong>. Consumers buy about 100 a week (±5); the retailer\'s orders swing ±12, the wholesaler\'s ±28, the distributor\'s ±50, and the manufacturer sees ±80 (illustrative numbers — the book\'s figure has no data).',
            'Like a whip, a small flick at the handle becomes a huge swing at the tip. It was observed at Procter & Gamble, Hewlett-Packard, General Motors and Eli Lilly, and it is a clear sign of missing synchronization.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: (t) => chain(0.3, [12, 28, 50, 80, 5], { extra: [SG('c1', 12, -1.2, 3.0, '1 Forecast updating'), SG('c2', 8, -1.2, 3.0, '2 Order batching', 'every Monday'), SG('c3', 4, -1.2, 3.0, '3 Price promotions', 'forward buying'), SG('c4', 0, -1.2, 3.0, '4 Shortage gaming')] }),
        text: {
          label: 'Four causes (Lee et al., 1997)',
          body: [
            '<ol><li><b>Demand signal processing</b> — each stage forecasts from the orders it receives, not from end demand. A little extra demand raises the forecast <em>and</em> the safety stock, so the stage orders more than it sold; delays make it worse, and every stage upstream repeats it.</li><li><b>Order batching</b> — big, infrequent orders (weekly, monthly) for scale economies or discounts; worse when all retailers order on the same day, e.g. every Monday.</li><li><b>Price fluctuations</b> — buying a lot during a promotion (forward buying) and nothing afterwards.</li><li><b>Rationing and shortage gaming</b> — when supply is short, customers inflate orders, then cancel.</li></ol>',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: (t) => chain(0.3, [0, 0, 0, 0, 0]).concat([B('nk', 0.4, 1.8, 50000 * seg(t, 0, 0.4), { unit: 'doc', per: 2500, cols: 5, rows: 2, tone: 'red', count: (n) => `ordered ${PL.F(n, 0)}` }), { type: 'mover', id: 'nt', unit: 'truck', path: [[1.6, -0.2], [11, -0.2]], at: seg(t, 0.45, 1), label: '20,000' }]),
        text: {
          label: 'Shortage gaming: Nokia, 2003',
          body: [
            'November 2003, Europe. A phone buyer explained: <i>"When I order 50,000, I\'ll probably get 20,000 from Nokia; same with Samsung and Siemens."</i> Expecting only ~40% of each order, network operators ordered more than double what they needed.',
            'When supply caught up in early 2004, all the extra units arrived at once and became excess inventory. Even a merely <em>perceived</em> shortage can trigger this.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const d = t < 0.35 ? 100 : 120, tgt = 3 * d, order = t < 0.35 ? 100 : 180;
          return [
            { type: 'machine', id: 'n3', look: 'building', x: 6, y: -1.4, w: 2.4, d: 1.8, h: 1.1, label: '{c10_retail}', sub: `{c10_target} 3 × ${d} = ${tgt}` },
            { type: 'pile', id: 'cons', unit: 'person', x: 10.2, y: 0.4, dir: [0, -1], gap: 0.5, cols: 5, n: d / 20 },
            BD('sales', 10.2, 0.8, 2.6, `sales ${d}/{wk}`, 'green'),
            B('ord', 1.6, 0.6, order, { unit: 'doc', per: 10, cols: 4, rows: 3, count: (n) => `order ${Math.round(n)}`, tone: order > 120 ? 'red' : 'soft' }),
            BD('fm', 6, 2.6, 0, t < 0.35 ? 'order = 100 + (300 − 300) = 100' : 'order = 120 + (360 − 300) = 180', 'accent', true),
          ];
        },
        text: {
          label: 'How a 20% rise becomes an 80% order jump',
          body: [
            'Illustrative retailer: it forecasts next week\'s sales = last week\'s sales and keeps a <b>target stock of 3 weeks of forecast</b>. Each week it orders what it sold plus whatever is needed to move the stock to the new target:',
            '<span class="f">order = sales + (new target − old target)</span>',
            'Sales were steady at 100 → target 300 → order 100. Then sales rise to <b>120</b>: the target jumps to 360.',
            '<span class="f">order = 120 + (360 − 300) = 180</span>',
            'A 20% rise in consumer demand became an 80% rise in orders. The wholesaler now sees 180 instead of 100 and, using the same rule, amplifies it again.',
          ],
        },
      },
      {
        kind: 'fix', dur: 10, loop: true,
        objs: (t) => chain(t, [6, 8, 10, 12, 5], { extra: [BD('pos', 8, 2.6, 0, 'shared POS data · VMI · everyday low prices', 'green', true)] }),
        text: {
          label: 'Levers against the bullwhip',
          body: [
            '<b>1. Operational effectiveness</b> — shorter information and material flow times (EDI, internet, cross-docking as at Walmart); smaller batches via lower fixed costs (electronic ordering, SMED, FMS); discounts on <em>mixed</em> truckloads rather than per product — e.g. a 3% full-truck discount on any assortment, as P&G now offers; logistics alliances.',
            '<b>2. Information sharing</b> — share point-of-sale (POS) consumption data upstream (Walmart with its suppliers); share capacity and availability downstream; allocate scarce supply by <em>past sales, not current orders</em>.',
            '<b>3. Channel alignment</b> — vendor-managed inventory (VMI, pioneered by P&G and Walmart from 1985), continuous replenishment (Campbell Soup), CPFR; stable prices (everyday low purchase pricing at P&G and Kraft); allocation by past sales (GM).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 140, tol: 0.5 },
        objs: [
          { type: 'machine', id: 'n3', look: 'building', x: 6, y: -1.4, w: 2.4, d: 1.8, h: 1.1, label: '{c10_retail}', sub: '{c10_target} = 3 {wk}' },
          { type: 'pile', id: 'cons', unit: 'person', x: 10.2, y: 0.4, dir: [0, -1], gap: 0.5, cols: 5, n: 5 },
          BD('sales', 10.2, 0.8, 2.6, 'sales 100 → 110', 'green'),
          BD('fm', 6, 2.6, 0, 'order = ?', 'accent', true),
        ],
        text: {
          label: 'Task: the retailer\'s order',
          body: [
            'Same rule: forecast = last week\'s sales, target stock = 3 weeks of forecast, order = sales + (new target − old target). Sales have been 100 a week; this week they are <strong>110</strong>.',
            '<strong>How many units does the retailer order this week?</strong>',
          ],
          unit: 'units',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => [
          { type: 'machine', id: 'n3', look: 'building', x: 6, y: -1.4, w: 2.4, d: 1.8, h: 1.1, label: '{c10_retail}', sub: '{c10_target} 300 → 330' },
          { type: 'pile', id: 'cons', unit: 'person', x: 10.2, y: 0.4, dir: [0, -1], gap: 0.5, cols: 5, n: 5.5 },
          BD('sales', 10.2, 0.8, 2.6, 'sales 110', 'green'),
          B('ord', 1.6, 0.6, 140 * seg(t, 0.1, 0.8), { unit: 'doc', per: 10, cols: 4, rows: 3, count: (n) => `order ${Math.round(n)}`, tone: 'red' }),
          BD('fm', 6, 2.6, 0, '110 + (330 − 300) = 140', 'accent', true),
        ],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">new target = 3 × 110 = 330; &nbsp; order = 110 + (330 − 300) = 140</span>',
            'Consumer demand rose 10%, the order rose 40%. Shared POS data would let the wholesaler see the real 110 instead of the 140 it receives.',
          ],
        },
      },
    ],
  });

  /* =================================================================== *
   *  13 · Continuous improvement (kaizen), reengineering, benchmarking
   * =================================================================== */
  function apDesks(n, tone) {
    const objs = [];
    for (let i = 0; i < 10; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      objs.push(S('ap' + i, 1 + c * 2.4, -1.4 + r * 2.2, '', undefined, { look: 'desk', crewAt: [0, -0.75], dim: i >= n, status: false, crew: i >= n ? 0 : 1 }));
    }
    objs.push(BD('apn', 5.8, 2.9, 0, `${n * 50} {c10_clerks}`, tone || 'accent', true));
    return objs;
  }

  PL.lesson('c10-kaizen', {
    part: 'ch10', order: 130,
    title: 'Continuous improvement (kaizen)',
    floor: LINE_FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: line({ subs: ['std', 'std', 'std', 'std'], buf: [6, 6, 6] }).concat([BD('st', 5.1, 3.3, 0, 'standardize → statistical control', 'accent', true)]),
        text: {
          label: 'First stabilize',
          body: [
            'The book\'s improvement path: stabilize in the short run → improve gradually → occasionally revamp.',
            '<b>Stabilize</b>: (1) define the process by <em>standardizing</em> its activities; (2) bring it under <em>statistical control</em> (SPC, chapter 9) with fast feedback on abnormal variation. Only then do performance numbers mean something and serve as a baseline.',
          ],
        },
      },
      {
        kind: 'concept', dur: 16,
        objs: (t) => {
          const k = Math.min(3, Math.floor(t * 4));      // round of lowering
          const lvl = 6 - k;
          const prob = t * 4 - k < 0.5;
          return line({ buf: [lvl, lvl, lvl], st: [{}, prob && k > 0 ? { status: 'alert', tone: 'red' } : { tone: k > 0 ? 'green' : undefined }, {}, {}], subs: ['', '', '', ''] })
            .concat([BD('st', 5.1, 3.3, 0, k === 0 ? '6 kanbans per buffer' : prob ? `remove 1 card → ${lvl}: problem shows` : `fixed → ready for ${lvl - 1}`, prob && k > 0 ? 'red' : 'green', true)]);
        },
        text: {
          label: 'Kaizen: management by sight and stress',
          body: [
            '<strong>Kaizen</strong> ("a good change"): continuous, incremental improvement by everyone involved (Imai 1986).',
            '<b>Management by sight</b>: make problems visible — constantly <em>remove</em> cushions like inventory instead of adding them. <b>Management by stress</b>: keep the system slightly stretched. Play: take one kanban out of each buffer, a problem shows (red), the team fixes it (green), then the next card goes.',
            'Toyota uses andon pulls the same way — supervisors are motivated to remove repeat causes — and tracks the number of rope pulls per shift.',
          ],
          note: { title: 'Management by objective', text: 'The alternative driver: set quarterly or yearly targets based on the market and competitors, and raise them once reached. The improvement levers are the same; only the trigger differs.' },
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: (t) => line({ buf: [6 - 6 * seg(t, 0, 0.3), 6 - 6 * seg(t, 0, 0.3), 6 - 6 * seg(t, 0, 0.3)], st: t > 0.35 ? [{ status: 'idle' }, { status: 'alert', tone: 'red' }, { status: 'idle', idle: 1 }, { status: 'idle', idle: 1 }] : undefined, outOn: t <= 0.35, subs: ['', '', '', ''] })
          .concat([BD('st', 5.1, 3.3, 0, 'target "zero inventory by Friday"', 'red', true)]),
        text: {
          label: 'Gradually, or the boat hits a rock',
          body: [
            'Lean fails when firms set arbitrary inventory-reduction targets without improving the process. Pull all the cards at once and every hidden problem stops the line at the same time.',
            'Inventory reduction is only the <em>means</em> to expose problems. Process improvement is the goal.',
          ],
        },
      },
      {
        kind: 'example', dur: 10,
        objs: (t) => apDesks(t < 0.3 ? 10 : t < 0.6 ? 8 : Math.round(8 - 5.5 * seg(t, 0.6, 0.9)), t < 0.6 ? 'accent' : 'green').concat([BD('lab', 5.8, -3.4, 1.8, t < 0.3 ? '{c10_ap}: > 500' : t < 0.6 ? 'hoped: −20%' : 'invoices eliminated: −75%', 'soft', true)]),
        text: {
          label: 'Reengineering: Ford accounts payable',
          body: [
            '<strong>Business process reengineering</strong> (Hammer & Champy 1993): "fundamental rethinking and radical redesign of business processes to achieve dramatic improvements" in cost, quality, service and speed — <b>10-fold, not 10 percent</b>. A new river without rocks instead of removing rocks one by one.',
            'Ford, early 1980s: accounts payable employed <b>more than 500 people</b> in North America. Management hoped to cut <b>20%</b> by improving the existing process. Instead Ford eliminated invoices altogether and paid on receipt of the goods → <b>75% fewer people</b>.',
          ],
          note: { title: 'Not just downsizing', text: 'Reengineering can also bring dramatic gains in time, quality and flexibility. Its trigger is usually external (a big change in customer needs or technology); kaizen\'s triggers are internal.' },
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: (t) => (t < 0.5 ? apDesks(8, 'accent').concat([BD('fm', 5.8, -3.4, 1.8, '500 × (1 − 0.20) = 400', 'accent', true)]) : apDesks(2.5, 'green').concat([BD('fm', 5.8, -3.4, 1.8, '500 × (1 − 0.75) = 125', 'green', true)])),
        text: {
          label: 'Remaining = before × (1 − cut)',
          body: [
            '<span class="f">people after = people before × (1 − reduction)</span>',
            'Each desk on the scene stands for 50 clerks (taking "more than 500" as 500):',
            '<span class="f">improvement: 500 × (1 − 0.20) = 400 &nbsp;&nbsp; reengineering: 500 × (1 − 0.75) = 125</span>',
            'Incremental improvement and reengineering are complements: a reengineered process still needs kaizen afterwards, and kaizen fills the long periods between rare redesigns.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: line({ subs: ['', '', '', ''] }).concat([SG('bm1', 0, -1.8, 2.6, 'Southwest ← NASCAR pit stops'), SG('bm2', 6.8, -1.8, 2.6, 'Xerox ← L.L. Bean'), BD('bm3', 5.1, 3.3, 0, 'Toyota pull ← U.S. supermarkets', 'accent', true)]),
        text: {
          label: 'Benchmarking',
          body: [
            '<strong>Benchmarking</strong> (Camp 1995): continually searching for the best methods, practices and processes, and adopting or adapting their good features to become "the best of the best". Compare products (price, quality, response time), key processes (cost, flow time, inventory turns) and support processes (warehousing, billing, shipping).',
            'Look beyond your industry: Toyota\'s pull system came from U.S. supermarkets; <b>Xerox benchmarked L.L. Bean</b> for logistics; <b>Southwest Airlines studied NASCAR pit stops</b> for gate turnarounds; manufacturers took bar codes from supermarkets.',
            'The key is to understand the concept and adapt it, not to copy. And every improvement is organizational change: people must be dissatisfied enough to seek it and secure enough to take the risk.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 275, tol: 0.5 },
        objs: () => apDesks(10).concat([BD('fm', 5.8, -3.4, 1.8, '400 − 125 = ?', 'accent', true)]),
        text: {
          label: 'Task: improvement vs reengineering',
          body: [
            'Take Ford\'s accounts payable as exactly 500 clerks. Option 1: improve the current process and cut 20%. Option 2: reengineer and cut 75%.',
            '<strong>How many more clerks would Ford employ under option 1 than under option 2?</strong>',
          ],
          unit: 'clerks',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => apDesks(Math.round(8 - 5.5 * seg(t, 0.2, 0.8)), 'green').concat([BD('fm', 5.8, -3.4, 1.8, '400 − 125 = 275', 'accent', true)]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">option 1: 500 × 0.80 = 400; &nbsp; option 2: 500 × 0.25 = 125; &nbsp; 400 − 125 = 275</span>',
            'The difference is not effort but approach: option 1 speeds up matching invoices; option 2 asks why invoices exist at all.',
          ],
        },
      },
    ],
  });
})();
