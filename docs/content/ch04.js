/* Chapter 4 — Flow-time analysis. */
(function () {
  'use strict';
  const PL = window.PL;

  PL.words({
    c4_separate: 'Separate', c4_punch: 'Punch', c4_form: 'Form', c4_subasm: 'Subassemble', c4_assemble: 'Assemble', c4_inspect: 'Inspect',
    c4_roofLine: 'Roof line', c4_baseLine: 'Base line', c4_roofWaits: 'roof waits', c4_baseWaits: 'base waits', c4_slack: 'slack',
    c4_waiting: 'waiting', c4_working: 'working', c4_work: 'work', c4_wait: 'wait', c4_again: 'again', c4_start: 'start',
    c4_apps: 'applications', c4_creditDept: 'Credit approval', c4_officers: 'Loan officers', c4_newApps: 'new', c4_approved: 'approved',
    c4_direct: 'direct', c4_indirect: 'indirect',
    c4_analysts: 'Analysts', c4_newRel: 'New releases', c4_updates: 'Updates', c4_open: 'open', c4_mo: 'mo', c4_reports: 'reports',
    c4_physician: 'Physician', c4_lab: 'X-ray lab', c4_formDesk: '3 Form', c4_reception: '4 Insurance', c4_change: '5·9 Change', c4_xray: '6 X-ray', c4_develop: '7·8 Develop',
    c4_patient: 'patient', c4_request: 'request', c4_film: 'X-rays', c4_va: 'value-adding', c4_nva: 'non-value-adding',
    c4_home: 'Client home', c4_meeting: 'Meeting room', c4_adviser: 'Adviser', c4_paraplanner: 'Paraplanner', c4_advanced: 'Advanced planning',
    c4_meetings: 'meetings', c4_weeks: 'weeks', c4_homework: 'homework', c4_missing: 'missing info',
    c4_checkout: 'Checkout', c4_bagger: 'bagger',
    c4_firstPass: 'first pass', c4_secondPass: 'second pass', c4_day: 'day',
  });

  /* ---------- helpers ---------- */
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] || 0) - (a[2] || 0));
  /* A unit that sits at stop i from t0 to t1 (minutes) and travels in between.
     stops: [[x, y, z, t0, t1], …]; total = minutes that map to t = 0..1. */
  function journey(stops, total) {
    const path = stops.map((s) => [s[0], s[1], s[2] || 0]);
    const cum = [0];
    for (let i = 1; i < path.length; i++) cum[i] = cum[i - 1] + dist(path[i - 1], path[i]);
    const L = cum[cum.length - 1] || 1;
    const at = (t) => {
      const m = t * total;
      if (m <= stops[0][3]) return 0;
      for (let i = 0; i < stops.length; i++) {
        const s = stops[i], n = stops[i + 1];
        if (m <= s[4]) return cum[i] / L;
        if (!n) return 1;
        if (m < n[3]) return (cum[i] + (cum[i + 1] - cum[i]) * (m - s[4]) / (n[3] - s[4])) / L;
      }
      return 1;
    };
    return { path, at };
  }
  const F = (n, d) => PL.F(n, d);

  /* ================================================================== *
   *  1. Measuring flow time — bank credit approval (Ex 4.1)
   * ================================================================== */
  const Q0 = [2.7, -1.35], QCOLS = 9, QGAP = 0.5;
  const qpos = (i) => { const row = Math.floor(i / QCOLS), k = i % QCOLS, kk = row % 2 ? QCOLS - 1 - k : k; return [Q0[0] - kk * QGAP, Q0[1] + row * 0.55, 0.12]; };
  function bank(o) {
    o = o || {};
    const n = o.n == null ? 215 : o.n;
    const per = 5;
    const back = qpos(Math.max(0, Math.round(n / per) - 1));
    return [
      { type: 'zone', id: 'bkZone', x: -2.3, y: -2.1, w: 7.6, d: 4.1, label: '{c4_creditDept}', style: o.zoneStyle },
      { type: 'pile', id: 'bkQ', unit: 'doc', layout: 'queue', x: Q0[0], y: Q0[1], dir: [-1, 0], cols: QCOLS, gap: QGAP, n, per, max: 80, mat: 'm-yellow', count: o.count, tone: o.qTone, labelAt: [Q0[0] - 4.2, Q0[1] - 0.2] },
      { type: 'flow', id: 'bkIn', unit: 'doc', mat: 'm-yellow', path: [[-5.2, 1.6, 0.1], [back[0] - 0.7, 1.6, 0.1], [back[0] - 0.7, back[1], 0.1]], gap: o.inGap || 0.8, speed: 0.5 },
      { type: 'machine', id: 'bkDesk', look: 'desk', x: 4.3, y: -0.9, w: 1.4, label: '{c4_officers}', sub: o.deskSub, crew: 2, crewAt: [0, -0.75], status: 'run' },
      { type: 'flow', id: 'bkOut', unit: 'doc', mat: 'm-green', path: [[5.1, -0.5, 0.1], [7, -0.5, 0.1]], gap: o.outGap || 0.8, speed: 0.5 },
      ...(o.extra || []),
    ];
  }
  /* the marked application walking the line from the back to the desk */
  function marked(nDocs) {
    const path = [];
    for (let i = nDocs - 1; i >= 0; i--) path.push(qpos(i));
    path.push([4.3, -0.6, 0.7]);
    return path;
  }
  const B = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });

  PL.lesson('c4-measure', {
    part: 'ch4', order: 10,
    title: 'Measuring flow time: direct vs Little',
    floor: [-5.6, -2.8, 13, 5.6],
    steps: [
      {
        kind: 'concept',
        objs: bank({ extra: [B('bIn', -4.6, 1.6, 0.9, '{c4_newApps}', 'blue'), B('bOut', 6.4, -0.5, 0.9, '{c4_approved}', 'green')] }),
        text: {
          label: 'What is flow time?',
          body: [
            'A small bank approves credit. Each <strong>application</strong> enters when it is handed in (left) and exits when an officer approves it (right). In between it lies in the pile and waits its turn.',
            '<strong>Flow time</strong> = how long one application spends inside, from entry to exit.',
            'There are two ways to measure it:',
            '<ul><li><b>Direct:</b> follow some applications and time each one.</li><li><b>Indirect:</b> count the pile (inventory I), measure the throughput R, then use Little\'s law T = I / R.</li></ul>',
          ],
        },
      },
      {
        kind: 'example', dur: 12,
        objs: (t) => bank({
          extra: [
            { type: 'mover', id: 'mk', unit: 'doc', mat: 'm-red', path: marked(43), at: t, label: `{c4_day} ${F(20.85 * t, 1)}`, tone: 'red' },
            B('clk', 0.6, -2.6, 2.2, `50 {c4_apps} → ⌀ ${F(20.85 * t, 2)} {days}`, 'accent', true),
          ],
        }),
        text: {
          label: 'Direct: time a sample',
          body: [
            'The bank picked <strong>50 applications</strong> and wrote down, for each one, the day it came in and the day it was approved. Play: the red application is one of them.',
            'The average of the 50 flow times was <strong>20.85 working days</strong>. That is the direct estimate.',
          ],
          note: { title: 'Practical', text: 'Direct measurement needs a date stamp at entry and at exit for every sampled unit. Easy for applications, hard for litres of paint.' },
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => bank({
          count: () => 'I = 215',
          qTone: 'accent',
          extra: [
            { type: 'mover', id: 'mk', unit: 'doc', mat: 'm-red', path: marked(43), at: t, label: `{c4_day} ${F(21.5 * t, 1)}`, tone: 'red' },
            B('bIn', -4.6, 1.6, 0.9, 'R = 10/{day}', 'blue'),
            B('bOut', 6.4, -0.5, 0.9, 'R = 10/{day}', 'green'),
            B('clk', 0.6, -2.6, 2.2, `T = ${F(21.5 * t, 1)} {days}`, 'accent', true),
          ],
        }),
        text: {
          label: "Little's law: T = I / R",
          body: [
            'Picture the pile as a line. There are <strong>I = 215</strong> applications in it. The officers take <strong>R = 10</strong> from the front every day, and 10 new ones join at the back.',
            'A new application (red) joins at the back with 215 in front of it. Every day the line in front shrinks by 10. Play: it needs',
            '<span class="f">T = I / R = 215 / 10 = 21.5 days</span>',
            'to reach the officers. Turned around: <span class="f">I = R × T</span> — what sits inside = what passes per day × how long each one stays.',
          ],
          note: { title: 'Each symbol on the scene', text: 'I = the yellow pile (count it once). R = the stream entering = the stream leaving (green). T = the red day counter.' },
        },
      },
      {
        kind: 'example',
        objs: bank({ count: () => '⌀ 215', qTone: 'accent', extra: [B('bOut', 6.4, -0.5, 0.9, '10/{day}', 'green'), B('clk', 0.6, -2.6, 2.2, '215 / 10 = 21.5 {days}', 'accent', true)] }),
        text: {
          label: 'Indirect: count the pile',
          body: [
            'Instead of following applications, the bank counted the pile on <strong>10 random days</strong>. The average was <strong>215 applications</strong>. Throughput in that period was <strong>10 per day</strong>.',
            '<span class="f">T = I / R = 215 / 10 = 21.5 days</span>',
            'Counting a pile on a few days is often much cheaper than tracking every unit.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bank({ count: () => '⌀ 215', extra: [B('d1', -0.6, -2.6, 2.2, '{c4_direct}: 20.85', 'soft', true), B('d2', 3.4, -2.6, 1.5, '{c4_indirect}: 21.5', 'accent', true)] }),
        text: {
          label: 'Two answers — both fine',
          body: [
            '20.85 days (direct) vs 21.5 days (indirect). They are close but not equal, because both come from <strong>samples</strong>: 50 applications, 10 days. Neither is "wrong".',
            '<ul><li>Use the same flow unit and the same entry and exit points for I, R and T.</li><li>Little\'s law holds for averages over a long, stable period. On a single busy day the pile and the rate move around.</li><li>R must be the real throughput (what actually leaves), not what the officers could handle at most.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 25, tol: 0.1 },
        objs: bank({ n: 300, count: () => 'I = 300', qTone: 'accent', extra: [B('bOut', 6.4, -0.5, 0.9, 'R = 12/{day}', 'green'), B('clk', 0.6, -2.6, 2.2, 'T = ?', 'accent', true)] }),
        text: {
          label: 'Task: a busier branch',
          body: [
            'Another branch counts on average <strong>300 applications</strong> in its pile and approves <strong>12 per day</strong>.',
            '<strong>What is the average flow time of an application?</strong>',
          ],
          unit: 'days',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => bank({
          n: 300, count: () => 'I = 300', qTone: 'accent', outGap: 0.65,
          extra: [
            { type: 'mover', id: 'mk', unit: 'doc', mat: 'm-red', path: marked(60), at: t, label: `{c4_day} ${F(25 * t, 1)}`, tone: 'red' },
            B('bOut', 6.4, -0.5, 0.9, 'R = 12/{day}', 'green'),
            B('clk', 0.6, -2.6, 2.2, `300 / 12 → ${F(25 * t, 1)} {days}`, 'accent', true),
          ],
        }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">T = I / R = 300 / 12 = 25 days</span>',
            'A new application has 300 in front of it, and the line moves 12 per day: 25 days until approval.',
          ],
        },
      },
    ],
  });

  /* ================================================================== *
   *  2. Flow unit & boundaries — Golden Touch Securities (Ex 4.2)
   * ================================================================== */
  function golden(o) {
    o = o || {};
    const ex = [
      { type: 'zone', id: 'gtZone', x: -3.4, y: -2.2, w: 7.4, d: 4.4, label: '{processBoundary}' },
      { type: 'pile', id: 'gtNew', unit: 'crate', mat: 'm-red', x: -2.6, y: -2.0, cols: 4, rows: 2, n: o.nNew == null ? 10 : o.nNew, max: 16, label: '{c4_newRel}', count: o.cNew || ((n) => `${Math.round(n)} {c4_open}`) },
      { type: 'pile', id: 'gtUpd', unit: 'doc', x: -2.6, y: 1.3, cols: 4, rows: 2, n: o.nUpd == null ? 8 : o.nUpd, max: 16, label: '{c4_updates}', count: o.cUpd || ((n) => `${Math.round(n)} {c4_open}`) },
      { type: 'machine', id: 'gtDesk', look: 'desk', x: 1.6, y: -0.2, w: 1.6, label: '{c4_analysts}', crew: 3, crewAt: [0, -0.75], status: 'run' },
      { type: 'flow', id: 'gtInN', unit: 'crate', mat: 'm-red', path: [[-6, -1.7], [-3.5, -1.7]], gap: 1.4, speed: 0.6 },
      { type: 'flow', id: 'gtInU', unit: 'doc', path: [[-6, 1.6, 0.05], [-3.5, 1.6, 0.05]], gap: 0.7, speed: 0.6 },
      { type: 'flow', id: 'gtOutN', unit: 'crate', mat: 'm-red', path: [[2.8, -1.4], [6.4, -1.4]], gap: 1.4, speed: 0.6 },
      { type: 'flow', id: 'gtOutU', unit: 'doc', mat: 'm-green', path: [[2.8, 1.0, 0.05], [6.4, 1.0, 0.05]], gap: 0.7, speed: 0.6 },
    ];
    if (o.coins) {
      ex[1] = { type: 'pile', id: 'gtNewC', unit: 'coin', x: -2.7, y: -2.0, cols: 4, rows: 2, n: o.coinN == null ? 20000 : o.coinN, per: 1000, max: 40, label: '{c4_newRel}', count: o.cNew };
      ex[2] = { type: 'pile', id: 'gtUpdC', unit: 'coin', x: -2.7, y: 1.3, cols: 4, rows: 2, n: o.coinU == null ? 4000 : o.coinU, per: 1000, max: 40, label: '{c4_updates}', count: o.cUpd };
    }
    return ex.concat(o.extra || []);
  }

  PL.lesson('c4-flowunit', {
    part: 'ch4', order: 20,
    title: 'Choosing the flow unit: Golden Touch',
    floor: [-6.6, -2.9, 13.6, 5.8],
    steps: [
      {
        kind: 'concept',
        objs: golden(),
        text: {
          label: 'First decide: what flows, from where to where?',
          body: [
            'Before you count anything you must fix three things: the <strong>flow unit</strong>, the <strong>entry point</strong> and the <strong>exit point</strong>. Each choice changes I, R and T.',
            'A bakery could count loaves of bread, pounds of flour, or dollars. Entry could be when flour is bought or when mixing starts; exit when the loaf leaves the oven or when it is shipped. All are legitimate — but they give different numbers.',
          ],
        },
      },
      {
        kind: 'example',
        objs: golden({ extra: [B('gN', 4.8, -1.2, 1.2, '20/{c4_mo} · $2,000', 'red'), B('gU', 4.8, 0.9, 0.8, '40/{c4_mo} · $500', 'soft')] }),
        text: {
          label: 'Golden Touch Securities',
          body: [
            'The research department writes two kinds of reports:',
            '<ul><li><b>New releases</b> (big, slow): 20 per month, together worth $40,000 → $2,000 each.</li><li><b>Updates</b> (small, quick): 40 per month, together worth $20,000 → $500 each.</li></ul>',
            'On average <strong>10 new releases</strong> and <strong>8 updates</strong> are open (unfinished) on the desks.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: golden({ cNew: () => '10', cUpd: () => '8', extra: [B('gI', -1.5, 2.9, 0, 'I = 10 + 8 = 18 {c4_reports}', 'accent', true), B('gR', 4.8, 0, 2.4, 'R = 20 + 40 = 60/{c4_mo}', 'blue'), B('gT', 4.5, 2.9, 0, 'T = 18 / 60 = 0.3 {c4_mo}', 'accent', true)] }),
        text: {
          label: 'Flow unit = one report',
          body: [
            'Count every report as one unit, no matter its type:',
            '<span class="f">I = 10 + 8 = 18 reports</span>',
            '<span class="f">R = 20 + 40 = 60 reports / month</span>',
            '<span class="f">T = I / R = 18 / 60 = 0.3 month</span>',
            'This is the operations view: "how long does a report sit in research?"',
          ],
        },
      },
      {
        kind: 'formula',
        objs: golden({ coins: true, cNew: () => '10 × $2,000', cUpd: () => '8 × $500', extra: [B('gI', -1.5, 2.9, 0, 'I = $20,000 + $4,000 = $24,000', 'accent', true), B('gR', 4.8, 0, 2.4, 'R = $60,000/{c4_mo}', 'blue'), B('gT', 4.5, 2.9, 0, 'T = 24,000 / 60,000 = 0.4 {c4_mo}', 'accent', true)] }),
        text: {
          label: 'Flow unit = one sales dollar',
          body: [
            'Now follow dollars instead of reports. Each open new release holds $2,000, each update $500. The piles now show money: one gold coin = $1,000.',
            '<span class="f">I = 10 × 2,000 + 8 × 500 = $24,000</span>',
            '<span class="f">R = 40,000 + 20,000 = $60,000 / month</span>',
            '<span class="f">T = I / R = 24,000 / 60,000 = 0.4 month</span>',
            'This is the financial view: "how long is a dollar of sales tied up in research?"',
          ],
        },
      },
      {
        kind: 'edge',
        objs: golden({ coins: true, cNew: () => '10 / 20 = 0.5 {c4_mo}', cUpd: () => '8 / 40 = 0.2 {c4_mo}' }),
        text: {
          label: 'Why 0.3 and 0.4 are both right',
          body: [
            'Each type on its own: new releases stay <span class="f">10 / 20 = 0.5 month</span>, updates <span class="f">8 / 40 = 0.2 month</span>.',
            'Counting reports gives every report equal weight, and two thirds of them are quick updates → 0.3. Counting dollars gives the expensive, slow new releases more weight → 0.4.',
            'Neither number is wrong. The mistake is to <strong>mix</strong> them, e.g. inventory in dollars but throughput in reports.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 0.35, tol: 0.005 },
        objs: golden({ coins: true, coinU: 8000, cNew: () => '10 × $2,000', cUpd: () => '8 × $1,000', extra: [B('gN', 4.8, -1.2, 1.2, '20/{c4_mo} · $2,000', 'red'), B('gU', 4.8, 0.9, 0.8, '40/{c4_mo} · $1,000', 'soft')] }),
        text: {
          label: 'Task: updates get pricier',
          body: [
            'Golden Touch raises the price of an update to <strong>$1,000</strong>. Volumes and open work stay the same (20 + 40 per month; 10 + 8 open). New releases still cost $2,000.',
            '<strong>Using the sales dollar as the flow unit, what is the flow time?</strong>',
          ],
          unit: 'months',
        },
      },
      {
        kind: 'solution',
        objs: golden({ coins: true, coinU: 8000, cNew: () => '10 × $2,000', cUpd: () => '8 × $1,000', extra: [B('gI', -1.5, 2.9, 0, 'I = $28,000', 'accent', true), B('gR', 4.8, 0, 2.4, 'R = $80,000/{c4_mo}', 'blue'), B('gT', 4.5, 2.9, 0, 'T = 0.35 {c4_mo}', 'accent', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">I = 10 × 2,000 + 8 × 1,000 = $28,000</span>',
            '<span class="f">R = 20 × 2,000 + 40 × 1,000 = $80,000 / month</span>',
            '<span class="f">T = 28,000 / 80,000 = 0.35 month</span>',
            'Updates now carry more weight, and they are quick, so the dollar flow time drops from 0.4 toward 0.3. The report flow time (0.3) does not change at all.',
          ],
        },
      },
    ],
  });

  /* ================================================================== *
   *  Wonder Shed Inc. — two parallel lines (Ex 4.3–4.5, App 4.2–4.3)
   * ================================================================== */
  const WS = { 1: [-4.6, 0], 2: [-2, 1.8], 3: [-1, -1.8], 4: [0.8, 1.8], 5: [2, -1.8], 6: [3.6, 1.8], 7: [6, 0], 8: [8.8, 0] };
  const WS_NAME = { 1: '1 {c4_separate}', 2: '2 {c4_punch}', 3: '3 {c4_punch}', 4: '4 {c4_form}', 5: '5 {c4_form}', 6: '6 {c4_subasm}', 7: '7 {c4_assemble}', 8: '8 {c4_inspect}' };
  const WS_FLOW = { 1: 20, 2: 35, 3: 25, 4: 10, 5: 20, 6: 30, 7: 15, 8: 40 };
  const WS_WORK = { 1: 5, 2: 15, 3: 10, 4: 5, 5: 5, 6: 10, 7: 10, 8: 15 };
  const WS_LOOK = { 1: 'station', 2: 'press', 3: 'press', 4: 'station', 5: 'station', 6: 'station', 7: 'station', 8: 'scale' };
  const WS_UNIT = { 1: 'sheet', 2: 'base', 3: 'roof', 4: 'base', 5: 'roof', 6: 'base', 7: 'garage', 8: 'garage' };
  const WS_LINKS = [[1, 3, 'roof'], [3, 5, 'roof'], [5, 7, 'roof'], [1, 2, 'base'], [2, 4, 'base'], [4, 6, 'base'], [6, 7, 'base'], [7, 8, 'garage']];

  /* o.sub(i), o.tone(i), o.status(i), o.wip(i) waiting units, o.dim(i), o.flows */
  function shed(o) {
    o = o || {};
    const objs = [
      { type: 'zone', id: 'wsRoof', x: -2.2, y: -2.9, w: 5.4, d: 2.1, label: '{c4_roofLine}', style: o.roofStyle },
      { type: 'zone', id: 'wsBase', x: -3.2, y: 0.8, w: 8, d: 2.1, label: '{c4_baseLine}', style: o.baseStyle },
      { type: 'pile', id: 'wsRaw', unit: 'sheet', x: -6.6, y: -0.5, cols: 2, rows: 2, n: o.raw == null ? 10 : o.raw, max: 16 },
      { type: 'pile', id: 'wsDone', unit: 'garage', x: 9.9, y: -0.9, cols: 2, rows: 2, n: o.done == null ? 3 : o.done, max: 8 },
    ];
    for (let i = 1; i <= 8; i++) {
      const [x, y] = WS[i];
      objs.push({
        type: 'machine', id: 'ws' + i, look: WS_LOOK[i], x, y, label: WS_NAME[i],
        sub: o.sub ? o.sub(i) : WS_FLOW[i] + ' {min}', tone: o.tone ? o.tone(i) : undefined,
        status: o.status ? o.status(i) : 'run', crew: 1, crewAt: [0, -0.85], dim: o.dim ? o.dim(i) : false,
      });
      if (o.wip) {
        objs.push({ type: 'pile', id: 'wsWip' + i, unit: WS_UNIT[i], x: x - 1.2, y: y + 0.3, cols: 2, rows: 2, n: o.wip(i), max: 8, tone: 'red', count: o.wipCount && o.wipCount(i) ? () => o.wipCount(i) : null, dim: o.dim ? o.dim(i) : false });
      }
    }
    if (o.flows) {
      WS_LINKS.forEach(([a, b, u]) => {
        const A = WS[a], Bp = WS[b];
        objs.push({ type: 'flow', id: `wsF${a}${b}`, unit: u, path: [[A[0] + 0.75, A[1], 0.05], [Bp[0] - 0.75, Bp[1], 0.05]], gap: 0.9, speed: 0.5 });
      });
      objs.push({ type: 'flow', id: 'wsFin', unit: 'sheet', path: [[-6, 0.4, 0.05], [-5.4, 0.4, 0.05]], gap: 0.9, speed: 0.5 });
      objs.push({ type: 'flow', id: 'wsFout', unit: 'garage', path: [[9.4, 0, 0], [10.1, -0.2, 0]], gap: 1.2, speed: 0.5 });
    }
    return objs.concat(o.extra || []);
  }
  const Z = 1.0; // parts ride on the workbench
  const wat = (i, dx, dy) => [WS[i][0] + (dx || 0), WS[i][1] + (dy || 0), Z];

  /* One sheet → roof + base → shed, timed with flow times */
  function shedRace(total, opt) {
    opt = opt || {};
    const f = Object.assign({}, WS_FLOW, opt.flow || {});
    const e1 = f[1];
    const e3 = e1 + f[3], e5 = e3 + f[5];
    const e2 = e1 + f[2], e4 = e2 + f[4], e6 = e4 + f[6];
    const s7 = Math.max(e5, e6), e7 = s7 + f[7], e8 = e7 + f[8];
    const tr = 3;
    const sheet = journey([[-6.3, 0.6, 0.1, 0, 0], [...wat(1), 2, e1]], total);
    const roof = journey([[...wat(1), 0, e1], [...wat(3), e1 + tr, e3 - 1], [...wat(5), e3 + 1, e5 - 1], [...wat(7, -0.35, -0.25), e5 + 1, s7]], total);
    const base = journey([[...wat(1), 0, e1], [...wat(2), e1 + tr, e2 - 1], [...wat(4), e2 + 1, e4 - 1], [...wat(6), e4 + 1, e6 - 1], [...wat(7, -0.1, 0.25), e6 + 1, s7]], total);
    const gar = journey([[...wat(7), s7, e7 - 1], [...wat(8), e7 + 1, e8 - 2], [10.2, -0.2, 0, e8, e8 + 5]], total);
    const objs = (t) => {
      const mm = t * total;
      const list = [];
      if (mm < e1) list.push({ type: 'mover', id: 'mSheet', unit: 'sheet', path: sheet.path, at: sheet.at });
      if (mm >= e1 && mm < s7) {
        const waitR = mm >= e5 && mm < s7, waitB = mm >= e6 && mm < s7;
        list.push({ type: 'mover', id: 'mRoof', unit: 'roof', path: roof.path, at: roof.at, label: waitR ? '{c4_roofWaits}' : null, tone: 'red' });
        list.push({ type: 'mover', id: 'mBase', unit: 'base', path: base.path, at: base.at, label: waitB ? '{c4_baseWaits}' : null, tone: 'red' });
      }
      if (mm >= s7) list.push({ type: 'mover', id: 'mGar', unit: 'garage', path: gar.path, at: gar.at });
      return list;
    };
    return { objs, e: { e1, e2, e3, e4, e5, e6, s7, e7, e8 } };
  }
  const wsClock = (total, tone, fmt) => ({ type: 'badge', id: 'clk', x: 10, y: -3, z: 1.0, big: true, tone: tone || 'accent', text: fmt || ((t) => `${Math.round(t * total)} {min}`) });
  const pathBadges = (r, b, toneR, toneB) => [
    { type: 'badge', id: 'pR', x: 5.1, y: -2.8, z: 2.5, text: r, tone: toneR || 'soft' },
    { type: 'badge', id: 'pB', x: 2.8, y: 3.1, z: 0.1, text: b, tone: toneB || 'accent', big: true },
  ];

  /* ---------- 3. Process flowchart ---------- */
  const ABC = { A: [-2.5, 0], B: [0.7, 0], C: [3.9, 0] };
  function abc(t) {
    const list = Object.keys(ABC).map((k) => ({ type: 'machine', id: 'abc' + k, look: 'station', x: ABC[k][0], y: ABC[k][1], label: k, sub: '10 {min}', crew: 1, crewAt: [0, -0.85], status: 'run' }));
    const j = journey([[-4.8, 0, 0.1, 0, 0], [ABC.A[0], 0, Z, 1, 10], [ABC.B[0], 0, Z, 11, 20], [ABC.C[0], 0, Z, 21, 29], [6.2, 0, 0.1, 30, 31]], 31);
    list.push({ type: 'mover', id: 'abcU', unit: 'part', path: j.path, at: j.at(t) });
    list.push({ type: 'badge', id: 'abcClk', x: 0.7, y: -2.4, z: 2.8, big: true, tone: 'accent', text: `10 + 10 + 10 → ${Math.min(30, Math.round(t * 31))} {min}` });
    return list;
  }

  PL.lesson('c4-flowchart', {
    part: 'ch4', order: 30,
    title: 'The process flowchart: Wonder Shed',
    floor: [-7.2, -3.1, 17.8, 6.6],
    steps: [
      {
        kind: 'concept',
        objs: shed({ flows: true, wip: (i) => [0, 2, 3, 2, 3, 2, 2, 3, 2][i] }),
        text: {
          label: 'A flowchart you can walk through',
          body: [
            'A process flowchart answers: which activities, in what order, through which buffers, done by whom? Here it is as a real shop floor:',
            '<ul><li><b>Activity</b> = a station where work is done.</li><li><b>Flow</b> = parts moving from one station to the next (precedence).</li><li><b>Buffer</b> = a pile of parts waiting in front of a station.</li><li><b>Start / end</b> = the pile of steel sheets / the finished sheds.</li><li><b>Resource</b> = the worker or machine that does the activity.</li></ul>',
          ],
        },
      },
      {
        kind: 'example',
        objs: shed({ flows: true, sub: (i) => ({ 1: '→ 2, 3', 2: '→ 4', 3: '→ 5', 4: '→ 6', 5: '→ 7', 6: '→ 7', 7: '→ 8', 8: '→ {out}' })[i] }),
        text: {
          label: 'Wonder Shed: 8 activities',
          body: [
            '<strong>1</strong> separate the roof and base material → roof line: <strong>3</strong> punch roof → <strong>5</strong> form roof; base line: <strong>2</strong> punch base → <strong>4</strong> form base → <strong>6</strong> subassemble base → both meet at <strong>7</strong> assemble → <strong>8</strong> inspect.',
            'Watch the floor: red roofs and blue bases travel on separate lines <em>at the same time</em> and meet at assembly. Each sign says where its output goes next.',
          ],
          note: { title: 'Paths', text: 'Roof path: 1→3→5→7→8. Base path: 1→2→4→6→7→8.' },
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => abc(t),
        text: {
          label: 'In a single line, times add up',
          body: [
            'Start simple: three activities A, B, C in a row, 10 minutes each. A unit must finish A before B, and B before C. Play.',
            '<span class="f">Flow time = 10 + 10 + 10 = 30 min</span>',
            'In a single line the flow time is the <strong>sum</strong> of the flow times. With parallel lines (like Wonder Shed) it is not — see the next lesson.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: shed({ sub: (i) => (i === 4 ? '4.1 → 4.2 → 4.3' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 4 ? 'accent' : undefined), dim: (i) => i !== 4 }),
        text: {
          label: 'Zoom into one station',
          body: [
            'Any activity can be "exploded" into its own little process. Form base (4) is really three steps in a row: <strong>4.1 form the front side → 4.2 form the back side → 4.3 inspect the base</strong>.',
            'Pick the level of detail that answers your question: one station per activity for the whole plant, sub-steps when you want to speed one station up.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: shed({ flows: true, wip: (i) => (i === 7 ? 4 : 1), wipCount: (i) => (i === 7 ? '{c4_roofWaits}' : null) }),
        text: {
          label: 'Watch-outs when you draw it',
          body: [
            '<ul><li>Draw the process as it <em>really</em> runs, not as the manual says. Walk the floor.</li><li>Show the buffers: parts spend most of their time waiting in piles, not at stations.</li><li>Parallel lines meet where an activity needs <em>all</em> its inputs (assembly needs a roof AND a base). That is where parts pile up waiting for each other.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['a', 'b', 'c'], answer: 2 },
        objs: shed({ flows: true }),
        text: {
          label: 'Task: read the flowchart',
          body: ['While a <strong>roof</strong> is being formed at station 5, which activities can be working on the base of the <em>same</em> shed?'],
          choices: ['Only 7 assemble', 'Only 1 separate', '2, 4 or 6 (the base line)'],
        },
      },
      {
        kind: 'solution', dur: 16,
        objs: (t) => shed({ baseStyle: 'glow', tone: (i) => ([2, 4, 6].includes(i) ? 'accent' : undefined) }).concat(shedRace(150).objs(t), [wsClock(150)]),
        text: {
          label: 'Solution',
          body: [
            'After activity 1 the roof and the base are separate units on separate lines. While the roof is at 5, its base is somewhere on the base line: <strong>2, 4 or 6</strong>.',
            'Assembly (7) cannot start until both arrive, and activity 1 is already finished. Play the race to see it.',
          ],
        },
      },
    ],
  });

  /* ---------- 4. Critical path ---------- */
  PL.lesson('c4-critical', {
    part: 'ch4', order: 40,
    title: 'Critical path: the longest path rules',
    floor: [-7.2, -3.1, 17.8, 6.6],
    steps: [
      {
        kind: 'example',
        objs: shed(),
        text: {
          label: 'Flow time of every activity',
          body: [
            'Each sign shows the <strong>flow time</strong> of one Wonder Shed activity in minutes: work plus waiting in front of it (book Table 4.2).',
            'Question: how long does one shed take, from steel sheet to inspected shed?',
          ],
        },
      },
      {
        kind: 'sim', dur: 16,
        objs: (t) => shed().concat(shedRace(150).objs(t), [wsClock(150)]),
        text: {
          label: 'Race: the roof and the base',
          body: [
            'Press play. One sheet is separated (20 min). Then a red roof and a blue base set off on their own lines at the same moment.',
            'Roof to assembly: <span class="f">20 + 25 + 20 = 65 min</span>',
            'Base to assembly: <span class="f">20 + 35 + 10 + 30 = 95 min</span>',
            'Assembly needs both, so the roof <strong>sits and waits 30 minutes</strong> for the base. Then 15 min assembly and 40 min inspection: the shed is done after <strong>150 min</strong>.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: shed({ tone: (i) => ([3, 5].includes(i) ? undefined : 'accent'), baseStyle: 'glow', extra: pathBadges('{c4_roofLine}: 120', '20+35+10+30+15+40 = 150') }),
        text: {
          label: 'Flow time = the longest path',
          body: [
            'A path is a chain of activities from start to end. Wonder Shed has two:',
            '<span class="f">Roof: 1→3→5→7→8 = 20+25+20+15+40 = 120 min</span>',
            '<span class="f">Base: 1→2→4→6→7→8 = 150 min</span>',
            'A shed is finished only when its slowest part is through, so:',
            '<span class="f">Process flow time = max(120, 150) = 150 min</span>',
            'The longest path is the <strong>critical path</strong> (glowing). Activities 1, 2, 4, 6, 7, 8 are <strong>critical</strong>.',
          ],
          note: { title: 'Why not add everything?', text: '20+35+25+10+20+30+15+40 = 195 min is wrong: roof and base are made at the same time, so their times overlap.' },
        },
      },
      {
        kind: 'edge',
        objs: shed({ sub: (i) => (i === 2 ? '35 + 10 {min}' : (i === 3 ? '25 + 10 {min}' : WS_FLOW[i] + ' {min}')), tone: (i) => (i === 2 ? 'red' : (i === 3 ? 'green' : undefined)), status: (i) => ([2, 3].includes(i) ? 'alert' : 'run'), extra: pathBadges('120 + 10 = 130 ✓', '150 + 10 = 160', 'green', 'red') }),
        text: {
          label: 'Not every delay hurts',
          body: [
            'Two machines each lose 10 minutes:',
            '<ul><li>Punch <b>base</b> (critical): base path 150 → 160. Every shed is 10 min late.</li><li>Punch <b>roof</b> (not critical): roof path 120 → 130, still below 150. The shed is <b>not</b> late — the roof just waits 20 instead of 30 min at assembly.</li></ul>',
            'So: manage the critical activities tightly; the others have room to spare (slack, next lesson).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 160, tol: 0.5 },
        objs: shed({ sub: (i) => (i === 3 ? '25 + 40 = ? {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 3 ? 'red' : undefined), status: (i) => (i === 3 ? 'alert' : 'run') }),
        text: {
          label: 'Task: the roof press jams',
          body: [
            'The roof press (activity 3) jams. Punching the roof now takes <strong>40 minutes longer</strong>: 65 min instead of 25. All other flow times stay the same.',
            '<strong>What is the flow time of a shed now?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution', dur: 16,
        objs: (t) => shed({ sub: (i) => (i === 3 ? '65 {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => ([1, 3, 5, 7, 8].includes(i) ? 'accent' : undefined), roofStyle: 'glow' })
          .concat(shedRace(160, { flow: { 3: 65 } }).objs(t), [wsClock(160)]),
        text: {
          label: 'Solution: the critical path moves',
          body: [
            '<span class="f">Roof: 20 + 65 + 20 + 15 + 40 = 160 min</span>',
            '<span class="f">Base: 20 + 35 + 10 + 30 + 15 + 40 = 150 min</span>',
            'Flow time = max(160, 150) = <strong>160 min</strong>. The delay was 40 min, but the roof had 30 min to spare, so the shed is only <strong>10 min</strong> later.',
            'Now the <em>roof</em> line is critical and the base waits at assembly. Play the race.',
          ],
          note: { title: 'Watch-out', text: 'The critical path is not fixed. A big enough delay on another path makes that path critical.' },
        },
      },
    ],
  });

  /* ---------- 5. Critical path method (App 4.2) ---------- */
  const CPM = { 1: [0, 20, 0, 20], 2: [20, 55, 20, 55], 3: [20, 45, 50, 75], 4: [55, 65, 55, 65], 5: [45, 65, 75, 95], 6: [65, 95, 65, 95], 7: [95, 110, 95, 110], 8: [110, 150, 110, 150] };
  const slackOf = (i) => CPM[i][2] - CPM[i][0];
  PL.lesson('c4-cpm', {
    part: 'ch4', order: 50,
    title: 'Critical path method: earliest, latest, slack',
    floor: [-7.2, -3.1, 17.8, 6.6],
    steps: [
      {
        kind: 'concept', dur: 12,
        objs: (t) => shed({
          sub: (i) => (t * 150 >= CPM[i][1] - 0.5 ? `ES ${CPM[i][0]} → EF ${CPM[i][1]}` : '…'),
          tone: (i) => (t * 150 >= CPM[i][1] - 0.5 ? 'blue' : undefined),
        }).concat([wsClock(150, 'blue')]),
        text: {
          label: 'Forward pass: earliest times',
          body: [
            'For big processes you cannot list every path. The <strong>critical path method</strong> walks the flowchart twice.',
            '<strong>Forward pass</strong> (play): each activity starts as soon as <em>all</em> its predecessors are done.',
            '<span class="f">ES = max(EF of predecessors),  EF = ES + flow time</span>',
            'Assemble (7) needs the roof (EF 65) and the base (EF 95): <span class="f">ES = max(65, 95) = 95</span>. The end comes at EF = 150.',
          ],
        },
      },
      {
        kind: 'concept', dur: 12,
        objs: (t) => shed({
          sub: (i) => (t * 150 >= 150 - CPM[i][3] - 0.5 ? `LS ${CPM[i][2]} → LF ${CPM[i][3]}` : '…'),
          tone: (i) => (t * 150 >= 150 - CPM[i][3] - 0.5 ? 'amber' : undefined),
        }).concat([wsClock(150, 'amber', (t) => `${150 - Math.round(t * 150)} {min}`)]),
        text: {
          label: 'Backward pass: latest times',
          body: [
            'Now walk back from the end, which must stay at 150 (play — the clock runs backwards). Each activity may finish as late as its successors allow:',
            '<span class="f">LF = min(LS of successors),  LS = LF − flow time</span>',
            'Separate (1) feeds punch base (LS 20) and punch roof (LS 50): <span class="f">LF = min(20, 50) = 20</span>.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const S = Math.round(PL.keys([0, 20], [0.2, 20], [0.85, 50], [1, 50])(t));
          return shed({ sub: (i) => `{c4_slack} ${slackOf(i)}`, tone: (i) => (slackOf(i) ? 'green' : 'accent'), roofStyle: 'green', baseStyle: 'glow' })
            .concat([
              { type: 'pile', id: 'cpmPark', unit: 'roof', x: 0.5, y: -2.6, cols: 1, rows: 1, n: 1, count: () => `{c4_start} ${S}`, tone: S === 50 ? 'red' : 'green' },
              { type: 'badge', id: 'slk', x: 6.4, y: -3.2, z: 3.2, big: true, tone: S === 50 ? 'red' : 'green', text: `${S} + 25 + 20 = ${S + 45} ≤ 95` },
            ]);
        },
        text: {
          label: 'Slack = LS − ES',
          body: [
            '<span class="f">Slack = LS − ES = LF − EF</span>',
            'Play: the roof starts punching later and later — at 20, 30, 40 … 50. As long as <em>start + 25 + 20 ≤ 95</em> it still reaches assembly when the base does. Start at 50 is the limit.',
            '<span class="f">Slack of 3 = 50 − 20 = 30 min</span>',
            'Critical activities (1, 2, 4, 6, 7, 8) have <strong>slack 0</strong>. That is the precise definition of the critical path.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: shed({ sub: (i) => `{c4_slack} ${slackOf(i)}`, tone: (i) => (slackOf(i) ? 'green' : 'accent'), roofStyle: 'green' }),
        text: {
          label: 'Slack is shared along a path',
          body: [
            'Activities 3 and 5 each show 30 min slack — but it is the <em>same</em> 30 minutes. If punch roof uses 20 of it, form roof has only 10 left.',
            'Slack belongs to the path, not to each activity separately. Do not "spend" it twice.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 20, tol: 0.5 },
        objs: shed({ sub: (i) => (i === 6 ? '30 → 20 {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 6 ? 'green' : undefined) }),
        text: {
          label: 'Task: a faster subassembly',
          body: [
            'Wonder Shed improves subassembly (6): its flow time drops from 30 to <strong>20 min</strong>. Everything else stays as before.',
            '<strong>How much slack do the roof activities have now?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution',
        objs: shed({ sub: (i) => (i === 6 ? '20 {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => ([3, 5].includes(i) ? 'green' : 'accent'), extra: pathBadges('{c4_roofLine}: 120', '20+35+10+20+15+40 = 140') }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Base path = 20 + 35 + 10 + 20 + 15 + 40 = 140 min</span>',
            '<span class="f">Roof path = 120 min</span>',
            '<span class="f">Slack = 140 − 120 = 20 min</span>',
            'The base line is still critical, so the shed now takes 140 min. Speed it up by 20 more minutes and the roof becomes critical too.',
          ],
        },
      },
    ],
  });

  /* ---------- 6. Theoretical flow time & efficiency ---------- */
  const BASE_PATH = [1, 2, 4, 6, 7, 8];
  function basePassage(total) {
    const stops = [[-6.3, 0.6, 0.1, 0, 0]];
    const win = [];
    let s = 0;
    BASE_PATH.forEach((i) => {
      const f = WS_FLOW[i], w = WS_WORK[i];
      const [x, y] = WS[i];
      stops.push([x - 1.0, y + 0.5, 0.15, s + 1, s + f - w - 0.6]);
      stops.push([x, y, Z, s + f - w, s + f - 0.8]);
      win.push({ wait: [s, s + f - w], work: [s + f - w, s + f] });
      s += f;
    });
    stops.push([10.2, -0.2, 0, s, s + 4]);
    const j = journey(stops, total);
    const ov = (m, a) => Math.max(0, Math.min(m, a[1]) - a[0]);
    const count = (m) => win.reduce((acc, w) => ({ wait: acc.wait + ov(m, w.wait), work: acc.work + ov(m, w.work) }), { wait: 0, work: 0 });
    const state = (m) => { for (const w of win) { if (m >= w.wait[0] && m < w.wait[1]) return 'wait'; if (m >= w.work[0] && m < w.work[1]) return 'work'; } return ''; };
    return { j, count, state };
  }

  PL.lesson('c4-efficiency', {
    part: 'ch4', order: 60,
    title: 'Theoretical flow time & flow-time efficiency',
    floor: [-7.2, -3.1, 17.8, 6.6],
    steps: [
      {
        kind: 'concept',
        objs: shed({ flows: true, wip: (i) => [0, 3, 6, 3, 2, 3, 5, 3, 6][i], sub: (i) => `{c4_work} ${WS_WORK[i]} · {c4_wait} ${WS_FLOW[i] - WS_WORK[i]}` }),
        text: {
          label: 'Work time vs waiting time',
          body: [
            'Look at any station: one part is being worked on, the rest lie in the red pile and <strong>wait</strong>.',
            '<span class="f">Flow time = activity time + waiting time</span>',
            'At punch base (2) the work takes 15 min, but the part spends 35 min there: 20 of them in the pile.',
          ],
        },
      },
      {
        kind: 'formula', dur: 20,
        objs: (t) => {
          const bp = basePassage(156);
          const m = t * 156, c = bp.count(m), st = bp.state(m);
          return shed({ wip: (i) => (BASE_PATH.includes(i) ? 3 : 1), dim: (i) => !BASE_PATH.includes(i), sub: (i) => `${WS_WORK[i]} + ${WS_FLOW[i] - WS_WORK[i]}` }).concat([
            { type: 'mover', id: 'bpU', unit: 'base', path: bp.j.path, at: bp.j.at(t), label: st === 'wait' ? '{c4_waiting}' : (st === 'work' ? '{c4_working}' : null), tone: st === 'wait' ? 'red' : 'green' },
            { type: 'badge', id: 'cWork', x: 2.5, y: -3.4, z: 3.2, big: true, tone: 'green', text: `{c4_work} ${Math.round(c.work)}` },
            { type: 'badge', id: 'cWait', x: 6, y: -3.4, z: 3.2, big: true, tone: 'red', text: `{c4_wait} ${Math.round(c.wait)}` },
          ]);
        },
        text: {
          label: 'Follow one base: green vs red minutes',
          body: [
            'Play. One base travels the critical path. Each sign shows <em>work + wait</em>. The green counter adds minutes of work, the red counter minutes in piles.',
            'At the end: <strong>60 min of work</strong> (5+15+5+10+10+15) and <strong>90 min of waiting</strong>.',
            '<span class="f">150 = 60 + 90</span>',
            'The 60 min of pure work along the critical path is the <strong>theoretical flow time</strong>: how long a shed would take if it never waited.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: shed({ sub: (i) => `{c4_work} ${WS_WORK[i]} {min}`, tone: (i) => ([3, 5].includes(i) ? undefined : 'green'), baseStyle: 'glow', extra: pathBadges('{c4_roofLine}: 45', '60 / 150 = 40%', 'soft', 'accent') }),
        text: {
          label: 'Flow-time efficiency',
          body: [
            'Theoretical flow time uses <em>activity</em> times on each path: roof 5+10+5+10+15 = 45 min, base 5+15+5+10+10+15 = <strong>60 min</strong> → theoretical flow time = 60 min.',
            '<span class="f">Flow-time efficiency = theoretical flow time / flow time</span>',
            '<span class="f">= 60 / 150 = 40%</span>',
            'Only 40% of the time a shed is in the plant is someone working on it; 60% of the time it lies in piles.',
          ],
          note: { title: 'Watch-out', text: 'The critical path for theoretical time can differ from the one for real flow time, because waiting differs between paths. Recompute it with activity times.' },
        },
      },
      {
        kind: 'edge',
        objs: shed({ wip: (i) => [0, 6, 8, 6, 4, 6, 8, 8, 8][i], tone: () => 'red', sub: () => '…' }),
        text: {
          label: 'Real offices are far worse',
          body: [
            'Blackburn (1992) measured white-collar processes:',
            '<ul><li>Life insurance, new policy: 72 h for 7 min of work → <b>0.16%</b></li><li>Packaging, new graphic design: 18 days for 2 h → <b>0.14%</b></li><li>Bank, consumer loan: 24 h for 34 min → <b>2.36%</b></li><li>Hospital, patient billing: 10 days for 3 h → <b>3.75%</b></li><li>Auto maker, financial closing: 11 days for 5 h → <b>5.68%</b></li></ul>',
            'Picture a file that lies in piles 99% of its life. Waiting, not work, is usually the main target.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: shed({ sub: (i) => `{c4_work} ${WS_WORK[i]} {min}`, tone: (i) => ({ 2: 'green', 3: 'green', 4: 'green', 5: 'green', 6: 'green', 7: 'green', 1: 'red', 8: 'red' })[i] }),
        text: {
          label: 'Even work time is not all value',
          body: [
            'Theoretical flow time = <strong>value-adding</strong> time (punching, forming, assembling — what the customer pays for, green) + <strong>non-value-adding</strong> time (separating material, inspecting, moving, forms, approvals — red).',
            'So 40% efficiency is an upper bound on how much of the time really creates value.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 50, tol: 0.5 },
        objs: shed({ wip: (i) => [0, 1, 3, 1, 1, 1, 2, 2, 2][i], extra: pathBadges('…', '150 → 120 {min}', 'soft', 'green') }),
        text: {
          label: 'Task: cut the piles',
          body: [
            'Wonder Shed shrinks its piles so that the average flow time of a shed falls from 150 to <strong>120 min</strong>. The work itself does not change.',
            '<strong>What is the new flow-time efficiency (in %)?</strong>',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: shed({ wip: (i) => [0, 1, 3, 1, 1, 1, 2, 2, 2][i], baseStyle: 'glow', extra: pathBadges('…', '60 / 120 = 50%', 'soft', 'green') }),
        text: {
          label: 'Solution',
          body: [
            'The theoretical flow time is still 60 min (the work did not change).',
            '<span class="f">Efficiency = 60 / 120 = 50%</span>',
            'The shed now spends 60 min being worked on and 60 min waiting.',
          ],
        },
      },
    ],
  });

  /* ================================================================== *
   *  7. Valley of Hope Hospital — X-ray service (Ex 4.6)
   * ================================================================== */
  const VH = { doc: [-5.6, 0], form: [-0.8, -1.9], recep: [1.0, 0.2], booth: [3, 2.2], xray: [4.8, 0.2], dev: [7.2, -1.6] };
  function hospital(o) {
    o = o || {};
    const m = (id, look, p, label, sub, tone, extra) => Object.assign({ type: 'machine', id, look, x: p[0], y: p[1], label, sub: o.sub && o.sub(id) != null ? o.sub(id) : sub, tone: o.tone ? o.tone(id) : tone, status: 'run' }, extra || {});
    return [
      { type: 'zone', id: 'vhLab', x: -1.8, y: -2.8, w: 10.4, d: 5.6, label: '{c4_lab}' },
      m('vhDoc', 'building', VH.doc, '{c4_physician}', null, undefined, { w: 2.4, d: 2, h: 1.2, icon: 'cross', status: null }),
      m('vhForm', 'desk', VH.form, '{c4_formDesk}', '6 {min}', undefined, { crew: 1, crewAt: [0, -0.7] }),
      m('vhRecep', 'desk', VH.recep, '{c4_reception}', '5 {min}', undefined, { crew: 1, crewAt: [0, -0.7] }),
      m('vhBooth', 'board', VH.booth, '{c4_change}', '3 + 3 {min}', undefined, { w: 1.1, h: 1.2, status: null }),
      m('vhXray', 'scanner', VH.xray, '{c4_xray}', '7.5 {min}', 'green', { crew: 1, crewAt: [0, -0.9] }),
      m('vhDev', 'station', VH.dev, '{c4_develop}', '15 + 2.5 {min}', 'green', { crew: 1, crewAt: [0, -0.85] }),
      ...(o.extra || []),
    ];
  }
  /* the theoretical (no-wait) run; o.req = minutes of the request trip (default 20) */
  function hospRace(o) {
    o = o || {};
    const req = o.req == null ? 20 : o.req;
    const formEnd = req + 6;
    const start4 = Math.max(7, formEnd);
    const e4 = start4 + 5, e5 = e4 + 3, e6 = e5 + 7.5, e8 = e6 + 17.5;
    const pEnd = e8 + 10, fEnd = e8 + 20;
    const total = Math.max(pEnd, fEnd);
    const T = total + 3;
    const pat = journey([
      [-4.2, 1.4, 0, 0, 0], [0, 1.4, 0, 7, start4], [VH.recep[0], VH.recep[1] + 0.8, 0, start4 + 0.5, e4 - 0.3], [VH.booth[0], VH.booth[1] + 0.5, 0, e4, e5 - 0.3],
      [VH.xray[0] - 1.0, VH.xray[1] + 0.1, 0, e5, e6 - 0.3], [VH.booth[0] + 0.3, VH.booth[1] + 0.5, 0, e6 + 0.5, e8 + 3], [-4.2, 1.4, 0, pEnd, T],
    ], T);
    const reqJ = journey([[-4.3, -0.6, 1.0, 0, 0], [VH.form[0], VH.form[1], 0.75, Math.max(0.01, req), formEnd], [VH.recep[0], VH.recep[1], 0.75, formEnd + 0.5, T]], T);
    const msg = journey([[-4.3, -1.0, 0, 0, 0], [VH.form[0] - 1, VH.form[1] + 0.2, 0, Math.max(0.01, req), e8], [VH.dev[0] - 1, VH.dev[1] + 0.3, 0, e8 + 0.5, e8 + 1], [-4.3, -1.0, 0, fEnd, T]], T);
    const film = journey([[VH.xray[0], VH.xray[1], 1.3, 0, e6], [VH.dev[0], VH.dev[1], 1.0, e6 + 0.5, e8 + 1], [-4.3, -1.0, 1.0, fEnd, T]], T);
    const objs = (t) => {
      const mm = t * T;
      const waitP = mm >= 7 && mm < start4;
      const list = [
        { type: 'mover', id: 'vhPat', unit: 'person', mat: 'm-yellow', path: pat.path, at: pat.at(t), label: waitP ? '{c4_waiting}' : (mm < 7 || (mm > e8 + 3 && mm < pEnd) ? '{c4_patient}' : null), tone: waitP ? 'red' : 'soft' },
        { type: 'mover', id: 'vhMsg', unit: 'worker', mat: 'm-dark', path: msg.path, at: msg.at(t), label: mm < req ? '{c4_request}' : (mm > e8 && mm < fEnd ? '{c4_film}' : null), tone: 'soft' },
      ];
      if (mm < start4 + 5) list.push({ type: 'mover', id: 'vhReq', unit: 'doc', path: reqJ.path, at: reqJ.at(t) });
      if (mm >= e6) list.push({ type: 'mover', id: 'vhFilm', unit: 'doc', mat: 'm-blue', path: film.path, at: film.at(t) });
      return list;
    };
    return { objs, T };
  }
  const vhClock = (T, done, tone) => ({ type: 'badge', id: 'clk', x: 4.5, y: -3.2, z: 2.4, big: true, tone: tone || 'accent', text: (t) => `${F(Math.min(done, t * T), 1)} {min}` });

  PL.lesson('c4-xray', {
    part: 'ch4', order: 70,
    title: 'Valley of Hope: X-ray flow-time efficiency',
    floor: [-7.4, -3.3, 16.6, 6.6],
    steps: [
      {
        kind: 'example',
        objs: hospital(),
        text: {
          label: 'An X-ray at Valley of Hope Hospital',
          body: [
            'A physician sends a patient for an X-ray. Flow unit: the patient. <strong>Entry</strong>: the patient leaves the physician\'s office. <strong>Exit</strong>: the patient AND the X-ray film are both back at the physician.',
            'Eleven activities (minutes): 1 patient walks to the lab 7 · 2 messenger carries the request 20 · 3 technician fills a form 6 · 4 receptionist does insurance 5 · 5 patient undresses 3 · <b>6 X-ray taken 7.5</b> · <b>7 film developed 15</b> · 8 film prepared 2.5 · 9 patient dresses 3 · 10 patient walks back 7 · 11 messenger carries the film 20.',
            'A sample of 50 patients showed an average flow time of <strong>154 minutes</strong>.',
          ],
        },
      },
      {
        kind: 'sim', dur: 18,
        objs: (t) => { const r = hospRace(); return hospital().concat(r.objs(t), [vhClock(r.T, 79)]); },
        text: {
          label: 'Without any waiting: two travellers',
          body: [
            'Play: a run with zero waiting. The patient (yellow) walks 7 min, but the messenger with the request needs 20 min, then the form takes 6 min. The patient stands at reception until min 26.',
            'Then insurance, undressing, X-ray, developing: the film is ready at min 59. The patient dresses and walks back (done at 69); the messenger carries the film back (done at <strong>79</strong>).',
          ],
        },
      },
      {
        kind: 'formula',
        objs: hospital({ extra: [B('p1', -3.8, 2.7, 0.2, '1-4-5-6-7-8-9-10 = 50', 'soft'), B('p2', 6.5, 2.7, 0, '2-3-4-5-6-7-8-9-10 = 69', 'soft'), B('p3', -2.4, -3.2, 2.4, '1-4-5-6-7-8-11 = 60', 'soft'), B('p4', 4.4, -3.2, 2.4, '2-3-4-5-6-7-8-11 = 79', 'accent', true)] }),
        text: {
          label: 'Theoretical flow time = 79 min',
          body: [
            'Four paths lead from entry to exit (patient walk or request trip at the start; patient return or film return at the end):',
            '<span class="f">1-4-5-6-7-8-9-10 = 50 min</span><span class="f">2-3-4-5-6-7-8-9-10 = 69 min</span><span class="f">1-4-5-6-7-8-11 = 60 min</span><span class="f">2-3-4-5-6-7-8-11 = 79 min</span>',
            'The longest is the critical path: <strong>theoretical flow time = 79 min</strong>.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => hospital({ extra: [
          { type: 'pile', id: 'vhQ', unit: 'person', x: 0.1, y: 1.4, dir: [-1, 0], cols: 6, gap: 0.45, n: PL.keys([0, 0], [0.5, 6], [1, 6])(t), mat: 'm-yellow', tone: 'red', count: () => '{c4_waiting}' },
          B('eff', 4.5, -3.2, 2.4, t < 0.5 ? `79 / ${Math.round(79 + 75 * t * 2)}` : '79 / 154 = 51%', 'accent', true),
        ] }),
        text: {
          label: 'Flow-time efficiency = 51%',
          body: [
            'Real patients wait: in the hallway, at reception, for the film, for the messenger. Measured flow time: 154 min instead of 79.',
            '<span class="f">Efficiency = 79 / 154 = 51%</span>',
            'About half of a patient\'s time is spent waiting in line.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: hospital({ tone: (id) => (['vhXray', 'vhDev'].includes(id) ? 'green' : (id === 'vhDoc' ? undefined : 'red')), extra: [B('va', 4.4, -3.2, 2.4, '7.5 + 15 = 22.5 {min}', 'green', true)] }),
        text: {
          label: 'How much of it adds value?',
          body: [
            'Only taking the X-ray (7.5 min) and developing it (15 min) add value: <strong>22.5 min</strong>. Walking, carrying papers, forms, insurance, undressing are needed today but add nothing the patient pays for.',
            '<span class="f">22.5 / 154 < 15%</span>',
            'So "51% efficiency" still overstates the useful part. Look at both numbers.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 60, tol: 0.5 },
        objs: hospital({ extra: [B('el', -3.4, -2.4, 1.8, '{c4_request}: 20 → 0 {min}', 'green', true)] }),
        text: {
          label: 'Task: send the request electronically',
          body: [
            'The physician now sends the X-ray request by computer: activity 2 (messenger with the request, 20 min) takes <strong>0 min</strong>. Everything else is unchanged; the film still goes back by messenger.',
            '<strong>What is the new theoretical flow time?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution', dur: 16,
        objs: (t) => { const r = hospRace({ req: 0 }); return hospital().concat(r.objs(t), [vhClock(r.T, 60, 'green')]); },
        text: {
          label: 'Solution: the critical path switches',
          body: [
            'Recompute the four paths with activity 2 = 0:',
            '<span class="f">1-4-…-9-10 = 50 · 2-3-4-…-9-10 = 30 · 1-4-…-8-11 = 60 · 2-3-4-…-8-11 = 59</span>',
            'Maximum: <strong>60 min</strong>. Now the patient\'s 7-min walk (path 1) is on the critical path, not the request. Removing 20 min saved only 19 min.',
          ],
          note: { title: 'Lesson', text: 'After every improvement, find the critical path again: the next fix may be somewhere else (here: the film return trip, 20 min).' },
        },
      },
    ],
  });

  /* ================================================================== *
   *  Zhang & Associates — levers (4.5, 4.5.6)
   * ================================================================== */
  const ZH = { home: [-6, 0], meet: [-1.9, 0.1], adv: [0.9, -1.7], para: [1.1, 1.6], advp: [4.4, 0] };
  function zhang(o) {
    o = o || {};
    const d = (id, p, label, crew, extra) => Object.assign({ type: 'machine', id, look: 'desk', x: p[0], y: p[1], label, crew, crewAt: [0, -0.75], tone: o.tone ? o.tone(id) : undefined, status: 'run', sub: o.sub ? o.sub(id) : null }, extra || {});
    return [
      { type: 'zone', id: 'zOffice', x: -3.8, y: -2.8, w: 9.6, d: 5.4, label: 'Zhang & Associates' },
      { type: 'machine', id: 'zHome', look: 'building', x: ZH.home[0], y: ZH.home[1], w: 2, d: 1.8, h: 1.1, label: '{c4_home}', sub: o.homeSub, tone: o.tone ? o.tone('zHome') : undefined },
      d('zMeet', ZH.meet, '{c4_meeting}', 0, { w: 1.6, d: 1, status: null }),
      d('zAdv', ZH.adv, '{c4_adviser}', 1),
      d('zPara', ZH.para, '{c4_paraplanner}', 1),
      d('zAdvp', ZH.advp, '{c4_advanced}', 2),
      ...(o.extra || []),
    ];
  }
  const zp = (k, t0, t1, dx, dy, z) => [ZH[k][0] + (dx || 0), ZH[k][1] + (dy || 0), z == null ? 0.75 : z, t0, t1];
  const HOME = (t0, t1) => zp('home', t0, t1, 0.8, 0.9, 0.1);
  const client = (atMeet) => ({ type: 'person', id: 'zClient', x: atMeet ? ZH.meet[0] - 0.2 : ZH.home[0] + 1.3, y: atMeet ? ZH.meet[1] + 0.8 : ZH.home[1] + 1.3, mat: 'm-yellow' });
  /* old process — the client file (time unit ≈ day, 0..36) */
  function zhangOld(t) {
    const T = 36;
    const file = journey([HOME(0, 0), zp('meet', 1.5, 3), zp('adv', 4, 6), zp('para', 7, 10), zp('adv', 11, 12), HOME(13, 14), zp('adv', 15, 16), zp('para', 17, 19), zp('advp', 20, 24), zp('adv', 25, 26), zp('meet', 27, 28), HOME(29, 31), zp('meet', 32.5, T)], T);
    const m = t * T;
    const meets = m >= 32.5 ? 3 : (m >= 27 ? 2 : (m >= 1.5 ? 1 : 0));
    const atMeet = (m >= 1.5 && m < 3.5) || (m >= 27 && m < 28.5) || m >= 32.5;
    return [
      { type: 'mover', id: 'zFile', unit: 'doc', mat: 'm-yellow', path: file.path, at: file.at(t), label: m > 11 && m < 16 ? '{c4_missing}' : null, tone: 'red' },
      client(atMeet),
      B('zMeets', -3.4, -3.6, 2.2, `${meets} {c4_meetings}`, 'red', true),
      B('zWeeks', 2.2, -3.6, 2.6, `{c4_weeks}: ${F(Math.min(5, m / 7), 1)}`, 'accent', true),
    ];
  }
  function zhangNew(t) {
    const T = 16;
    const hw = journey([HOME(0, 2), zp('meet', 3, 5, -0.3)], T);
    const fa = journey([zp('meet', 0, 5, -0.3), zp('para', 6, 11), HOME(12, 13), zp('meet', 14, T)], T);
    const fb = journey([zp('meet', 0, 5, 0.3), zp('advp', 6, 9), zp('para', 10, T, 0.3)], T);
    const m = t * T;
    const joint = m >= 3 && m < 5.5;
    const f = m < 5 ? hw : fa;
    const list = [
      { type: 'mover', id: 'zFile', unit: 'doc', mat: 'm-yellow', path: f.path, at: f.at(t), label: m < 2 ? '{c4_homework}' : null, tone: 'green' },
      client(joint || m >= 14),
      { type: 'person', id: 'zP1', x: joint ? ZH.meet[0] + 0.9 : ZH.para[0] + 1.1, y: joint ? ZH.meet[1] + 0.5 : ZH.para[1] - 0.4, mat: 'm-green' },
      { type: 'person', id: 'zP2', x: joint ? ZH.meet[0] + 0.9 : ZH.advp[0] + 1.1, y: joint ? ZH.meet[1] - 0.3 : ZH.advp[1] - 0.4, mat: 'm-green' },
      B('zMeets', -3.4, -3.6, 2.2, `${m >= 14 ? 2 : (m >= 3 ? 1 : 0)} {c4_meetings}`, 'green', true),
      B('zWeeks', 2.2, -3.6, 2.6, `{c4_weeks}: ${F(Math.min(2, m / 8), 1)}`, 'green', true),
    ];
    if (m >= 5 && m < 10.5) list.push({ type: 'mover', id: 'zFile2', unit: 'doc', mat: 'm-blue', path: fb.path, at: fb.at(t) });
    return list;
  }

  PL.lesson('c4-parallel', {
    part: 'ch4', order: 80,
    title: 'Lever 1: move work off the critical path',
    floor: [-7.6, -3.4, 14.2, 6.4],
    steps: [
      {
        kind: 'concept',
        objs: zhang({}),
        text: {
          label: 'Where to push: only the critical path',
          body: [
            'Flow time = activity time + waiting. Waiting is attacked with tools from later chapters (less congestion, smaller batches, smaller safety buffers, synchronised flows). This lesson and the next ones are about <strong>activity time</strong>.',
            'Rule number one: work on the <strong>critical path</strong>. Making roof punching at Wonder Shed 10 minutes faster saves nothing — the shed still takes 150 min. It may save cost or capacity, but not flow time.',
            'Our example: the Zhang & Associates financial-advisory branch.',
          ],
        },
      },
      {
        kind: 'example', dur: 18,
        objs: (t) => zhang({}).concat(zhangOld(t)),
        text: {
          label: 'Zhang & Associates: the old way',
          body: [
            'A branch of American Express. New wealthy clients waited <strong>4–6 weeks</strong> for a financial plan. Play:',
            '<ul><li>Meeting 1: the adviser takes notes.</li><li>A paraplanner types them in and drafts a plan — information is missing, so the file goes back through the adviser to the client.</li><li>Advanced planning (attorneys, CPAs) reviews complex cases.</li><li>Meeting 2: the plan is presented; the client takes it home.</li><li>Meeting 3: sign (complex cases need a 4th or 5th).</li></ul>',
            'Every step waits for the one before it: one long chain.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: zhang({ sub: (id) => ({ zPara: '5 {days}', zAdvp: '4 {days}' })[id], tone: (id) => (id === 'zPara' ? 'accent' : (id === 'zAdvp' ? 'green' : undefined)), extra: [B('zSeq', -3.4, -3.6, 2.2, '5 + 4 = 9', 'red', true), B('zPar', 2.2, -3.6, 2.6, 'max(5, 4) = 5', 'green', true)] }),
        text: {
          label: 'Same work, side by side',
          body: [
            'Suppose (illustration) paraplanning takes 5 days and advanced planning 4 days.',
            '<span class="f">In a chain: 5 + 4 = 9 days</span>',
            '<span class="f">In parallel: max(5, 4) = 5 days</span>',
            'The total work is still 9 person-days. Only the <strong>sequence</strong> changed — and with it the length of the critical path. That is the whole trick of "work in parallel".',
          ],
        },
      },
      {
        kind: 'example', dur: 14,
        objs: (t) => zhang({}).concat(zhangNew(t)),
        text: {
          label: 'Zhang: the new way',
          body: [
            'Play:',
            '<ul><li><b>Outer loop:</b> the client fills a "homework" package at home <em>before</em> meeting 1.</li><li><b>Parallel work:</b> adviser, paraplanner and the advanced planners all attend meeting 1, then each works on their part at the same time.</li><li>The paraplanner assembles one plan and mails it before meeting 2; implementation forms are pre-filled.</li><li>Meeting 2: the client approves and signs.</li></ul>',
            'Result: <strong>2 meetings, about 2 weeks</strong> instead of 4–6 weeks.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: zhang({ tone: (id) => (id === 'zHome' ? 'green' : undefined), homeSub: '{c4_homework}' }),
        text: {
          label: 'Two ways to move work, and their price',
          body: [
            '<ul><li><b>To a non-critical path:</b> software documentation and testing written alongside coding; concurrent engineering of product and process.</li><li><b>To the outer loop</b> (before or after the customer\'s own flow): hospital insurance checks and consent forms done before the patient arrives; burger patties cooked before the order.</li></ul>',
            'Watch-out: pre-cooking shortens the <em>customer\'s</em> flow time but lengthens the <em>material\'s</em> flow time, adds inventory and can hurt quality (a patty that waited is not fresh). At Zhang the price was more front-line load on paraplanners and planners.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 8, tol: 0.1 },
        objs: zhang({ sub: (id) => ({ zPara: '6 {days}', zAdvp: '4 {days}', zAdv: '2 {days}' })[id] }),
        text: {
          label: 'Task: parallel planning',
          body: [
            'Illustration: after meeting 1 the paraplanner needs <strong>6 days</strong>, advanced planning <strong>4 days</strong>, and then the adviser reviews for <strong>2 days</strong>. In the old way they worked one after another: 6 + 4 + 2 = 12 days.',
            'Now paraplanner and advanced planning work in parallel, and the adviser reviews when both are done. <strong>How many days from meeting 1 to the end of the review?</strong>',
          ],
          unit: 'days',
        },
      },
      {
        kind: 'solution',
        objs: zhang({ sub: (id) => ({ zPara: '6 {days}', zAdvp: '4 {days}', zAdv: '2 {days}' })[id], tone: (id) => (['zPara', 'zAdv'].includes(id) ? 'accent' : (id === 'zAdvp' ? 'green' : undefined)), extra: [B('zPar', 2.2, -3.6, 2.6, 'max(6, 4) + 2 = 8', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">max(6, 4) + 2 = 8 days</span>',
            'Critical path: paraplanner → adviser. Advanced planning has 2 days of slack. Saved: 12 − 8 = 4 days, with exactly the same amount of work.',
          ],
        },
      },
    ],
  });

  PL.lesson('c4-nva', {
    part: 'ch4', order: 90,
    title: 'Lever 2: remove non-value-adding work',
    floor: [-7.6, -3.4, 14.2, 6.4],
    steps: [
      {
        kind: 'concept',
        objs: zhang({ tone: (id) => (id === 'zAdvp' ? 'green' : (id === 'zMeet' ? 'red' : undefined)), sub: (id) => ({ zAdvp: '{c4_va}', zMeet: '{c4_nva}' })[id] }),
        text: {
          label: 'Value-adding or not?',
          body: [
            '<strong>Value-adding</strong> (VA): work the customer values and would pay for — designing the client\'s portfolio, forming the shed\'s roof.',
            '<strong>Non-value-adding</strong> (NVA): moving, set-ups, scheduling, sorting, storing, counting, filling forms, meetings, approvals, maintenance.',
            '"Work smarter": take NVA out of the critical path, and the flow time drops.',
          ],
        },
      },
      {
        kind: 'formula', dur: 18,
        objs: (t) => {
          const m = t * 36;
          const nva = (m > 11 && m < 16) || m >= 27;
          return zhang({}).concat(zhangOld(t).filter((o) => o.id !== 'zWeeks'), [B('zVa', 2.2, -3.6, 2.6, nva ? '{c4_nva}!' : '{c4_va} + {c4_nva}', nva ? 'red' : 'green', true)]);
        },
        text: {
          label: 'Theoretical time = VA + NVA',
          body: [
            'Play the old Zhang process again and ask of every move: would the client pay for this?',
            '<span class="f">Theoretical flow time = VA time + NVA time</span>',
            'The loop back for missing information, re-typing notes, a third or fourth meeting to re-explain the plan (red badge): all NVA. The client never even met the paraplanner who built the plan.',
          ],
        },
      },
      {
        kind: 'example',
        objs: zhang({ homeSub: '{c4_homework}', tone: (id) => (id === 'zMeet' ? 'green' : undefined), sub: (id) => (id === 'zMeet' ? '3–5 → 2' : null) }).concat([B('zMeets', -3.4, -3.6, 2.2, '2 {c4_meetings}', 'green', true)]),
        text: {
          label: 'Zhang: 3–5 meetings became 2',
          body: [
            'The homework package and the joint first meeting made the information complete from the start. The loop back to the client disappeared, and so did meeting 3 (and 4, 5).',
            'Side effects: happier clients, advisers spending more time on value-adding portfolio design, and trust between client and paraplanner. The firm extended the method to existing clients.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: zhang({ tone: (id) => (id === 'zAdv' ? 'red' : undefined), sub: (id) => (id === 'zAdv' ? '{c4_approved}?' : null) }),
        text: {
          label: 'Two kinds of NVA',
          body: [
            '<ul><li><b>Unnecessary</b> NVA: cut it outright (a duplicate approval).</li><li><b>Necessary in today\'s process</b>: it disappears only if you redesign. A sorting station for defective parts is needed — until you stop making defects.</li></ul>',
            'Ford\'s accounts payable (Hammer & Champy): clerks spent their days matching invoices with orders and receipts. Ford dropped invoices — it pays when the goods received match the order and rejects the rest. The matching work vanished.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['a', 'b', 'c'], answer: 1 },
        objs: zhang({}),
        text: {
          label: 'Task: spot the value',
          body: ['Which of these activities in a financial plan is <strong>value-adding</strong> for the client?'],
          choices: ['The paraplanner re-types the adviser\'s handwritten notes', 'The adviser designs the client\'s investment portfolio', 'A third meeting to re-explain a plan the client misunderstood'],
        },
      },
      {
        kind: 'solution',
        objs: zhang({ tone: (id) => (id === 'zAdv' ? 'green' : (id === 'zHome' ? undefined : 'red')), sub: (id) => (id === 'zAdv' ? '{c4_va}' : (id === 'zHome' ? null : '{c4_nva}')) }),
        text: {
          label: 'Solution',
          body: [
            'Portfolio design is what the client pays for: <strong>value-adding</strong>.',
            'Re-typing is needed only because the notes are handwritten (redesign: capture the data once). The extra meeting is rework caused by a plan that was not clear the first time. Both are NVA.',
          ],
        },
      },
    ],
  });

  /* ---------- Levers 4 & 5: product mix and speed (checkout) ---------- */
  function checkout(o) {
    o = o || {};
    const mats = o.mats || ['m-red', 'm-yellow', 'm-yellow'];
    return [
      { type: 'machine', id: 'coDesk', look: 'scanner', x: 2, y: 0, label: '{c4_checkout}', sub: o.sub, tone: o.tone, crew: 1, crewAt: [0, -0.9], status: 'run' },
      { type: 'pile', id: 'coQ', unit: 'person', x: 0.4, y: 0, dir: [-1, 0], gap: 1.1, n: mats.length, mats, cols: 8 },
      ...(o.bagger ? [{ type: 'person', id: 'coBag', x: 3.3, y: -0.9, hat: true, mat: 'm-green' }] : []),
      { type: 'flow', id: 'coOut', unit: 'person', mat: 'm-green', path: [[3.2, 0.5], [5.6, 0.5]], gap: o.outGap || 1.4, speed: 0.6 },
      ...(o.extra || []),
    ];
  }
  const qL = (id, x, text, tone) => ({ type: 'badge', id, x: 0.4 - 1.1 * Number(id.slice(1)), y: 0, z: Number(id.slice(1)) % 2 ? 2.15 : 1.4, text, tone: tone || 'soft' });

  PL.lesson('c4-mixspeed', {
    part: 'ch4', order: 100,
    title: 'Levers 4 & 5: quickest first, work faster',
    floor: [-5.4, -2.2, 11.8, 4.4],
    steps: [
      {
        kind: 'concept',
        objs: checkout({ extra: [qL('q0', 0.4, '30', 'red'), qL('q1', -0.4, '10', 'amber'), qL('q2', -1.2, '10', 'amber')] }),
        text: {
          label: 'Order matters for the average',
          body: [
            'One desk, three customers (illustrative minutes of service): a big order (30 min) and two small ones (10 min each).',
            'Each customer\'s flow time = waiting for everyone ahead + own service. If the big order goes first, both small ones wait 30 minutes behind it.',
            '<strong>Lever 4 — change the product mix / priority:</strong> serve the quickest jobs first and the <em>average</em> flow time falls.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const sw = t >= 0.5;
          return checkout({ mats: sw ? ['m-yellow', 'm-yellow', 'm-red'] : ['m-red', 'm-yellow', 'm-yellow'], extra: [
            qL('q0', 0.4, sw ? '10 → 10' : '30 → 30', sw ? 'amber' : 'red'), qL('q1', -0.4, sw ? '10 → 20' : '10 → 40', 'amber'), qL('q2', -1.2, sw ? '30 → 50' : '10 → 50', sw ? 'red' : 'amber'),
            B('avg', 1.4, -2.6, 2.4, sw ? '(10 + 20 + 50) / 3 = 26.7' : '(30 + 40 + 50) / 3 = 40', sw ? 'green' : 'red', true),
          ] });
        },
        text: {
          label: 'Average flow time, two orders',
          body: [
            'Customer flow time = sum of the services up to and including their own. Play: halfway the line is re-ordered.',
            '<span class="f">Big order first: 30, 40, 50 → average 40 min</span>',
            '<span class="f">Quickest first: 10, 20, 50 → average 26.7 min</span>',
            'Same work (50 min in total), same last finish time — but the average customer is out 13 minutes sooner.',
          ],
          note: { title: 'Limits', text: 'Market demand, profitability and capacity use limit how far you can favour quick jobs. The big orders still have to be served, and they wait longer.' },
        },
      },
      {
        kind: 'concept',
        objs: checkout({ bagger: true, tone: 'green', sub: 'barcode + {c4_bagger}', outGap: 0.9 }),
        text: {
          label: 'Lever 5: increase the speed',
          body: [
            '"Work faster": faster equipment, more people on the same job, better tools, incentives.',
            'At the grocery checkout: <strong>barcode scanners</strong> replaced typing in prices, and a <strong>second worker bags</strong> (green) while the cashier scans. In R&D: dedicated teams instead of people spread over many projects.',
            'Like all activity levers it shortens flow time only on the critical path, and it usually costs money (equipment, staff).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: checkout({ mats: ['m-yellow', 'm-yellow', 'm-red', 'm-red', 'm-red'], extra: [qL('q0', 0.4, '10', 'amber'), qL('q1', -0.4, '10', 'amber'), qL('q2', -1.2, '30', 'red'), qL('q3', -2, '30', 'red'), qL('q4', -2.8, '30', 'red')] }),
        text: {
          label: 'Watch-outs',
          body: [
            '<ul><li>"Quickest first" lowers the <b>average</b>, not the worst case: a big order can be pushed back again and again. Many firms open a separate express lane instead.</li><li>Speeding up an activity that is not on the critical path buys no flow time.</li><li>Order of attack: first remove NVA and rework (cheap), then parallelise, and only then pay for speed.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 5.67, tol: 0.05 },
        objs: checkout({ mats: ['m-red', 'm-yellow', 'm-blue'], extra: [qL('q0', 0.4, '8', 'red'), qL('q1', -0.4, '1', 'amber'), qL('q2', -1.2, '3', 'blue')] }),
        text: {
          label: 'Task: serve quickest first',
          body: [
            'Three jobs wait at one desk, needing <strong>8, 1 and 3 minutes</strong>. The desk serves them quickest first.',
            '<strong>What is their average flow time?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution',
        objs: checkout({ mats: ['m-yellow', 'm-blue', 'm-red'], extra: [qL('q0', 0.4, '1 → 1', 'amber'), qL('q1', -0.4, '3 → 4', 'blue'), qL('q2', -1.2, '8 → 12', 'red'), B('avg', 1.4, -2.6, 2.4, '(1 + 4 + 12) / 3 = 5.67', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            'Order 1, 3, 8. Finish times: 1, 1 + 3 = 4, 4 + 8 = 12.',
            '<span class="f">Average = (1 + 4 + 12) / 3 = 5.67 min</span>',
            'Longest first (8, 3, 1) would give (8 + 11 + 12) / 3 = 10.3 min.',
          ],
        },
      },
    ],
  });

  /* ---------- Lever 3 + App 4.3: rework and visits ---------- */
  function reworkLoop(i, mat) {
    const [x, y] = WS[i];
    return { type: 'flow', id: 'rw' + i, unit: WS_UNIT[i], mat: mat || 'm-red', path: [[x + 0.75, y + 0.2, 0.05], [x + 0.75, y + 0.95, 0.05], [x - 0.75, y + 0.95, 0.05], [x - 0.75, y + 0.2, 0.05]], gap: 0.7, speed: 0.5 };
  }
  PL.lesson('c4-rework', {
    part: 'ch4', order: 110,
    title: 'Lever 3: rework and visits',
    floor: [-7.2, -3.1, 17.8, 6.6],
    steps: [
      {
        kind: 'concept',
        objs: shed({ flows: true, extra: [reworkLoop(6)], tone: (i) => (i === 6 ? 'red' : undefined), sub: (i) => (i === 6 ? '30 {min} · 50% {c4_again}' : WS_FLOW[i] + ' {min}') }),
        text: {
          label: 'Some parts go round twice',
          body: [
            'At Wonder Shed half of the bases fail subassembly (6) and must go through it <strong>again</strong> (red loop).',
            '<strong>Visits</strong> = the average number of times a unit passes through an activity.',
            '<ul><li>10% reworked once → 1.1 visits.</li><li>50% reworked once → 1.5 visits.</li><li>Only 10% of units inspected → 0.1 visits (visits can be below 1).</li></ul>',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => shed({ dim: (i) => i !== 6, extra: [
          reworkLoop(6),
          { type: 'pile', id: 'rwP1', unit: 'base', x: 5.0, y: 3.0, cols: 5, rows: 2, n: PL.keys([0, 0], [0.4, 10], [1, 10])(t), max: 10, label: '{c4_firstPass}', count: (n) => `${Math.round(n)}` },
          { type: 'pile', id: 'rwP2', unit: 'base', mat: 'm-red', x: 8.8, y: 3.0, cols: 5, rows: 1, n: PL.keys([0, 0], [0.45, 0], [0.8, 5], [1, 5])(t), max: 5, label: '{c4_secondPass}', count: (n) => `${Math.round(n)}` },
          B('rwF', 4, -3.2, 2.6, t < 0.85 ? '…' : '15 / 10 = 1.5 → 1.5 × 30 = 45 {min}', 'accent', true),
        ] }),
        text: {
          label: 'Total time = time × visits',
          body: [
            'Play: 10 bases come through subassembly — 10 first passes. Half of them, 5, come back for a second pass. That is 15 passes for 10 bases:',
            '<span class="f">visits = 15 / 10 = 1.5</span>',
            '<span class="f">Total flow time of activity 6 = 30 × 1.5 = 45 min</span>',
            'Then compute the paths as usual, with 45 instead of 30.',
          ],
        },
      },
      {
        kind: 'example',
        objs: shed({ extra: [reworkLoop(6)].concat(pathBadges('{c4_roofLine}: 120', '20+35+10+45+15+40 = 165')), sub: (i) => (i === 6 ? '1.5 × 30 = 45 {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 6 ? 'red' : undefined), baseStyle: 'glow' }),
        text: {
          label: 'Wonder Shed with rework',
          body: [
            '<span class="f">Base path = 20 + 35 + 10 + 45 + 15 + 40 = 165 min</span>',
            'Before it was 150 min. Rework at one critical station added 10% to the flow time of every shed — and it also eats the capacity of station 6.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: shed({ extra: [reworkLoop(5)].concat(pathBadges('20+25+40+15+40 = 140 ✓', '150 {min}', 'green', 'accent')), sub: (i) => (i === 5 ? '2 × 20 = 40 {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 5 ? 'green' : undefined) }),
        text: {
          label: 'Rework off the critical path',
          body: [
            'Suppose instead every roof is formed twice (activity 5: 2 visits × 20 = 40 min). Roof path: 20 + 25 + 40 + 15 + 40 = 140 min — still under 150. The flow time does not change; the roof uses up 20 of its 30 minutes of slack.',
            'Rework off the critical path hurts flow time only when it eats more than the slack. (It still costs labour and capacity.)',
          ],
        },
      },
      {
        kind: 'concept',
        objs: shed({ flows: true, tone: (i) => (i === 6 ? 'green' : undefined), sub: (i) => (i === 6 ? '1 × 30 = 30 {min}' : WS_FLOW[i] + ' {min}') }),
        text: {
          label: 'The lever: do it right the first time',
          body: [
            'Reducing rework is lever 3 for flow time:',
            '<ul><li>Statistical process control: catch drift before parts go bad.</li><li>Fool-proofing: fixtures that make a wrong assembly impossible.</li><li>Training.</li><li>In offices: touch each piece of data only once (no re-typing, no "please resend").</li></ul>',
            'Back to 1 visit, the shed takes 150 min again.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 170, tol: 0.5 },
        objs: shed({ extra: [reworkLoop(8)], sub: (i) => (i === 8 ? '40 {min} · 50% {c4_again}' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 8 ? 'red' : undefined) }),
        text: {
          label: 'Task: re-inspection',
          body: [
            'Subassembly is fixed (1 visit). But now <strong>50% of sheds</strong> must go through <strong>inspection (8, 40 min)</strong> a second time.',
            '<strong>What is the flow time of a shed?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution',
        objs: shed({ extra: [reworkLoop(8)].concat(pathBadges('20+25+20+15+60 = 140', '20+35+10+30+15+60 = 170')), sub: (i) => (i === 8 ? '1.5 × 40 = 60 {min}' : WS_FLOW[i] + ' {min}'), tone: (i) => (i === 8 ? 'red' : undefined), baseStyle: 'glow' }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">visits = 1.5 → 1.5 × 40 = 60 min</span>',
            '<span class="f">Base path = 20 + 35 + 10 + 30 + 15 + 60 = 170 min</span>',
            '<span class="f">Roof path = 20 + 25 + 20 + 15 + 60 = 140 min</span>',
            'Inspection lies on both paths, so both grow by 20 min; the flow time is <strong>170 min</strong>.',
          ],
        },
      },
    ],
  });
})();
