/* Chapter 3 — Process flow measures. */
(function () {
  'use strict';
  const PL = window.PL;

  PL.words({
    xray: 'X-ray scanner', gates: 'To gates', staggered: 'Departures staggered',
    c3_plant: 'Factory', c3_fgw: 'Finished-goods warehouse', c3_prod: 'Made', c3_dem: 'Sold', c3_week: 'Week',
    c3_customers: 'Customers', c3_cafe: 'Café Den Drippel', c3_guests: 'guests', c3_inside: 'inside',
    c3_garages: 'garages', c3_cold: 'Cold storage', c3_claims: 'claims', c3_branch: 'Claims office',
    c3_steel: 'Steel plant', c3_arDept: 'Receivables dept.', c3_ar: 'Receivables', c3_ap: 'Payables', c3_cash: 'Cash',
    c3_suppliers: 'Suppliers', c3_review: 'Initial review', c3_teamA: 'Team A', c3_teamB: 'Team B', c3_officers: 'Loan officers',
    c3_apps: 'apps', c3_mo: 'mo', c3_approved: 'Approved', c3_rejected: 'Rejected', c3_left: 'Came in after her',
    c3_inv: 'Inventory', c3_raw: 'Roof steel', c3_fab: 'Fabrication', c3_parts: 'Bases (bought)', c3_asm: 'Assembly', c3_fg: 'Finished goods',
    c3_station: 'Station', c3_turns: 'turns', c3_year: 'Year', c3_today: 'Today', c3_invest: 'Invest', c3_paid: 'Supplier paid',
    c3_collected: 'Cash collected', c3_hq: 'HQ review', c3_bneck: 'bottleneck', c3_inmail: 'in the mail', c3_branchO: 'Branch office', c3_writes: 'writes bills', c3_checks: 'checks own bills', c3_shop: 'Customers', c3_store: 'Warehouse', c3_tagged: 'Tagged',
  });

  /* ---------- small helpers ---------- */
  const B = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const S = (id, x, y, z, text, sub, tone) => ({ type: 'sign', id, x, y, z, text, sub, tone });
  const F = (n, d) => (window.PL_FMT ? window.PL_FMT(n, d) : Number(n).toLocaleString('en-US', { maximumFractionDigits: d || 0 }));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ================================================================
   *  Vancouver International Airport — one security line (Example 3.1)
   * ================================================================ */
  function airport(o) {
    return [
      { type: 'zone', id: 'bnd', x: -6.4, y: -1.5, w: 9.2, d: 3.2, label: '{processBoundary}', style: o.bndStyle },
      { type: 'flow', id: 'in', unit: 'person', path: [[-9, 2.4], [-7.1, 2.4], [-7.1, 0.3], [-6.4, 0.3]], gap: o.inGap || 0.9, speed: 1.1, on: o.inOn },
      { type: 'pile', id: 'queue', unit: 'person', x: 0.3, y: 0, dir: [-1, 0], cols: 13, gap: 0.47, n: o.q, per: o.qPer, count: o.qCount === false ? null : (o.qCount || ((n) => `${Math.round(n)} {pax}`)), tone: o.qTone },
      { type: 'machine', id: 'xray', look: 'scanner', x: 1.6, y: 0, label: '{xray}', sub: o.sub || '18 bags/{min} = 12 {pax}/{min}', status: o.status || 'run', tone: o.xTone, crew: 1, crewAt: [0, -0.9] },
      { type: 'flow', id: 'out', unit: 'person', mat: 'm-green', path: [[2.6, 0.2], [4.2, 0.2], [4.2, -3]], gap: o.outGap || 0.75, speed: 1.1, on: o.outOn },
      { type: 'sign', id: 'gates', x: 4.4, y: -3, z: 0.6, text: '{gates}' },
      ...(o.extra || []),
    ];
  }
  const clk = (text, tone) => ({ type: 'badge', id: 'clk', x: -3.5, y: -3, z: 2.4, text, big: true, tone });
  const rin = (text, tone) => ({ type: 'badge', id: 'rin', x: -7.1, y: 2.4, z: 1.6, text, tone: tone || 'blue' });
  const rout = (text, tone) => ({ type: 'badge', id: 'rout', x: 4.2, y: 0.2, z: 1.6, text, tone: tone || 'green' });
  const grow = (text, tone) => ({ type: 'badge', id: 'grow', x: -2.6, y: 1.7, z: 0.3, text, tone });

  /* ---------------------------------------------------------------- *
   *  Lesson 1 — the three measures
   * ---------------------------------------------------------------- */
  // tagged passenger: 12 people ahead, served 12 per minute
  const aheadN = (t) => Math.max(0, Math.round(12 * (1 - t / 0.85)));
  const tagX = (t) => (t < 0.85 ? 0.3 - 0.47 * aheadN(t) : 0.3 + (t - 0.85) / 0.15 * 3.6);
  const secs = (t) => Math.round(72 * t);

  PL.lesson('c3-measures', {
    part: 'ch3',
    order: 10,
    title: 'Flow time, flow rate and inventory',
    floor: [-9, -3.6, 14.4, 7],
    steps: [
      {
        kind: 'concept',
        objs: airport({ q: 10, inGap: 1.0, outGap: 0.9, extra: [
          { type: 'person', id: 'tag', x: 0.3 - 0.47 * 10, y: 0, mat: 'm-red' },
          B('sw', -4.4, 0, 1.9, 'T = ?', 'red'),
          rout('R = ? {pax}/{min}'),
          B('inv', -1.2, -1.5, 2.2, 'I = ? {pax} {c3_inside}', 'accent', true),
        ] }),
        text: {
          label: 'Three questions about any process',
          body: [
            'Draw a <strong>process boundary</strong> around the security line at Vancouver Airport. The flow unit is one passenger. For any process you can ask three questions:',
            '<ul><li><strong>Flow time T</strong>: how long does one passenger stay inside the boundary?</li><li><strong>Flow rate R</strong>: how many passengers come out per minute?</li><li><strong>Inventory I</strong>: how many passengers are inside right now?</li></ul>',
            'These three numbers describe every process: a factory, a hospital, a claims office, even money moving through a company.',
          ],
          note: { title: 'Flow unit first', text: 'Always say what you count: passengers, garages, kilograms, claims, dollars. All three measures are counted in that unit.' },
        },
      },
      {
        kind: 'concept', dur: 10,
        objs: (t) => airport({ q: aheadN(t), qCount: false, inOn: false, outGap: 1.6, extra: [
          { type: 'person', id: 'tag', x: tagX(t), y: 0, mat: 'm-red' },
          B('sw', tagX(t), 0, 1.9, `T = ${secs(t)} s`, 'red'),
          B('ahead', -2.0, 1.6, 0.3, `${aheadN(t)} {pax} ahead`, 'soft'),
          clk('Flow time', 'red'),
        ] }),
        text: {
          label: 'Flow time T: follow one unit',
          body: [
            'Pick one passenger (red) and start a stopwatch when she crosses the boundary. She has 12 people ahead; the scanner clears 12 per minute, so she waits about 1 minute, then passes the scanner.',
            'Her <strong>flow time</strong> is the whole stay inside the boundary: <em>waiting + being processed</em>. Here about 70 seconds.',
            'Each passenger has a different flow time. Some walk straight to the scanner; some wait 5 minutes. <strong>T</strong> means the <strong>average</strong> over all passengers.',
          ],
          note: { title: 'Why managers care', text: 'Flow time tells you what delivery date you can promise and how long money stays tied up in the process.' },
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => airport({ q: 12, inGap: 0.6, outGap: 0.75, extra: [
          clk(`9:15:${String(Math.min(59, Math.floor(60 * t))).padStart(2, '0')}`),
          rout(`{out}: ${Math.min(12, Math.floor(12.2 * t))} {pax}`),
          B('rate', 4.2, -3, 2.2, PL.after(0.99, 'R(t) = 12 {pax}/{min}'), 'accent'),
        ] }),
        text: {
          label: 'Flow rate R: count at the exit',
          body: [
            'Stand at the exit and count. During the 9:10–9:30 rush the scanner works flat out: in one minute <strong>12 passengers</strong> leave. That is the <em>instantaneous</em> flow rate R(t).',
            'Flow rate changes during the day. In the quiet periods only 7.5 per minute leave, because only 7.5 arrive. Rates in = <strong>inflow</strong> R<sub>i</sub>, rates out = <strong>outflow</strong> R<sub>o</sub>.',
            'The <strong>throughput R</strong> is the <strong>average</strong> flow rate over a long period. Between 8:40 and 9:40 all 600 passengers pass: R = 600 per hour = 10 per minute.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10,
        objs: (t) => airport({ q: 60 - 45 * t, qTone: 'amber', qCount: (n) => `${Math.round(n)} {pax}`, extra: [
          clk(PL.clock(9, 30, 10)(t)),
          B('inv', -1.2, -1.5, 2.2, `I = ${Math.round(60 - 45 * t)} + 1 = ${Math.round(60 - 45 * t) + 1} {pax}`, 'accent', true),
          B('avg', -3.5, 2.4, 0.3, '{avgWait}: I = 16.5 {pax} (8:40–9:40)', 'soft'),
        ] }),
        text: {
          label: 'Inventory I: count inside the boundary',
          body: [
            'Take a photo and count everyone inside the boundary: the people waiting <em>and</em> the one at the scanner. That count is the <strong>inventory</strong> at that moment.',
            'Inventory is not only boxes in a warehouse. Waiting passengers, open claims, unpaid invoices: anything that has entered and not yet left is inventory.',
            'Here the line shrinks from 61 at 9:30 to 16 at 9:40. Over the whole hour from 8:40 the book finds an <strong>average queue of I = 16.5 passengers</strong>.',
          ],
          note: { title: 'Average, again', text: 'Like T and R, the I we use is an average over time, not one snapshot.' },
        },
      },
      {
        kind: 'edge',
        objs: airport({ q: 40, inGap: 0.5, qTone: 'red', extra: [
          clk('9:23', 'red'),
          { type: 'person', id: 'tag', x: 0.3 - 0.47 * 11, y: 3 * 0.55, mat: 'm-red' },
          B('w0', 4.2, 0.2, 1.6, '9:05 → 0 {min} wait', 'green'),
          B('w1', -3.0, 2.7, 0.3, 'red: 40 ahead: 40 ÷ 12 ≈ 3.3 {min} wait', 'red'),
        ] }),
        text: {
          label: 'Edge case: every unit has its own flow time',
          body: [
            'A passenger who came at 9:05 walked straight to the scanner: flow time of a few seconds. The red passenger who joins at 9:23 has 40 people in front, so she waits 40 ÷ 12 ≈ 3.3 minutes.',
            'So "the flow time" of a process is always an <strong>average</strong> over many units. Two processes with the same average can feel very different if one has a few very long waits.',
            'Also note: inventory counts <em>everyone</em> inside, including the passenger at the scanner, not only the people waiting.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 7.5, tol: 0.05 },
        objs: airport({ q: 0, inGap: 1.4, outGap: 1.4, extra: [clk('8:40 – 9:10'), rin('{in} 7.5 {pax}/{min}'), rout('{out} = ? {pax}/{min}', 'accent')] }),
        text: {
          label: 'Task: flow rate at the exit',
          body: [
            'Between 8:40 and 9:10 passengers arrive at 7.5 per minute. The scanner <em>could</em> screen 12 per minute, and nobody is waiting.',
            '<strong>How many passengers per minute leave the scanner during this period?</strong>',
          ],
          unit: 'pax/min',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => airport({ q: 0, inGap: 1.4, outGap: 1.4, status: 'idle', extra: [clk(PL.clock(8, 40, 30)(t)), rin('{in} 7.5 {pax}/{min}'), rout('{out} 7.5 {pax}/{min}'), B('cap', 1.6, -2.2, 2.9, 'can do 12, gets 7.5', 'amber')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">outflow = 7.5 pax/min</span>',
            'The scanner can never send out more passengers than arrive. With no queue to work off, outflow = inflow = 7.5 per minute. The scanner\'s 12 per minute is its <strong>capacity</strong>, not its flow rate.',
          ],
          note: { title: 'Remember', text: 'T, R and I are averages. Pick the flow unit, draw the boundary, then count.' },
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  Lesson — stable process and throughput
   * ---------------------------------------------------------------- */
  // cumulative passengers in / out from 8:40 (minute m), Example 3.1
  const cumIn = (m) => (m <= 30 ? 7.5 * m : m <= 50 ? 225 + 15 * (m - 30) : 525 + 7.5 * (m - 50));
  const cumOut = (m) => (m <= 30 ? cumIn(m) : m <= 50 ? 225 + 12 * (m - 30) : Math.min(cumIn(m), 465 + 12 * (m - 50)));

  PL.lesson('c3-stable', {
    part: 'ch3',
    order: 20,
    title: 'Stable process and throughput',
    floor: [-9, -3.6, 14.4, 7],
    steps: [
      {
        kind: 'concept',
        objs: airport({ q: 0, inGap: 1.0, outGap: 1.0, extra: [clk('8:40 → 9:40'), rin('{in}: 600 {pax}'), rout('{out}: 600 {pax}'), B('st', -1.2, -1.5, 2.2, 'in = out → stable', 'green', true)] }),
        text: {
          label: 'What "stable" means',
          body: [
            'Within an hour, the inflow at the security line jumps up and down, and a queue comes and goes. That is normal.',
            'A process is <strong>stable</strong> if, over a long enough period, the <strong>average inflow equals the average outflow</strong>. Nothing piles up for ever and nothing appears from nowhere.',
            'For a stable process this common rate is called the <strong>throughput R</strong>.',
          ],
        },
      },
      {
        kind: 'example', dur: 12, loop: true,
        objs: (t) => airport({ q: PL.keys([0, 0], [0.33, 0], [0.66, 60], [0.83, 15], [0.87, 0], [1, 0])(t), inGap: t > 0.33 && t < 0.66 ? 0.5 : 1.4, outGap: t > 0.33 && t < 0.88 ? 0.72 : 1.4, xTone: 'green', extra: [
          clk(PL.clock(8, 40, 60)(t)),
          rin('{in}: 600 {pax}/{h}'),
          rout('{out}: 600 {pax}/{h}'),
          B('cap', 1.6, -2.2, 2.9, 'capacity 720 {pax}/{h}', 'green'),
        ] }),
        text: {
          label: 'A stable process: in = out on average',
          body: [
            'Within the hour, inflow jumps between 7.5 and 15 per minute and a queue comes and goes. But over the whole hour <strong>600 come in and 600 go out</strong>.',
            'A process is <strong>stable</strong> when average inflow = average outflow. Then this common value is the throughput R.',
            'The airport is stable because the average inflow (600 per hour) is below what the scanner can do (12 × 60 = 720 per hour). The queue always empties again.',
          ],
          note: { title: 'Rule', text: 'Stable: average inflow ≤ capacity. Then average inflow = average outflow = throughput.' },
        },
      },
      {
        kind: 'formula', dur: 16,
        objs: (t) => {
          const m = 64 * t; const a = cumIn(m), b = cumOut(m);
          return airport({ q: a - b, qTone: a - b > 0.5 ? 'red' : null, inGap: m > 30 && m < 50 ? 0.5 : 1.4, outGap: m > 30 && m < 63.4 ? 0.72 : 1.4, qCount: (n) => `${Math.round(n)} = in − out`, extra: [
            clk(PL.clock(8, 40, 64)(t)),
            rin(`{in}: ${Math.round(a)}`),
            rout(`{out}: ${Math.round(b)}`),
            B('rr', -1.2, -1.5, 2.2, PL.after(0.99, 'R = 600 {pax}/{h} = 10/{min}', 'R = ?')(t), 'accent', true),
          ] });
        },
        text: {
          label: 'Formula: throughput from two counters',
          body: [
            'Put a counter at the entrance and one at the exit. The line in between is always <span class="f">I(t) = count in − count out</span>',
            'Play from 8:40. During the rush the entrance counter runs ahead and the line grows. After 9:30 the exit counter catches up; at 9:43:20 the two counters agree again and the line is empty.',
            '<span class="f">R = average inflow = average outflow = 600 per hour</span>',
            'Over each hour 600 come in and 600 go out, so R = 600 per hour = 10 per minute.',
          ],
          note: { title: 'In the picture', text: 'Blue counter = inflow, green counter = outflow, the line = their difference.' },
        },
      },
      {
        kind: 'edge', dur: 12,
        objs: (t) => airport({ q: 160 * t, qPer: 4, qTone: 'red', inGap: 0.42, status: 'alert', xTone: 'red', qCount: (n) => `${Math.round(n)} {pax}`, extra: [
          clk(PL.clock(10, 0, 120)(t), 'red'),
          rin('{in}: 800 {pax}/{h}', 'red'),
          rout('{out}: 720 {pax}/{h}', 'red'),
          grow('+80 {pax} every hour', 'red'),
        ] }),
        text: {
          label: 'What if it is not stable?',
          body: [
            'Imagine a fourth flight every hour: 800 passengers per hour, but the scanner can only do 720. Every hour 80 more people stay behind. The line never empties.',
            'Such a process has <strong>no steady average</strong> inventory or flow time: both keep growing. The averages and formulas of this chapter only work for <strong>stable</strong> processes.',
          ],
          note: { title: 'Watch out', text: 'An unstable process is not fixed by measuring better. It needs more capacity or less inflow.' },
        },
      },
      {
        kind: 'edge',
        objs: airport({ q: 0, inGap: 1.0, outGap: 1.0, status: 'idle', extra: [clk('R = 600/{h} < 720/{h}'), rout('R = 10 {pax}/{min}'), B('cap', 1.6, -2.2, 2.9, 'capacity 12 {pax}/{min}', 'amber'), B('idle', -1.6, 1.9, 0.3, 'scanner idle 1/6 of the time', 'soft')] }),
        text: {
          label: 'Edge case: throughput is not capacity',
          body: [
            'The scanner <em>could</em> screen 12 passengers a minute (720 an hour). Its throughput is only 10 a minute (600 an hour), because only 600 passengers come.',
            '<strong>Capacity</strong> = the most a process can do. <strong>Throughput</strong> = what it actually does on average = min(average inflow, capacity) for a stable process.',
            'The gap (120 an hour) is spare capacity. It is exactly what lets the line empty again after each rush.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 10, tol: 0.05 },
        objs: airport({ q: 0, inGap: 1.0, outGap: 1.0, extra: [clk('8:40 → 9:40'), rout('600 {pax} / 60 {min}'), B('ask', -1.2, -1.5, 2.2, 'R = ? {pax}/{min}', 'accent', true)] }),
        text: {
          label: 'Task: throughput',
          body: [
            'Between 8:40 and 9:40 all 600 passengers of the three 10:00 flights go through the scanner, and the process is stable.',
            '<strong>What is the throughput R, in passengers per minute?</strong>',
          ],
          unit: 'pax/min',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => airport({ q: 0, inGap: 1.0, outGap: 1.0, extra: [clk(PL.clock(8, 40, 60)(t)), rout(`{out}: ${Math.round(600 * t)} {pax}`), B('ask', -1.2, -1.5, 2.2, 'R = 600 / 60 = 10 {pax}/{min}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">R = 600 passengers ÷ 60 minutes = 10 pax/min</span>',
            'The scanner could do 12 per minute, but it can never send out more than come in. Throughput is set by the average inflow, here 10 per minute (600 per hour).',
          ],
          note: { title: 'Remember', text: 'T, R and I are averages. Pick the flow unit, draw the boundary, then count.' },
        },
      },

    ],
  });

  /* ---------------------------------------------------------------- *
   *  Lesson — inventory buildup at the airport (Example 3.1)
   * ---------------------------------------------------------------- */
  PL.lesson('buildup', {
    part: 'ch3',
    order: 30,
    title: 'Inventory buildup at Vancouver Airport',
    floor: [-9, -3.6, 14.4, 7],
    steps: [
      {
        kind: 'example',
        objs: airport({ q: 0, inGap: 1.4, outGap: 1.4, extra: [clk('8:40 – 9:10'), rin('{in} 7.5 {pax}/{min}'), rout('{out} 7.5 {pax}/{min}')] }),
        text: {
          label: 'One security line, three flights',
          body: [
            'Vancouver International Airport. One security line: an X-ray scanner with an operator. The scanner handles <strong>18 bags per minute</strong>; a passenger carries <strong>1.5 bags</strong> on average, so the line can screen <strong>12 passengers per minute</strong>.',
            'Three flights of 200 passengers leave at 10:00. Between 8:40 and 9:10 passengers trickle in at <strong>7.5 per minute</strong>. The scanner keeps up easily, so nobody waits.',
          ],
          note: { title: 'Flow unit', text: 'The passenger. Inflow = arrivals at the line, outflow = passengers leaving the scanner.' },
        },
      },
      {
        kind: 'sim', dur: 12,
        objs: airport({ q: (t) => 60 * t, inGap: 0.5, outGap: 0.72, qTone: 'red', extra: [clk(PL.clock(9, 10, 20)), rin('{in} 15 {pax}/{min}', 'red'), rout('{out} 12 {pax}/{min}'), grow('+3 {pax}/{min}', 'red')] }),
        text: {
          label: 'The peak: 9:10 – 9:30',
          body: [
            'Half of all passengers (300) arrive in these 20 minutes: <strong>15 per minute</strong>. The scanner can still only do 12.',
            'The difference stays in the line. That difference is the <strong>buildup rate</strong>:',
            '<span class="f">ΔR = inflow − outflow = 15 − 12 = +3 pax/min</span>',
            'Press play or drag the slider: every minute three more people join the queue. After 20 minutes it holds <strong>60 passengers</strong>.',
          ],
          note: { title: 'Watch', text: 'The scanner never stops and is never "slow". The queue appears only because inflow exceeds capacity.' },
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => {
          const m = Math.min(4, Math.floor(t * 5));       // whole minutes done (0..4)
          const ph = t * 5 - Math.floor(t * 5);            // phase inside the minute
          const inN = m < 4 ? Math.round(15 * Math.min(1, ph * 1.4)) : 15;
          const outN = m < 4 ? Math.round(12 * Math.min(1, ph * 1.4)) : 12;
          const q = 3 * m + (inN - outN);
          return airport({ q, qTone: 'red', inGap: 0.5, outGap: 0.72, qCount: (n) => `I = ${Math.round(n)}`, extra: [
            clk(`{min} ${m + (m < 4 ? 1 : 0)}`, 'accent'),
            rin(`Rᵢ {in}: +${inN}`, 'blue'),
            rout(`Rₒ {out}: −${outN}`),
            grow(`I = 3 × ${m} + (${inN} − ${outN}) = ${q}`, 'red'),
          ] });
        },
        text: {
          label: 'Formula: the buildup rule',
          body: [
            'Count minute by minute. Each minute <strong>15 walk in</strong> (blue badge, R<sub>i</sub>) and <strong>12 walk out</strong> (green badge, R<sub>o</sub>). The 3 who are left over stay in the line.',
            '<span class="f">ΔR = R<sub>i</sub> − R<sub>o</sub></span>',
            '<span class="f">I(end) = I(start) + ΔR × (length of period)</span>',
            'Line in the picture = people who came in − people who went out. The rule works as long as the rates stay constant during the period; when they change, start a new period.',
          ],
          note: { title: 'Sign', text: 'ΔR > 0: the pile grows. ΔR < 0: it shrinks. ΔR = 0: it stays as it is (empty or not).' },
        },
      },
      {
        kind: 'sim', dur: 10,
        objs: airport({ q: (t) => 60 - 45 * t, inGap: 1.4, outGap: 0.72, qTone: 'amber', extra: [clk(PL.clock(9, 30, 10)), rin('{in} 7.5 {pax}/{min}'), rout('{out} 12 {pax}/{min}'), grow('−4.5 {pax}/{min}', 'green')] }),
        text: {
          label: 'After the peak: 9:30 – 9:40',
          body: [
            'Arrivals drop back to 7.5 per minute, while the scanner works flat out at 12. Now the buildup rate is negative:',
            '<span class="f">ΔR = 7.5 − 12 = −4.5 pax/min</span>',
            'In 10 minutes the queue shrinks by 45: from 60 down to <strong>15</strong>. At 9:40 the first passengers for the 11:00 flights start arriving, again at 7.5 per minute, so the line keeps shrinking at 4.5 per minute.',
            'It is empty after 60 ÷ 4.5 = 13.3 minutes from 9:30, at <strong>9:43:20</strong>.',
          ],
          note: { title: 'Rule', text: 'Inventory at the end of a period = inventory at the start + ΔR × length of the period.' },
        },
      },
      {
        kind: 'edge',
        objs: airport({ q: 60, inGap: 0.5, qTone: 'red', extra: [clk('9:30', 'red'), { type: 'badge', id: 'wait', x: -3, y: 1.8, z: 0.3, text: '60 ÷ 12 = 5 {min}', tone: 'red' }] }),
        text: {
          label: 'Who waits the longest?',
          body: [
            'The unlucky passenger who arrives at 9:30, when the queue is longest, has 60 people in front. The scanner clears 12 per minute, so this passenger waits <strong>60 ÷ 12 = 5 minutes</strong>.',
            'Passengers who came before 9:10 did not wait at all. Averages hide this spread, so managers look at both the <em>average</em> and the <em>worst</em> wait.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 60, tol: 0.5 },
        objs: airport({ q: 0, inGap: 0.5, qTone: 'red', extra: [clk('9:10 → 9:30 ?', 'accent'), rin('{in} 15 {pax}/{min}', 'red'), rout('{out} 12 {pax}/{min}')] }),
        text: {
          label: 'Task: size of the queue',
          body: [
            'At 9:10 the queue is empty. From 9:10 to 9:30 passengers arrive at 15 per minute and the scanner screens 12 per minute.',
            '<strong>How many passengers are waiting at 9:30?</strong>',
          ],
          unit: 'passengers',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: airport({ q: (t) => 60 * t, inGap: 0.5, qTone: 'red', extra: [clk((t) => `(15 − 12) × ${Math.round(20 * t)} = ${Math.round(60 * t)}`, 'accent')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ΔR = 15 − 12 = 3 pax/min</span>',
            '<span class="f">I(9:30) = I(9:10) + ΔR × 20 = 0 + 3 × 20 = 60</span>',
            'Play the scene: the counter and the line grow together, three people per minute.',
          ],
        },
      },
      {
        kind: 'fix',
        objs: airport({ q: 0, inGap: 1.0, outGap: 1.0, xTone: 'green', extra: [clk('{staggered}', 'green'), rin('{in} 10 {pax}/{min}'), rout('{out} 10 {pax}/{min}')] }),
        text: {
          label: 'The fix: stagger departures',
          body: [
            'The airport spread the three flights out: one on the hour, one at :20, one at :40. Each flight still has its own 20-minute rush (5 per minute instead of 2.5), but the rushes no longer overlap.',
            'In every 10-minute slot the total is 2.5 + 2.5 + 5 = <strong>10 passengers per minute</strong>. 10 is below the scanner\'s 12, so the buildup rate is never positive and the queue disappears. Nobody bought a new scanner; only the <strong>timing of the inflow</strong> changed.',
          ],
          note: { title: 'Caveat from the book', text: 'This ignores random bunching of arrivals inside a few minutes. Real lines can still form briefly (Chapter 8).' },
        },
      },
    ],
  });

  /* ================================================================
   *  MBPF Inc. — finished-goods warehouse of garages (Example 3.2)
   * ================================================================ */
  const PROD = [800, 1100, 1000, 900, 1200, 1100, 950, 950];
  const DEM = [1200, 800, 900, 1100, 1300, 1300, 550, 850];
  const END = [2200, 1800, 2100, 2200, 2000, 1900, 1700, 2100, 2200];

  function mbpf(o) {
    const prod = o.prod, dem = o.dem;
    return [
      { type: 'machine', id: 'plant', look: 'building', x: -6.3, y: 0, w: 2.6, d: 2.2, h: 1.5, icon: 'chimney', label: '{c3_plant}', sub: o.plantSub },
      { type: 'flow', id: 'gin', unit: 'garage', path: [[-4.9, 0.6], [-2.8, 0.6]], gap: prod ? clamp(800 / prod, 0.35, 2) : 1, speed: 0.6, on: prod !== 0 },
      { type: 'zone', id: 'wh', x: -2.7, y: -1.5, w: 5.8, d: 3.1, label: '{c3_fgw}', style: o.whStyle || 'fill' },
      { type: 'pile', id: 'stock', unit: 'garage', x: -1.4, y: -0.6, cols: 6, rows: 2, n: o.inv, per: 100, max: 64, tone: o.invTone, count: o.invCount || ((n) => `${F(n)} {c3_garages}`) },
      { type: 'flow', id: 'gout', unit: 'garage', path: [[3.2, 0.6], [5.0, 0.6]], gap: dem ? clamp(800 / dem, 0.35, 2) : 1, speed: 0.6, on: dem !== 0 },
      { type: 'machine', id: 'truck', look: 'truck', x: 6.3, y: 0.6, axis: 'x', dir: 1, label: '{c3_customers}' },
      ...(prod != null ? [B('rin', -3.9, 1.8, 0.9, o.inText || `{c3_prod} ${F(prod)}/{wk}`, 'blue')] : []),
      ...(dem != null ? [B('rout', 4.1, 1.8, 0.9, o.outText || `{c3_dem} ${F(dem)}/{wk}`, 'green')] : []),
      ...(o.extra || []),
    ];
  }
  const wkB = (text, tone) => B('wk', 0.2, -3.2, 2.7, text, tone || 'accent', true);
  const drB = (text, tone) => B('dr', 3.6, -2.6, 1.9, text, tone);

  PL.lesson('c3-mbpf', {
    part: 'ch3',
    order: 40,
    title: 'Garage warehouse week by week (MBPF)',
    floor: [-8.4, -3.2, 16.2, 6.2],
    steps: [
      {
        kind: 'example',
        objs: mbpf({ inv: 2200, prod: 800, dem: 1200, extra: [wkB('{c3_week} 0: 2,200 {c3_garages}')] }),
        text: {
          label: 'MBPF Inc. and its garage warehouse',
          body: [
            'MBPF Inc. makes prefabricated garages. Finished garages go into a warehouse and leave on trucks when customers buy them.',
            'Draw the boundary around the <strong>finished-goods warehouse</strong>. Flow unit: one garage. Inflow = weekly <strong>production</strong>, outflow = weekly <strong>demand</strong> (sales).',
            'At the start of week 1 the warehouse holds <strong>2,200 garages</strong>. Production and demand both change from week to week.',
          ],
          note: { title: 'Book assumption', text: 'Stock is counted at the end of each week; sales are booked at the week\'s end.' },
        },
      },
      {
        kind: 'sim', dur: 6,
        objs: (t) => mbpf({ inv: t < 0.8 ? 2200 : 1800, prod: 800, dem: 1200, invTone: 'red', extra: [wkB(`{c3_week} 1${t < 0.8 ? '' : ' → 1,800'}`), drB('ΔR = 800 − 1,200 = −400', 'red')] }),
        text: {
          label: 'Week 1: more goes out than comes in',
          body: [
            'In week 1 the factory makes 800 garages, but customers take 1,200.',
            '<span class="f">ΔR(1) = 800 − 1,200 = −400 garages</span>',
            '<span class="f">I(1) = I(0) + ΔR(1) = 2,200 − 400 = 1,800</span>',
            'The warehouse drops by 400 garages.',
          ],
        },
      },
      {
        kind: 'sim', dur: 18,
        objs: (t) => {
          const w = Math.min(7, Math.floor(t * 8));
          const done = t >= 0.999;
          const inv = END[done ? 8 : w];
          const dr = PROD[w] - DEM[w];
          return mbpf({ inv, prod: PROD[w], dem: DEM[w], invTone: inv < 2000 ? 'red' : (inv > 2000 ? 'green' : null), extra: [
            wkB(done ? '{c3_week} 8 {out}: 2,200' : `{c3_week} ${w + 1}`),
            drB(`ΔR = ${F(PROD[w])} − ${F(DEM[w])} = ${dr > 0 ? '+' : ''}${F(dr)}`, dr < 0 ? 'red' : 'green'),
          ] });
        },
        text: {
          label: 'Eight weeks in the warehouse',
          body: [
            'Play the eight weeks. Each week: start stock + what was made − what was sold.',
            '<ul><li>W1 800 − 1,200 → 1,800</li><li>W2 1,100 − 800 → 2,100</li><li>W3 1,000 − 900 → 2,200</li><li>W4 900 − 1,100 → 2,000</li><li>W5 1,200 − 1,300 → 1,900</li><li>W6 1,100 − 1,300 → 1,700</li><li>W7 950 − 550 → 2,100</li><li>W8 950 − 850 → 2,200</li></ul>',
          ],
          note: { title: 'Watch', text: 'The pile breathes up and down, but always around 2,000 garages.' },
        },
      },
      {
        kind: 'formula',
        objs: mbpf({ inv: 2000, prod: 1000, dem: 1000, inText: '8,000 ÷ 8 = 1,000/{wk}', outText: '8,000 ÷ 8 = 1,000/{wk}', invCount: () => 'I = 16,000 ÷ 8 = 2,000', extra: [wkB('R = 1,000 {c3_garages}/{wk}', 'green')] }),
        text: {
          label: 'Averages: throughput and inventory',
          body: [
            'Add up the eight weeks. Production: 8,000 garages, or <strong>1,000 per week</strong>. Demand: also 8,000, or <strong>1,000 per week</strong>.',
            'Average inflow = average outflow, so the warehouse is a <strong>stable</strong> process with throughput <strong>R = 1,000 garages/week</strong>.',
            'Average of the eight end-of-week stocks: (1,800 + 2,100 + 2,200 + 2,000 + 1,900 + 1,700 + 2,100 + 2,200) ÷ 8 = <strong>I = 2,000 garages</strong>.',
          ],
          note: { title: 'Next', text: 'With R and I known, Little\'s law will give the average time a garage sits here: 2,000 ÷ 1,000 = 2 weeks.' },
        },
      },
      {
        kind: 'edge', dur: 12,
        objs: (t) => mbpf({ inv: 2000 + 400 * Math.floor(t * 8.0001), prod: 1100, dem: 1000, invTone: 'red', extra: [wkB(`{c3_week} ${Math.min(8, Math.floor(t * 8) + 1)}`, 'red'), drB('+100/{wk} … forever', 'red')] }),
        text: {
          label: 'Weekly gaps are fine, a lasting gap is not',
          body: [
            'Week by week MBPF makes more or less than it sells, and that is normal: the warehouse absorbs the difference.',
            'But if the factory kept making 1,100 a week while customers took 1,000, the pile would grow by 100 every week with no end (here sped up ×4). Then there is no stable average, and the stock just eats space and money.',
          ],
          note: { title: 'Check', text: 'Before using averages, check that average inflow and average outflow match over the period.' },
        },
      },
      {
        kind: 'task', task: { answer: 1900, tol: 1 },
        objs: mbpf({ inv: 2200, prod: 1000, dem: 1300, extra: [wkB('{c3_week} 9: ?')] }),
        text: {
          label: 'Task: week 9',
          body: [
            'Week 8 ended with 2,200 garages in the warehouse. In week 9 MBPF makes 1,000 garages and sells 1,300.',
            '<strong>How many garages are in the warehouse at the end of week 9?</strong>',
          ],
          unit: 'garages',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => mbpf({ inv: t < 0.7 ? 2200 : 1900, prod: 1000, dem: 1300, invTone: 'red', extra: [wkB(t < 0.7 ? '{c3_week} 9' : '{c3_week} 9 → 1,900'), drB('ΔR = 1,000 − 1,300 = −300', 'red')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ΔR(9) = 1,000 − 1,300 = −300</span>',
            '<span class="f">I(9) = 2,200 − 300 = 1,900 garages</span>',
          ],
        },
      },
    ],
  });

  /* ================================================================
   *  Little's law — a generic "room" scene
   * ================================================================ */
  const TABLES = [[-1.6, -0.9], [0.9, -0.9], [-1.6, 0.9], [0.9, 0.9]];
  function room(o) {
    const isPerson = o.unit === 'person';
    const objs = [
      { type: 'zone', id: 'room', x: -3.2, y: -1.8, w: 6.4, d: 3.6, label: o.label, style: 'fill' },
      { type: 'flow', id: 'rin', unit: o.unit, mat: o.inMat, path: [[-7.6, 1.0], [-3.2, 1.0]], gap: o.inGap || 0.8, speed: 0.7 },
      { type: 'flow', id: 'rout', unit: o.unit, mat: o.outMat || 'm-green', path: [[3.2, 1.0], [7.0, 1.0]], gap: o.outGap || o.inGap || 0.8, speed: 0.7, on: o.outOn },
    ];
    if (o.tables) TABLES.forEach((p, i) => objs.push({ type: 'pile', id: 'tb' + i, unit: 'crate', mat: 'm-wood', x: p[0] + 0.4, y: p[1], n: 1 }));
    objs.push(isPerson
      ? { type: 'pile', id: 'crowd', unit: 'person', x: -2.4, y: -1.2, dir: [1, 0], cols: 7, gap: 0.72, n: o.n, per: o.per, mat: o.mat }
      : { type: 'pile', id: 'crowd', unit: o.unit, x: o.px || -2.2, y: o.py || -1.1, cols: o.cols || 8, rows: o.rows || 4, n: o.n, per: o.per, max: 96, mat: o.mat });
    objs.push(B('bR', -5.4, 1.0, 1.5, o.R, 'blue'));
    if (o.T) objs.push(B('bT', 5.1, 1.0, 1.5, o.T, 'red'));
    if (o.I) objs.push(B('bI', 0, -1.6, 2.6, o.I, 'accent', true));
    return objs.concat(o.extra || []);
  }

  PL.lesson('c3-little', {
    part: 'ch3',
    order: 50,
    title: 'Little\'s law: I = R × T',
    floor: [-9, -3.6, 16.2, 7],
    steps: [
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const h = 3 * Math.min(1, t / 0.85);
          const gone = t > 0.9;
          return room({ label: '{c3_cafe}', unit: 'person', tables: true, n: Math.round(6 * h), inGap: 1.1, outOn: false,
            R: 'R = 6 {c3_guests}/{h}', I: gone ? 'I = R × T = 6 × 3 = 18' : `{c3_left}: 6 × ${h.toFixed(1)} = ${Math.round(6 * h)}`,
            extra: [
              { type: 'person', id: 'tag', x: gone ? 5.2 : 2.6, y: gone ? -0.2 : 1.3, mat: 'm-red' },
              B('sw', gone ? 5.2 : 2.6, gone ? -0.2 : 1.3, 2.0, `T = ${h.toFixed(1)} {h}`, 'red'),
              B('clk', -5.4, -2.6, 2.6, PL.clock(20, 0, 180)(Math.min(1, t / 0.85)), null, true),
            ] });
        },
        text: {
          label: 'Why I = R × T: tag one guest',
          body: [
            'Café Den Drippel in Ninove, Belgium. New guests arrive at <strong>R = 6 per hour</strong>. Tag one guest (red) at 20:00. She stays <strong>T = 3 hours</strong>.',
            'Play: while she sits, new guests keep coming in behind her, 6 every hour. When she leaves at 23:00, <strong>6 × 3 = 18</strong> people have come in after her, and in a steady café they are the ones still inside.',
            '<span class="f">I = R × T</span>',
            'Average inventory = throughput × average flow time. This is <strong>Little\'s law</strong>. It holds for any stable process, whatever happens inside.',
          ],
          note: { title: 'In the picture', text: 'Blue badge = R (the door), red stopwatch = T (one guest\'s stay), big badge = I (the crowd).' },
        },
      },
      {
        kind: 'example',
        objs: room({ label: '{c3_cafe}', unit: 'person', tables: true, n: 18, inGap: 1.1, R: '60 / 10 {h} = 6/{h}', I: 'I = 18 {c3_guests}', T: 'T = 18 ÷ 6 = 3 {h}' }),
        text: {
          label: 'Café Den Drippel: the book numbers',
          body: [
            'The café serves <strong>60 customers per night</strong>, and a night lasts about <strong>10 hours</strong>. At any moment there are on average <strong>18 customers</strong> inside.',
            'Turn the throughput into the same time unit first: 60 ÷ 10 = <strong>6 customers per hour</strong>.',
            '<span class="f">T = I ÷ R = 18 ÷ 6 = 3 hours</span>',
            'The average guest spends three hours at Den Drippel: eating, drinking, waiting to order.',
          ],
          note: { title: 'Units', text: 'If you divided 18 by 60 per night you would get 0.3 night. Same answer (0.3 × 10 h = 3 h), but only if you keep units consistent.' },
        },
      },
      {
        kind: 'example',
        objs: airport({ q: 16, qCount: () => 'I = 16.5 {pax}', inGap: 1.0, outGap: 1.0, extra: [rin('R = 600/{h} = 10/{min}'), B('t', -1.5, -2.6, 2.6, 'T = 16.5 ÷ 10 = 1.65 {min}', 'red', true)] }),
        text: {
          label: 'Airport: the average wait from two counts',
          body: [
            'At the Vancouver security line the average queue is <strong>I = 16.5 passengers</strong> and the throughput is <strong>R = 600 per hour = 10 per minute</strong>.',
            '<span class="f">T = I ÷ R = 16.5 ÷ 10 = 1.65 minutes</span>',
            'Nobody followed passengers with stopwatches. Counting the line and the exit is enough to get the average wait.',
          ],
          note: { title: 'Averages only', text: 'Many passengers wait 0 minutes and the unlucky one at 9:30 waits 5. Little\'s law gives the average, never the worst case.' },
        },
      },
      {
        kind: 'example',
        objs: room({ label: '{c3_fgw}', unit: 'garage', n: 2000, per: 100, cols: 8, rows: 3, px: -2.4, py: -1.2, inGap: 0.8, R: 'R = 1,000/{wk} = $3.3M/{wk}', I: 'I = 2,000 = $6.6M', T: 'T = 2 {wk}' }),
        text: {
          label: 'MBPF: garages or dollars, same answer',
          body: [
            'MBPF\'s warehouse holds on average <strong>2,000 garages</strong> and ships <strong>1,000 a week</strong>. It is stable, so:',
            '<span class="f">T = 2,000 ÷ 1,000 = 2 weeks</span>',
            'Now count dollars instead. Each garage costs <strong>$3,300</strong> in material and labour: R = $3.3 million per week, I = $6.6 million.',
            '<span class="f">T = $6.6M ÷ $3.3M per week = 2 weeks</span>',
          ],
          note: { title: 'Flow unit', text: 'Changing the flow unit changes R and I by the same factor, so the flow time stays the same.' },
        },
      },
      {
        kind: 'edge',
        objs: room({ label: '{c3_cafe}', unit: 'person', tables: true, n: 18, inGap: 1.1, R: 'R', I: 'I = R × T', T: 'T',
          extra: [B('r1', 0, 2.6, 0.3, 'stable · averages · same units · one flow unit', 'amber')] }),
        text: {
          label: 'When Little\'s law works, and when it doesn\'t',
          body: [
            '<ul><li><strong>Stable process only.</strong> Average inflow must equal average outflow over the period.</li><li><strong>Averages only.</strong> It says nothing about the longest wait or one particular customer.</li><li><strong>Same units.</strong> R per hour with T in hours; R per year with T in years.</li><li><strong>One flow unit.</strong> I and R in garages, or both in dollars, never mixed.</li></ul>',
            'And the big management message: <strong>at the same throughput, the only way to cut flow time is to cut inventory</strong>, and the other way round.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 12, tol: 0.05 },
        objs: room({ label: '{c3_cafe}', unit: 'person', tables: true, n: 12, inGap: 1.1, R: 'R = 6 {c3_guests}/{h}', T: 'T = 2 {h}', I: 'I = ?' }),
        text: {
          label: 'Task: a faster café',
          body: [
            'Den Drippel still gets 60 guests in a 10-hour night. A new menu with faster service cuts the average stay from 3 hours to <strong>2 hours</strong>.',
            '<strong>How many guests are in the café on average now?</strong>',
          ],
          unit: 'guests',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => room({ label: '{c3_cafe}', unit: 'person', tables: true, n: Math.round(18 - 6 * t), inGap: 1.1, R: 'R = 6 {c3_guests}/{h}', T: 'T = 2 {h}', I: `I = 6 × 2 = ${Math.round(18 - 6 * t)}` }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">R = 60 ÷ 10 = 6 guests per hour</span>',
            '<span class="f">I = R × T = 6 × 2 = 12 guests</span>',
            'Same throughput, shorter stay, so fewer people inside: the crowd shrinks from 18 to 12. The café could now serve more guests with the same tables.',
          ],
        },
      },
    ],
  });

  PL.lesson('c3-flowtypes', {
    part: 'ch3',
    order: 60,
    title: 'Little\'s law for meat, claims and cash',
    floor: [-9, -3.6, 16.2, 7],
    steps: [
      {
        kind: 'concept',
        objs: room({ label: '{c3_cold}', unit: 'crate', mat: 'm-red', n: 2500, per: 100, cols: 6, rows: 3, px: -2.0, py: -1.2, inGap: 0.9, R: 'R', I: 'I', T: 'T' }),
        text: {
          label: 'One law, any flow unit',
          body: [
            'Little\'s law does not care what flows. Draw a boundary, pick a flow unit, and the same <span class="f">I = R × T</span> holds for kilograms of meat, customers, insurance claims, or dollars.',
            'For each case below ask three questions: <strong>What is the process?</strong> <strong>What is the flow unit?</strong> <strong>Which two of I, R, T do I know?</strong>',
          ],
        },
      },
      {
        kind: 'example',
        objs: room({ label: '{c3_cold}', unit: 'crate', mat: 'm-red', n: 2500, per: 100, cols: 6, rows: 3, px: -2.0, py: -1.2, inGap: 0.9, R: 'R = 5,000 kg/{wk}', I: 'I = 2,500 kg', T: 'T = 0.5 {wk}' }),
        text: {
          label: 'Material flow: meat in a burger restaurant',
          body: [
            'A fast-food restaurant uses <strong>5,000 kg</strong> of hamburger meat per week. Its cold storage holds about <strong>2,500 kg</strong>. Flow unit: one kilogram.',
            '<span class="f">T = 2,500 ÷ 5,000 = 0.5 week</span>',
            'An average kilogram stays three and a half days in the fridge. That is a quick freshness check without labelling a single package.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: room({ label: '{c3_branch}', unit: 'doc', n: 600, per: 10, cols: 6, rows: 4, px: -2.0, py: -1.2, inGap: 0.5, R: 'R = 10,000 {c3_claims}/{yr}', T: 'T = 3 {wk} = 3/50 {yr}', I: 'I = 10,000 × 3/50 = 600' }),
        text: {
          label: 'Job flow: claims in an insurance office',
          body: [
            'A branch office of an insurer handles <strong>10,000 claims a year</strong>; a claim takes <strong>3 weeks</strong> on average. The office works <strong>50 weeks</strong> a year.',
            'Here we know R and T and want I. Put T in years first: 3 weeks = 3/50 year.',
            '<span class="f">I = R × T = 10,000 × 3/50 = 600 claims</span>',
            'About 600 claims lie scattered around the office at any time: waiting, being worked on, waiting for more data.',
          ],
          note: { title: 'Two of three', text: 'Know any two of I, R, T and the law gives the third. So a manager only needs to manage two of them.' },
        },
      },
      {
        kind: 'edge',
        objs: room({ label: '{c3_steel}', unit: 'coin', n: 100, per: 2, cols: 8, rows: 4, px: -2.2, py: -1.2, inGap: 0.6, R: '$400M + $200M = $600M/{yr}', I: 'I = $100M', T: 'T = 100/600 {yr} = 2 {mo}',
          extra: [B('ore', -5.4, 1.0, 2.3, 'ore $400M/{yr}', 'soft'), B('proc', -5.4, 1.0, 3.0, '+ processing $200M/{yr}', 'soft')] }),
        text: {
          label: 'Cash flow: count every dollar that goes in',
          body: [
            'A steel company buys <strong>$400M</strong> of iron ore a year and spends <strong>$200M</strong> a year processing it. Average inventory is worth <strong>$100M</strong>. Flow unit: one cost dollar.',
            'The inventory value contains ore <em>and</em> processing, so the throughput must too: R = 400 + 200 = <strong>$600M per year</strong>.',
            '<span class="f">T = 100 ÷ 600 = 1/6 year = 2 months</span>',
            'Each dollar is tied up as working capital for two months. Using only the $400M of ore would give a wrong 3 months.',
          ],
          note: { title: 'Edge case', text: 'I and R must be measured the same way. If inventory is valued at cost including labour, the flow must include labour too.' },
        },
      },
      {
        kind: 'edge',
        objs: room({ label: '{c3_branch}', unit: 'doc', n: 600, per: 10, cols: 6, rows: 4, px: -2.0, py: -1.2, inGap: 0.5, R: '10,000 / {yr}', T: '3 {wk}', I: '10,000 × 3 = 30,000 ✗', extra: [B('ok', 0, 2.6, 0.3, '10,000 × 3/50 = 600 ✓', 'green')] }),
        text: {
          label: 'Edge case: mixed units give nonsense',
          body: [
            'Multiply 10,000 claims per <em>year</em> by 3 <em>weeks</em> and you get 30,000 "claims", fifty times too many.',
            'Before multiplying or dividing, put R and T in the same time unit: per year with years, per week with weeks. With 50 working weeks, 3 weeks = 3/50 year, and I = 600.',
            'Same with the flow unit: inventory in dollars needs throughput in dollars, inventory in garages needs throughput in garages.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 1.8, tol: 0.05 },
        objs: room({ label: '{c3_arDept}', unit: 'doc', mat: 'm-yellow', n: 45, per: 1, cols: 6, rows: 4, px: -2.0, py: -1.2, inGap: 0.5, R: 'R = $300M/{yr}', I: 'I = $45M', T: 'T = ? {mo}' }),
        text: {
          label: 'Task: how long until customers pay?',
          body: [
            'A manufacturer of cellular equipment bills customers <strong>$300 million</strong> a year. On average <strong>$45 million</strong> of bills are unpaid (accounts receivable).',
            '<strong>How many months pass, on average, from billing to payment?</strong>',
          ],
          unit: 'months',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => room({ label: '{c3_arDept}', unit: 'doc', mat: 'm-yellow', n: 45, per: 1, cols: 6, rows: 4, px: -2.0, py: -1.2, inGap: 0.5, R: 'R = $300M/{yr}', I: 'I = $45M', T: PL.after(0.4, 'T = 0.15 {yr} = 1.8 {mo}', 'T = 45 ÷ 300')(t) }),
        text: {
          label: 'Solution',
          body: [
            'Process = the receivables department, flow unit = one billed dollar.',
            '<span class="f">T = I ÷ R = 45 ÷ 300 = 0.15 year</span>',
            '<span class="f">0.15 × 12 = 1.8 months</span>',
            'Any cut in this time brings revenue into the bank sooner.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   *  Auto-Moto Financial Services — loan applications (3.5.6)
   * ================================================================ */
  function automoto(o) {
    const d = (id, x, y, label, sub, crew, tone) => ({ type: 'machine', id, look: 'desk', x, y, label, sub, crew, crewAt: [0, -0.75], crewMax: 4, tone, status: 'run' });
    if (o.one) {
      return [
        { type: 'flow', id: 'ain', unit: 'doc', path: [[-9, 0.4], [-6.6, 0.4]], gap: 0.45, speed: 0.8 },
        { type: 'pile', id: 'p1', unit: 'doc', x: -6.2, y: -0.6, cols: 4, rows: 4, n: 500, per: 10, max: 60, count: () => 'I = 500 {c3_apps}', tone: 'amber' },
        d('d1', -1.5, 0, '{c3_officers}', o.sub1 || '20% {c3_approved}', 4),
        { type: 'flow', id: 'ok', unit: 'doc', mat: 'm-green', path: [[-0.6, -0.4], [3.4, -0.4], [3.4, -2.2], [6.6, -2.2]], gap: 1.5, speed: 0.8 },
        { type: 'flow', id: 'no', unit: 'doc', mat: 'm-red', path: [[-0.6, 0.6], [3.4, 0.6], [3.4, 2.2], [6.6, 2.2]], gap: 0.4, speed: 0.8 },
        B('okb', 5.6, -2.2, 1.3, '{c3_approved} 200/{c3_mo}', 'green'),
        B('nob', 5.6, 2.2, 1.3, '{c3_rejected} 800/{c3_mo}', 'red'),
        B('rin', -8.2, 0.4, 1.3, 'R = 1,000/{c3_mo}', 'blue'),
        ...(o.extra || []),
      ];
    }
    const s = o.subs || {};
    return [
      { type: 'flow', id: 'ain', unit: 'doc', path: [[-9, 0.4], [-7.6, 0.4]], gap: 0.45, speed: 0.8 },
      { type: 'pile', id: 'p1', unit: 'doc', x: -7.3, y: -0.6, cols: 3, rows: 4, n: o.iIR == null ? 200 : o.iIR, per: 10, max: 60, count: (n) => `${Math.round(n)}`, tone: o.toneIR },
      d('d1', -4.4, 0, '{c3_review}', s.ir, 2, o.toneIR),
      { type: 'flow', id: 'fa', unit: 'doc', path: [[-3.6, -0.3], [-2.6, -0.3], [-2.6, -2.2], [-1.6, -2.2]], gap: 0.9, speed: 0.8 },
      { type: 'flow', id: 'fb', unit: 'doc', path: [[-3.6, 0.3], [-2.6, 0.3], [-2.6, 2.2], [-1.6, 2.2]], gap: 0.9, speed: 0.8 },
      { type: 'flow', id: 'fc', unit: 'doc', mat: 'm-red', path: [[-3.6, 0.5], [-3.1, 0.5], [-3.1, 3.6], [6.2, 3.6]], gap: 0.45, speed: 0.8 },
      { type: 'pile', id: 'pa', unit: 'doc', x: -1.4, y: -2.6, cols: 2, rows: 2, n: 25, per: 10, count: () => '25', tone: o.toneA },
      d('da', 1.6, -2.2, '{c3_teamA}', s.a, 1, o.toneA),
      { type: 'pile', id: 'pb', unit: 'doc', x: -1.4, y: 1.6, cols: 4, rows: 3, n: 150, per: 10, count: () => '150', tone: o.toneB },
      d('db', 1.6, 2.2, '{c3_teamB}', s.b, 2, o.toneB),
      { type: 'flow', id: 'oka', unit: 'doc', mat: 'm-green', path: [[2.4, -2.4], [6.2, -2.4]], gap: 0.55, speed: 0.8 },
      { type: 'flow', id: 'okb', unit: 'doc', mat: 'm-green', path: [[2.4, 1.9], [4.6, 1.9], [4.6, -2.0], [6.2, -2.0]], gap: 2.2, speed: 0.8 },
      { type: 'flow', id: 'nob', unit: 'doc', mat: 'm-red', path: [[2.4, 2.5], [4.0, 2.5], [4.0, 3.6]], gap: 0.6, speed: 0.8 },
      B('rin', -8.4, 0.4, 1.3, '1,000/{c3_mo}', 'blue'),
      B('okt', 6.6, -2.2, 1.0, '{c3_approved} 200', 'green'),
      B('not', 6.6, 3.6, 1.0, '{c3_rejected} 800', 'red'),
      ...(o.extra || []),
    ];
  }

  PL.lesson('c3-automoto', {
    part: 'ch3',
    order: 70,
    title: 'Auto-Moto: which flow unit?',
    floor: [-9.4, -3.6, 17, 7.8],
    steps: [
      {
        kind: 'example',
        objs: automoto({ one: true, extra: [B('T', -1.5, -2.4, 2.6, 'T = 500 ÷ 1,000 {c3_mo} = 15 {days}', 'red', true)] }),
        text: {
          label: 'Process I: one big pile',
          body: [
            'Auto-Moto Financial Services gets about <strong>1,000 loan applications a month</strong> (30-day month). In the old Process I officers handle each one individually; <strong>20%</strong> are approved.',
            'An audit counts about <strong>500 applications</strong> in process.',
            '<span class="f">T = I ÷ R = 500 ÷ 1,000 = 0.5 month = 15 days</span>',
            'Customers complain: 15 days is too long. Most applications are quick, but a few unclear ones clog the pile.',
          ],
        },
      },
      {
        kind: 'example',
        objs: automoto({ subs: { ir: 'A 25% · B 25% · C 50%', a: '70% {c3_approved}', b: '10% {c3_approved}' }, extra: [B('tot', 1.2, -3.4, 3.2, 'I = 200 + 25 + 150 = 375', 'accent', true)] }),
        text: {
          label: 'Process II: sort first',
          body: [
            'Consultants add an <strong>Initial Review</strong> team that sorts every application:',
            '<ul><li><strong>A</strong> (looks excellent) 25% → Team A, which approves 70%</li><li><strong>B</strong> (needs a closer look) 25% → Team B, which approves 10%</li><li><strong>C</strong> 50% → rejected at once</li></ul>',
            'Still 200 approved and 800 rejected a month. The audit now finds <strong>200</strong> at Initial Review, <strong>25</strong> at Team A and <strong>150</strong> at Team B.',
            '<span class="f">T = 375 ÷ 1,000 = 0.375 month = 11.25 days</span>',
          ],
          note: { title: 'Looks better', text: 'From 15 days down to 11.25 days on average. But average over whom?' },
        },
      },
      {
        kind: 'formula', dur: 9,
        objs: (t) => automoto({
          subs: { ir: PL.after(0.05, '200 ÷ 1,000 {c3_mo} = 6 {days}')(t), a: PL.after(0.4, '25 ÷ 250 {c3_mo} = 3 {days}')(t), b: PL.after(0.75, '150 ÷ 250 {c3_mo} = 18 {days}')(t) },
          toneIR: t < 0.4 ? 'accent' : null, toneA: t >= 0.4 && t < 0.75 ? 'accent' : null, toneB: t >= 0.75 ? 'accent' : null,
        }),
        text: {
          label: 'Little\'s law at each desk',
          body: [
            'Apply T = I ÷ R to each team separately, with its own inflow:',
            '<span class="f">Review: 200 ÷ 1,000 per month = 0.2 mo = 6 days</span>',
            '<span class="f">Team A: 25 ÷ 250 per month = 0.1 mo = 3 days</span>',
            '<span class="f">Team B: 150 ÷ 250 per month = 0.6 mo = 18 days</span>',
            'Team A and Team B each receive 25% of 1,000 = 250 applications per month.',
          ],
        },
      },
      {
        kind: 'example',
        objs: automoto({ subs: { ir: '6 {days}', a: '+3 → A: 9 {days}', b: '+18 → B: 24 {days}' }, toneB: 'red', toneA: 'green',
          extra: [B('c', 1.0, 3.6, 1.0, 'C: 6 {days}', 'soft'), B('w', 1.2, -3.4, 3.2, '0.25×9 + 0.25×24 + 0.5×6 = 11.25', 'accent', true)] }),
        text: {
          label: 'Flow time by type of application',
          body: [
            'Follow each type through the whole process:',
            '<ul><li>Type A: 6 + 3 = <strong>9 days</strong></li><li>Type B: 6 + 18 = <strong>24 days</strong></li><li>Type C: 6 days (rejected after review)</li></ul>',
            'Weighted by their shares: 0.25 × 9 + 0.25 × 24 + 0.5 × 6 = <strong>11.25 days</strong>, exactly the answer from the total pile.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: automoto({ subs: { ir: '6 {days}', a: '175 {c3_approved} · 9 {days}', b: '25 {c3_approved} · 24 {days}' }, toneB: 'red',
          extra: [B('w', 1.2, -3.4, 3.2, '{c3_approved}: 10.875 {days} · {c3_rejected}: 11.34 {days}', 'accent', true)] }),
        text: {
          label: 'Edge case: the flow unit changes the story',
          body: [
            'Count only <strong>approved</strong> applications (the paying customers): 175 come from A (9 days), 25 from B (24 days).',
            '<span class="f">T(approved) = 175/200 × 9 + 25/200 × 24 = 10.875 days</span>',
            '<span class="f">T(rejected) = 75/800 × 9 + 225/800 × 24 + 500/800 × 6 = 11.34 days</span>',
            'Good news for most customers. But the 25 Type-B approvals (<strong>12.5%</strong> of all approvals) now wait <strong>24 days instead of 15</strong>. These are paying customers, and they may go to a competitor.',
          ],
          note: { title: 'Lesson', text: 'Always ask: average for which flow unit? All applications, approved ones, or rejected ones can give different answers.' },
        },
      },
      {
        kind: 'task', task: { answer: 24, tol: 0.1 },
        objs: automoto({ subs: { ir: 'I = 200', a: 'I = 25', b: 'I = 150 · ?' }, toneB: 'accent' }),
        text: {
          label: 'Task: a Type-B customer',
          body: [
            'In Process II the Initial Review team holds 200 applications and receives all 1,000 per month. Team B holds 150 applications and receives 25% of all applications. Use a 30-day month.',
            '<strong>How many days does a Type-B application spend in the whole process?</strong>',
          ],
          unit: 'days',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => automoto({ subs: { ir: '200 ÷ 1,000 = 0.2 {c3_mo} = 6 {days}', a: '', b: PL.after(0.4, '150 ÷ 250 = 0.6 {c3_mo} = 18 {days}', '…')(t) }, toneB: 'accent',
          extra: [B('w', 1.2, -3.4, 3.2, PL.after(0.7, 'B: 6 + 18 = 24 {days}')(t), 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">T(review) = 200 ÷ 1,000 = 0.2 month = 6 days</span>',
            '<span class="f">R(B) = 25% × 1,000 = 250 per month</span>',
            '<span class="f">T(B team) = 150 ÷ 250 = 0.6 month = 18 days</span>',
            '<span class="f">Type B total = 6 + 18 = 24 days</span>',
            'One fix to consider: give Team B more people or clearer rules, since its 150-application pile is where approved customers lose time.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   *  Money flows — MBPF statements (3.6) and Amazon (3.8.2)
   * ================================================================ */
  // Coin route along y = 0.9: supplier → plant → customers → receivables → cash
  const XC = { sup: -7.6, plantIn: -5.2, plantOut: -2.6, ar: 2.6, cash: 6.1 };
  function money(o) {
    return [
      { type: 'machine', id: 'sup', look: 'truck', x: -7.9, y: -0.4, axis: 'x', dir: 1, label: '{c3_suppliers}' },
      { type: 'machine', id: 'ap', look: 'tank', x: -8.4, y: 2.4, w: 1.1, h: 1.2, fill: o.apFill == null ? 0.35 : o.apFill, fillColor: '#d9534f', label: '{c3_ap}', sub: o.apSub, tone: o.apTone },
      { type: 'machine', id: 'plant', look: 'building', x: -3.9, y: -0.3, w: 2.4, d: 2.0, h: 1.3, icon: 'chimney', label: o.plantLabel || '{c3_plant}', sub: o.plantSub, tone: o.plantTone },
      { type: 'flow', id: 'goods', unit: o.goods || 'garage', path: [[-2.5, 0.3], [0.6, 0.3]], gap: 0.9, speed: 0.6 },
      { type: 'machine', id: 'ar', look: 'tank', x: 2.4, y: -0.6, w: 1.2, h: 1.4, fill: o.arFill == null ? 0.5 : o.arFill, label: '{c3_ar}', sub: o.arSub, tone: o.arTone },
      { type: 'flow', id: 'pay', unit: 'coin', path: [[3.3, 0.2], [5.3, 0.2]], gap: 0.5, speed: 0.6 },
      { type: 'machine', id: 'cash', look: 'tank', x: 6.2, y: -0.6, w: 1.2, h: 1.4, fill: o.cashFill == null ? 0.3 : o.cashFill, fillColor: '#5cb85c', label: '{c3_cash}', sub: o.cashSub },
      { type: 'flow', id: 'paysup', unit: 'coin', mat: 'm-red', path: [[6.9, -0.4], [6.9, 3.0], [-8.0, 3.0]], gap: 0.8, speed: 0.6, on: o.paySup !== false },
      ...(o.extra || []),
    ];
  }
  const coinAt = (id, x, label, tone) => [
    { type: 'mover', id, unit: 'coin', mat: 'm-yellow', path: [[-9, 1.5, 0.15], [8, 1.5, 0.15]], at: (x + 9) / 17, label, tone: tone || 'accent' },
  ];

  PL.lesson('c3-cash', {
    part: 'ch3',
    order: 80,
    title: 'Money as a flow: cash-to-cash cycle',
    floor: [-9.6, -4.4, 17.2, 7.8],
    steps: [
      {
        kind: 'concept',
        objs: money({ plantSub: '{c3_inv} $50.6M', arSub: '$27.9M', apSub: '$11.9M', cashSub: '$2.1M' }),
        text: {
          label: 'Follow the dollars at MBPF',
          body: [
            'Money flows through a company like garages through a warehouse. MBPF\'s 2011 statements (in $ millions):',
            '<ul><li>Sales <strong>250.0</strong>, cost of goods sold (COGS) <strong>175.8</strong></li><li>Inventories <strong>50.6</strong> (raw steel, work in process, finished garages)</li><li>Accounts receivable <strong>27.9</strong> (sold, not yet paid by customers)</li><li>Accounts payable <strong>11.9</strong> (bought, not yet paid to suppliers)</li><li>Purchases: roof steel 50.1 + bases 40.2 = <strong>90.3</strong></li></ul>',
            'Each "tank" is an inventory of dollars. Little\'s law tells us how long a dollar sits in each.',
          ],
          note: { title: 'Assumption', text: 'Year-end balances are used as average inventories, as the book does.' },
        },
      },
      {
        kind: 'example',
        objs: money({ plantTone: 'accent', plantSub: 'I $50.6M · R $175.8M/{yr}', arSub: '$27.9M', apSub: '$11.9M', extra: [B('t', -3.9, 2.2, 0.3, 'T = 50.6 ÷ 175.8 = 0.288 {yr} = 14.97 {wk}', 'red')] }),
        text: {
          label: 'Dollars in the factory: about 15 weeks',
          body: [
            'Boundary: factory + finished-goods warehouse. Flow unit: a <strong>cost dollar</strong>, because inventory is valued at cost.',
            'Cost dollars leave the factory at the rate of COGS: <strong>R = $175.8M per year</strong> ($3.38M per week). Inventory <strong>I = $50.6M</strong>.',
            '<span class="f">T = 50.6 ÷ 175.8 = 0.288 year = 14.97 weeks</span>',
          ],
        },
      },
      {
        kind: 'example',
        objs: money({ arTone: 'accent', plantSub: '14.97 {wk}', arSub: 'I $27.9M · R $250M/{yr}', apSub: '$11.9M', extra: [B('t', 2.4, 2.2, 0.3, 'T = 27.9 ÷ 250 = 0.112 {yr} = 5.8 {wk}', 'red')] }),
        text: {
          label: 'Dollars in receivables: 5.8 weeks',
          body: [
            'Boundary: accounts receivable. Flow unit: a <strong>sales dollar</strong>, because bills are written at selling price.',
            'Sales dollars flow through at <strong>R = $250M per year</strong>; <strong>I = $27.9M</strong> is waiting to be paid.',
            '<span class="f">T = 27.9 ÷ 250 = 0.112 year = 5.8 weeks</span>',
          ],
        },
      },
      {
        kind: 'example',
        objs: money({ apTone: 'accent', plantSub: '14.97 {wk}', arSub: '5.8 {wk}', apSub: 'I = $11.9M', extra: [B('t', -4.6, 3.1, 0.3, 'T = 11.9 ÷ 90.3 = 0.13 {yr} = 6.9 {wk}', 'red')] }),
        text: {
          label: 'Dollars owed to suppliers: 6.9 weeks',
          body: [
            'Boundary: accounts payable. What flows in is purchases: roof steel $50.1M + bought bases $40.2M = <strong>R = $90.3M per year</strong>. Unpaid bills: <strong>I = $11.9M</strong>.',
            '<span class="f">T = 11.9 ÷ 90.3 = 0.13 year = 6.9 weeks</span>',
            'For 6.9 weeks MBPF works with its suppliers\' money. That time counts in MBPF\'s favour.',
          ],
        },
      },
      {
        kind: 'formula', dur: 16,
        objs: (t) => {
          const w = 21.5 * t;
          const x = PL.keys([0, XC.sup], [0.3, XC.plantIn], [14.97, XC.plantOut], [15.3, XC.ar - 0.4], [20.77, XC.ar + 0.6], [21.1, XC.cash], [30, XC.cash])(w);
          const paid = w >= 6.9;
          return money({ plantSub: '14.97 {wk}', arSub: '5.8 {wk}', apSub: '6.9 {wk}', paySup: paid && w < 8, arFill: 0.5, cashFill: w >= 20.77 ? 0.6 : 0.3,
            extra: [
              ...coinAt('coin', x, `${w.toFixed(1)} {wk}`),
              B('wk', 0.3, -3.6, 2.8, `{c3_week} ${w.toFixed(1)}`, null, true),
              B('out', -3.6, 3.1, 0.3, PL.after(6.9 / 21.5, '− {c3_paid}: {c3_week} 6.9')(t), 'red'),
              B('in', 6.2, 1.6, 0.3, PL.after(20.77 / 21.5, '+ {c3_collected}: {c3_week} 20.8')(t), 'green'),
              B('gap', 3.4, -3.6, 1.8, PL.after(0.99, 'cash-to-cash = 14.97 + 5.8 − 6.9 ≈ 14 {wk}')(t), 'accent'),
            ] });
        },
        text: {
          label: 'Formula: the cash-to-cash cycle',
          body: [
            'Follow one dollar of steel. It sits ~15 weeks in the factory as inventory, then ~5.8 weeks as an unpaid bill. Cash comes back after about <strong>21 weeks</strong> (cost-to-cash).',
            'But MBPF paid the supplier only at week 6.9. So MBPF\'s own cash was out of the house from week 6.9 to week 20.8:',
            '<span class="f">cash-to-cash = T(inventory) + T(receivables) − T(payables)</span>',
            '<span class="f">= 14.97 + 5.80 − 6.9 ≈ 14 weeks</span>',
            'The book rounds to 21 − 6.9 = 14.1 weeks. Shorter cycle = less cash needed to run the business.',
          ],
          note: { title: 'Key point', text: 'You can add these times even though inventory is counted in cost dollars and receivables in sales dollars: each time was computed in its own unit first.' },
        },
      },
      {
        kind: 'edge',
        objs: money({ plantTone: 'green', arTone: 'green', plantSub: '50.6 ÷ COGS 175.8 ✓', arSub: '27.9 ÷ sales 250 ✓', apSub: '11.9 ÷ purchases 90.3 ✓', extra: [B('bad', 0.8, 2.6, 0.3, '27.9 ÷ 175.8 = 8.25 {wk} ✗', 'red')] }),
        text: {
          label: 'Edge case: cost dollars vs sales dollars',
          body: [
            'Inventory sits on the books at <strong>cost</strong>, so divide it by a cost flow: COGS. Receivables are bills at <strong>selling price</strong>, so divide them by sales. Payables are unpaid purchases, so divide them by purchases.',
            'Mixing them gives wrong times: receivables ÷ COGS = 27.9 ÷ 175.8 = 8.25 weeks instead of 5.8.',
            'Once every tank has its own flow time in weeks, the weeks can be added and subtracted freely.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 10.77, tol: 0.1 },
        objs: money({ apTone: 'accent', plantSub: '14.97 {wk}', arSub: '5.80 {wk}', apSub: '6.9 → 10 {wk}', extra: [B('q', 3.4, -3.6, 1.8, 'cash-to-cash = ? {wk}', 'accent')] }),
        text: {
          label: 'Task: pay suppliers later',
          body: [
            'MBPF agrees with its suppliers to pay after <strong>10 weeks</strong> instead of 6.9. Inventory time (14.97 weeks) and receivables time (5.80 weeks) stay the same.',
            '<strong>What is the new cash-to-cash cycle, in weeks?</strong>',
          ],
          unit: 'weeks',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => money({ apTone: 'green', plantSub: '14.97 {wk}', arSub: '5.80 {wk}', apSub: '10 {wk}', apFill: 0.35 + 0.15 * t, extra: [B('q', 3.4, -3.6, 1.8, '14.97 + 5.80 − 10 = 10.77 {wk}', 'green')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">cash-to-cash = 14.97 + 5.80 − 10 = 10.77 weeks</span>',
            'About 3 weeks shorter than before. Nothing changed on the factory floor: the suppliers now finance more of MBPF\'s cycle (the red payables tank holds more).',
          ],
          note: { title: 'Fair warning', text: 'Suppliers may ask higher prices for waiting longer. Cutting inventory or receivables time frees cash without hurting anyone.' },
        },
      },
    ],
  });

  /* Departments of MBPF (Table 3.7): flow unit = cost dollar */
  const DEPTS = [
    { id: 'd1', x: -8.0, y: -2.8, cols: 3, n: 6.5, label: '{c3_raw}', t: '6.75', r: '0.96', sz: 1.4 },
    { id: 'd2', x: -3.4, y: -2.8, cols: 4, n: 15.1, label: '{c3_fab}', t: '7.12', r: '2.12', sz: 1.4 },
    { id: 'd3', x: -4.6, y: 1.8, cols: 3, n: 8.6, label: '{c3_parts}', t: '11.12', r: '0.77', sz: 1.4 },
    { id: 'd4', x: 1.2, y: -2.8, cols: 4, n: 10.6, label: '{c3_asm}', t: '3.14', r: '3.38', sz: 1.4 },
    { id: 'd5', x: 5.8, y: -2.8, cols: 4, n: 9.8, label: '{c3_fg}', t: '2.90', r: '3.38', sz: 1.4 },
    { id: 'd6', x: 4.6, y: 1.8, cols: 4, n: 27.9, label: '{c3_ar}', t: '5.80', r: '≈ 5', sz: 1.4, mat: 'm-green' },
  ];
  function depts(o) {
    o = o || {};
    const objs = [];
    DEPTS.forEach((d) => {
      const hl = o.hl && o.hl[d.id];
      objs.push({ type: 'pile', id: d.id, unit: 'coin', mat: d.mat, x: d.x, y: d.y, cols: d.cols, rows: 3, n: (o.n && o.n[d.id] != null) ? o.n[d.id] : d.n, per: 1 });
      const sub = o.sub ? o.sub(d) : `${d.t} {wk} · $${d.r}M/{wk}`;
      objs.push(S('s' + d.id, d.x + 0.5, d.y + 0.2, d.sz, d.label, sub, hl || (d.id === 'd6' ? 'green' : null)));
    });
    objs.push({ type: 'path', id: 'g1', path: [[-6.9, -2.4], [-3.4, -2.4], [1.2, -2.4], [5.8, -2.4], [7.0, -2.4], [7.0, 0.4], [5.6, 0.4], [5.6, 1.8]] });
    objs.push({ type: 'path', id: 'g2', path: [[-3.8, 1.8], [-3.8, 0], [1.6, 0], [1.6, -1.8]] });
    if (o.tank) objs.push({ type: 'machine', id: 'cashT', look: 'tank', x: 1.2, y: 2.6, w: 1.1, h: 1.3, fill: o.tank, fillColor: '#5cb85c', label: '{c3_cash}' });
    return objs.concat(o.extra || []);
  }
  /* Example 3.4: bills from branches to customers */
  function billing(o) {
    const d = (id, x, y, label, sub, tone, crew) => ({ type: 'machine', id, look: 'desk', x, y, label, sub, tone, crew: crew || 1, crewAt: [0, -0.75], status: tone === 'red' ? 'alert' : 'run' });
    return [
      d('b1', -7.0, -1.6, '{c3_branchO}', o.b1),
      d('b2', -7.0, 1.6, '{c3_branchO}', o.b2),
      ...(o.fixed ? [] : [
        { type: 'flow', id: 'f1', unit: 'doc', path: [[-6.2, -1.4], [-4.6, -1.4], [-4.6, -0.2], [-3.6, -0.2]], gap: 0.5, speed: 0.6 },
        { type: 'flow', id: 'f2', unit: 'doc', path: [[-6.2, 1.8], [-4.6, 1.8], [-4.6, 0.2], [-3.6, 0.2]], gap: 0.5, speed: 0.6 },
        { type: 'pile', id: 'rq', unit: 'doc', x: -3.9, y: -0.6, cols: 3, rows: 3, n: 30 },
        d('hq', -1.2, 0, '{c3_hq}', '{c3_bneck}', 'red'),
      ]),
      ...(o.fixed
        ? [{ type: 'flow', id: 'em1', unit: 'doc', mat: 'm-green', path: [[-6.2, -1.4], [-2.0, -1.4], [-2.0, 0.4], [4.4, 0.4]], gap: 0.6, speed: 2.4 },
          { type: 'flow', id: 'em2', unit: 'doc', mat: 'm-green', path: [[-6.2, 1.8], [-2.0, 1.8], [-2.0, 0.4], [4.4, 0.4]], gap: 0.6, speed: 2.4 },
          B('em', 1.2, 0.4, 1.2, 'e-mail: −75% {c3_inmail}', 'green')]
        : [{ type: 'mover', id: 'mail', unit: 'truck', path: [[1.2, 1.4], [4.2, 1.4]], at: (t) => (t * 3) % 1, label: '$2–3M {c3_inmail}', tone: 'red' }]),
      { type: 'machine', id: 'cust', look: 'building', x: 6.0, y: 0, w: 2.4, d: 2.0, h: 1.2, label: '{c3_customers}' },
      ...(o.extra || []),
    ];
  }

  PL.lesson('c3-depts', {
    part: 'ch3',
    order: 90,
    title: 'Where is cash stuck? Department by department',
    floor: [-9.2, -4, 17.6, 7.6],
    steps: [
      {
        kind: 'concept',
        objs: depts({ sub: (d) => `I = $${F(d.n, 1)}M` }),
        text: {
          label: 'Open up the factory',
          body: [
            'The 14.97 weeks of MBPF\'s factory are an average over very different places. Split the factory into its departments, each with its own pile of cost dollars:',
            '<ul><li>roof steel waiting ($6.5M) → fabrication ($15.1M) → assembly ($10.6M) → finished garages ($9.8M)</li><li>bought bases waiting ($8.6M) → assembly</li><li>then receivables ($27.9M)</li></ul>',
            'Each pile is a small process of its own, so Little\'s law works for each of them.',
          ],
        },
      },
      {
        kind: 'example',
        objs: depts(),
        text: {
          label: 'Table 3.7: throughput and flow time per department',
          body: [
            'Throughput grows along the line because value is added: fabrication passes 50.1 steel + 60.2 labour & overhead = <strong>$110.3M/yr</strong>; assembly passes 110.3 + 40.2 bases + 25.3 labour = <strong>$175.8M/yr</strong>.',
            '<ul><li>Roof steel: $0.96M/wk, 6.75 wk</li><li>Fabrication: $2.12M/wk, 7.12 wk</li><li>Bases: $0.77M/wk, 11.12 wk</li><li>Assembly: $3.38M/wk, 3.14 wk</li><li>Finished goods: $3.38M/wk, 2.90 wk</li><li>Receivables: nearly $5M/wk, 5.8 wk</li></ul>',
            'Each T = I ÷ R, e.g. fabrication 15.1 ÷ 2.12 = 7.12 weeks.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => depts({ hl: { d5: 'accent' }, tank: 0.2 + 0.4 * t, n: { d5: 9.8 - 3.38 * t },
          sub: (d) => (d.id === 'd5' ? `${(2.9 - t).toFixed(2)} {wk} · $3.38M/{wk}` : `${d.t} {wk} · $${d.r}M/{wk}`),
          extra: [
            { type: 'flow', id: 'fc', unit: 'coin', path: [[6.4, -1.6], [6.4, -0.6], [1.2, 1.8]], gap: 0.5, speed: 0.8, on: t < 0.99 },
            B('f', -3.6, -4.6, 3.5, `ΔI = R × ΔT = 3.38 × ${t.toFixed(2)} = $${(3.38 * t).toFixed(2)}M`, 'accent', true),
          ] }),
        text: {
          label: 'Formula: what one week less is worth',
          body: [
            'Throughput stays the same, so by Little\'s law <span class="f">ΔI = R × ΔT</span>',
            'Play: finished garages wait one week less (2.90 → 1.90). The pile shrinks by one week of throughput, <strong>$3.38M</strong>, and that money flows into the cash tank.',
            'So <strong>one week cut anywhere frees one week of that department\'s throughput</strong>. Downstream departments carry more value per week, so a week there is worth more.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: depts({ hl: { d3: 'red', d6: 'green' }, sub: (d) => (d.id === 'd3' ? '11.12 {wk} · 1 {wk} = $0.77M' : d.id === 'd6' ? '5.8 {wk} · 1 {wk} ≈ $5M' : d.id === 'd5' ? '1 {wk} = $3.38M' : `${d.t} {wk}`) }),
        text: {
          label: 'Edge case: biggest pile ≠ best target',
          body: [
            'Bought bases have the <strong>longest</strong> flow time (11.12 weeks) but the <strong>smallest</strong> value per week: a week cut there frees only $0.77M. On the other hand, it has the most weeks you could remove (at most its whole 11.12 weeks).',
            'A week cut in receivables frees nearly <strong>$5M</strong>, the biggest prize, because receivables carry full sales dollars.',
            'Also: the 14.97-week factory average is a dollar-weighted average, not a path. A roof dollar actually passes 6.75 + 7.12 + 3.14 + 2.90 ≈ 19.9 weeks.',
          ],
          note: { title: 'Rule', text: 'Value of 1 week = weekly throughput. Room to cut = current flow time. Look at both.' },
        },
      },
      {
        kind: 'example', dur: 6, loop: true,
        objs: billing({ b1: '{c3_writes}', b2: '{c3_writes}' }),
        text: {
          label: 'Example 3.4: freeing $10M from receivables',
          body: [
            'A company offering cleaning and security services needed about <strong>$10M of cash</strong> to pay down debt. A board member, an ex-operations manager, mapped how long cash sits at each stage of billing and collection.',
            'Two big piles showed up: every bill went to <strong>head office for review</strong> (a bottleneck with a queue), and <strong>$2–3M of bills</strong> were always travelling in the mail.',
          ],
        },
      },
      {
        kind: 'fix',
        objs: billing({ fixed: true, b1: '{c3_checks}', b2: '{c3_checks}' }),
        text: {
          label: 'The fix: e-mail and quality at source',
          body: [
            '<ul><li>Send bills by <strong>e-mail</strong>: the $2–3M "in the mail" drops by about 75%.</li><li><strong>Quality at source</strong>: each branch checks its own bills (it knows its clients best). The head-office review queue disappears, and so do errors and delays.</li></ul>',
            'Shorter flow time in receivables at the same sales = smaller receivables = cash freed. Pure Little\'s law.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 3.38, tol: 0.03 },
        objs: depts({ hl: { d5: 'accent' }, tank: 0.2, sub: (d) => (d.id === 'd5' ? '2.90 → 1.90 {wk} · $175.8M/{yr}' : `${d.t} {wk}`), extra: [B('f', -3.6, -4.6, 3.5, 'cash freed = ? $M', 'accent', true)] }),
        text: {
          label: 'Task: one week less in finished goods',
          body: [
            'MBPF\'s finished-goods warehouse passes <strong>$175.8M</strong> of cost per year (52 weeks) and garages wait there 2.90 weeks. Suppose the flow time drops by exactly one week while throughput stays the same.',
            '<strong>How much cash (in $ millions) is freed?</strong>',
          ],
          unit: '$M',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => depts({ hl: { d5: 'green' }, tank: 0.2 + 0.4 * t, n: { d5: 9.8 - 3.38 * t }, sub: (d) => (d.id === 'd5' ? `$${F(9.8 - 3.38 * t, 1)}M · 1.90 {wk}` : `${d.t} {wk}`), extra: [B('f', -3.6, -4.6, 3.5, 'ΔI = 175.8 ÷ 52 × 1 = $3.38M', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">R = 175.8 ÷ 52 = $3.38M per week</span>',
            '<span class="f">ΔI = R × ΔT = 3.38 × 1 = $3.38M</span>',
            'Inventory falls from $9.8M to about $6.4M; the difference turns into cash (green tank). Same throughput, less inventory: a clean improvement.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   *  Takt time and inventory turns (3.7)
   * ================================================================ */
  function carLine(o) {
    const xs = [-5.4, -2.2, 1.0, 4.2];
    return [
      { type: 'belt', id: 'belt', path: [[-7.6, 0.8], [6.4, 0.8]], w: 0.7 },
      { type: 'flow', id: 'cars', unit: 'crate', mat: 'm-red', path: [[-7.4, 0.8, 0.32], [6.2, 0.8, 0.32]], gap: 1.6, speed: 0.5 },
      ...xs.map((x, i) => ({ type: 'machine', id: 'st' + i, look: 'station', x, y: -0.6, label: `{c3_station} ${i + 1}`, sub: o.subs ? o.subs[i] : '≤ 96 s', crew: 1, crewAt: [0, 0.75], tone: o.tones ? o.tones[i] : null, status: 'run' })),
      ...(o.extra || []),
    ];
  }
  const TURN_MATS = ['m-card', 'm-blue', 'm-green', 'm-yellow'];
  function turnsScene(t, o) {
    const N = 24;
    const turns = o.turns * t;
    const k = turns * N;
    const mats = [];
    for (let i = 0; i < N; i++) { const g = k > i ? Math.floor((k - i - 1) / N) + 1 : 0; mats.push(TURN_MATS[g % TURN_MATS.length]); }
    return [
      { type: 'machine', id: 'plant', look: 'building', x: -6.0, y: 0, w: 2.4, d: 2.0, h: 1.3, icon: 'chimney', label: '{c3_plant}' },
      { type: 'flow', id: 'tin', unit: 'box', mat: TURN_MATS[(Math.floor(turns) + 1) % TURN_MATS.length], path: [[-4.7, 0.6], [-2.8, 0.6]], gap: 0.7, speed: 0.6 },
      { type: 'zone', id: 'wh', x: -2.7, y: -1.4, w: 4.8, d: 2.8, label: o.zone || '{c3_store}', style: 'fill' },
      { type: 'pile', id: 'stock', unit: 'box', x: -2.1, y: -0.9, cols: 8, rows: 3, n: N, mats, count: () => o.I },
      { type: 'flow', id: 'tout', unit: 'box', mat: 'm-card', path: [[2.2, 0.6], [4.6, 0.6]], gap: 0.7, speed: 0.6 },
      { type: 'machine', id: 'truck', look: 'truck', x: 5.8, y: 0.6, axis: 'x', dir: 1, label: '{c3_customers}' },
      B('rin', -3.8, 0.6, 1.5, o.R, 'blue'),
      B('cnt', -0.3, -3.0, 2.7, `${(o.turns * t).toFixed(2)} {c3_turns} · {c3_mo} ${Math.min(12, Math.floor(12 * t) + 1)} / 12`, 'accent', true),
      ...(o.extra || []),
    ];
  }

  PL.lesson('c3-takt', {
    part: 'ch3',
    order: 100,
    title: 'Takt time: the beat of demand',
    floor: [-9, -3.6, 15.6, 7],
    steps: [
      {
        kind: 'concept',
        objs: airport({ q: 0, qCount: false, inGap: 1.0, outGap: 1.0, extra: [clk('1 {pax} every 6 s', 'accent'), rin('600 {pax}/{h}')] }),
        text: {
          label: 'Takt: the beat set by demand',
          body: [
            '"Takt" is German for beat, like the beat a conductor gives an orchestra. Demand sets the beat: if 600 passengers come per hour, one comes, on average, every 6 seconds.',
            'Every resource in the process must finish its work on one unit within that beat, or it falls behind.',
          ],
        },
      },
      {
        kind: 'formula', dur: 6, loop: true,
        objs: (t) => airport({ q: 0, qCount: false, inGap: 1.0, outGap: 1.0, status: t < 5 / 6 ? 'run' : 'idle', xTone: 'green', sub: 'needs 5 s / {pax}', extra: [
          clk(`takt = 1 ÷ R = 6 s · ${Math.floor(6 * t)} s`, 'accent'),
          rin('R = 600/{h} = 10/{min}'),
          { type: 'person', id: 'tag', x: 0.6, y: 0, mat: 'm-yellow' },
          B('busy', 1.6, -2.2, 2.9, t < 5 / 6 ? 'busy 5 s' : 'free 1 s', t < 5 / 6 ? 'blue' : 'green'),
        ] }),
        text: {
          label: 'Formula: takt time = 1 ÷ R',
          body: [
            '"Takt" is German for beat. It is the most time each resource may spend on one unit and still keep up with demand:',
            '<span class="f">takt time = 1 ÷ R</span>',
            'At the airport R = 600 passengers per hour = 10 per minute, so a new passenger arrives every <strong>0.1 minute = 6 seconds</strong>.',
            'The scanner needs only 5 seconds per passenger (12 per minute). Watch the lamp: busy 5 s, free 1 s, then the next passenger. It keeps the beat.',
          ],
          note: { title: 'Rule', text: 'Any resource that needs more than the takt time per unit falls behind and a queue grows in front of it.' },
        },
      },
      {
        kind: 'example',
        objs: carLine({ extra: [B('takt', -0.6, -3.2, 2.8, '4,000 {h} ÷ 150,000 = 96 s / car', 'accent', true), B('hrs', -0.6, 2.6, 0.3, '2 shifts × 8 {h} × 250 {days} = 4,000 {h}/{yr}', 'soft')] }),
        text: {
          label: 'A car plant: 96 seconds per car',
          body: [
            'A car plant must build <strong>150,000 cars a year</strong>. It runs 2 shifts × 8 hours × 250 days = <strong>4,000 hours</strong> a year.',
            '<span class="f">takt = 4,000 h ÷ 150,000 cars = 1 h per 37.5 cars = 96 s per car</span>',
            'Every 96 seconds a finished car must roll off the line, so every station gets at most 96 seconds of work per car.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: carLine({ subs: ['90 s', '96 s', '110 s', '80 s'], tones: [null, null, 'red', null], extra: [B('ft', -0.6, -3.2, 2.8, 'flow time ≠ takt time', 'red', true)] }),
        text: {
          label: 'Takt time is not flow time',
          body: [
            '96 s does <strong>not</strong> mean a car is built in 96 seconds. Each car visits many stations, so it spends hours on the line. 96 s is only the gap between two cars leaving.',
            'And the rule is per station: if Station 3 needs 110 s, it cannot keep the beat. Cars pile up in front of it and the line produces less than demand.',
          ],
          note: { title: 'Fix', text: 'Split Station 3\'s work, add a second worker, or move some tasks to Station 4 (only 80 s).' },
        },
      },
      {
        kind: 'task', task: { answer: 120, tol: 0.5 },
        objs: carLine({ subs: ['?', '?', '?', '?'], extra: [B('takt', -0.6, -3.2, 2.8, '120,000 cars / 4,000 {h} → takt = ? s', 'accent', true)] }),
        text: {
          label: 'Task: takt time after demand falls',
          body: [
            'Demand drops to <strong>120,000 cars a year</strong>. The plant still works 2 shifts × 8 hours × 250 days.',
            '<strong>What is the new takt time, in seconds per car?</strong>',
          ],
          unit: 's/car',
        },
      },
      {
        kind: 'solution',
        objs: carLine({ subs: ['≤ 120 s', '≤ 120 s', '≤ 120 s', '≤ 120 s'], tones: ['green', 'green', 'green', 'green'], extra: [B('takt', -0.6, -3.2, 2.8, '4,000 × 3,600 ÷ 120,000 = 120 s', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">4,000 h × 3,600 s/h = 14,400,000 s per year</span>',
            '<span class="f">takt = 14,400,000 ÷ 120,000 = 120 s per car</span>',
            'Lower demand = slower beat. Station 3 (110 s) now keeps up; or the plant can run with fewer workers per station.',
          ],
        },
      },
    ],
  });

  PL.lesson('c3-turns', {
    part: 'ch3',
    order: 110,
    title: 'Inventory turns',
    floor: [-9, -3.6, 15.6, 7],
    steps: [
      {
        kind: 'concept',
        objs: turnsScene(0, { turns: 3.47, R: '{c3_prod}', I: '{c3_inv}' }),
        text: {
          label: 'What is an inventory turn?',
          body: [
            'Goods come into the warehouse and go out to customers. One <strong>turn</strong> means the stock has been completely used up and replaced once.',
            'Managers like to ask: <em>how many times a year does our stock turn?</em> Many turns = goods move fast and little cash sits on the shelves.',
          ],
        },
      },
      {
        kind: 'formula', dur: 16,
        objs: (t) => turnsScene(t, { turns: 3.47, R: 'R = $175.8M/{yr}', I: 'I = $50.6M' }),
        text: {
          label: 'Inventory turns: how often the stock is replaced',
          body: [
            'Play one year at MBPF. The stock (worth $50.6M at cost) is used up and replaced again and again. Each new colour is a fully new set of stock.',
            '<span class="f">inventory turns = R ÷ I = 1 ÷ T</span>',
            '<span class="f">175.8 ÷ 50.6 = 3.47 turns per year</span>',
            'Same as 1 ÷ 0.288 year (the factory flow time). By year end the boxes have changed colour about three and a half times.',
          ],
          note: { title: 'Meaning', text: 'High turns = goods stay a short time = little cash tied up. Turns and flow time are the same information, flipped.' },
        },
      },
      {
        kind: 'example',
        objs: turnsScene(1, { turns: 3.47, R: 'R = $175.8M/{yr}', I: 'I = $50.6M', extra: [B('ex', -0.3, 2.4, 0.3, '1 ÷ 0.288 {yr} = 3.47 · 52 ÷ 3.47 = 15 {wk}', 'soft')] }),
        text: {
          label: 'Example 3.5: MBPF turns 3.47 times',
          body: [
            '<span class="f">turns = COGS ÷ inventory = 175.8 ÷ 50.6 = 3.47 per year</span>',
            'Check with the flow time from the money lesson: T = 0.288 year, and 1 ÷ 0.288 = 3.47. Or the other way: 52 weeks ÷ 3.47 turns ≈ 15 weeks per turn.',
            'Turns and flow time say the same thing. Turns are popular because they compare easily across companies and years.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: turnsScene(1, { turns: 3.47, R: 'COGS $175.8M ✓ · sales $250M ✗', I: 'I = $50.6M (at cost)' }),
        text: {
          label: 'Edge case: COGS, not sales',
          body: [
            'Inventory is valued at <strong>cost</strong>, so the throughput must be in cost dollars too: use COGS.',
            'Sales ÷ inventory = 250 ÷ 50.6 = 4.94 would mix sales dollars with cost dollars and make the stock look faster than it really is.',
            '<span class="f">Right: 175.8 ÷ 50.6 = 3.47 turns</span>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 8.74, tol: 0.02 },
        objs: turnsScene(0, { turns: 8.74, R: 'COGS $18,978M/{yr}', I: 'I = $2,171M', zone: 'Amazon.com 2009' }),
        text: {
          label: 'Task: Amazon\'s inventory turns',
          body: [
            'In 2009 Amazon.com had cost of goods sold of <strong>$18,978M</strong> and inventories of <strong>$2,171M</strong>.',
            '<strong>How many times did its inventory turn that year?</strong>',
          ],
          unit: 'turns/yr',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => turnsScene(t, { turns: 8.74, R: 'COGS $18,978M/{yr}', I: 'I = $2,171M', zone: 'Amazon.com 2009' }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">turns = 18,978 ÷ 2,171 = 8.74 per year</span>',
            '<span class="f">flow time = 52 ÷ 8.74 = 5.95 weeks</span>',
            'Play: Amazon\'s stock changes colour almost nine times in a year, against 3.47 times at MBPF.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   *  Valuing an improvement (3.8)
   * ================================================================ */
  const YEARS = [[-5.2, '{c3_today}'], [-1.8, '{c3_year} 1'], [1.6, '{c3_year} 2'], [5.0, '{c3_year} 3']];
  function npvScene(t) {
    const pv = [40, 40 / 1.1, 40 / 1.21, 40 / 1.331];
    const objs = [{ type: 'pile', id: 'inv', unit: 'coin', mat: 'm-red', x: -6.0, y: -0.8, cols: 5, rows: 4, n: 100, per: 2.5, count: () => 'C0 = −$100k', tone: 'red' }];
    for (let i = 1; i <= 3; i++) {
      const v = 40 + (pv[i] - 40) * clamp(t * 1.6 - (i - 1) * 0.25, 0, 1);
      objs.push({ type: 'zone', id: 'yz' + i, x: YEARS[i][0] - 1.2, y: -1.4, w: 2.6, d: 2.8, label: YEARS[i][1] });
      objs.push({ type: 'pile', id: 'yp' + i, unit: 'coin', x: YEARS[i][0] - 0.8, y: -0.8, cols: 4, rows: 4, n: v, per: 2.5, count: (n) => `$${F(n, 1)}k`, tone: 'green', labelAt: [YEARS[i][0], 0.6] });
      objs.push(B('yd' + i, YEARS[i][0] + 0.4, -1.8, 1.4, `40 ÷ 1.1^${i}`, 'soft'));
    }
    objs.push({ type: 'zone', id: 'yz0', x: -7.0, y: -1.4, w: 3.2, d: 2.8, label: '{c3_today}', style: 'blue' });
    const tot = -100 + objs.filter((o) => o.id && o.id.startsWith('yp')).reduce((a, o) => a + o.n, 0);
    objs.push(B('npv', 0, -3.2, 2.8, `NPV = −100 + ${objs.filter((o) => o.id && o.id.startsWith('yp')).map((o) => F(o.n, 1)).join(' + ')} = ${F(tot, 1)}`, tot < 0 ? 'red' : 'green', true));
    return objs;
  }

  PL.lesson('c3-value', {
    part: 'ch3',
    order: 120,
    title: 'Valuing an improvement',
    floor: [-8.6, -3.6, 16.6, 6.8],
    steps: [
      {
        kind: 'concept', dur: 10,
        objs: (t) => mbpf({ inv: 2000 + 1200 * Math.floor(t * 3.0001), prod: 2200, dem: 1000, invTone: 'red', extra: [wkB(`{c3_week} ${Math.min(3, Math.floor(t * 3) + 1)}: +1,200`, 'red'), drB('R = min(2,200, 1,000) = 1,000', 'accent')] }),
        text: {
          label: 'True throughput = min(output, demand)',
          body: [
            'Throughput only counts what customers actually take. If MBPF makes <strong>2,200 garages a week</strong> but customers buy <strong>1,000</strong>, the throughput is 1,000. The other 1,200 per week just pile up as inventory.',
            '<span class="f">R = min(output, demand)</span>',
            'Making more than the market wants does not raise sales; it raises inventory, and with it interest and storage cost.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10,
        objs: (t) => mbpf({ inv: Math.max(0, 600 - 1200 * t), prod: 800, dem: 1000, invTone: 'red', outText: t > 0.5 ? '{c3_dem} 800/{wk} (200 lost)' : '{c3_dem} 1,000/{wk}', extra: [wkB(t > 0.5 ? 'R = 800' : 'R = 1,000 ({c3_inv} ↓)', t > 0.5 ? 'red' : 'accent')] }),
        text: {
          label: 'Edge case: making too little',
          body: [
            'Now MBPF makes only <strong>800 a week</strong> against demand of 1,000. At first the warehouse covers the gap and sales stay at 1,000.',
            'Once the stock is gone (play), only 800 can be sold. Throughput falls to <strong>800</strong>, and 200 customers a week go elsewhere.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => npvScene(t),
        text: {
          label: 'Formula: net present value (NPV)',
          body: [
            'Money later is worth less than money today, because today\'s money could earn a return r. A dollar received in year t is worth 1 ÷ (1 + r)<sup>t</sup> today.',
            '<span class="f">NPV = C<sub>0</sub> + C<sub>1</sub>/(1+r) + C<sub>2</sub>/(1+r)<sup>2</sup> + … + C<sub>n</sub>/(1+r)<sup>n</sup></span>',
            'Illustration (not from the book): pay <strong>$100k</strong> today for a machine that brings <strong>$40k</strong> a year for 3 years, with r = 10%. Play: each year\'s coins shrink when brought back to today: 36.4, 33.1, 30.1.',
            'Total today: 99.5 &lt; 100, so NPV ≈ −$0.5k. Getting $120k back "on paper" is not enough.',
          ],
          note: { title: 'Book rule', text: 'A change is an improvement if and only if it raises NPV.' },
        },
      },
      {
        kind: 'concept',
        objs: mbpf({ inv: 1200, prod: 1000, dem: 1000, extra: [wkB('R ↑   I ↓   cost ↓', 'green'), B('l1', -6.3, 2.2, 0.3, 'cost ↓', 'green'), B('l2', 0.3, 2.3, 0.3, 'I ↓', 'green'), B('l3', 6.3, 2.2, 0.3, 'R ↑', 'green')] }),
        text: {
          label: 'Three sure-fire improvements',
          body: [
            'Positive cash flows grow with throughput (sales). Negative cash flows grow with investment, operating cost and inventory (interest). So a change raises NPV for sure if it:',
            '<ul><li><strong>raises throughput</strong> without more inventory or cost,</li><li><strong>cuts inventory</strong> without less throughput or more cost, or</li><li><strong>cuts cost</strong> without less throughput or more inventory.</li></ul>',
            'If one measure gets better and another worse, compute the NPV.',
          ],
          note: { title: 'Leading indicators', text: 'R, I and T move before the financial reports do. Managers can steer them every day.' },
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: mbpf({ inv: 2000, prod: 1000, dem: 1000, extra: [wkB('A · B · C ?')] }),
        text: {
          label: 'Task: which change is surely an improvement?',
          body: [
            'MBPF sells 1,000 garages a week. Which change raises NPV for sure, without computing anything?',
          ],
          choices: [
            'A: run the factory at 2,200 garages a week to use all machines',
            'B: keep sales and costs the same while cutting the warehouse stock from 2,000 to 1,200 garages',
            'C: buy cheaper steel that saves cost but makes 5% of garages unsellable',
          ],
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => mbpf({ inv: 2000 - 800 * t, prod: 1000, dem: 1000, invTone: 'green', extra: [wkB('B: I ↓, R and cost same', 'green')] }),
        text: {
          label: 'Solution: B',
          body: [
            '<strong>B</strong> cuts inventory with no fall in throughput and no rise in cost: one of the three clear-cut improvements.',
            '<strong>A</strong> does not raise throughput (demand is 1,000), it only piles up 1,200 garages a week. <strong>C</strong> cuts cost but also cuts throughput: a mixed case, so you would have to compute the NPV.',
          ],
        },
      },
    ],
  });

  PL.lesson('c3-ratios', {
    part: 'ch3',
    order: 130,
    title: 'Financial ratios: Amazon 2009',
    floor: [-9.6, -4.4, 17.2, 7.8],
    steps: [
      {
        kind: 'concept',
        objs: money({ goods: 'box', plantLabel: '{c3_store}', plantSub: 'INVT 8.74', arSub: 'ART 19.45', apSub: 'APT 2.58', apFill: 0.9, cashFill: 0.75,
          extra: [B('roe', 0.3, -3.6, 2.8, 'ROE 17.2% = ROA 6.7% + leverage 10.5%', 'accent', true), B('m', 3.4, -3.6, 1.8, 'ROA = margin 3.8% × asset turns 1.77', 'soft')] }),
        text: {
          label: 'From flows to returns',
          body: [
            '<strong>ROE</strong> = net income ÷ equity = 902 ÷ 5,257 = <strong>17.2%</strong>.',
            '<strong>ROA</strong> = [902 + 34 × (1 − 0.35)] ÷ 13,813 = <strong>6.7%</strong> (book: 35% tax). The gap of 10.5% comes mostly from suppliers\' money (payables), not from loans.',
            'ROA = profit margin × asset turnover = 3.8% × about 1.77. Each $1 of property and equipment supports about $19 of sales (PPET = 19).',
            'Lever: Amazon lost <strong>$849M</strong> on shipping (cost $1.77B), about as much as its whole net income. Small gains there move the margin a lot.',
          ],
        },
      },
      {
        kind: 'formula', dur: 16,
        objs: (t) => {
          const w = 21.5 * t;
          const x = PL.keys([0, XC.sup], [0.3, XC.plantIn], [5.95, XC.plantOut], [6.2, XC.ar - 0.4], [8.65, XC.ar + 0.6], [9.0, XC.cash], [30, XC.cash])(w);
          return money({ goods: 'box', plantLabel: '{c3_store}', plantSub: '5.95 {wk}', arSub: '2.7 {wk}', apSub: '20.18 {wk}', apFill: 0.9, cashFill: w > 8.65 ? 0.75 : 0.4, paySup: w >= 20.18,
            extra: [
              ...coinAt('coin', x, `${w.toFixed(1)} {wk}`),
              B('wk', 0.3, -3.6, 2.8, `{c3_week} ${w.toFixed(1)}`, null, true),
              B('in', 6.2, 1.6, 0.3, PL.after(8.65 / 21.5, '+ {c3_collected}: {c3_week} 8.65')(t), 'green'),
              B('out', -3.6, 3.1, 0.3, PL.after(20.18 / 21.5, '− {c3_paid}: {c3_week} 20.18')(t), 'red'),
              B('gap', 3.4, -3.6, 1.8, PL.after(0.99, '5.95 + 2.7 − 20.18 = −11.53 {wk}')(t), 'green'),
            ] });
        },
        text: {
          label: 'Amazon 2009: a negative cash-to-cash cycle',
          body: [
            'From Amazon.com\'s 2009 statements ($M): sales 24,509; COGS 18,978; inventories 2,171; receivables 1,260; payables 7,364.',
            '<ul><li>Inventory turns 18,978 ÷ 2,171 = 8.74 → goods stay 52 ÷ 8.74 = <strong>5.95 weeks</strong></li><li>Receivables turns 24,509 ÷ 1,260 = 19.45 → paid after <strong>2.7 weeks</strong></li><li>Payables turns 18,978 ÷ 7,364 = 2.58 → suppliers paid after <strong>20.18 weeks</strong></li></ul>',
            'Play: the customer\'s cash arrives at week 8.65, the supplier is paid at week 20.18. Cash-to-cash = <strong>−11.53 weeks</strong>. Suppliers finance Amazon\'s growth.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: money({ goods: 'box', plantLabel: '{c3_store}', plantSub: '5.95 {wk}', arSub: '2.7 {wk}', apSub: 'COGS ÷ AP = 2.58', apFill: 0.9, apTone: 'amber', cashFill: 0.75, extra: [B('w', 3.4, -3.6, 1.8, 'purchases unknown → COGS as proxy', 'amber')] }),
        text: {
          label: 'Edge cases in the ratios',
          body: [
            '<ul><li>Payables should be divided by <strong>purchases</strong>. Outsiders do not see purchases, so the book uses COGS as a proxy.</li><li>Balance-sheet numbers are <strong>year-end</strong> snapshots used as averages. A fast-growing firm (Amazon\'s assets went from $8.3B to $13.8B) is not fully stable.</li><li>A negative cash-to-cash cycle depends on suppliers accepting late payment; it only works for firms with strong bargaining power.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: -11.53, tol: 0.05 },
        objs: money({ goods: 'box', plantLabel: '{c3_store}', plantSub: '5.95 {wk}', arSub: '2.7 {wk}', apSub: '20.18 {wk}', apFill: 0.9, extra: [B('q', 3.4, -3.6, 1.8, 'cash-to-cash = ? {wk}', 'accent')] }),
        text: {
          label: 'Task: Amazon\'s cash-to-cash cycle',
          body: [
            'Amazon\'s goods stay 5.95 weeks in inventory, customers pay after 2.7 weeks, and suppliers are paid after 20.18 weeks.',
            '<strong>What is the cash-to-cash cycle in weeks?</strong> (A negative answer is allowed.)',
          ],
          unit: 'weeks',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => money({ goods: 'box', plantLabel: '{c3_store}', plantSub: '5.95 {wk}', arSub: '2.7 {wk}', apSub: '20.18 {wk}', apFill: 0.9, cashFill: 0.4 + 0.35 * t, extra: [B('q', 3.4, -3.6, 1.8, '5.95 + 2.7 − 20.18 = −11.53 {wk}', 'green')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">cash-to-cash = T(inventory) + T(receivables) − T(payables)</span>',
            '<span class="f">= 5.95 + 2.7 − 20.18 = −11.53 weeks</span>',
            'Negative: Amazon is paid by customers about 11.5 weeks before it pays its suppliers. Compare MBPF: +14 weeks of its own cash tied up.',
          ],
        },
      },
    ],
  });
  /* ================================================================
   *  Chapter 3 test
   * ================================================================ */
  PL.lesson('c3-quiz', {
    part: 'ch3',
    order: 999,
    quiz: true,
    title: 'Chapter 3 test',
    floor: [-9.6, -4.4, 18, 8.4],
    steps: [
      {
        kind: 'quiz', task: { choices: [0, 1, 2], answer: 2 },
        objs: airport({ q: 14, inGap: 0.9, outGap: 0.9, extra: [B('inv', -1.2, -1.5, 2.2, 'I = ?', 'accent', true)] }),
        text: {
          label: 'Q1 · Inventory',
          body: ['The process boundary is drawn around the security line. Which of these is <strong>not</strong> part of its inventory I?'],
          choices: ['Passengers waiting in the line', 'The passenger whose bags are in the scanner', 'Passengers already walking to the gates'],
          explain: 'Inventory = all flow units inside the boundary: waiting <em>and</em> being processed. Passengers who left the scanner are outside the boundary; they are part of the outflow.',
        },
      },
      {
        kind: 'quiz', task: { answer: 540, tol: 1 },
        objs: airport({ q: 0, inGap: 1.1, outGap: 1.1, extra: [rin('{in}: 9 {pax}/{min}'), B('cap', 1.6, -2.2, 2.9, 'capacity 12 {pax}/{min}', 'amber'), rout('R = ? {pax}/{h}', 'accent')] }),
        text: {
          label: 'Q2 · Stable process',
          body: ['On a quiet day passengers arrive at an average of <strong>9 per minute</strong>. The scanner can screen 12 per minute. The process is stable.', '<strong>What is the throughput R in passengers per hour?</strong>'],
          unit: 'pax/h',
          explain: 'Stable: average outflow = average inflow = 9 per minute (capacity 12 is only the maximum). R = 9 × 60 = <strong>540 per hour</strong>.',
        },
      },
      {
        kind: 'quiz', task: { answer: 50, tol: 0.5 },
        objs: airport({ q: 20, qTone: 'red', inGap: 0.5, outGap: 0.72, extra: [clk('9:00 → 9:15 ?', 'accent'), rin('{in} 14 {pax}/{min}', 'red'), rout('{out} 12 {pax}/{min}')] }),
        text: {
          label: 'Q3 · Inventory buildup',
          body: ['At 9:00 there are <strong>20 passengers</strong> in the line. For the next 15 minutes passengers arrive at 14 per minute and the scanner screens 12 per minute.', '<strong>How many passengers are in the line at 9:15?</strong>'],
          unit: 'passengers',
          explain: 'ΔR = 14 − 12 = +2 per minute. I(9:15) = 20 + 2 × 15 = <strong>50</strong>.',
        },
      },
      {
        kind: 'quiz', task: { answer: 1800, tol: 1 },
        objs: mbpf({ inv: 1500, prod: 1200, dem: 900, extra: [wkB('{c3_week} 1: 1,500 → ?')] }),
        text: {
          label: 'Q4 · Buildup week by week',
          body: ['A garage warehouse starts the week with <strong>1,500</strong> garages. This week the factory makes 1,200 and customers buy 900.', '<strong>How many garages are in the warehouse at the end of the week?</strong>'],
          unit: 'garages',
          explain: 'ΔR = 1,200 − 900 = +300. End stock = 1,500 + 300 = <strong>1,800</strong>.',
        },
      },
      {
        kind: 'quiz', task: { answer: 20, tol: 0.1 },
        objs: room({ label: '{c3_cafe}', unit: 'person', tables: true, n: 20, inGap: 1.0, R: 'R = 8 {c3_guests}/{h}', T: 'T = 2.5 {h}', I: 'I = ?' }),
        text: {
          label: 'Q5 · Little\'s law',
          body: ['A café gets <strong>8 guests per hour</strong> on average and a guest stays <strong>2.5 hours</strong>. The café is stable.', '<strong>How many guests are inside on average?</strong>'],
          unit: 'guests',
          explain: 'I = R × T = 8 × 2.5 = <strong>20 guests</strong>.',
        },
      },
      {
        kind: 'quiz', task: { answer: 0.4, tol: 0.01 },
        objs: room({ label: '{c3_cold}', unit: 'crate', mat: 'm-white', n: 1200, per: 100, cols: 6, rows: 3, px: -2.0, py: -1.2, inGap: 0.9, R: 'R = 3,000 kg/{wk}', I: 'I = 1,200 kg', T: 'T = ? {wk}' }),
        text: {
          label: 'Q6 · Material flow',
          body: ['A bakery uses <strong>3,000 kg</strong> of flour per week and keeps <strong>1,200 kg</strong> in its store on average.', '<strong>How many weeks does a kilogram of flour spend in the store?</strong>'],
          unit: 'weeks',
          explain: 'T = I ÷ R = 1,200 ÷ 3,000 = <strong>0.4 week</strong> (about 3 days).',
        },
      },
      {
        kind: 'quiz', task: { choices: [0, 1, 2], answer: 1 },
        objs: automoto({ subs: { ir: '6 {days}', a: '9 {days}', b: '24 {days}' }, toneB: 'red' }),
        text: {
          label: 'Q7 · Choosing the flow unit',
          body: ['After the Auto-Moto change, the average over all applications fell from 15 to 11.25 days. The manager wants to know what happened to the <strong>customers who get a loan</strong> (the revenue). Which flow unit should she average over?'],
          choices: ['All applications', 'Approved applications only', 'Rejected applications only'],
          explain: 'Revenue comes from approved applications, so average over them: 10.875 days. Even then, check subgroups: Type-B approvals now wait 24 days instead of 15.',
        },
      },
      {
        kind: 'quiz', task: { answer: 8, tol: 0.05 },
        objs: money({ plantSub: '10 {wk}', arSub: '4 {wk}', apSub: '6 {wk}', extra: [B('q', 3.4, -3.6, 1.8, 'cash-to-cash = ? {wk}', 'accent')] }),
        text: {
          label: 'Q8 · Cash-to-cash cycle',
          body: ['A firm holds inventory for <strong>10 weeks</strong>, its customers pay after <strong>4 weeks</strong>, and it pays its suppliers after <strong>6 weeks</strong>.', '<strong>What is its cash-to-cash cycle in weeks?</strong>'],
          unit: 'weeks',
          explain: 'Cash-to-cash = T(inventory) + T(receivables) − T(payables) = 10 + 4 − 6 = <strong>8 weeks</strong>.',
        },
      },
      {
        kind: 'quiz', task: { answer: 5, tol: 0.05 },
        objs: depts({ hl: { d4: 'accent' }, sub: (d) => (d.id === 'd4' ? '$2.5M/{wk} · −2 {wk}' : `${d.t} {wk}`), extra: [B('f', -3.6, -4.6, 3.5, 'cash freed = ? $M', 'accent', true)] }),
        text: {
          label: 'Q9 · Value of a shorter flow time',
          body: ['A department passes <strong>$2.5M of cost per week</strong>. Its flow time is cut by <strong>2 weeks</strong> while throughput stays the same.', '<strong>How much cash (in $ millions) is freed?</strong>'],
          unit: '$M',
          explain: 'ΔI = R × ΔT = 2.5 × 2 = <strong>$5M</strong>. One week less frees one week of throughput.',
        },
      },
      {
        kind: 'quiz', task: { answer: 120, tol: 0.5 },
        objs: carLine({ subs: ['?', '?', '?', '?'], extra: [B('takt', -0.6, -3.2, 2.8, '60,000 / 2,000 {h} → takt = ? s', 'accent', true)] }),
        text: {
          label: 'Q10 · Takt time',
          body: ['A plant must make <strong>60,000 units a year</strong> and works <strong>2,000 hours</strong> a year.', '<strong>What is the takt time, in seconds per unit?</strong>'],
          unit: 's/unit',
          explain: 'Takt = available time ÷ demand = 2,000 × 3,600 ÷ 60,000 = <strong>120 s</strong>. Every station must finish a unit within 120 s.',
        },
      },
      {
        kind: 'quiz', task: { answer: 6, tol: 0.02 },
        objs: turnsScene(0, { turns: 6, R: 'COGS $90M/{yr}', I: 'I = $15M' }),
        text: {
          label: 'Q11 · Inventory turns',
          body: ['A company has cost of goods sold of <strong>$90M</strong> a year and average inventory of <strong>$15M</strong> (at cost). Sales are $120M.', '<strong>How many inventory turns per year?</strong>'],
          unit: 'turns/yr',
          explain: 'Turns = COGS ÷ inventory = 90 ÷ 15 = <strong>6</strong>. Sales ÷ inventory (8) would mix sales dollars with cost dollars.',
        },
      },
      {
        kind: 'quiz', task: { choices: [0, 1, 2], answer: 1 },
        objs: mbpf({ inv: 2000, prod: 1500, dem: 1200, invTone: 'red', extra: [wkB('R = ?')] }),
        text: {
          label: 'Q12 · Valuing an improvement',
          body: ['Which statement is true?'],
          choices: [
            'Making 1,500 garages a week when customers buy 1,200 raises throughput to 1,500.',
            'A negative cash-to-cash cycle means customers pay before suppliers are paid.',
            'Cutting inventory while throughput and cost stay the same can lower NPV.',
          ],
          explain: 'Throughput = min(output, demand) = 1,200; the extra 300 just piles up. Cutting inventory with no loss in throughput and no added cost always raises NPV. Amazon\'s −11.5-week cycle means its customers pay before its suppliers are paid.',
        },
      },
      {
        kind: 'result',
        objs: mbpf({ inv: 2000, prod: 1000, dem: 1000, extra: [wkB('I = R × T', 'green')] }),
        text: {
          label: 'Your result',
          body: ['Chapter 3 in one line: count flow time, throughput and inventory for one flow unit; in a stable process I = R × T, and shorter flow time at the same throughput means less inventory and more cash.'],
        },
      },
    ],
  });
})();
