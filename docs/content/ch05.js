/* Chapter 5 — Flow rate & capacity. */
(function () {
  'use strict';
  const PL = window.PL;
  const F = (n, d) => PL.F(n, d);

  PL.words({
    c5_mailroom: 'Mailroom', c5_dataEntry: 'Data entry', c5_processors: 'Claim processors', c5_supervisors: 'Supervisors',
    c5_claims: 'claims', c5_claim: 'claim', c5_cap: 'capacity', c5_processCap: 'Process capacity', c5_target: 'target', c5_bottleneck: 'bottleneck',
    c5_agent: 'Insurance agent', c5_agents: 'Insurance agents', c5_done: 'done', c5_bakers: 'Bakers', c5_mix: 'Mix', c5_knead: 'Knead', c5_shape: 'Shape', c5_onePool: 'one pool', c5_threePools: 'three pools',
    c5_busy: 'busy', c5_idle: 'idle', c5_day: 'day', c5_phys: 'physician', c5_hosp: 'hospital', c5_gov: 'government',
    c5_mailMinutes: 'Mailroom minutes', c5_perMin: '/min',
    c5_or: 'Operating room', c5_surgery: 'surgery', c5_cleaning: 'cleaning', c5_waste: 'waste', c5_patients: 'patients',
    c5_factory: 'Factory', c5_contribution: 'Contribution', c5_fixed: 'Fixed costs', c5_profit: 'Profit', c5_units: 'units',
    c5_demand: 'demand', c5_oven: 'Oven', c5_loaves: 'loaves', c5_setup: 'setup', c5_run: 'run', c5_lot: 'lot', c5_press: 'Press',
    c5_buffer: 'buffer', c5_starved: 'starved', c5_blocked: 'blocked',
  });

  /* ================================================================== *
   *  NewLife Finance claims office (Ex 5.1–5.4)
   * ================================================================== */
  const NL = {
    mail: { x0: -7.6, cols: 1, n: 1, T: 1, label: '{c5_mailroom}' },
    entry: { x0: -5.3, cols: 4, n: 8, T: 5, label: '{c5_dataEntry}' },
    proc: { x0: -1.0, cols: 4, n: 12, T: 8, label: '{c5_processors}' },
    sup: { x0: 3.4, cols: 3, n: 5, T: 2.5, label: '{c5_supervisors}' },
  };
  const POOLS = ['mail', 'entry', 'proc', 'sup'];
  const DX = 0.8, DY = 0.95, Y0 = -1.1;
  const poolEnd = (k) => NL[k].x0 + (NL[k].cols - 1) * DX + 0.5;
  const capH = (k, n, T) => ((n == null ? NL[k].n : n) / (T == null ? NL[k].T : T)) * 60;

  /* one pool of desks; n units, idle of them idle */
  function pool(k, o) {
    const P = NL[k];
    const n = o.n && o.n[k] != null ? o.n[k] : P.n;
    const cols = n > 12 ? 4 : P.cols;
    const rows = Math.max(1, Math.ceil(n / cols));
    const idle = o.idle ? o.idle[k] || 0 : 0;
    const list = [{ type: 'zone', id: 'z' + k, x: P.x0 - 0.5, y: Y0 - 0.75, w: (cols - 1) * DX + 1, d: rows * DY + 0.35, style: o.zone ? o.zone(k) : undefined }];
    for (let i = 0; i < Math.max(n, P.n + 2); i++) {
      if (i >= n) continue;
      const r = Math.floor(i / cols), c = i % cols;
      const x = P.x0 + c * DX, y = Y0 + r * DY;
      list.push({ type: 'machine', id: `d${k}${i}`, look: 'desk', x, y, w: 0.62, d: 0.4 });
      list.push({ type: 'person', id: `p${k}${i}`, x, y: y - 0.42, mat: i >= n - idle ? 'm-white' : (o.mat ? o.mat(k) : 'm-blue'), idle: i >= n - idle });
    }
    const sub = o.sub ? o.sub(k, n) : `${n} × ${F(P.T, 1)} {min}`;
    list.push({ type: 'sign', id: 's' + k, x: P.x0 + (cols - 1) * DX / 2, y: Y0 - 0.6, z: 1.75, text: P.label, sub, tone: o.tone ? o.tone(k) : undefined });
    return list;
  }
  function newlife(o) {
    o = o || {};
    const list = [];
    POOLS.forEach((k, i) => {
      list.push(...pool(k, o));
      const x = NL[k].x0 - 1.45;
      list.push({ type: 'pile', id: 'q' + k, unit: 'doc', x, y: -0.2, cols: 2, rows: 2, n: o.q ? o.q[k] || 0 : 1, max: 40, mat: o.docMat, count: o.qCount && o.q && o.q[k] ? (n) => `${Math.round(n)}` : null, tone: 'red' });
      const from = i === 0 ? -10.3 : poolEnd(POOLS[i - 1]);
      const gap = o.gap ? o.gap(k) : 0.7;
      list.push({ type: 'flow', id: 'f' + k, unit: 'doc', mat: o.docMat, path: [[from, 2.15, 0.05], [x + 0.2, 2.15, 0.05], [x + 0.2, 0.7, 0.05]], gap, speed: 0.7 });
      if (o.mix) list.push({ type: 'flow', id: 'g' + k, unit: 'doc', mat: 'm-blue', path: [[from, 2.15, 0.05], [x + 0.2, 2.15, 0.05], [x + 0.2, 0.7, 0.05]], gap: gap * 1.5, speed: 0.7 });
    });
    list.push({ type: 'flow', id: 'fout', unit: 'doc', mat: 'm-green', path: [[poolEnd('sup'), 2.15, 0.05], [7, 2.15, 0.05]], gap: o.outGap || 0.7, speed: 0.7 });
    return list.concat(o.extra || []);
  }
  const B = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const capBadge = (text, tone) => B('pcap', -1.5, 3.3, 0.1, text, tone || 'red', true);
  const NL_FLOOR = [-10.6, -2.4, 18, 6];

  /* ---------- 1. Resources, pools and unit load ---------- */
  function agents(o) {
    o = o || {};
    const n = o.n || 1;
    const list = [{ type: 'zone', id: 'agZone', x: -1.6, y: -1.8, w: 3.4, d: 3.6, label: n > 1 ? '{c5_agents}' : '{c5_agent}', style: 'fill' }];
    for (let i = 0; i < 3; i++) {
      if (i >= n) continue;
      const y = -0.9 + i * 1.2 - (n - 1) * 0.6 + 0.6;
      list.push({ type: 'machine', id: 'ag' + i, look: 'desk', x: 0, y, crew: 1, crewAt: [0, -0.7], status: 'run', sub: null });
    }
    list.push({ type: 'pile', id: 'agIn', unit: 'doc', x: -3.6, y: -0.3, cols: 2, rows: 2, n: 8, max: 12 });
    list.push({ type: 'flow', id: 'agF', unit: 'doc', path: [[-5.2, 1.4, 0.05], [-1.8, 1.4, 0.05]], gap: 0.9, speed: 0.5 });
    list.push({ type: 'pile', id: 'agOut', unit: 'doc', mat: 'm-green', x: 3, y: -0.6, cols: 4, rows: 3, n: o.done || 0, max: 36, count: o.doneCount });
    return list.concat(o.extra || []);
  }
  function bakery(pooled) {
    const st = [[-2.4, 0, '{c5_mix}'], [0, 0, '{c5_knead}'], [2.4, 0, '{c5_shape}']];
    const list = [];
    if (pooled) list.push({ type: 'zone', id: 'bkAll', x: -3.4, y: -1.2, w: 6.8, d: 2.6, label: '{c5_onePool}: 3 {c5_bakers}', style: 'green' });
    st.forEach((s, i) => {
      if (!pooled) list.push({ type: 'zone', id: 'bkZ' + i, x: s[0] - 1, y: -1.2, w: 2, d: 2.6, style: 'blue' });
      list.push({ type: 'machine', id: 'bk' + i, look: 'station', x: s[0], y: s[1], label: s[2], crew: 1, crewAt: [0, -0.85], status: 'run' });
    });
    if (!pooled) list.push(B('bkLab', 0, 2.1, 0.1, '{c5_threePools}', 'blue', true));
    return list;
  }

  PL.lesson('c5-pools', {
    part: 'ch5', order: 10,
    title: 'Resources, resource pools, unit load',
    floor: [-5.6, -2.4, 11.2, 4.8],
    steps: [
      {
        kind: 'concept',
        objs: agents({ n: 2 }),
        text: {
          label: 'Who does the work?',
          body: [
            'Every activity is done by <strong>resources</strong>: people (labour) and equipment (capital). Capacity — how many units a process can push through per hour — depends on how many resources it has and how well they are used.',
            'A <strong>resource unit</strong> is one agent, one oven, one scanner. A <strong>resource pool</strong> is a group of interchangeable units that can do the same activities — here, two insurance agents who both file claims.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: false,
        objs: (t) => agents({ n: 1, done: Math.floor(60 * t / 12), doneCount: (n) => `${Math.round(n)} {c5_done}`, extra: [B('clk', 0, -2.6, 2.4, `${Math.round(60 * t)} {min} → ${Math.floor(60 * t / 12)} {c5_claims}`, 'accent', true), B('ul', 0, 1.9, 0.1, '12 {min}/{c5_claim}', 'soft')] }),
        text: {
          label: 'Unit load → capacity of one unit',
          body: [
            '<strong>Unit load T</strong> = the average time one resource unit needs per flow unit. The agent needs <strong>12 minutes per claim</strong>.',
            'Play one hour: every 12 minutes a claim lands on the green pile. After 60 minutes there are 5.',
            '<span class="f">Capacity of one unit = 1 / T = 1/12 claim per min = 60/12 = 5 claims/h</span>',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => agents({ n: 2, done: 2 * Math.floor(60 * t / 12), doneCount: (n) => `${Math.round(n)} {c5_done}`, extra: [B('clk', 0, -2.6, 2.4, `${Math.round(60 * t)} {min} → ${2 * Math.floor(60 * t / 12)} {c5_claims}`, 'accent', true), B('ul', 0, 1.9, 0.1, 'c / T = 2 / 12 {min}', 'soft')] }),
        text: {
          label: 'A pool: c units side by side',
          body: [
            'With <strong>c = 2</strong> agents each one drops a claim every 12 minutes, so the green pile grows twice as fast:',
            '<span class="f">Effective capacity of a pool = c / T = 2 / 12 per min = 10 claims/h</span>',
            'This is equation 5.1, the workhorse of the chapter. "Effective" because T is the time per unit <em>as the resource is actually used</em>, breaks and hiccups included.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bakery(true),
        text: {
          label: 'One pool or three?',
          body: [
            'A bakery has three bakers and three activities: mix, knead, shape.',
            '<ul><li>If every baker can do every activity, the three form <b>one pool of 3 units</b> (green).</li><li>If each one is a specialist, they are <b>three pools of 1 unit</b>.</li></ul>',
            'Merging separate pools into one flexible pool is called <strong>resource pooling</strong>. It changes capacity and also waiting times (chapter 8).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bakery(false),
        text: {
          label: 'Watch-outs',
          body: [
            '<ul><li><b>T is an average</b> over all kinds of work the unit does. If simple and complex claims are mixed, T changes when the mix changes (lesson "Product mix").</li><li>If units in a pool are not identical (a fast and a slow agent), add their capacities one by one: 1/T₁ + 1/T₂.</li><li>One activity may need several resources at once (a baker AND an oven), and one resource may serve several activities (a baker who mixes and shapes).</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 12, tol: 0.1 },
        objs: agents({ n: 3, extra: [B('ul', 0, 1.9, 0.1, '15 {min}/{c5_claim}', 'soft')] }),
        text: {
          label: 'Task: three agents',
          body: [
            'A pool of <strong>3 agents</strong>, each needs <strong>15 minutes</strong> per claim.',
            '<strong>What is the effective capacity of the pool, in claims per hour?</strong>',
          ],
          unit: 'claims/h',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => agents({ n: 3, done: 3 * Math.floor(60 * t / 15), doneCount: (n) => `${Math.round(n)} {c5_done}`, extra: [B('clk', 0, -2.6, 2.4, `${Math.round(60 * t)} {min} → ${3 * Math.floor(60 * t / 15)} {c5_claims}`, 'accent', true), B('ul', 0, 1.9, 0.1, '3 / 15 × 60 = 12/{h}', 'green')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">c / T = 3 / 15 claims per min = 0.2/min = 12 claims/h</span>',
            'Each agent does 60/15 = 4 per hour; three of them do 12.',
          ],
        },
      },
    ],
  });

  /* ---------- 2. Effective capacity & bottleneck (Ex 5.1) ---------- */
  const capSub = (k, n) => `${n}/${F(NL[k].T, 1)} × 60 = ${F(capH(k, n), 0)}/{h}`;
  PL.lesson('c5-bottleneck', {
    part: 'ch5', order: 20,
    title: 'Effective capacity & the bottleneck: NewLife',
    floor: NL_FLOOR,
    steps: [
      {
        kind: 'example',
        objs: newlife(),
        text: {
          label: 'NewLife Finance: physician claims',
          body: [
            'NewLife processes medical claims for health insurers. A physician claim goes through five steps done by four pools:',
            '<ul><li><b>Mailroom</b> (1 clerk): opens and date-stamps — 1 min per claim.</li><li><b>Data entry</b> (8 clerks): checks and types it in — 5 min.</li><li><b>Claim processors</b> (12): initial processing (step 3) and, after the supervisor, completion (step 5) — 8 min in total.</li><li><b>Supervisors</b> (5): inspect — 2.5 min.</li></ul>',
            'Each sign shows c × T for its pool.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: newlife({ sub: capSub, gap: (k) => 0.7 }),
        text: {
          label: 'Capacity of every pool: c / T',
          body: [
            '<span class="f">Mailroom: 1 / 1 × 60 = 60 claims/h</span>',
            '<span class="f">Data entry: 8 / 5 × 60 = 96 claims/h</span>',
            '<span class="f">Processors: 12 / 8 × 60 = 90 claims/h</span>',
            '<span class="f">Supervisors: 5 / 2.5 × 60 = 120 claims/h</span>',
            'Twelve processors look like a lot of people, but each claim needs 8 minutes of them.',
          ],
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => newlife({ sub: capSub, tone: (k) => (k === 'mail' ? 'red' : undefined), zone: (k) => (k === 'mail' ? 'red' : undefined), q: { mail: 20 * t }, qCount: true, gap: (k) => (k === 'mail' ? 0.5 : 0.75), outGap: 0.75, extra: [capBadge('{c5_processCap} = min(60, 96, 90, 120) = 60/{h}'), B('inR', -9.6, 2.15, 1.2, '80/{h} →', 'blue')] }),
        text: {
          label: 'The process is as fast as its slowest pool',
          body: [
            'Every claim must pass all four pools. So no more than 60 per hour can leave, however fast the others are:',
            '<span class="f">Process capacity = min(60, 96, 90, 120) = 60 claims/h</span>',
            'The mailroom is the <strong>bottleneck</strong>. Play: claims arrive at 80/h, the clerk passes 60/h, and a pile grows in front of the mailroom at 20 per hour. Everybody downstream gets only 60/h.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: newlife({ n: { mail: 2 }, sub: capSub, tone: (k) => (k === 'proc' ? 'red' : (k === 'mail' ? 'green' : undefined)), zone: (k) => (k === 'proc' ? 'red' : undefined), extra: [capBadge('min(120, 96, 90, 120) = 90/{h}')] }),
        text: {
          label: 'Target 80 per hour: hire a clerk?',
          body: [
            'Management wants 80 claims/h. The mailroom needs 80/60 = 1⅓ clerks. Part-timers are not available, so NewLife hires a second full clerk: the mailroom can now do 120/h.',
            'But the process does <strong>not</strong> jump to 120. The bottleneck <strong>shifts</strong> to the processors:',
            '<span class="f">min(120, 96, 90, 120) = 90 claims/h</span>',
            '90 ≥ 80, so the target is met — but the next 10% of growth hits the processors, not the mailroom.',
          ],
          note: { title: 'Watch-out', text: 'Process capacity is the minimum, never the sum or the average of the pools. Adding people anywhere except the bottleneck adds nothing.' },
        },
      },
      {
        kind: 'task', task: { answer: 96, tol: 0.5 },
        objs: newlife({ n: { mail: 2, proc: 14 }, sub: (k, n) => `${n} × ${F(NL[k].T, 1)} {min}`, tone: (k) => (k === 'mail' || k === 'proc' ? 'green' : undefined), extra: [capBadge('{c5_processCap} = ?', 'accent')] }),
        text: {
          label: 'Task: aiming for 100 per hour',
          body: [
            'Now NewLife wants 100 claims/h. It already has 2 mailroom clerks and hires 2 more processors (14 in total). Data entry (8) and supervisors (5) are unchanged.',
            '<strong>What is the process capacity, in claims per hour?</strong>',
          ],
          unit: 'claims/h',
        },
      },
      {
        kind: 'solution', dur: 10,
        objs: (t) => newlife({ n: { mail: 2, proc: 14 }, sub: capSub, q: { entry: 10 * t }, qCount: true, tone: (k) => (k === 'entry' ? 'red' : undefined), zone: (k) => (k === 'entry' ? 'red' : undefined), extra: [capBadge('min(120, 96, 105, 120) = 96/{h}')] }),
        text: {
          label: 'Solution: data entry is next',
          body: [
            '<span class="f">Mailroom 2/1 × 60 = 120 · Data entry 8/5 × 60 = 96 · Processors 14/8 × 60 = 105 · Supervisors 120</span>',
            '<span class="f">Process capacity = 96 claims/h</span>',
            'The bottleneck moved again, now to data entry: a pile forms there. To reach 100 NewLife also needs a 9th data-entry clerk (9/5 × 60 = 108).',
          ],
        },
      },
    ],
  });

  /* ---------- 3. Capacity utilization (Ex 5.2) ---------- */
  const DAYCAP = { mail: 480, entry: 768, proc: 720, sup: 960 };
  const UTIL = { mail: '83%', entry: '52%', proc: '56%', sup: '42%' };
  const IDLE = { mail: 0, entry: 4, proc: 5, sup: 3 };
  PL.lesson('c5-utilization', {
    part: 'ch5', order: 30,
    title: 'Capacity utilization: busy and idle desks',
    floor: NL_FLOOR,
    steps: [
      {
        kind: 'example',
        objs: newlife({ idle: IDLE, sub: (k) => `${DAYCAP[k]}/{c5_day}`, gap: () => 0.85, outGap: 0.85, extra: [capBadge('R = 400 {c5_claims}/{c5_day}', 'blue')] }),
        text: {
          label: 'A normal month at NewLife',
          body: [
            'Over one month NewLife actually processed <strong>400 claims per day</strong> (throughput R). A day has 8 hours = 480 minutes, so the daily capacities are:',
            '<span class="f">Mailroom 1.0 × 480 = 480 · Data entry 1.6 × 480 = 768 · Processors 1.5 × 480 = 720 · Supervisors 2.0 × 480 = 960</span>',
            'Look at the desks: white people with "z z" have nothing to do part of the day.',
          ],
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const m = Math.round(480 * t), done = Math.round(400 * t);
          return newlife({ idle: IDLE, tone: (k) => (k === 'mail' ? 'accent' : undefined), sub: (k) => (k === 'mail' ? `{c5_busy} ${done} / ${m} {min}` : `${DAYCAP[k]}/{c5_day}`), gap: () => 0.85, extra: [capBadge(`u = ${done} / 480 → ${t > 0.98 ? '83%' : '…'}`, 'accent'), B('clk', -7.6, -2.6, 3.0, `${Math.floor(8 + m / 60)}:${String(m % 60).padStart(2, '0')}`, 'soft', true)] });
        },
        text: {
          label: 'Utilization = throughput / capacity',
          body: [
            'Follow the mailroom clerk through one 480-minute day. He needs 1 minute per claim and there are 400 claims, so he is busy 400 minutes and idle 80.',
            '<span class="f">u = R / capacity = 400 / 480 = 83%</span>',
            'Utilization tells how much of the capacity you paid for is actually turned into output.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: newlife({ idle: IDLE, sub: (k) => `400 / ${DAYCAP[k]} = ${UTIL[k]}`, tone: (k) => (k === 'mail' ? 'red' : undefined), gap: () => 0.85, extra: [capBadge('{c5_processCap} {c5_busy}: 83%', 'red')] }),
        text: {
          label: 'All four pools',
          body: [
            '<span class="f">Mailroom 400/480 = 83% · Data entry 400/768 = 52% · Processors 400/720 = 56% · Supervisors 400/960 = 42%</span>',
            'The idle people on the scene match: about 4 of 8 data-entry clerks, 5 of 12 processors, 3 of 5 supervisors are idle on average.',
            'The <strong>bottleneck is always the most utilized pool</strong>: if throughput grows, it is the first to hit 100%. The utilization of the whole process is the bottleneck\'s: 83%.',
          ],
          note: { title: 'Book typo', text: 'Table 5.2 prints the supervisor line as 480/960; it should be 400/960 = 42%.' },
        },
      },
      {
        kind: 'edge',
        objs: newlife({ idle: { mail: 0, entry: 6, proc: 8, sup: 4 }, q: { mail: 0 }, gap: () => 1.3, outGap: 1.3, sub: (k) => `${DAYCAP[k]}/{c5_day}`, extra: [capBadge('R = 250 < 480: {c5_demand}!', 'blue')] }),
        text: {
          label: 'Why throughput is below capacity',
          body: [
            'Throughput R can be lower than capacity because of the outside world, not the office:',
            '<ul><li><b>Low demand</b> — not enough claims arrive (external bottleneck in the output market).</li><li><b>Low supply</b> — inputs are missing (external bottleneck in the input market).</li></ul>',
            'Then even the internal bottleneck has idle time. More people would not raise output; more claims would.',
            'Watch-out: 100% utilization is not a goal. A pool at 100% has no room for bad days, and queues explode (chapter 8).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 62.5, tol: 0.3 },
        objs: newlife({ idle: IDLE, sub: (k) => `${DAYCAP[k]}/{c5_day}`, tone: (k) => (k === 'proc' ? 'accent' : undefined), extra: [capBadge('R = 450 {c5_claims}/{c5_day}', 'blue')] }),
        text: {
          label: 'Task: a busier month',
          body: [
            'Next month throughput rises to <strong>450 claims per day</strong>. Resources are unchanged.',
            '<strong>What is the utilization of the claim processors (in %)?</strong>',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: newlife({ idle: { mail: 0, entry: 3, proc: 4, sup: 3 }, sub: (k) => `450 / ${DAYCAP[k]} = ${({ mail: '94%', entry: '59%', proc: '62.5%', sup: '47%' })[k]}`, tone: (k) => (k === 'proc' ? 'accent' : (k === 'mail' ? 'red' : undefined)), extra: [capBadge('450 / 720 = 62.5%', 'accent')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">u(processors) = 450 / 720 = 62.5%</span>',
            'The mailroom is now at 450/480 = 94% — very close to its limit. That is where the next problem will show up.',
          ],
        },
      },
    ],
  });

  /* ---------- 4. Product mix & effective capacity (Ex 5.3, 5.4) ---------- */
  const TH = { mail: 1.5, entry: 6, proc: 8, sup: 4 };
  const TM = { mail: 1.2, entry: 5.4, proc: 8, sup: 3.1 };
  PL.lesson('c5-mix', {
    part: 'ch5', order: 40,
    title: 'Product mix changes capacity',
    floor: NL_FLOOR,
    steps: [
      {
        kind: 'example',
        objs: newlife({ docMat: 'm-blue', sub: (k, n) => `${n}/${F(TH[k], 1)} × 60 = ${F(n / TH[k] * 60, 0)}/{h}`, tone: (k) => (k === 'mail' ? 'red' : undefined), extra: [capBadge('{c5_hosp}: min(40, 80, 90, 75) = 40/{h}')] }),
        text: {
          label: 'Hospital claims take longer',
          body: [
            'NewLife also handles claims sent by hospitals (blue). Same four pools, different unit loads (min per claim):',
            '<span class="f">Mailroom 1.5 · Data entry 6 · Processors 8 · Supervisors 4</span>',
            'Capacities for hospital claims only: mailroom 1/1.5 × 60 = <strong>40</strong>, data entry 80, processors 90, supervisors 75 per hour.',
            'The same office can do 60 physician claims per hour but only <strong>40 hospital claims</strong>.',
          ],
          note: { title: 'Business point', text: 'Sales usually decides the product mix. Since the mix changes capacity, operations must be in that conversation.' },
        },
      },
      {
        kind: 'formula',
        objs: newlife({ mix: true, gap: () => 0.6, sub: (k) => `0.6×${F(NL[k].T, 1)} + 0.4×${F(TH[k], 1)} = ${F(TM[k], 2)}`, tone: (k) => (k === 'mail' ? 'accent' : undefined) }),
        text: {
          label: 'The "mix claim": average the unit loads',
          body: [
            'Today the mix is <strong>60% physician</strong> (white) and <strong>40% hospital</strong> (blue). Treat an average claim of this mix as one artificial flow unit. Its unit load is the weighted average of the unit loads:',
            '<span class="f">Mailroom 0.6 × 1 + 0.4 × 1.5 = 1.2 min</span>',
            '<span class="f">Data entry 0.6 × 5 + 0.4 × 6 = 5.4 · Processors 8 · Supervisors 0.6 × 2.5 + 0.4 × 4 = 3.1</span>',
            'Each sign shows that average for its pool. Out of 10 claims, the clerk spends 6 × 1 + 4 × 1.5 = 12 minutes: 1.2 per claim.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: newlife({ mix: true, gap: () => 0.6, sub: (k, n) => `${n}/${F(TM[k], 1)} × 60 = ${F(n / TM[k] * 60, 1)}/{h}`, tone: (k) => (k === 'mail' ? 'red' : undefined), zone: (k) => (k === 'mail' ? 'red' : undefined), extra: [capBadge('{c5_processCap} = 50/{h}')] }),
        text: {
          label: 'Capacity of the mix: 50 per hour',
          body: [
            '<span class="f">Mailroom 1 / 1.2 × 60 = 50 · Data entry 8 / 5.4 × 60 = 88.9 · Processors 90 · Supervisors 5 / 3.1 × 60 = 96.8</span>',
            '<span class="f">Process capacity = 50 claims/h (0.83 per minute), bottleneck: mailroom</span>',
          ],
        },
      },
      {
        kind: 'edge',
        objs: newlife({ mix: true, gap: () => 0.6, sub: (k) => ({ mail: '50 ≠ 52', entry: '88.9', proc: '90', sup: '96.8' })[k], tone: (k) => (k === 'mail' ? 'red' : undefined), extra: [capBadge('0.6 × 60 + 0.4 × 40 = 52  ✗', 'red')] }),
        text: {
          label: 'Do not average the capacities',
          body: [
            'Tempting shortcut: 0.6 × 60 + 0.4 × 40 = 52 per hour. <strong>Wrong.</strong> Capacity is 1 / unit load; you must average the <em>times</em>, then invert. Averaging the rates overstates capacity.',
            'The mix capacity (50) lies between 40 and 60, but not where the shortcut puts it.',
            'Second watch-out: at NewLife the mailroom is the bottleneck for every mix, but in general a different mix can <strong>move the bottleneck</strong> to another pool.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 48, tol: 0.3 },
        objs: newlife({ mix: true, gap: () => 0.6, sub: (k) => `${F(NL[k].T, 1)} | ${F(TH[k], 1)} {min}`, extra: [capBadge('50% + 50% → ?', 'accent')] }),
        text: {
          label: 'Task: a 50/50 mix',
          body: [
            'Suppose the mix becomes <strong>50% physician and 50% hospital</strong>. Pools as before (1, 8, 12, 5). Unit loads physician | hospital are on the signs.',
            '<strong>What is the process capacity, in claims per hour?</strong>',
          ],
          unit: 'claims/h',
        },
      },
      {
        kind: 'solution',
        objs: newlife({ mix: true, gap: () => 0.6, sub: (k, n) => { const T = (NL[k].T + TH[k]) / 2; return `${F(T, 2)} {min} → ${F(n / T * 60, 1)}/{h}`; }, tone: (k) => (k === 'mail' ? 'red' : undefined), extra: [capBadge('min(48, 87.3, 90, 92.3) = 48/{h}')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Mailroom (1 + 1.5)/2 = 1.25 min → 60/1.25 = 48/h</span>',
            '<span class="f">Data entry 5.5 → 87.3 · Processors 8 → 90 · Supervisors 3.25 → 92.3</span>',
            'Process capacity = <strong>48 claims/h</strong>, still limited by the mailroom.',
          ],
        },
      },
    ],
  });

  /* ---------- 5. Optimizing profit (Ex 5.5, App 5.2) ---------- */
  function mailMinutes(o) {
    const mats = [];
    (o.fill || []).forEach(([n, m]) => { for (let i = 0; i < n; i++) mats.push(m); });
    const total = mats.length;
    return [
      { type: 'machine', id: 'mmDesk', look: 'desk', x: -3.2, y: 0, label: '{c5_mailroom}', sub: o.sub || '1 × 60 {min}/{h}', crew: 1, crewAt: [0, -0.75], status: 'run', tone: 'red' },
      { type: 'zone', id: 'mmZone', x: -1.6, y: -1.7, w: 6.6, d: 3.6, label: '{c5_mailMinutes}', style: 'fill' },
      { type: 'pile', id: 'mmCards', unit: 'card', x: -1.2, y: -1.4, cols: 12, rows: 5, n: total, mats, max: 60 },
      { type: 'flow', id: 'mmIn', unit: 'doc', path: [[-6.4, 1.2, 0.05], [-4, 1.2, 0.05]], gap: 0.8, speed: 0.5 },
      { type: 'flow', id: 'mmIn2', unit: 'doc', mat: 'm-blue', path: [[-6.4, 1.6, 0.05], [-4, 1.6, 0.05]], gap: 1.2, speed: 0.5 },
      ...(o.coins != null ? [{ type: 'pile', id: 'mmCoins', unit: 'coin', x: 5.8, y: -1.2, cols: 3, rows: 3, n: o.coins, per: 10, max: 40, count: (n) => `$${F(n, 0)}/{h}`, tone: 'green' }] : []),
      ...(o.extra || []),
    ];
  }
  const fillMins = (pm, hm, gm) => [[pm || 0, 'm-white'], [hm || 0, 'm-blue'], [gm || 0, 'm-yellow']];
  PL.lesson('c5-profit', {
    part: 'ch5', order: 50,
    title: 'Profit per bottleneck minute',
    floor: [-7, -2.4, 14.4, 4.8],
    steps: [
      {
        kind: 'concept',
        objs: mailMinutes({ fill: fillMins(60), coins: 300, extra: [B('m1', 1.8, 2.2, 0.1, '60 × $5 = $300/{h}', 'soft', true)] }),
        text: {
          label: 'Higher margin per claim… ',
          body: [
            'Contribution margin = price − variable cost. Physician claim: $5.50 − $0.50 = <strong>$5</strong>. Hospital claim: $6.75 − $0.75 = <strong>$6</strong>.',
            'Hospital claims earn more each, so push them? Look at the bottleneck: the mailroom clerk has <strong>60 minutes per hour</strong> (the 60 cards). Physician claims only (white): 60 claims × $5 = <strong>$300 per hour</strong>.',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: (t) => { const n = Math.round(60 * t); return mailMinutes({ fill: fillMins(0, n), coins: Math.round(n / 1.5) * 6, sub: '1.5 {min}/{c5_claim}', extra: [B('m1', 1.8, 2.2, 0.1, `${Math.round(n / 1.5)} × $6 = $${Math.round(n / 1.5) * 6}/{h}`, 'soft', true)] }); },
        text: {
          label: '…but less money per hour',
          body: [
            'Hospital claims only (blue): each eats 1.5 mailroom minutes. Play: the 60 minutes fill up with only 40 claims.',
            '<span class="f">40 × $6 = $240 per hour < $300</span>',
            'The product with the <strong>higher margin per unit is the less profitable one</strong>, because it uses more of the scarce resource.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: mailMinutes({ fill: fillMins(30, 30), extra: [B('m1', -0.2, -2.4, 2.0, '{c5_phys}: $5 / 1 {min} = $5{c5_perMin}', 'soft', true), B('m2', 3.6, 2.2, 0.1, '{c5_hosp}: $6 / 1.5 {min} = $4{c5_perMin}', 'blue', true)] }),
        text: {
          label: 'Rank by $ per bottleneck minute',
          body: [
            '<span class="f">Contribution per bottleneck minute = margin / minutes on the bottleneck</span>',
            '<span class="f">Physician: $5 / 1 min = $5 per mailroom minute</span>',
            '<span class="f">Hospital: $6 / 1.5 min = $4 per mailroom minute</span>',
            'Every white card earns $5, every blue card $4. Fill the bottleneck\'s minutes with the product that earns most <em>per minute</em>. This is "financial throughput": dollars per hour instead of units per hour.',
          ],
          note: { title: 'Watch-out', text: 'Only the bottleneck\'s minutes matter. Minutes at data entry are not scarce — data entry has idle time anyway.' },
        },
      },
      {
        kind: 'example', dur: 10,
        objs: (t) => { const p = Math.round(PL.keys([0, 0], [0.5, 30], [1, 30])(t)), h = Math.round(PL.keys([0, 0], [0.5, 0], [1, 30])(t)); return mailMinutes({ fill: fillMins(p, h), coins: p * 5 + Math.round(h / 1.5) * 6, extra: [B('m1', 1.8, 2.2, 0.1, `P ${p} · H ${Math.round(h / 1.5)} · G 0`, 'soft', true)] }); },
        text: {
          label: 'With demand limits (Appendix 5.2)',
          body: [
            'Real life adds limits. NewLife can get at most <strong>30 physician, 50 hospital and 40 government claims</strong> per hour. Government claims (yellow) earn $4.50 and need 2 mailroom minutes: $2.25 per minute.',
            'Play — fill the 60 minutes greedily, best $/min first: 30 physician claims use 30 minutes; the remaining 30 minutes ÷ 1.5 = 20 hospital claims; nothing is left for government claims.',
            '<span class="f">30 × $5 + 20 × $6 = $270 per hour</span>',
            'This is exactly the optimum of the book\'s linear program (P = 30, H = 20, G = 0).',
          ],
          note: { title: 'When greedy is not enough', text: 'With several scarce resources or more constraints, the ranking can break down. Then use linear programming (maximise 5P + 6H + 4.5G subject to the minutes of every pool and the demand limits).' },
        },
      },
      {
        kind: 'task', task: { answer: 260, tol: 0.5 },
        objs: mailMinutes({ fill: fillMins(20), extra: [B('m1', 1.8, 2.2, 0.1, 'P ≤ 20 · H ≤ 50 · G ≤ 40', 'accent', true)] }),
        text: {
          label: 'Task: fewer physician claims',
          body: [
            'Demand for physician claims drops to <strong>20 per hour</strong>. Hospital (≤ 50/h, $6, 1.5 min) and government (≤ 40/h, $4.50, 2 min) are unchanged. The mailroom is still the only bottleneck, 60 min per hour.',
            '<strong>What is the best contribution per hour?</strong>',
          ],
          unit: '$/h',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => { const h = Math.round(40 * t); return mailMinutes({ fill: fillMins(20, h), coins: 100 + Math.round(h / 1.5 * 6), extra: [B('m1', 1.8, 2.2, 0.1, `20 × $5 + ${F(h / 1.5, 1)} × $6`, 'soft', true)] }); },
        text: {
          label: 'Solution',
          body: [
            'Physician first ($5/min): 20 claims use 20 minutes. Then hospital ($4/min): 40 minutes ÷ 1.5 = 26.7 claims (below its limit of 50). No minutes left for government claims.',
            '<span class="f">20 × $5 + 26.7 × $6 = 100 + 160 = $260 per hour</span>',
          ],
        },
      },
    ],
  });

  /* ---------- 6. Theoretical capacity & capacity waste (Ex 5.6) ---------- */
  function orRoom(o) {
    o = o || {};
    const ph = o.phase || 'surg';
    return [
      { type: 'zone', id: 'orZ', x: -2.2, y: -1.8, w: 4.6, d: 3.6, label: '{c5_or}', style: ph === 'clean' ? 'red' : 'green' },
      { type: 'machine', id: 'orTable', look: 'station', x: 0, y: 0, w: 1.8, d: 0.9, mat: 'm-white', label: ph === 'clean' ? '{c5_cleaning}' : '{c5_surgery}', sub: o.sub, tone: ph === 'clean' ? 'red' : 'green', status: ph === 'clean' ? 'wait' : 'run' },
      ...(ph === 'surg' ? [{ type: 'person', id: 'orPat', x: 0, y: 0, z: 0.95, mat: 'm-yellow' }] : []),
      { type: 'person', id: 'orS1', x: -0.5, y: -0.9, hat: 'blue', mat: 'm-green' },
      { type: 'person', id: 'orS2', x: 0.5, y: -0.9, hat: 'blue', mat: 'm-green', idle: ph === 'clean' },
      ...(ph === 'clean' ? [{ type: 'person', id: 'orCl', x: 1.2, y: 0.9, mat: 'm-red', hat: true }] : []),
      { type: 'pile', id: 'orQ', unit: 'person', x: -3, y: 0.3, dir: [-1, 0], gap: 0.5, n: 4, mat: 'm-yellow' },
      { type: 'pile', id: 'orDone', unit: 'person', mat: 'm-yellow', x: 3.4, y: -0.8, dir: [1, 0], gap: 0.45, cols: 4, n: o.done || 0, count: o.done ? (n) => `${Math.round(n)} {c5_patients}` : null, tone: 'green' },
      ...(o.extra || []),
    ];
  }
  /* loop one case: 0..cycle minutes, surgery first `surg` minutes */
  const orCase = (t, cycle, surg, hours) => { const m = t * hours * 60; return { m, phase: (m % cycle) < surg ? 'surg' : 'clean', done: Math.floor(m / cycle) }; };

  PL.lesson('c5-waste', {
    part: 'ch5', order: 60,
    title: 'Theoretical capacity & capacity waste',
    floor: [-5.6, -2.4, 11.2, 4.8],
    steps: [
      {
        kind: 'example', dur: 12,
        objs: (t) => { const c = orCase(t, 30, 20, 2); return orRoom({ phase: c.phase, done: c.done, sub: c.phase === 'surg' ? `${Math.round(c.m % 30)} / 20 {min}` : `${Math.round(c.m % 30 - 20)} / 10 {min}`, extra: [B('clk', 0, -2.6, 2.4, `${Math.round(c.m)} {min} → ${c.done} {c5_patients}`, 'accent', true)] }); },
        text: {
          label: 'A cataract operating room',
          body: [
            'A hospital\'s cataract operating room finishes one case every <strong>30 minutes</strong> on average (unit load). Effective capacity = <strong>2 cases per hour</strong>.',
            'Play two hours. Only part of each half hour is surgery (green). The rest (red) is cleaning, restocking, staff changeover, fixing equipment: about <strong>33%</strong> of the room\'s time.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => { const c = orCase(t, 20, 20, 2); return orRoom({ phase: 'surg', done: c.done, sub: '20 {min}', extra: [B('clk', 0, -2.6, 2.4, `${Math.round(c.m)} {min} → ${c.done} {c5_patients}`, 'green', true)] }); },
        text: {
          label: 'Theoretical capacity: no waste at all',
          body: [
            'Remove all the waste and one case needs only its surgery time:',
            '<span class="f">Theoretical unit load = 30 × (1 − 0.33) ≈ 20 min</span>',
            '<span class="f">Theoretical capacity = 60 / 20 = 3 cases per hour</span>',
            'Play: in two hours a waste-free room would do 6 cases instead of 4. Theoretical capacity is an ideal you rarely reach — its job is to show how much capacity is being wasted.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: orRoom({ phase: 'clean', sub: '1/3 {c5_waste}', extra: [B('f1', 0, -2.6, 2.4, '2 / (1 − 1/3) = 3 /{h}', 'accent', true)] }),
        text: {
          label: 'Theoretical = effective / (1 − waste)',
          body: [
            'The <strong>capacity waste factor</strong> CWF is the share of theoretical capacity that is lost:',
            '<span class="f">Theoretical capacity = effective capacity / (1 − CWF)</span>',
            '<span class="f">= 2 / (1 − 1/3) = 3 cases per hour</span>',
            'Waste sources: breakdowns, maintenance, rejects, rework, set-ups, non-value-adding work. CWF can differ from pool to pool.',
          ],
          note: { title: 'Rounding', text: 'The book uses 33% as shorthand for 1/3. With exactly 0.33 you get 30 × 0.67 = 20.1 min.' },
        },
      },
      {
        kind: 'edge',
        objs: orRoom({ phase: 'surg', extra: [B('t1', -3.4, 2.1, 0.1, '{c5_demand}', 'soft'), B('t2', 0, 2.3, 0.1, '≤ 2/{h}', 'soft', true), B('t3', 3.2, 2.1, 0.1, '≤ 3/{h}', 'green', true)] }),
        text: {
          label: 'Throughput ≤ capacity ≤ theoretical capacity',
          body: [
            '<span class="f">Throughput ≤ Effective capacity ≤ Theoretical capacity</span>',
            '<strong>Theoretical capacity utilization</strong> = throughput / theoretical capacity. If the room does 2 cases per hour: 2 / 3 = 67%. It captures both the internal waste and any lack of demand. For a whole process it is set by the bottleneck.',
            'The gap between the second and third number is the prize for waste reduction; the gap between the first and second is the prize for more demand or supply.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 2, tol: 0.01 },
        objs: orRoom({ phase: 'clean', sub: '40 {min}/case · 25% {c5_waste}', extra: [B('f1', 0, -2.6, 2.4, '? /{h}', 'accent', true)] }),
        text: {
          label: 'Task: a slower room',
          body: [
            'Another operating room finishes one case every <strong>40 minutes</strong>. <strong>25%</strong> of its time is waste.',
            '<strong>What is its theoretical capacity, in cases per hour?</strong>',
          ],
          unit: 'cases/h',
        },
      },
      {
        kind: 'solution',
        objs: orRoom({ phase: 'surg', sub: '40 × 0.75 = 30 {min}', extra: [B('f1', 0, -2.6, 2.4, '1.5 / (1 − 0.25) = 2 /{h}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Effective capacity = 60 / 40 = 1.5 cases/h</span>',
            '<span class="f">Theoretical = 1.5 / (1 − 0.25) = 2 cases/h</span>',
            'Same thing via time: theoretical unit load = 40 × 0.75 = 30 min → 2 per hour.',
          ],
        },
      },
    ],
  });

  /* ---------- 7. Throughput profit multiplier (Ex 5.7) ---------- */
  function money(o) {
    const units = o.units;
    const contrib = 20 * units, profit = contrib - 180000;
    return [
      { type: 'machine', id: 'fac', look: 'building', x: -4.6, y: 0, w: 2.8, d: 2.2, h: 1.3, icon: 'chimney', label: '{c5_factory}', sub: `${F(units)} {c5_units}`, tone: o.tone },
      { type: 'flow', id: 'facOut', unit: 'box', path: [[-3, 1.6, 0], [-1.6, 1.6, 0]], gap: 0.7, speed: 0.5 },
      { type: 'pile', id: 'mC', unit: 'coin', x: -0.6, y: -1.4, cols: 4, rows: 4, n: contrib, per: 4000, max: 80, label: '{c5_contribution}', count: (n) => `20 × ${F(units)} = $${F(n)}` },
      { type: 'pile', id: 'mF', unit: 'coin', mat: 'm-red', x: 2.4, y: -1.4, cols: 4, rows: 4, n: 180000, per: 4000, max: 80, label: '{c5_fixed}', count: () => '$180,000' },
      { type: 'pile', id: 'mP', unit: 'coin', mat: 'm-green', x: 5.4, y: -1.4, cols: 2, rows: 2, n: Math.max(0, profit), per: 4000, max: 40, label: '{c5_profit}', count: (n) => `$${F(n)}`, tone: 'green' },
      ...(o.extra || []),
    ];
  }
  PL.lesson('c5-multiplier', {
    part: 'ch5', order: 70,
    title: 'Throughput profit multiplier',
    floor: [-6.6, -2.6, 14.4, 5.2],
    steps: [
      {
        kind: 'example',
        objs: money({ units: 10000 }),
        text: {
          label: 'July: 10,000 units',
          body: [
            'A plant sells at <strong>$22</strong> per unit; variable cost is <strong>$2</strong> → contribution margin <strong>$20</strong> per unit. Fixed costs (rent, salaries, machines) are <strong>$180,000</strong> per month.',
            'In July it made 10,000 units:',
            '<span class="f">Profit = 20 × 10,000 − 180,000 = $20,000</span>',
            'The coin piles show it: a big contribution pile, almost all of it eaten by the red fixed-cost pile; a small green profit pile is left.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => { const u = Math.round(10000 + 100 * t); return money({ units: u, tone: 'green', extra: [B('pct', 2.4, 2.6, 0.1, `+${F((u - 10000) / 100, 1)}% {c5_units} → +${F((20 * u - 180000 - 20000) / 200, 0)}% {c5_profit}`, 'accent', true)] }); },
        text: {
          label: 'August: +1% output, +10% profit',
          body: [
            'In August the plant squeezes out 1% more: 10,100 units, with the same fixed costs. Play.',
            '<span class="f">Profit = 20 × 10,100 − 180,000 = $22,000</span>',
            'The extra 100 units bring $2,000, and all of it lands in the profit pile, because fixed costs did not move. Profit grew by 10%.',
            '<span class="f">Multiplier = % change in profit / % change in throughput = 10% / 1% = 10</span>',
          ],
        },
      },
      {
        kind: 'formula',
        objs: money({ units: 10000, extra: [B('pu', 2.4, 2.6, 0.1, '$20 / ($20,000 / 10,000) = 20 / 2 = 10', 'accent', true)] }),
        text: {
          label: 'A shortcut: margin / profit per unit',
          body: [
            '<span class="f">Multiplier = contribution margin per unit / profit per unit</span>',
            'Profit per unit = 20,000 / 10,000 = $2. Margin per unit = $20.',
            '<span class="f">Multiplier = 20 / 2 = 10</span>',
            'Each extra unit brings the full $20 margin, while an average unit only earns $2 of profit — a 10× lever.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: money({ units: 9900, tone: 'red' }),
        text: {
          label: 'It cuts both ways',
          body: [
            'Lose 1% (9,900 units) and profit falls to 20 × 9,900 − 180,000 = $18,000: <strong>−10%</strong>.',
            'The thinner the profit per unit compared to the margin, the bigger the multiplier. In businesses with heavy fixed costs (airlines, hospitals, software), a few percent of throughput decides the year.',
            'That is why the rest of the chapter is about raising throughput at the bottleneck.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 4, tol: 0.01 },
        objs: money({ units: 12000 }),
        text: {
          label: 'Task: a better month',
          body: [
            'Same plant ($20 margin, $180,000 fixed), but now it makes <strong>12,000 units</strong> a month.',
            '<strong>What is the throughput profit multiplier now?</strong>',
          ],
        },
      },
      {
        kind: 'solution',
        objs: money({ units: 12000, extra: [B('pu', 2.4, 2.6, 0.1, '$20 / ($60,000 / 12,000) = 20 / 5 = 4', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Profit = 20 × 12,000 − 180,000 = $60,000 → $5 per unit</span>',
            '<span class="f">Multiplier = 20 / 5 = 4</span>',
            'Check: +1% = 120 units → +$2,400 = +4% of $60,000. A healthier profit per unit means less leverage.',
          ],
        },
      },
    ],
  });

  /* ---------- 8. Throughput improvement map & levers ---------- */
  PL.lesson('c5-levers', {
    part: 'ch5', order: 80,
    title: 'Throughput levers: where to push',
    floor: NL_FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: newlife({ idle: { mail: 0, entry: 6, proc: 8, sup: 4 }, gap: () => 1.3, outGap: 1.3, sub: capSub, extra: [capBadge('R = 30/{h} ≪ 60/{h}', 'blue'), B('dem', -9.6, 2.15, 1.2, '{c5_demand}?', 'blue')] }),
        text: {
          label: 'Step 1: is the bottleneck outside?',
          body: [
            '<span class="f">Throughput ≤ capacity ≤ theoretical capacity</span>',
            'Compare them. If throughput is <strong>much lower than capacity</strong>, every pool has idle people: the bottleneck is <strong>external</strong>.',
            '<ul><li>Not enough demand → lower prices, better quality, more sales effort, advertising.</li><li>Not enough supply → more suppliers, a better supply chain.</li></ul>',
            'Hiring inside would not help at all.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10,
        objs: (t) => newlife({ sub: capSub, q: { mail: 18 * t }, qCount: true, gap: (k) => (k === 'mail' ? 0.5 : 0.75), tone: (k) => (k === 'mail' ? 'red' : undefined), extra: [capBadge('R ≈ 60/{h} = {c5_cap}', 'red')] }),
        text: {
          label: 'Step 2: the bottleneck is inside',
          body: [
            'If throughput ≈ capacity, the limit is an internal pool (here: the mailroom, with a growing pile in front). Two ways out:',
            '<ul><li><b>Financial capacity</b>: change the product mix toward more $ per bottleneck minute (lesson 5).</li><li><b>Physical capacity</b>: get more claims per hour through the bottleneck.</li></ul>',
            'For physical capacity, compare effective with theoretical capacity: if they are close, the bottleneck is already efficient → <strong>add resources</strong>. If effective is much lower → <strong>remove waste</strong> first.',
          ],
        },
      },
      {
        kind: 'fix',
        objs: newlife({ n: { mail: 2 }, sub: capSub, tone: (k) => (k === 'mail' ? 'green' : undefined), extra: [capBadge('+1 {c5_mailroom} → 90/{h}', 'green')] }),
        text: {
          label: 'Add resources — always at the bottleneck',
          body: [
            '<ul><li><b>More units</b> (another clerk) — best when they are cheap and quick to add.</li><li><b>Bigger units</b> — an oven for 15 loaves instead of 10 (load batch, lesson 10).</li><li><b>Longer operating time</b> — more hours, overtime, a second shift (scheduled availability).</li><li><b>Subcontract</b> bottleneck work — common, but costs coordination.</li><li><b>Speed up</b> — faster equipment, incentives; often limited.</li></ul>',
            'Always compare the cost with the value of the extra throughput (remember the profit multiplier).',
          ],
        },
      },
      {
        kind: 'fix',
        objs: newlife({ sub: (k) => (k === 'mail' ? '1 → 0.8 {min}' : (k === 'entry' ? '5 → 5.2 {min}' : capSub(k, NL[k].n))), tone: (k) => (k === 'mail' ? 'green' : undefined) }),
        text: {
          label: 'Remove waste at the bottleneck',
          body: [
            '<ul><li>Cut non-value-adding work and rework on the bottleneck (same tools as chapter 4, but aimed at the <em>bottleneck</em>, not the critical path).</li><li>Fewer breakdowns: preventive maintenance outside working hours.</li><li>Less set-up time: fewer or shorter changeovers (trade-off: bigger batches, more inventory).</li><li><b>Move work to non-bottlenecks</b> — they have spare capacity by definition (may need cross-training).</li><li>Stop interference (next step).</li></ul>',
          ],
        },
      },
      {
        kind: 'edge', dur: 10,
        objs: (t) => newlife({ q: { mail: 6, entry: 0 }, qCount: true, idle: { mail: t < 0.5 ? 1 : 0 }, sub: (k) => (k === 'mail' ? (t < 0.5 ? '{c5_starved}!' : '{c5_buffer} ✓') : capSub(k, NL[k].n)), tone: (k) => (k === 'mail' ? (t < 0.5 ? 'red' : 'green') : undefined), extra: [B('bf', -9, -0.2, 1.4, t < 0.5 ? '0' : '{c5_buffer}', t < 0.5 ? 'red' : 'green')] }),
        text: {
          label: 'Never let the bottleneck stand still',
          body: [
            'An hour lost at the bottleneck is an hour lost for the whole process; an hour lost elsewhere is often a mirage.',
            '<ul><li><b>Starvation</b>: the bottleneck has no input (the mail truck is late). Fix: keep a <b>buffer in front of</b> the bottleneck.</li><li><b>Blocking</b>: it has no room to put finished work, or downstream is not ready. Fix: a <b>buffer after</b> the bottleneck.</li></ul>',
            'Synchronising flows (chapter 10) also helps; how big the buffers should be is chapters 7–8.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 75, tol: 0.5 },
        objs: newlife({ sub: (k) => (k === 'mail' ? '1 × 0.8 {min}' : (k === 'entry' ? '8 × 5.2 {min}' : `${NL[k].n} × ${F(NL[k].T, 1)} {min}`)), tone: (k) => (k === 'mail' || k === 'entry' ? 'accent' : undefined), extra: [capBadge('{c5_processCap} = ?', 'accent')] }),
        text: {
          label: 'Task: move sorting to data entry',
          body: [
            'NewLife (physician claims) moves 0.2 min of sorting per claim from the mailroom clerk to the data-entry clerks: mailroom 1 → <strong>0.8 min</strong>, data entry 5 → <strong>5.2 min</strong>. Pools: 1, 8, 12, 5.',
            '<strong>What is the new process capacity, in claims per hour?</strong>',
          ],
          unit: 'claims/h',
        },
      },
      {
        kind: 'solution',
        objs: newlife({ sub: (k) => ({ mail: '60 / 0.8 = 75/{h}', entry: '8 / 5.2 × 60 = 92.3', proc: '90/{h}', sup: '120/{h}' })[k], tone: (k) => (k === 'mail' ? 'red' : undefined), extra: [capBadge('min(75, 92.3, 90, 120) = 75/{h}', 'green')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Mailroom 60 / 0.8 = 75 · Data entry 8 / 5.2 × 60 = 92.3 · Processors 90 · Supervisors 120</span>',
            '<span class="f">Process capacity = 75 claims/h (+25%)</span>',
            'Not one person was hired: the work moved from the bottleneck to a pool with idle time. The mailroom is still the bottleneck, so further moves would help until data entry (92.3) or processors (90) take over.',
          ],
        },
      },
    ],
  });

  /* ---------- 9. Shifting bottlenecks & the improvement spiral ---------- */
  const SPIRAL = [
    { n: {}, cap: 60, bn: 'mail', txt: '60/{h}' },
    { n: { mail: 2 }, cap: 90, bn: 'proc', txt: '+1 {c5_mailroom} → 90/{h}' },
    { n: { mail: 2, proc: 14 }, cap: 96, bn: 'entry', txt: '+2 {c5_processors} → 96/{h}' },
    { n: { mail: 2, proc: 14, entry: 9 }, cap: 105, bn: 'proc', txt: '+1 {c5_dataEntry} → 105/{h}' },
  ];
  const spiralObjs = (i, t) => {
    const s = SPIRAL[i];
    return newlife({ n: s.n, sub: capSub, tone: (k) => (k === s.bn ? 'red' : undefined), zone: (k) => (k === s.bn ? 'red' : undefined), q: { [s.bn]: 8 }, qCount: false, extra: [capBadge(s.txt, 'red')] });
  };
  PL.lesson('c5-spiral', {
    part: 'ch5', order: 90,
    title: 'Shifting bottlenecks & the improvement spiral',
    floor: NL_FLOOR,
    steps: [
      { kind: 'concept', objs: spiralObjs(0), text: { label: 'Start: the mailroom', body: ['NewLife, physician claims. Capacities 60 / 96 / 90 / 120 per hour. The mailroom (red) is the bottleneck: the pile waits in front of it.', 'What happens if we keep relieving the bottleneck?'] } },
      { kind: 'sim', objs: spiralObjs(1), text: { label: 'Relieve it — the pile moves', body: ['Hire a second mailroom clerk (book Example 5.1). The mailroom can now do 120/h, but the process only rises to <strong>90/h</strong>: the pile has moved to the processors.', '<span class="f">min(120, 96, 90, 120) = 90</span>', 'An investment of +100% in the mailroom bought +50% of process capacity.'] } },
      { kind: 'sim', objs: spiralObjs(2), text: { label: 'Again…', body: ['Add 2 processors (14 → 105/h). Process capacity: <strong>96/h</strong>. The bottleneck jumps to data entry.', 'Two more people bought only +6 claims per hour.'] } },
      { kind: 'sim', objs: spiralObjs(3), text: { label: '…and again', body: ['Add a 9th data-entry clerk (108/h). Capacity: <strong>105/h</strong>, the processors are back on top.', 'Each round adds less. This is the <strong>improvement spiral</strong>: capacity grows at a decreasing rate, and the bottleneck keeps shifting.'] } },
      {
        kind: 'formula',
        objs: newlife({ n: { mail: 2, proc: 14, entry: 9 }, sub: capSub, extra: [capBadge('60 → 90 → 96 → 105', 'accent'), B('dem', -9.6, 2.15, 1.2, '{c5_demand} 100/{h}', 'blue')] }),
        text: {
          label: 'Capacity = min — it moves',
          body: [
            '<span class="f">Process capacity = min over all pools of c / T</span>',
            'Raise one pool and the minimum passes to the next-lowest pool. Investing further in the old bottleneck past that point is wasted money.',
            'Sooner or later the bottleneck leaves the building: if only 100 claims per hour arrive, the process at 105/h is limited by <strong>demand</strong> — an external bottleneck. Then the lever is marketing, not hiring. The bottleneck may switch between internal and external several times (Goldratt).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 88.9, tol: 0.3 },
        objs: newlife({ mix: true, n: { mail: 2 }, gap: () => 0.6, sub: (k, n) => `${n} × ${F(TM[k], 1)} {min}`, tone: (k) => (k === 'mail' ? 'green' : undefined), extra: [capBadge('{c5_processCap} = ?', 'accent')] }),
        text: {
          label: 'Task: the mix office with two clerks',
          body: [
            'Back to the 60/40 mix of physician and hospital claims (lesson 4): mix unit loads 1.2 / 5.4 / 8 / 3.1 min; capacity 50/h, limited by the mailroom. NewLife adds a <strong>second mailroom clerk</strong>.',
            '<strong>What is the new process capacity, in claims per hour?</strong>',
          ],
          unit: 'claims/h',
        },
      },
      {
        kind: 'solution',
        objs: newlife({ mix: true, n: { mail: 2 }, gap: () => 0.6, sub: (k, n) => `${n}/${F(TM[k], 1)} × 60 = ${F(n / TM[k] * 60, 1)}`, tone: (k) => (k === 'entry' ? 'red' : undefined), zone: (k) => (k === 'entry' ? 'red' : undefined), q: { entry: 8 }, extra: [capBadge('min(100, 88.9, 90, 96.8) = 88.9/{h}')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Mailroom 2 / 1.2 × 60 = 100 · Data entry 8 / 5.4 × 60 = 88.9 · Processors 90 · Supervisors 96.8</span>',
            'Process capacity = <strong>88.9 claims/h</strong> (1.48 per minute). The bottleneck has shifted to data entry — and the processors (90) are right behind it.',
          ],
        },
      },
    ],
  });

  /* ---------- 10. Load batches & scheduled availability (App 5.1) ---------- */
  function bakeOvens(o) {
    o = o || {};
    const n = o.n || 2, lb = o.lb || 10;
    const list = [];
    for (let i = 0; i < 3; i++) {
      if (i >= n) continue;
      const y = (i - (n - 1) / 2) * 2.1;
      list.push({ type: 'machine', id: 'ov' + i, look: 'building', x: 0, y, w: 1.8, d: 1.3, h: 0.9, icon: 'chimney', label: '{c5_oven} ' + (i + 1), sub: o.sub || `${lb} {c5_loaves} · 15 {min}`, status: null });
      list.push({ type: 'pile', id: 'ovL' + i, unit: 'kit', mat: 'm-wood', x: 1.3, y: y - 0.6, cols: 2, rows: 5, n: o.inOven ? lb : 0, max: 15 });
    }
    list.push({ type: 'pile', id: 'dough', unit: 'kit', mat: 'm-white', x: -3.6, y: -0.6, cols: 3, rows: 4, n: 12 });
    list.push({ type: 'pile', id: 'bread', unit: 'kit', mat: 'm-wood', x: 3.4, y: -1.2, cols: 5, rows: 4, n: o.done || 0, per: o.per || 10, max: 60, count: o.done != null ? (k) => `${F(k)} {c5_loaves}` : null, tone: 'green' });
    return list.concat(o.extra || []);
  }
  PL.lesson('c5-batches', {
    part: 'ch5', order: 100,
    title: 'Load batches & scheduled availability',
    floor: [-5.2, -2.8, 11.6, 5.6],
    steps: [
      {
        kind: 'example', dur: 12,
        objs: (t) => { const m = t * 60; const k = Math.floor(m / 15); return bakeOvens({ inOven: (m % 15) < 13, done: k * 20, per: 2, extra: [B('clk', 0, -3.0, 2.6, `${Math.round(m)} {min} → ${k * 20} {c5_loaves}`, 'accent', true)] }); },
        text: {
          label: 'Ovens bake a batch at once',
          body: [
            'A bakery has <strong>2 ovens</strong>. Each bakes <strong>10 loaves at the same time</strong> in <strong>15 minutes</strong>. Play one hour: every 15 minutes 20 loaves come out.',
            'The number of units a resource processes <em>simultaneously</em> is its <strong>load batch</strong> LB. Equation 5.1 assumed LB = 1 (one claim at a time).',
          ],
        },
      },
      {
        kind: 'formula',
        objs: bakeOvens({ inOven: true, done: 600, per: 10, extra: [B('clk', 0, -3.0, 2.6, '(2 / 15) × 10 × 450 = 600 {c5_loaves}/{c5_day}', 'accent', true)] }),
        text: {
          label: 'Capacity = c / T × LB × SA',
          body: [
            'The ovens are scheduled <strong>7.5 hours = 450 minutes</strong> a day: the <strong>scheduled availability</strong> SA.',
            '<span class="f">Capacity = (c / T) × LB × SA</span>',
            '<span class="f">= (2 ovens / 15 min) × 10 loaves × 450 min = 600 loaves per day</span>',
            'c / T: oven-loads per minute. × LB: loaves per load. × SA: minutes per day.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bakeOvens({ lb: 15, inOven: true, sub: '15 {c5_loaves} · 15 {min}', done: 900, per: 15, extra: [B('clk', 0, -3.0, 2.6, '(2 / 15) × 15 × 450 = 900', 'green', true)] }),
        text: {
          label: 'Two levers hidden in the formula',
          body: [
            '<ul><li><b>Bigger units</b>: ovens for 15 loaves → (2/15) × 15 × 450 = <b>900</b> loaves/day.</li><li><b>Longer availability</b>: an 8.5-hour schedule (510 min) → (2/15) × 10 × 510 = <b>680</b> loaves/day.</li></ul>',
            'Watch-out: pools may have different schedules (one oven runs a second shift). Compute each pool\'s capacity with its own SA before you look for the minimum.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bakeOvens({ inOven: true }),
        text: {
          label: 'Load batch ≠ setup batch',
          body: [
            'A <strong>load batch</strong> is processed <em>at the same time</em> — 10 loaves in one oven. It is fixed by technology (the size of the oven).',
            'A <strong>setup batch</strong> (next lesson) is processed <em>one after another</em> between two changeovers — it is a management choice.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 864, tol: 0.5 },
        objs: bakeOvens({ n: 3, lb: 12, sub: '12 {c5_loaves} · 20 {min}', inOven: true, extra: [B('clk', 0, -3.4, 2.6, '8 {h}/{c5_day} → ?', 'accent', true)] }),
        text: {
          label: 'Task: a bigger bakery',
          body: [
            'Another bakery: <strong>3 ovens</strong>, each bakes <strong>12 loaves</strong> per load, bake time <strong>20 minutes</strong>, scheduled <strong>8 hours</strong> a day.',
            '<strong>What is its capacity in loaves per day?</strong>',
          ],
          unit: 'loaves',
        },
      },
      {
        kind: 'solution',
        objs: bakeOvens({ n: 3, lb: 12, sub: '12 {c5_loaves} · 20 {min}', inOven: true, done: 864, per: 15, extra: [B('clk', 0, -3.4, 2.6, '(3 / 20) × 12 × 480 = 864', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">(3 / 20) × 12 × 480 = 864 loaves per day</span>',
            '3/20 = 0.15 oven-loads per minute × 12 loaves = 1.8 loaves per minute × 480 minutes.',
          ],
        },
      },
    ],
  });

  /* ---------- 11. Setups (App 5.1) ---------- */
  function setupLine(o) {
    return [
      { type: 'machine', id: 'stP', look: 'press', x: 0, y: 0, label: '{c5_press}', sub: o.sub, tone: o.phase === 'setup' ? 'red' : 'green', status: o.phase === 'setup' ? 'wait' : 'run', crew: o.phase === 'setup' ? 2 : 1, crewAt: [0, -0.9] },
      { type: 'pile', id: 'stIn', unit: 'part', mat: o.mat || 'm-blue', x: -3, y: -0.4, cols: 3, rows: 3, n: 9 },
      { type: 'pile', id: 'stOut', unit: 'part', mat: o.mat || 'm-blue', x: 1.6, y: -0.8, cols: 6, rows: 4, n: o.done || 0, max: 48, count: o.count, tone: 'green' },
      ...(o.extra || []),
    ];
  }
  /* timeline of one hour+ with lot Q: setup 60 then Q×10 */
  function setupRun(t, Q, minutes) {
    const m = t * minutes, cyc = 60 + 10 * Q;
    const k = Math.floor(m / cyc), r = m % cyc;
    const inSetup = r < 60;
    const done = k * Q + (inSetup ? 0 : Math.floor((r - 60) / 10));
    return { m, phase: inSetup ? 'setup' : 'run', done, mat: k % 2 ? 'm-red' : 'm-blue' };
  }
  const SETUP_ROWS = [[5, 22, '2.7'], [10, 16, '3.75'], [20, 13, '4.6'], [60, 11, '5.4'], [120, 10.5, '5.7']];
  PL.lesson('c5-setups', {
    part: 'ch5', order: 110,
    title: 'Setups: lot size and capacity',
    floor: [-4.6, -2.6, 10.2, 5.2],
    steps: [
      {
        kind: 'concept', dur: 14,
        objs: (t) => { const r = setupRun(t, 5, 330); return setupLine({ phase: r.phase, done: r.done, mat: r.mat, sub: r.phase === 'setup' ? '{c5_setup} 60 {min}' : '{c5_run} 10 {min}', count: (n) => `${Math.round(n)}`, extra: [B('clk', 0, -2.9, 2.6, `${Math.round(r.m)} {min} → ${r.done}`, 'accent', true)] }); },
        text: {
          label: 'Changeovers eat capacity',
          body: [
            'A press makes a part in <strong>T = 10 minutes</strong>. Before each new product it must be set up: <strong>S = 60 minutes</strong> of changing tools (red, two people, nothing produced).',
            'Play: the press runs lots of <strong>Q = 5</strong> units, then sets up again for the next product (blue, red, blue…). In 330 minutes it makes only 15 parts.',
          ],
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => { const r = setupRun(t, 60, 660); return setupLine({ phase: r.phase, done: r.done, mat: r.mat, sub: r.phase === 'setup' ? '{c5_setup} 60 {min}' : '{c5_run} 10 {min}', count: (n) => `${Math.round(n)}`, extra: [B('clk', 0, -2.9, 2.6, `Q = 60: 10 + 60/60 = 11 {min}/unit`, 'accent', true)] }); },
        text: {
          label: 'Spread the setup over the lot',
          body: [
            'Each lot of Q units carries one setup, so each unit carries S / Q of it:',
            '<span class="f">Total unit load = T + S / Q</span>',
            '<span class="f">Capacity = c / (T + S / Q)</span>',
            '<span class="f">Q = 5: 10 + 60/5 = 22 min → 60/22 = 2.7 per hour</span>',
            '<span class="f">Q = 60: 10 + 60/60 = 11 min → 5.4 per hour</span>',
            'Play: with lots of 60 the press spends almost all its time producing.',
          ],
        },
      },
      {
        kind: 'example',
        objs: setupLine({ phase: 'run', done: 24, sub: 'T = 10, S = 60', extra: SETUP_ROWS.map(([q, u, c], i) => B('row' + i, -3.6 + i * 0.4, 2.0 - i * 0.05, 0.3 + i * 0.55, `Q = ${q}: ${u} {min} → ${c}/{h}`, i === 4 ? 'green' : 'soft')) }),
        text: {
          label: 'Bigger lots, more capacity — slower and slower',
          body: [
            '<span class="f">Q = 5 → 22 min → 2.7/h · Q = 10 → 16 → 3.75/h · Q = 20 → 13 → 4.6/h</span>',
            '<span class="f">Q = 60 → 11 → 5.4/h · Q = 120 → 10.5 → 5.7/h</span>',
            'Capacity rises with the lot size but can never pass 1/T = 6 per hour. Going from 60 to 120 adds only 0.3 per hour.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: setupLine({ phase: 'run', done: 48, sub: 'Q = 120', count: () => '120 → {c5_buffer}', extra: [B('w', 0, -2.9, 2.6, 'I ↑ → T = I / R ↑', 'red', true)] }),
        text: {
          label: 'The price of big lots',
          body: [
            'Big lots mean big piles: 120 identical parts made in a row sit in stock until they are needed. By Little\'s law more inventory = longer flow time. Customers wanting the other product wait too.',
            'So the right lot size balances setup cost against inventory (chapter 6). The better lever: <strong>shorten the setup</strong> itself — then small lots are cheap.',
            'Remember: the <em>setup batch</em> (in a row, management choice) is not the <em>load batch</em> (at once, oven size).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 5, tol: 0.01 },
        objs: setupLine({ phase: 'setup', done: 0, sub: 'T = 10 · S = 60 · Q = 30', extra: [B('clk', 0, -2.9, 2.6, '? /{h}', 'accent', true)] }),
        text: {
          label: 'Task: lots of 30',
          body: [
            'Same press: T = 10 min per unit, S = 60 min per setup, one press. The planner chooses lots of <strong>Q = 30</strong>.',
            '<strong>What is the capacity, in units per hour?</strong>',
          ],
          unit: 'units/h',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => { const r = setupRun(t, 30, 360); return setupLine({ phase: r.phase, done: r.done, mat: r.mat, sub: '10 + 60/30 = 12 {min}', count: (n) => `${Math.round(n)}`, extra: [B('clk', 0, -2.9, 2.6, `60 / 12 = 5/{h} · ${Math.round(r.m)} {min} → ${r.done}`, 'green', true)] }); },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Unit load = 10 + 60 / 30 = 12 min</span>',
            '<span class="f">Capacity = 60 / 12 = 5 units per hour</span>',
            'Play: one 6-hour cycle = 60 min setup + 30 × 10 min = 360 min for 30 units: 5 per hour.',
          ],
        },
      },
    ],
  });
})();
