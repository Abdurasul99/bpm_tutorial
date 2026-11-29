/* Chapter 8 — Managing flow variability: safety capacity. */
(function () {
  'use strict';
  const PL = window.PL;
  /* dev hook for screenshots: window.__T forces the step time, window.__SIMX speeds up simulations */
  const X = (v) => v * (window.__SIMX || 1);
  function L(id, def) {
    def.steps.forEach((st) => {
      const b = st.text && st.text.body;
      if (b) st.text.body = b.map((p) => (/^<(strong|em|b)\b/.test(p) ? `<p>${p}</p>` : p));
      if (typeof st.objs === 'function') { const f = st.objs; st.objs = (t, s) => f(window.__T != null ? window.__T : t, s); } });
    return PL.lesson(id, def);
  }

  PL.words({
    c8_scanner: 'X-ray scanner', c8_sec: 's', c8_csr: 'Call agent', c8_csrs: 'agents', c8_calls: 'calls',
    c8_inside: 'in the process', c8_line: 'line', c8_hold: 'on hold', c8_wage: 'wages', c8_waitcost: 'waiting',
    c8_lines: 'lines', c8_lost: 'lost calls', c8_total: 'total', c8_pharm: 'Pharmacist', c8_late: 'late', c8_ontime: 'on time',
    c8_clock: 'Clockwork times', c8_random: 'Random times', c8_teller: 'Teller', c8_separate: 'Separate lines', c8_pooled: 'One shared line',
    c8_best: 'best', c8_blocked: 'busy signal', c8_abandon: 'hang up', c8_served: 'served', c8_still: 'still inside',
    c8_gap: 'gap > 10 s', c8_wait: 'wait', c8_idle: 'idle', c8_novice: 'Beginners', c8_regular: 'Regular', c8_expert: 'Expert travelers',
    c8_expected: 'Expected wait', c8_seats: 'Seats & TV', c8_util: 'utilization', c8_var: 'variability', c8_open: 'Open 2nd scanner', c8_both: 'in both', c8_follow: 'capacity follows demand',
  });

  const bdg = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });

  /* ---------------------------------------------------------------
   * Replay of individual passengers through one scanner with exact
   * arrival times A and processing times S (seconds).
   * --------------------------------------------------------------- */
  function schedule(A, S) {
    const st = [], en = [];
    A.forEach((a, k) => { st[k] = Math.max(a, k ? en[k - 1] : 0); en[k] = st[k] + S[k]; });
    return { st, en, w: st.map((s, k) => s - A[k]) };
  }
  function replay(A, S, tau, o) {
    o = o || {};
    const { st, en, w } = schedule(A, S);
    const sx = 1.4, out = [];
    const slot = (k) => [-5.4 + k * 1.05, 2.7];
    let inQ = 0;
    A.forEach((a, k) => {
      if (tau < a) return;
      let x, y, mat = 'm-blue';
      if (tau < st[k]) {
        const idx = A.filter((a2, j) => j < k && a2 <= tau && tau < st[j]).length;
        x = sx - 1.6 - idx * 0.55; y = 0.75; inQ++;
      } else if (tau < en[k]) {
        x = sx - 0.7 + 1.4 * ((tau - st[k]) / S[k]); y = 0.75; mat = 'm-yellow';
      } else {
        const k2 = Math.min(1, (tau - en[k]) / 2.5);
        const s = slot(k);
        x = sx + 0.9 + (s[0] - sx - 0.9) * k2; y = 0.75 + (s[1] - 0.75) * k2;
        mat = w[k] > 0 ? 'm-red' : 'm-green';
        if (k2 >= 1) out.push(bdg('w' + k, s[0], s[1], 1.35, `${w[k]} {c8_sec}`, w[k] > 0 ? 'red' : 'green'));
      }
      out.push({ type: 'person', id: 'p' + k, x, y, mat });
    });
    const busy = A.some((a, k) => tau >= st[k] && tau < en[k]);
    return [
      { type: 'machine', id: 'xray', look: 'scanner', x: sx, y: 0, label: '{c8_scanner}', sub: o.sub || 'Tp = 5 {c8_sec}', status: busy ? 'run' : 'idle', crew: 1, crewAt: [0, -0.9] },
      { type: 'path', id: 'lane', path: [[-5.8, 0.75], [sx + 1, 0.75], [sx + 1.3, 2.7], [-5.8, 2.7]] },
      bdg('tau', -4.6, -1.6, 2.6, `t = ${Math.round(tau)} {c8_sec}`, 'accent', true),
      bdg('inq', -2.6, 0.75, 1.6, `{inQueue}: ${inQ}`, inQ ? 'red' : 'soft'),
      ...out, ...(o.extra || []),
    ];
  }
  const A82 = [0, 10, 20, 22, 32, 33, 36, 43, 52, 54];
  const S82 = [7, 1, 7, 2, 8, 7, 4, 8, 5, 1];
  const S83 = [8, 8, 2, 7, 1, 1, 7, 7, 4, 5];
  const A4 = [0, 4, 8, 12, 16, 20, 24, 28, 32, 36], A6 = [0, 6, 12, 18, 24, 30, 36, 42, 48, 54], S5 = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5];

  /* Static scanner scene (queue + scanner + exit). */
  function scanner(o) {
    return [
      { type: 'flow', id: 'in', unit: 'person', path: [[-6.5, 2.4], [-5.2, 2.4], [-5.2, 0.3], [-4.6, 0.3]], gap: o.inGap || 1.2, speed: 1.1, on: o.inOn },
      { type: 'pile', id: 'queue', unit: 'person', x: 0, y: 0.3, dir: [-1, 0], cols: 9, gap: 0.47, n: o.q || 0, count: o.q != null ? (n) => o.qText || `${Math.round(n)} {pax}` : null, tone: o.qTone || 'red', labelAt: [-2.6, 0.3] },
      { type: 'machine', id: 'xray', look: 'scanner', x: 1.4, y: 0, label: o.label || '{c8_scanner}', sub: o.sub, status: o.status || 'run', tone: o.tone, crew: 1, crewAt: [0, -0.9] },
      o.second ? { type: 'machine', id: 'xray2', look: 'scanner', x: 1.4, y: -2.2, label: o.label2 || '{c8_scanner} 2', labelAt: [0, -1.4], sub: o.sub2 || o.sub, status: 'run', tone: o.tone, crew: 1, crewAt: [0, -0.9] } : null,
      { type: 'flow', id: 'out', unit: 'person', mat: 'm-green', path: [[2.4, 0.3], [4.6, 0.3], [4.6, 2.6]], gap: o.outGap || 1.2, speed: 1.1, on: o.outOn },
      o.second ? { type: 'flow', id: 'out2', unit: 'person', mat: 'm-green', path: [[2.4, -2.0], [4.6, -2.0], [4.6, 0.1]], gap: o.outGap || 1.2, speed: 1.1 } : null,
      ...(o.extra || []),
    ].filter(Boolean);
  }
  /* Tray row: 12 service slots per minute, the first `busy` of them used. */
  function slots(busy, shown, y) {
    const mats = [];
    for (let i = 0; i < 12; i++) mats.push(i < busy ? 'm-blue' : 'm-white');
    return { type: 'pile', id: 'slots', unit: 'crate', x: -4.6, y: y == null ? 3.1 : y, cols: 12, rows: 1, n: shown, mats };
  }
  /* Live queue simulation; rates per hour, clock in minutes. */
  function qs(id, x, y, o) {
    const q = Object.assign({ type: 'qsim', id, x, y, servers: 1, look: 'scanner', seed: 11, scale: X(0.1), walk: 0.12 }, o);
    const out = [q];
    if (o.title) { out.push({ type: 'sign', id: id + 'ttl', x: x + 3.2, y: y - 0.3, z: 1.9, text: o.title, sub: o.sub, tone: o.tone }); delete q.title; delete q.sub; }
    return out;
  }
  /* Call center: c desks along y, callers on hold to the left. */
  function callcenter(o) {
    const c = o.c || 1, out = [];
    for (let i = 0; i < c; i++) out.push({ type: 'machine', id: 'desk' + i, look: 'desk', x: 1.2, y: (i - (c - 1) / 2) * 1.2, crew: 1, crewAt: [0, -0.75], status: 'run', tone: o.tone });
    out.push({ type: 'sign', id: 'ccs', x: 1.2, y: -(c - 1) / 2 * 1.2, z: 2.4, text: o.title || `${c} {c8_csrs}`, sub: o.sub, tone: o.tone });
    out.push({ type: 'flow', id: 'cin', unit: 'person', path: [[-6.4, 1.6], [-5, 1.6], [-5, 0.3], [-4.4, 0.3]], gap: o.inGap || 1.3, speed: 0.8 });
    out.push({ type: 'pile', id: 'hold', unit: 'person', x: -0.4, y: 0.3, dir: [-1, 0], cols: 8, gap: 0.5, n: o.hold || 0, count: o.holdText ? () => o.holdText : null, tone: 'red' });
    return out.concat(o.extra || []);
  }
  /* Money pile ($ per coin). */
  const coins = (id, x, y, dollars, per, label, tone, mat) => ({ type: 'pile', id, unit: 'coin', x, y, cols: 3, rows: 3, n: dollars, per: per || 10, max: 90, mat, label, count: label ? () => '$' + Number(dollars).toFixed(2) : null, tone });

  /* ================================================================
   * 1 — Service process attributes and measures
   * ================================================================ */
  L('c8-attributes', {
    part: 'ch8', order: 10,
    title: 'Service process: attributes and measures',
    floor: [-6.6, -3.4, 12.2, 7.4],
    steps: [
      {
        kind: 'concept',
        objs: scanner({ inGap: 1.1, outGap: 1.1, sub: '12 {pax}/{min}', extra: [
          bdg('ri', -5.2, 2.4, 1.6, 'Ri = 10 {pax}/{min}', 'blue'),
          bdg('tp', 1.4, 1.6, 0.2, 'Tp = 5 {c8_sec}', 'accent'),
          bdg('c', -1.4, -2.6, 2.4, 'c = 1', 'soft'),
        ] }),
        text: {
          label: 'A process that cannot stock its output',
          body: [
            'Airport security cannot screen passengers in advance and keep them on a shelf. Services and make-to-order shops have no finished-goods stock to absorb surprises. Their only cushion is <strong>spare capacity</strong>.',
            'Every service process is described by three attributes:',
            '<ul><li><strong>Ri</strong>: arrival rate (passengers per minute)</li><li><strong>Tp</strong>: processing time of one passenger</li><li><strong>c</strong>: number of servers working in parallel</li></ul>',
            'Vancouver airport, one X-ray scanner: Tp = 5 s, c = 1.',
          ],
          note: { title: 'Model in this chapter', text: 'One line, served first come first served. Customers leave as soon as they are served.' },
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => scanner({ inGap: t < 0.5 ? 1.1 : 0.55, outGap: 1.1, second: t >= 0.5, sub: '5 {c8_sec} → 12/{min}', extra: [
          bdg('rp', -4, -1, 2.8, t < 0.5 ? 'Rp = 1 ÷ 5 {c8_sec} = 12 {pax}/{min}' : 'Rp = 2 ÷ 5 {c8_sec} = 24 {pax}/{min}', 'accent', true),
          bdg('c', -3.4, 1.4, 0.3, t < 0.5 ? 'c = 1' : 'c = 2', 'soft'),
        ] }),
        text: {
          label: 'Capacity: Rp = c ÷ Tp',
          body: [
            '<span class="f">Rp = c ÷ Tp</span>',
            'One scanner needs 5 s per passenger, so in 60 s it screens 60 ÷ 5 = <strong>12 passengers</strong>. That is its speed.',
            'Halfway through the clip a second scanner opens: c = 2. Same speed, double the scale: <strong>24 passengers per minute</strong>.',
            'Capacity = scale (how many servers) × speed (how fast each one is).',
          ],
        },
      },
      {
        kind: 'concept',
        objs: scanner({ q: 4, qText: 'Ii = 4', qTone: 'amber', inGap: 1.1, outGap: 1.1, sub: 'Ip = 1', extra: [
          { type: 'person', id: 'insvc', x: 0.8, y: 0.8, mat: 'm-yellow' },
          bdg('ti', -1, 1.6, 0.2, 'Ti = {c8_wait}', 'amber'),
          bdg('tp', 1.6, 1.8, 0.2, 'Tp', 'accent'),
          bdg('tt', -0.6, -2.8, 2.6, 'T = Ti + Tp     I = Ii + Ip', 'accent', true),
        ] }),
        text: {
          label: 'What we measure',
          body: [
            '<strong>Throughput</strong> R = min(Ri, Rp): you cannot serve more than arrive, nor more than capacity.',
            '<strong>Times</strong> of one passenger: waiting in line Ti, being served Tp, total flow time',
            '<span class="f">T = Ti + Tp</span>',
            '<strong>Counts</strong> at one moment: Ii people in line, Ip in service (= number of busy servers), in total',
            '<span class="f">I = Ii + Ip</span>',
            'The scene shows 4 in line and 1 in the scanner: I = 5. Flow-time efficiency is Tp ÷ T: the share of time the passenger is actually being served.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12, loop: true,
        objs: (t) => [
          { type: 'zone', id: 'room', x: -3.4, y: -1.6, w: 6.4, d: 3.4, label: '{c8_inside}', style: 'blue' },
          { type: 'flow', id: 'fin', unit: 'person', path: [[-6.4, 0.2], [-3.6, 0.2]], gap: 0.6, speed: 0.5 },
          { type: 'pile', id: 'qin', unit: 'person', x: -0.4, y: 0.2, dir: [-1, 0], cols: 6, gap: 0.55, n: 4 },
          { type: 'machine', id: 'xray', look: 'scanner', x: 1.4, y: 0, sub: 'Tp = 5 {c8_sec}', label: '{c8_scanner}', status: 'run', crew: 1, crewAt: [0, -0.9] },
          { type: 'person', id: 'insvc', x: 0.6, y: 0.75, mat: 'm-yellow' },
          { type: 'flow', id: 'fout', unit: 'person', mat: 'm-green', path: [[3.2, 0.2], [5.4, 0.2]], gap: 0.6, speed: 0.5 },
          bdg('R', -5.2, 0.2, 1.6, 'R = 10 {pax}/{min}', 'blue'),
          bdg('T', 3.8, 2.6, 0.3, `T = 30 {c8_sec}   (${Math.round((t * 30) % 30)} {c8_sec})`, 'amber'),
          bdg('I', -0.6, -2.8, 2.6, 'I = R × T = 10 × 0.5 = 5', 'accent', true),
        ],
        text: {
          label: "Little's law: I = R × T",
          body: [
            'Count the people inside the blue boundary: 4 in line + 1 in the scanner = <strong>5</strong>.',
            'They enter at R = 10 per minute and each stays T = 0.5 min on average (the numbers of Example 8.6, with random times).',
            '<span class="f">I = R × T = 10 × 0.5 = 5</span>',
            'The law holds for each part too:',
            '<span class="f">Ii = R × Ti      Ip = R × Tp = 10 × 5/60 = 0.83</span>',
          ],
          note: { title: 'Why it holds', text: 'If 10 come in every minute and each stays half a minute, then half a minute\'s worth of arrivals (5 people) is always inside.' },
        },
      },
      {
        kind: 'edge',
        objs: scanner({ q: 30, inGap: 0.5, outGap: 1.1, tone: 'red', sub: 'Rp = 12 {pax}/{min}', extra: [
          bdg('ri', -5.2, 2.4, 1.6, 'Ri = 15/{min}', 'red'),
          bdg('ro', 4.6, 1.6, 1.4, 'R = 12/{min}', 'green'),
        ] }),
        text: {
          label: 'Watch out: R is not always Ri',
          body: [
            'If arrivals exceed capacity, only Rp leaves: R = min(15, 12) = 12 per minute. Use <strong>throughput</strong>, not arrivals, in Little\'s law.',
            'In that case the line keeps growing and averages like Ti stop making sense. The next lesson deals with this <strong>stability</strong> question.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 25, tol: 0.5 },
        objs: scanner({ q: 4, qText: 'Ii = 4.167', qTone: 'amber', inGap: 1.1, outGap: 1.1, sub: 'Tp = 5 {c8_sec}', extra: [
          bdg('ri', -5.2, 2.4, 1.6, 'R = 10 {pax}/{min}', 'blue'),
          bdg('q', -0.6, -2.8, 2.6, 'Ti = ?', 'accent', true),
        ] }),
        text: {
          label: 'Task: how long is the wait?',
          body: [
            'With random times the scanner (Example 8.6) has on average <strong>4.167 passengers</strong> in line. Throughput is <strong>10 passengers per minute</strong>.',
            '<strong>How many seconds does an average passenger wait in line?</strong>',
          ],
          unit: 's',
        },
      },
      {
        kind: 'solution',
        objs: scanner({ q: 4, qText: 'Ii = 4.167', qTone: 'amber', inGap: 1.1, outGap: 1.1, sub: 'Tp = 5 {c8_sec}', extra: [
          bdg('ri', -5.2, 2.4, 1.6, 'R = 10 {pax}/{min}', 'blue'),
          bdg('q', -0.6, -2.8, 2.6, 'Ti = 4.167 ÷ 10 = 0.4167 {min} = 25 {c8_sec}', 'green', true),
        ] }),
        text: {
          label: 'Solution',
          body: [
            'Little\'s law for the line: <span class="f">Ii = R × Ti</span>',
            '<span class="f">Ti = Ii ÷ R = 4.167 ÷ 10 = 0.4167 min = 25 s</span>',
            'Add the 5 s of scanning: T = 30 s, and I = 10 × 0.5 = 5 people in the process.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 2 — Utilization, safety capacity, stability
   * ================================================================ */
  L('c8-utilization', {
    part: 'ch8', order: 20,
    title: 'Utilization, safety capacity and stability',
    floor: [-6.6, -3.4, 12.2, 7.4],
    steps: [
      {
        kind: 'example', dur: 16,
        objs: (t) => replay(A4, S5, t * 50, { sub: '4 {c8_sec} → 5 {c8_sec}', extra: [bdg('ri', -3.6, -2, 2.4, 'Ri = 15/{min} > Rp = 12/{min}', 'red')] }),
        text: {
          label: 'Example 8.1: arrivals faster than the scanner',
          body: [
            'At the peak a passenger arrived every <strong>4 s</strong> (15 per minute). The scanner needs 5 s each (12 per minute).',
            'Play the clip. Everything is perfectly regular, yet each passenger waits one second longer than the one before: 0, 1, 2, 3 … Passenger k spends 4 + k seconds in the process.',
            'The line grows by 3 passengers every minute and never stops growing. The process is <strong>unstable</strong>.',
          ],
          note: { title: 'Badges', text: 'Each served passenger moves to the front row and shows the seconds they waited.' },
        },
      },
      {
        kind: 'example', dur: 16,
        objs: (t) => replay(A6, S5, t * 64, { sub: '6 {c8_sec} → 5 {c8_sec}', extra: [bdg('ri', -3.6, -2, 2.4, 'Ri = 10/{min} < Rp = 12/{min}', 'green')] }),
        text: {
          label: 'After rescheduling: no queue at all',
          body: [
            'The airport staggered its flights. Now a passenger arrives every <strong>6 s</strong> (10 per minute) and still needs 5 s.',
            'Each passenger finds the scanner free, spends exactly 5 s and leaves. Nobody waits: Ti = 0, T = 5 s.',
            'With perfectly regular times a queue forms <strong>if and only if</strong> arrivals are faster than capacity.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => scanner({ inGap: 1.32, outGap: 1.32, sub: 'Rp = 12 {pax}/{min}', extra: [
          slots(10, Math.min(12, Math.floor(t * 12.99))),
          bdg('clk', -3.6, -2.6, 2.4, `${Math.min(60, Math.round(t * 60))} {c8_sec} / 60 {c8_sec}`, 'accent', true),
          bdg('u', -3.4, 4.3, 1.1, PL.after(0.85, 'u = 10 ÷ 12 = 83.3%'), 'blue'),
          bdg('rs', 1.8, 4.3, 1.1, PL.after(0.92, 'Rs = 12 − 10 = 2/{min}'), 'green'),
        ] }),
        text: {
          label: 'Utilization u = R ÷ Rp, safety capacity Rs = Rp − R',
          body: [
            'The front row is one minute of the scanner: <strong>12 trays</strong>, one per 5-second slot. 10 passengers arrive, so 10 trays carry bags (blue) and 2 stay empty (white).',
            '<span class="f">u = R ÷ Rp = 10 ÷ 12 = 0.833</span>',
            '<span class="f">Rs = Rp − R = 12 − 10 = 2 /min</span>',
            'The empty trays are the <strong>safety capacity</strong>: the cushion a service uses instead of a stock of goods. Utilization is also the average share of busy servers: u = Ip ÷ c = 0.833 ÷ 1.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: scanner({ q: 30, inGap: 0.5, outGap: 1.1, tone: 'red', sub: 'Rp = 12 {pax}/{min}', extra: [
          bdg('ri', -5.2, 2.4, 1.6, 'Ri = 15/{min}', 'red'),
          bdg('lev', -1.2, -3, 2.6, 'u = Ri × Tp ÷ c < 1', 'accent', true),
        ] }),
        text: {
          label: 'Watch out: the stability condition',
          body: [
            'Everything in this chapter assumes <strong>Rp > Ri</strong>, i.e. u < 1 and Rs > 0. If it fails, the line and the wait grow without limit.',
            'If Ri > Rp then R = Rp, u = 100% and Rs = 0. Three levers lower utilization <span class="f">u = Ri × Tp ÷ c</span>',
            '<ul><li>fewer arrivals at the peak (lower Ri: stagger flights)</li><li>faster service (lower Tp)</li><li>more servers (higher c)</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 83.3, tol: 0.5 },
        objs: callcenter({ c: 1, title: '{c8_csr}', sub: 'Tp = 2.5 {min}', inGap: 1.6, extra: [bdg('ri', -5, 1.6, 1.4, 'Ri = 20 {c8_calls}/{h}', 'blue'), bdg('q', -1, -2.8, 2.6, 'u = ?', 'accent', true)] }),
        text: {
          label: 'Task: how busy is the agent?',
          body: [
            'L.L. Bean call center, one agent (c = 1). Calls arrive at <strong>20 per hour</strong>; each call takes <strong>2.5 minutes</strong>.',
            '<strong>What is the agent\'s utilization, in %?</strong>',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution',
        objs: callcenter({ c: 1, title: '{c8_csr}', sub: 'Rp = 60 ÷ 2.5 = 24/{h}', tone: 'green', inGap: 1.6, extra: [bdg('ri', -5, 1.6, 1.4, 'Ri = 20 {c8_calls}/{h}', 'blue'), bdg('q', -1, -2.8, 2.6, 'u = 20 ÷ 24 = 83.3%   Rs = 4/{h}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Rp = c ÷ Tp = 1 ÷ 2.5 min = 24 calls/h</span>',
            '<span class="f">u = Ri ÷ Rp = 20 ÷ 24 = 83.3%</span>',
            'Safety capacity Rs = 24 − 20 = 4 calls per hour, so the process is stable. Next lessons show that it still has a queue.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 3 — Variability causes queues even when u < 1
   * ================================================================ */
  L('c8-variability', {
    part: 'ch8', order: 30,
    title: 'Variability causes queues even when u < 1',
    floor: [-6.6, -3.9, 12.2, 8],
    steps: [
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 1.6, -2.4, { arrive: 600, serve: 720, cva: 0, cvs: 0, title: '{c8_clock}', sub: '6 {c8_sec} / 5 {c8_sec}', seed: 3 }),
          ...qs('qb', 1.6, 2.4, { arrive: 600, serve: 720, cva: 1, cvs: 1, title: '{c8_random}', sub: '≈6 {c8_sec} / ≈5 {c8_sec}', seed: 5, warn: 3 }),
        ],
        text: {
          label: 'Same averages, different picture',
          body: [
            'Two identical scanners: passengers arrive every 6 s on average, scanning takes 5 s on average. Both run at u = 83%.',
            '<strong>Back:</strong> every gap is exactly 6 s and every scan exactly 5 s. Nobody ever waits.',
            '<strong>Front:</strong> the same averages, but gaps and scans vary randomly. A line keeps appearing and disappearing.',
            'Let it run for a while and compare the average waits on the badges.',
          ],
          note: { title: 'Lesson', text: 'Capacity above demand is not enough. Variability alone creates waiting.' },
        },
      },
      {
        kind: 'example', dur: 24,
        objs: (t) => replay(A82, S82, t * 68, { sub: 'Tp = 7,1,7,2,8,7,4,8,5,1' }),
        text: {
          label: 'Example 8.2: ten real passengers',
          body: [
            'The book records 10 passengers. Arrival times (s): 0, 10, 20, 22, 32, 33, 36, 43, 52, 54. Scan times (s): 7, 1, 7, 2, 8, 7, 4, 8, 5, 1.',
            'Averages: a gap of 6 s and a scan of 5 s, exactly as before: u = 83.3%.',
            'Play it. Passengers 1, 2, 3 and 5 walk straight in. The others wait: <strong>5, 7, 11, 8, 7 and 10 s</strong>.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => replay(A82, S82, 20 + 7 * t, { sub: 'Tp = 7,1,7,2,8,7,4,8,5,1', extra: [bdg('f', -2.8, -2.6, 2.6, PL.after(0.3, 'Ti(4) = 27 − 22 = 5 {c8_sec}'), 'red', true)] }),
        text: {
          label: 'Where a wait comes from',
          body: [
            'A passenger can start only when they have arrived <em>and</em> the one before has left:',
            '<span class="f">start = max(own arrival, previous passenger\'s finish)</span>',
            '<span class="f">wait = start − arrival</span>',
            'Passenger 3 arrives at 20 and needs 7 s, so the scanner is busy until 27. Passenger 4 arrives at 22: wait = 27 − 22 = <strong>5 s</strong>.',
            'Queues form when a <strong>short gap meets a long scan</strong>.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: (t) => replay(A82, S82, 11 + 9 * t, { sub: 'Tp = 7,1,7,2,8,7,4,8,5,1', extra: [bdg('idle', 1.4, -1.8, 2.6, '{c8_idle} 11 → 20 {c8_sec}', 'amber', true)] }),
        text: {
          label: 'Watch out: capacity cannot be stored',
          body: [
            'After passenger 2 the scanner stands idle for 9 s (from 11 to 20). That idle time is lost for good: it cannot be saved and used later when passenger 4 has to wait.',
            'Service capacity is <strong>perishable</strong>. The scanner is busy 83.3% of the time on average and people still wait.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 11, tol: 0.1 },
        objs: (t) => replay(A82, S82, 36, { sub: 'Tp = 7,1,7,2,8,7,4,8,5,1', extra: [bdg('q', -2.8, -2.6, 2.6, 'Ti(7) = ?', 'accent', true)] }),
        text: {
          label: 'Task: passenger 7',
          body: [
            'Passenger 7 arrives at 36 s. Passenger 6 arrived at 33 s, but started scanning only at <strong>40 s</strong> and needs <strong>7 s</strong>.',
            '<strong>How many seconds does passenger 7 wait?</strong>',
          ],
          unit: 's',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => replay(A82, S82, 36 + 12 * t, { sub: 'Tp = 7,1,7,2,8,7,4,8,5,1', extra: [bdg('q', -2.8, -2.6, 2.6, 'Ti(7) = 40 + 7 − 36 = 11 {c8_sec}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            'Passenger 6 finishes at 40 + 7 = 47 s.',
            '<span class="f">wait = max(36, 47) − 36 = 11 s</span>',
            'The longest wait of all 10 passengers, although the scanner had spare capacity on average.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 4 — Synchronization
   * ================================================================ */
  const sumW = (S) => schedule(A82, S).w.reduce((a, b) => a + b, 0);
  L('c8-sync', {
    part: 'ch8', order: 40,
    title: 'Synchronization: when variability does not hurt',
    floor: [-6.6, -3.4, 12.2, 7.4],
    steps: [
      {
        kind: 'example', dur: 22,
        objs: (t) => replay(A82, S83, t * 64, { sub: 'Tp = 8,8,2,7,1,1,7,7,4,5' }),
        text: {
          label: 'Example 8.3: the same scans, reshuffled',
          body: [
            'Keep the same 10 arrival times. Take the same 10 scan times, only in a different order: 8, 8, 2, 7, 1, 1, 7, 7, 4, 5.',
            'The mean (5 s), the variability and u = 83.3% are unchanged.',
            'Play it: now long scans follow long gaps and short scans follow short gaps. Only <strong>passenger 10</strong> waits a moment.',
          ],
          note: { title: 'Book vs. replay', text: 'The book says passenger 10 waits 3 s. Replaying the times gives 2 s (passenger 9 leaves at 56, passenger 10 came at 54). Either way, almost nobody waits.' },
        },
      },
      {
        kind: 'formula',
        objs: replay(A82, S83, 70, { sub: 'Tp = 8,8,2,7,1,1,7,7,4,5', extra: [bdg('f', -2.6, -2.6, 2.6, `Σ = ${sumW(S83)} {c8_sec} → Ti = ${sumW(S83) / 10} {c8_sec}   (8.2: ${sumW(S82) / 10} {c8_sec})`, 'green', true)] }),
        text: {
          label: 'Average wait = total wait ÷ passengers',
          body: [
            'Add the badges in the front row and divide by 10:',
            `<span class="f">Example 8.2: Ti = (5+7+11+8+7+10) ÷ 10 = ${sumW(S82) / 10} s</span>`,
            `<span class="f">Example 8.3: Ti = 2 ÷ 10 = ${sumW(S83) / 10} s</span>`,
            'Same arrivals, same scans, same utilization. The only difference is whether the variability is <strong>synchronized</strong>.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: replay(A82, S82, 70, { sub: 'Tp = 7,1,7,2,8,7,4,8,5,1' }),
        text: {
          label: 'Watch out: you cannot swap customers\' needs',
          body: [
            'In real life the scan time belongs to the passenger and their bags; we cannot hand passenger 6\'s short scan to passenger 3.',
            'So delays have two causes:',
            '<ul><li><strong>high utilization</strong> (little safety capacity): high Ri, few servers, long Tp</li><li><strong>variability</strong> in gaps and service times that is not synchronized</li></ul>',
            'Appointments and scheduling are ways to bring some synchronization back.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: replay(A82, S83, 70, { sub: 'Tp = 8,8,2,7,1,1,7,7,4,5', extra: [bdg('q', -2.6, -2.6, 2.6, '?', 'accent', true)] }),
        text: {
          label: 'Task: why did the line vanish?',
          body: ['Example 8.3 has almost no waiting, Example 8.2 has a lot. <strong>What changed?</strong>'],
          choices: ['The scanner became faster on average', 'Long scans now fall after long gaps (synchronization)', 'Fewer passengers arrived'],
        },
      },
      {
        kind: 'solution',
        objs: replay(A82, S83, 70, { sub: 'Tp = 8,8,2,7,1,1,7,7,4,5', extra: [bdg('q', -2.6, -2.6, 2.6, 'u = 83.3% {c8_both}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            'Synchronization. Arrivals, the set of scan times, the average and utilization are identical. Only the <strong>order</strong> of the scan times changed so that long jobs meet long gaps.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 5 — Queue length formula
   * ================================================================ */
  const iiApprox = (u, c, cv2) => Math.pow(u, Math.sqrt(2 * (c + 1))) / (1 - u) * cv2;
  L('c8-qformula', {
    part: 'ch8', order: 50,
    title: 'The queue length formula',
    floor: [-6.6, -3.9, 12.2, 8],
    steps: [
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 1.6, -2.4, { arrive: 36, serve: 60, scale: X(2), walk: 1.6, title: 'u = 60%', sub: '36/{h} → 60/{h}', seed: 21 }),
          ...qs('qb', 1.6, 2.4, { arrive: 57, serve: 60, scale: X(2), walk: 1.6, title: 'u = 95%', sub: '57/{h} → 60/{h}', seed: 21, warn: 6 }),
        ],
        text: {
          label: 'Utilization drives waiting, fast',
          body: [
            'Two identical random servers, 1 minute per customer on average. The back one gets 36 customers per hour (u = 60%), the front one 57 (u = 95%).',
            'The front one gets less than 60% more work, but watch how much longer its line becomes and stays.',
          ],
          note: { title: 'Theory', text: 'At 60% the average line is about 0.9 people; at 95% it is about 18.' },
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const u = PL.keys([0, 0.5], [0.7, 0.9], [1, 0.95])(t);
          const ii = iiApprox(u, 1, 1);
          return scanner({ q: Math.min(ii, 18), qText: `Ii = ${ii.toFixed(1)}`, inGap: 1.1 / u, outGap: 1.1 / u, sub: 'c = 1, Ci = Cp = 1', extra: [
            bdg('u', -2.6, -3, 2.6, `u = ${Math.round(u * 100)}%  →  ${(u * u / (1 - u)).toFixed(1)} × 1`, 'accent', true),
            bdg('uf', -2.6, 3.3, 0.3, '{c8_util}: u²/(1−u)', 'blue'),
            bdg('vf', 4.4, 3.0, 0.3, '{c8_var}: (Ci² + Cp²)/2', 'amber'),
          ] });
        },
        text: {
          label: 'Ii ≈ utilization effect × variability effect',
          body: [
            '<span class="f">Ii ≈ u^√(2(c+1)) ÷ (1 − u) × (Ci² + Cp²) ÷ 2</span>',
            'Ci and Cp are the coefficients of variation (standard deviation ÷ mean) of the gaps and of the service times.',
            'Play the clip: the utilization knob turns from 50% to 95%. For one server the first factor is u² ÷ (1 − u): 0.5 → 0.9 → 8.1 → 18. The line explodes as u approaches 100%.',
            'The second factor is the variability: arrival and service variability count equally. Clockwork times (Ci = Cp = 0) mean no line at all.',
          ],
        },
      },
      {
        kind: 'example',
        objs: scanner({ q: 1.56, qText: 'Ii = 1.56', qTone: 'amber', inGap: 1.1, outGap: 1.1, sub: 'Ci 0.656 · Cp 0.566', extra: [
          bdg('r', -2.4, -3, 2.6, 'Ti = 9.38 {c8_sec}   T = 14.38 {c8_sec}   I = 2.40', 'accent', true),
        ] }),
        text: {
          label: 'Example 8.4: the scanner, c = 1',
          body: [
            'From the 10 passengers of Example 8.2: gaps have mean 6 s and standard deviation 3.937 → <strong>Ci = 0.656</strong>. Scans: mean 5 s, st. dev. 2.828 → <strong>Cp = 0.566</strong>.',
            '<span class="f">Ii = 0.833² ÷ (1 − 0.833) × (0.656² + 0.566²) ÷ 2 = 1.56</span>',
            '<span class="f">Ti = Ii ÷ Ri = 1.56 × 6 s = 9.38 s;  T = 9.38 + 5 = 14.38 s</span>',
            'About 1.6 people wait on average although capacity exceeds demand.',
          ],
        },
      },
      {
        kind: 'example',
        objs: scanner({ q: 0, second: true, inGap: 1.1, outGap: 2.2, sub: 'u = 41.7%', extra: [
          bdg('r', -2.4, -3.4, 2.6, 'Ii = 0.075   Ti = 0.45 {c8_sec}   T = 5.45 {c8_sec}', 'green', true),
        ] }),
        text: {
          label: 'Example 8.4 with a second scanner',
          body: [
            'With c = 2: Rp = 24 per minute, u = 41.7%, Rs = 14 per minute.',
            '<span class="f">Ii = 0.417^√6 ÷ (1 − 0.417) × 0.375 = 0.075</span>',
            'Ti falls from 9.38 s to <strong>0.45 s</strong>; T from 14.38 s to 5.45 s. A second server almost wipes out the line.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: scanner({ q: 1.56, qText: 'Ii ≈ 1.56', qTone: 'amber', inGap: 1.1, outGap: 1.1, sub: '≈', extra: [] }),
        text: {
          label: 'Watch out',
          body: [
            'The formula is an <strong>approximation</strong>. It is exact only for exponential times with one server (next lesson).',
            'It assumes gaps and service times are independent. As u → 100% the predicted line goes to infinity: never plan a service at 100% utilization.',
            'Waiting grows with the <em>square</em> of the coefficients of variation: halving both CVs cuts the line to a quarter.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 8.1, tol: 0.05 },
        objs: scanner({ q: 0, qText: 'Ii = ?', inGap: 0.9, outGap: 1, sub: 'u = 90%, Ci = Cp = 1', extra: [bdg('q', -2.4, -3, 2.6, 'c = 1', 'accent', true)] }),
        text: {
          label: 'Task: a busier scanner',
          body: [
            'One scanner, utilization <strong>90%</strong>, random times with Ci = Cp = 1.',
            '<strong>How many passengers wait in line on average?</strong>',
          ],
          unit: 'passengers',
        },
      },
      {
        kind: 'solution',
        objs: scanner({ q: 8.1, qText: 'Ii = 8.1', inGap: 0.9, outGap: 1, sub: 'u = 90%, Ci = Cp = 1', extra: [bdg('q', -2.4, -3, 2.6, '0.9² ÷ 0.1 × 1 = 8.1', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            'For c = 1 the exponent is √(2 × 2) = 2:',
            '<span class="f">Ii = 0.9² ÷ (1 − 0.9) × (1 + 1) ÷ 2 = 0.81 ÷ 0.1 = 8.1</span>',
            'Compare: at 83.3% it is 4.2. Seven points more utilization almost doubles the line.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 6 — Exponential model
   * ================================================================ */
  function gapPile(n, red) {
    const mats = []; for (let i = 0; i < 100; i++) mats.push(i < red ? 'm-red' : 'm-blue');
    return { type: 'pile', id: 'gaps', unit: 'person', x: 3.2, y: -1.8, dir: [-1, 0], cols: 17, gap: 0.5, n, mats, laneSign: 1 };
  }
  L('c8-exponential', {
    part: 'ch8', order: 60,
    title: 'The exponential model: pure randomness',
    floor: [-6.6, -3.9, 12.2, 8],
    steps: [
      {
        kind: 'concept',
        objs: [gapPile(100, 19), bdg('g', -1, -2.8, 2.4, '19 / 100 {c8_gap}', 'red', true)],
        text: {
          label: 'Exponential times: CV = 1',
          body: [
            'When customers decide independently when to come, gaps between arrivals are <strong>exponential</strong>: memoryless, pure randomness, CV = 1. The number of arrivals in a period is then Poisson.',
            '<span class="f">P(gap > t) = e^(−Ri × t)</span>',
            '<strong>Example 8.5:</strong> mean gap 6 s. P(gap > 10 s) = e^(−10/6) = <strong>0.189</strong>: of 100 gaps about 19 (red) are longer than 10 s.',
            'With mean scan 5 s: P(scan ≤ 3 s) = 1 − e^(−3/5) = 0.451.',
          ],
          note: { title: 'Realistic?', text: 'Exponential arrivals are realistic. Exponential service is assumed mostly because it makes the math easy.' },
        },
      },
      {
        kind: 'formula', dur: 14,
        objs: (t) => {
          const ri = PL.keys([0, 8], [0.6, 10], [1, 11])(t);
          const rs = 12 - ri, u = ri / 12;
          return scanner({ q: Math.min(u * u / (1 - u), 18), qText: `Ii = ${(u * u / (1 - u)).toFixed(1)}`, inGap: 11 / ri, outGap: 11 / ri, sub: 'Rp = 12 {pax}/{min}', extra: [
            slots(Math.round(ri), 12),
            bdg('ri', -5.2, 2.4, 1.6, `Ri = ${ri.toFixed(1)}/{min}`, 'blue'),
            bdg('rs', 1.8, 4.3, 1.1, `Rs = ${rs.toFixed(1)}/{min}`, 'green'),
            bdg('T', -2.4, -3, 2.6, `T = 1 ÷ Rs = ${(60 / rs).toFixed(0)} {c8_sec}`, 'accent', true),
          ] });
        },
        text: {
          label: 'One server: T = 1 ÷ Rs',
          body: [
            'For one server with exponential gaps and service the formulas are exact:',
            '<span class="f">Ii = u² ÷ (1 − u)        T = 1 ÷ (Rp − Ri) = 1 ÷ Rs</span>',
            'The empty trays in front are the safety capacity Rs. Play the clip: arrivals rise from 8 to 11 per minute, the empty trays shrink from 4 to 1 and the average time in the process goes 15 s → 30 s → 60 s.',
            'Average flow time is inversely proportional to safety capacity.',
          ],
        },
      },
      {
        kind: 'example',
        objs: [
          ...qs('qa', 1.6, -2.4, { arrive: 600, serve: 720, title: 'c = 1', sub: 'Ii 4.17 · T 30 {c8_sec}', seed: 8, warn: 6 }),
          ...qs('qb', 1.6, 2.4, { arrive: 600, serve: 720, servers: 2, gap: 1.3, title: 'c = 2', sub: 'Ii 0.18 · T 6.06 {c8_sec}', seed: 8 }),
        ],
        text: {
          label: 'Example 8.6: the scanner with exponential times',
          body: [
            'Ri = 10 per minute, each scanner 12 per minute, all times exponential.',
            '<strong>c = 1</strong> (back): u = 83.3%, Ii = 4.167, Ti = 25 s, T = 30 s, I = 5.',
            '<strong>c = 2</strong> (front): u = 41.7%, Ii = 0.175, Ti = 1.08 s, T = 6.06 s, I = 1.008.',
            'Exact formulas for c ≥ 2 are long; the book uses the spreadsheet Performance.xls. The live badges show waits in minutes (25 s ≈ 0.4 min).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: scanner({ q: 4.17, qText: 'Ii = 4.17 (CV 1) vs 1.56 (CV ≈ 0.6)', inGap: 1.1, outGap: 1.1, sub: 'u = 83.3%' }),
        text: {
          label: 'Watch out: same u, different lines',
          body: [
            'Example 8.4 (CV ≈ 0.6, approximation) gave Ii = 1.56. Example 8.6 (CV = 1, exact) gives 4.17 at the same utilization.',
            'The difference is not an error: the exponential world is more variable. Measure your real CVs before trusting either number.',
            'And even with Rs > 0, any variability means some line.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 15, tol: 0.1 },
        objs: callcenter({ c: 1, title: '{c8_csr}', sub: 'Rp = 24 {c8_calls}/{h}', inGap: 1.6, hold: 4, extra: [bdg('ri', -5, 1.6, 1.4, 'Ri = 20 {c8_calls}/{h}', 'blue'), bdg('q', -1, -2.8, 2.6, 'T = ?', 'accent', true)] }),
        text: {
          label: 'Task: time in the call center',
          body: [
            'One agent can handle 24 calls per hour; 20 calls per hour arrive. All times are exponential.',
            '<strong>How many minutes does a caller spend in the process on average (waiting + talking)?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution',
        objs: callcenter({ c: 1, title: '{c8_csr}', sub: 'Rs = 24 − 20 = 4/{h}', tone: 'green', inGap: 1.6, hold: 4, extra: [bdg('ri', -5, 1.6, 1.4, 'Ri = 20 {c8_calls}/{h}', 'blue'), bdg('q', -1, -2.8, 2.6, 'T = 1 ÷ 4 {h} = 15 {min}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">T = 1 ÷ (Rp − Ri) = 1 ÷ (24 − 20) = 0.25 h = 15 min</span>',
            'Of that, 2.5 min is talking; the other 12.5 min is waiting on hold.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 7 — Staffing decision (L.L. Bean)
   * ================================================================ */
  const STAFF = [[1, 4.167, 520.04], [2, 0.175, 61.0], [3, 0.022, 62.64], [4, 0.003, 80.36]];
  function staffColumns(hi) {
    const out = [];
    STAFF.forEach(([c, ii, tot], i) => {
      const x = -5 + i * 3.3;
      out.push({ type: 'zone', id: 'z' + c, x: x - 1.3, y: -2.6, w: 2.9, d: 5.6, style: c === hi ? 'green' : undefined, label: `c = ${c}` });
      for (let k = 0; k < c; k++) out.push({ type: 'person', id: `a${c}_${k}`, x: x - 0.6 + (k % 2) * 0.7, y: -2.1 + Math.floor(k / 2) * 0.7, hat: 'blue', mat: 'm-dark' });
      out.push({ type: 'pile', id: 'h' + c, unit: 'person', x: x + 1.0, y: -0.1, dir: [-1, 0], cols: 5, gap: 0.45, n: Math.round(ii), mat: 'm-red' });
      out.push(coins('w' + c, x - 0.8, 1.3, 20 * c, 20, null, 'soft', 'm-steel'));
      out.push(coins('k' + c, x + 0.4, 1.3, 120 * ii, 20, null, 'red'));
      out.push(bdg('t' + c, x + 0.6, 3.0, 0.2 + (i % 2) * 0.6, `$${Number(tot).toFixed(2)}`, c === hi ? 'green' : 'soft'));
    });
    return out;
  }
  L('c8-staffing', {
    part: 'ch8', order: 70,
    title: 'How many servers? The L.L. Bean staffing decision',
    floor: [-6.6, -3.9, 13.2, 8],
    steps: [
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 1.6, -2.4, { look: 'desk', arrive: 20, serve: 24, scale: X(3), walk: 2.4, title: '1 {c8_csr}', sub: 'Ii = 4.17', seed: 4, warn: 5 }),
          ...qs('qb', 1.6, 2.4, { look: 'desk', arrive: 20, serve: 24, servers: 2, gap: 1.3, scale: X(3), walk: 2.4, title: '2 {c8_csrs}', sub: 'Ii = 0.18', seed: 4 }),
        ],
        text: {
          label: 'Example 8.7: one agent or two?',
          body: [
            'L.L. Bean call center: 20 calls per hour, 2.5 min per call (24 per hour per agent), exponential times.',
            'Back: one agent, 83% busy, callers pile up on hold. Front: two agents, 42% busy each, hardly anyone waits.',
            'A second agent costs money. Is the shorter wait worth it?',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => [
          ...callcenter({ c: 1, title: '{c8_csr}', sub: '$20/{h}', hold: 4.167, holdText: 'Ii = 4.167 {c8_hold}', inGap: 1.6 }),
          coins('wage', 3.6, -1.4, 20, 20, '{c8_wage}', 'soft', 'm-steel'),
          coins('wait', 3.6, 1.4, 500 * t, 20, '{c8_waitcost}', 'red'),
          bdg('f', -1.4, -3, 2.8, 'Cost/{h} = 20 × c + 120 × Ii', 'accent', true),
        ],
        text: {
          label: 'Total cost = wages + waiting',
          body: [
            'Each minute a caller waits on hold costs L.L. Bean about <strong>$2</strong> (lost goodwill). One caller holding for a whole hour costs $120.',
            'On average Ii callers are on hold at every moment, so waiting costs $120 × Ii per hour. An agent costs $20 per hour.',
            '<span class="f">Total cost per hour = 20c + 120 Ii</span>',
            'With one agent: 20 + 120 × 4.167 = <strong>$520</strong>, almost all of it waiting (watch the red coins pile up).',
          ],
        },
      },
      {
        kind: 'example',
        objs: staffColumns(2),
        text: {
          label: 'Compare 1 to 4 agents',
          body: [
            'Grey coins = wages, red coins = waiting cost (one coin = $20).',
            '<ul><li>c = 1: 20 + 500.04 = $520.04</li><li>c = 2: 40 + 21.00 = <strong>$61.00</strong></li><li>c = 3: 60 + 2.64 = $62.64</li><li>c = 4: 80 + 0.36 = $80.36</li></ul>',
            'Two agents are cheapest. The step from 1 to 2 is huge; after that the returns diminish.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: staffColumns(2),
        text: {
          label: 'Watch out: what exactly costs money?',
          body: [
            'If customers mind the whole time in the system (I instead of Ii), the cost is 20c + 120 I: c = 1: $620.00, c = 2: <strong>$160.96</strong>, c = 3: $162.72, c = 4: $180.32. Still two agents.',
            'The waiting cost per minute is a guess. Try a few values: if the answer does not change, the guess is good enough.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 62.64, tol: 0.05 },
        objs: callcenter({ c: 3, title: '3 {c8_csrs}', sub: 'Ii = 0.022', inGap: 1.6, extra: [bdg('q', -2, -3, 2.8, 'Cost/{h} = ?', 'accent', true)] }),
        text: {
          label: 'Task: cost with three agents',
          body: [
            'With 3 agents an average of <strong>0.022</strong> callers are on hold. Agents cost $20/h, waiting costs $2 per caller-minute.',
            '<strong>What is the total cost per hour?</strong>',
          ],
          unit: '$/h',
        },
      },
      {
        kind: 'solution',
        objs: callcenter({ c: 3, title: '3 {c8_csrs}', sub: 'Ii = 0.022', inGap: 1.6, extra: [bdg('q', -2, -3, 2.8, '60 + 120 × 0.022 = $62.64', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">20 × 3 + 120 × 0.022 = 60 + 2.64 = $62.64 per hour</span>',
            'Slightly more than $61.00 with two agents: the third agent saves only $18.36 of waiting but costs $20.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 8 — Buffer capacity, blocking, abandonment
   * ================================================================ */
  const BUF = [[5, 4, 201.4, 147.6, 394.0], [6, 5, 154.8, 182.4, 387.2], [7, 6, 121.2, 214.8, 391.0], [8, 7, 96.2, 244.8, 401.0], [9, 8, 77.0, 272.4, 414.4], [10, 9, 62.2, 296.4, 428.6]];
  function bufColumns() {
    const out = [];
    BUF.forEach(([n, , blk, wt, tot], i) => {
      const x = -5.4 + i * 2.1;
      out.push({ type: 'zone', id: 'bz' + n, x: x - 0.9, y: -1.4, w: 1.9, d: 4, style: n === 6 ? 'green' : undefined, label: `n = ${n}` });
      out.push(coins('bb' + n, x - 0.6, -0.9, blk, 25, null, null, 'm-red'));
      out.push(coins('bw' + n, x - 0.6, 0.6, wt, 25, null, null));
      out.push(bdg('bt' + n, x + 0.4, 2.9, 0.2 + (i % 2) * 0.6, `$${Number(tot).toFixed(1)}`, n === 6 ? 'green' : 'soft'));
    });
    return out;
  }
  L('c8-buffer', {
    part: 'ch8', order: 80,
    title: 'Buffer capacity, blocking and abandonment',
    floor: [-6.6, -3.9, 12.6, 8],
    steps: [
      {
        kind: 'sim',
        objs: [...qs('qa', 2, 0, { look: 'desk', arrive: 20, serve: 24, buffer: 4, scale: X(3), walk: 2.4, title: '{c8_csr}', sub: '5 {c8_lines}: K = 4', seed: 9 })],
        text: {
          label: 'Only so much room to wait',
          body: [
            'A call center with one agent and <strong>5 phone lines</strong>: one call in service, at most <strong>K = 4</strong> on hold. That is the <strong>buffer capacity</strong>.',
            'A caller who finds all lines busy gets a busy signal: <strong>blocked</strong> (red, walking away). The share of blocked arrivals is Pb.',
            'Some admitted callers lose patience and hang up: they <strong>abandon</strong>. Their share is Pa.',
          ],
          note: { title: 'Good news', text: 'With a finite buffer the process is always stable: the line can never exceed K.' },
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: [
          { type: 'flow', id: 'fin', unit: 'person', path: [[-6.4, 0], [-2.2, 0]], gap: 0.55, speed: 0.7 },
          { type: 'flow', id: 'fbl', unit: 'person', mat: 'm-red', path: [[-3.4, 0], [-3.4, 3.2]], gap: 2.9, speed: 0.7 },
          { type: 'flow', id: 'fab', unit: 'person', mat: 'm-white', path: [[-0.6, 0], [-0.6, -2.8]], gap: 4, speed: 0.7 },
          { type: 'pile', id: 'hold', unit: 'person', x: 0.2, y: 0, dir: [-1, 0], cols: 4, gap: 0.5, n: 3 },
          { type: 'machine', id: 'desk', look: 'desk', x: 1.8, y: 0, crew: 1, crewAt: [0, -0.75], status: 'run', label: '{c8_csr}', sub: 'Rp = 24/{h}' },
          { type: 'flow', id: 'fout', unit: 'person', mat: 'm-green', path: [[2.6, 0], [5.6, 0]], gap: 0.62, speed: 0.7 },
          bdg('ri', -5.4, 0, 1.4, 'Ri = 20/{h}', 'blue'),
          bdg('pb', -3.4, 3.5, 0.2, 'Pb: {c8_blocked}', 'red'),
          bdg('pa', -0.6, -2.8, 1.6, 'Pa: {c8_abandon}', 'soft'),
          bdg('r', 4.4, 0, 1.4, 'R', 'green'),
          bdg('f', 0, -3.4, 3.2, 'R = min[Ri (1 − Pb)(1 − Pa), Rp]', 'accent', true),
        ],
        text: {
          label: 'Throughput with blocking and abandonment',
          body: [
            'Follow the callers: of all arrivals Ri, a share Pb is turned away at the door. Of those admitted, a share Pa hangs up while on hold. The rest are served, but never faster than capacity:',
            '<span class="f">R = min[Ri × (1 − Pb) × (1 − Pa), Rp]</span>',
            'Waiting time Ti is then measured only over the callers who are actually served.',
          ],
        },
      },
      {
        kind: 'example',
        objs: [
          { type: 'flow', id: 'fin', unit: 'person', path: [[-6.4, 0], [-2.6, 0]], gap: 0.55, speed: 0.7 },
          { type: 'flow', id: 'fbl', unit: 'person', mat: 'm-red', path: [[-3.4, 0], [-3.4, 3.2]], gap: 2.9, speed: 0.7 },
          { type: 'zone', id: 'kz', x: -2.4, y: -0.5, w: 2.6, d: 1, label: 'K = 4', style: 'fill' },
          { type: 'pile', id: 'hold', unit: 'person', x: -0.2, y: 0, dir: [-1, 0], cols: 4, gap: 0.6, n: 1.23, count: () => 'Ii = 1.23', tone: 'amber', labelAt: [-1.6, 1.2] },
          { type: 'machine', id: 'desk', look: 'desk', x: 1.8, y: 0, crew: 1, crewAt: [0, -0.75], status: 'run', label: '{c8_csr}', sub: 'u = 75%' },
          { type: 'flow', id: 'fout', unit: 'person', mat: 'm-green', path: [[2.6, 0], [5.6, 0]], gap: 0.62, speed: 0.7 },
          bdg('ri', -5.4, 0, 1.4, 'Ri = 20/{h}', 'blue'),
          bdg('pb', -3.4, 3.5, 0.2, 'Pb = 10.07% ≈ 2/{h}', 'red'),
          bdg('r', 4.4, 0, 1.4, 'R = 17.99/{h}', 'green'),
          bdg('t', 0, -3.2, 2.8, 'Ti = 4.1 {min}   T = 6.6 {min}', 'accent', true),
        ],
        text: {
          label: 'Example 8.8: five phone lines',
          body: [
            'c = 1, K = 4, Ri = 20 per hour, 24 per hour capacity, exponential times (Pa = 0).',
            'From the spreadsheet: <strong>Pb = 10.07%</strong>, Ii = 1.23, Ti = 4.1 min, T = 6.6 min.',
            '<span class="f">R = min[20 × (1 − 0.1007), 24] = 17.99 calls/h</span>',
            '<span class="f">u = 17.99 ÷ 24 = 75%</span>',
            'About 2 callers per hour get a busy signal and are lost.',
          ],
        },
      },
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 2, -2.4, { look: 'desk', arrive: 20, serve: 24, buffer: 4, scale: X(3), walk: 2.4, title: '5 {c8_lines} (K = 4)', sub: 'Pb 10.1% · Ti 4.1 {min}', seed: 9 }),
          ...qs('qb', 2, 2.4, { look: 'desk', arrive: 20, serve: 24, buffer: 9, scale: X(3), walk: 2.4, title: '10 {c8_lines} (K = 9)', sub: 'Pb 3.1% · Ti 7.7 {min}', seed: 9 }),
        ],
        text: {
          label: 'More lines: two opposite effects',
          body: [
            'Table 8.1 (one agent): going from 5 to 10 lines',
            '<ul><li>blocking falls 10.07% → 3.11%, throughput rises 17.99 → 19.38 per hour</li><li>but the callers who get in wait <strong>longer</strong>: Ti 4.1 → 7.7 min, Ii 1.23 → 2.48</li></ul>',
            'A bigger buffer serves more customers, each one more slowly.',
          ],
        },
      },
      {
        kind: 'example',
        objs: bufColumns(),
        text: {
          label: 'Example 8.9: how many lines?',
          body: [
            'Costs per hour: agent $20, each line $5, each lost call $100 of margin (100 × Ri × Pb), waiting $2 per minute (120 × Ii).',
            'Red coins = lost calls, yellow coins = waiting (one coin = $25). With 5 lines: 20 + 25 + 201.4 + 147.6 = $394.',
            'More lines shrink the red pile and grow the yellow one. The total is lowest at <strong>n = 6 lines (K = 5): $387.20</strong>.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: bufColumns(),
        text: {
          label: 'Watch out',
          body: [
            'Waiting can be so expensive that it is better to turn some callers away than to let them all in for a long wait. The blocked caller may even be better off: they can call back later.',
            'Kinder alternatives to a busy signal: announce the expected wait, or offer a callback.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 18.45, tol: 0.05 },
        objs: [...qs('qa', 2, 0, { look: 'desk', arrive: 20, serve: 24, buffer: 5, scale: X(3), walk: 2.4, title: '6 {c8_lines} (K = 5)', sub: 'Pb = 7.74%', seed: 9 }), bdg('q', -2.6, -2.8, 2.8, 'R = ?', 'accent', true)],
        text: {
          label: 'Task: throughput with 6 lines',
          body: [
            'With 6 lines (K = 5) the blocking probability is <strong>Pb = 7.74%</strong>. Calls arrive at 20 per hour; the agent can do 24. Nobody abandons.',
            '<strong>How many calls per hour are served?</strong>',
          ],
          unit: 'calls/h',
        },
      },
      {
        kind: 'solution',
        objs: [...qs('qa', 2, 0, { look: 'desk', arrive: 20, serve: 24, buffer: 5, scale: X(3), walk: 2.4, title: '6 {c8_lines} (K = 5)', sub: 'Pb = 7.74%', seed: 9 }), bdg('q', -2.6, -2.8, 2.8, '20 × (1 − 0.0774) = 18.45', 'green', true)],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">R = min[20 × (1 − 0.0774) × 1, 24] = 18.45 calls/h</span>',
            'The book\'s table shows 18.46 (rounding). Compared with 5 lines, about 0.5 more calls per hour are served.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 9 — Joint choice of agents and lines
   * ================================================================ */
  const JOINT = [[1, 5, 387.2], [2, 4, 97.6], [3, 2, 93.6], [4, 1, 108.86], [5, 1, 130.51]];
  function jointColumns() {
    const out = [];
    JOINT.forEach(([c, k, tot], i) => {
      const x = -5.2 + i * 2.6;
      out.push({ type: 'zone', id: 'jz' + c, x: x - 1.1, y: -2.6, w: 2.3, d: 5.4, style: c === 3 ? 'green' : undefined, label: `c ${c} · K ${k}` });
      for (let j = 0; j < c; j++) out.push({ type: 'person', id: `ja${c}_${j}`, x: x - 0.5 + (j % 3) * 0.5, y: -2.1 + Math.floor(j / 3) * 0.6, hat: 'blue', mat: 'm-dark' });
      out.push(coins('jc' + c, x - 0.5, 0.4, tot, 20, null, null));
      out.push(bdg('jt' + c, x + 0.4, 3.0, 0.2 + (i % 2) * 0.6, `$${Number(tot).toFixed(2)}`, c === 3 ? 'green' : 'soft'));
    });
    return out;
  }
  L('c8-joint', {
    part: 'ch8', order: 90,
    title: 'Choosing servers and buffer together',
    floor: [-6.6, -3.9, 13.4, 8],
    steps: [
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 2, -2.4, { look: 'desk', arrive: 20, serve: 24, buffer: 5, scale: X(3), walk: 2.4, title: '1 {c8_csr}, K = 5', sub: '$387.20/{h}', seed: 6 }),
          ...qs('qb', 2, 2.4, { look: 'desk', arrive: 20, serve: 24, servers: 3, gap: 1.1, buffer: 2, scale: X(3), walk: 2.4, title: '3 {c8_csrs}, K = 2', sub: '$93.60/{h}', seed: 6 }),
        ],
        text: {
          label: 'Example 8.10: agents and lines at once',
          body: [
            'Same call center: 20 calls/h, 24 per agent per hour. Now choose both the number of agents c and the hold slots K.',
            'Back: the best one-agent setup (K = 5). Front: three agents and only two hold slots. Watch who gets blocked and who waits.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => [
          coins('f1', -4.6, -0.6, 60, 5, '20c = $60', 'soft', 'm-steel'),
          coins('f2', -1.8, -0.6, 25, 5, '5(K+c) = $25', 'soft', 'm-blue'),
          coins('f3', 1.0, -0.6, 6.4 * Math.min(1, t * 2), 5, '100·Ri·Pb', 'red', 'm-red'),
          coins('f4', 3.8, -0.6, 2.4 * Math.min(1, t * 2), 5, '120·Ii', 'amber'),
          bdg('tt', -0.4, -2.8, 3, PL.after(0.6, 'c = 3, K = 2: ≈ $93.6/{h}'), 'green', true),
        ],
        text: {
          label: 'Four piles of money',
          body: [
            '<span class="f">Total = 20c + 5(K + c) + 100 × Ri × Pb + 120 × Ii</span>',
            'Agents, phone lines, lost calls and waiting callers. For c = 3, K = 2 the spreadsheet gives Pb = 0.32% and Ii = 0.02:',
            '<span class="f">60 + 25 + 100 × 20 × 0.0032 + 120 × 0.02 ≈ 93.8</span>',
            'The book prints $93.60 (it uses unrounded values). One coin = $5.',
          ],
        },
      },
      {
        kind: 'example',
        objs: jointColumns(),
        text: {
          label: 'The best K for each number of agents',
          body: [
            'For every c, the cheapest number of hold slots (Table 8.5):',
            '<ul><li>c = 1, K = 5: $387.20</li><li>c = 2, K = 4: $97.60</li><li>c = 3, K = 2: <strong>$93.60</strong></li><li>c = 4, K = 1: $108.86</li><li>c = 5, K = 1: $130.51</li></ul>',
            'Optimum: <strong>3 agents and 5 lines</strong>. More agents need fewer hold slots: capacity and buffer substitute for each other.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: jointColumns(),
        text: {
          label: 'Watch out: costs are guesses',
          body: [
            'Goodwill lost per waiting minute or per busy signal is hard to put in dollars.',
            'A practical alternative: set <strong>policy limits</strong>, for example "at most 1% blocked and at most 1 minute average wait", and pick the cheapest (c, K) that meets them.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 97.7, tol: 0.25 },
        objs: [...qs('qa', 2, 0, { look: 'desk', arrive: 20, serve: 24, servers: 2, gap: 1.3, buffer: 4, scale: X(3), walk: 2.4, title: '2 {c8_csrs}, K = 4', sub: 'Pb 0.43% · Ii 0.16', seed: 6 }), bdg('q', -2.6, -3, 2.8, '$/{h} = ?', 'accent', true)],
        text: {
          label: 'Task: two agents, four hold slots',
          body: [
            'c = 2, K = 4: Pb = 0.43%, Ii = 0.16. Costs: agent $20/h, line $5/h, lost call $100, waiting $2/min. Ri = 20/h.',
            '<strong>What is the total cost per hour?</strong>',
          ],
          unit: '$/h',
        },
      },
      {
        kind: 'solution',
        objs: [...qs('qa', 2, 0, { look: 'desk', arrive: 20, serve: 24, servers: 2, gap: 1.3, buffer: 4, scale: X(3), walk: 2.4, title: '2 {c8_csrs}, K = 4', sub: 'Pb 0.43% · Ii 0.16', seed: 6 }), bdg('q', -2.6, -3, 2.8, '40 + 30 + 8.6 + 19.2 = $97.8', 'green', true)],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">20 × 2 + 5 × (4 + 2) + 100 × 20 × 0.0043 + 120 × 0.16</span>',
            '<span class="f">= 40 + 30 + 8.6 + 19.2 = $97.80</span>',
            'The book shows $97.60 from unrounded Ii. Either way it is just above the optimum of $93.60.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 10 — Performance promise (Walgreens)
   * ================================================================ */
  const crowd = (id, x, y, n, label, tone, mat) => [
    { type: 'pile', id, unit: 'person', x, y, dir: [1, 0], cols: 5, gap: 0.45, per: 3, n, mat },
    { type: 'sign', id: id + 's', x: x + 1, y: y + 3.4, z: 0.3, text: label, sub: `${Math.round(n)}%`, tone },
  ];
  function pharmacy(extra) {
    return [
      { type: 'machine', id: 'ph', look: 'desk', x: -5.4, y: -2.6, crew: 1, crewAt: [0, -0.75], status: 'run', label: '{c8_pharm}', sub: 'T = 15 {min}' },
      ...extra,
    ];
  }
  L('c8-promise', {
    part: 'ch8', order: 100,
    title: 'Performance variability and the promise',
    floor: [-6.8, -3.4, 13.4, 7.4],
    steps: [
      {
        kind: 'example',
        objs: pharmacy([
          ...crowd('g1', -5.2, -1.2, 63, '≤ 15 {min}', 'green', 'm-green'),
          ...crowd('g2', -2, -1.2, 23, '15–30 {min}', null, 'm-blue'),
          ...crowd('g3', 1.2, -1.2, 9, '30–45 {min}', 'amber', 'm-yellow'),
          ...crowd('g4', 4.4, -1.2, 5, '> 45 {min}', 'red', 'm-red'),
        ]),
        text: {
          label: 'Example 8.11: Dave the pharmacist',
          body: [
            'Walgreens: 20 prescriptions per hour, 2.5 min each (24 per hour), one pharmacist, exponential times.',
            '<span class="f">T = 1 ÷ (24 − 20) = 0.25 h = 15 min</span>',
            'But 15 min is only the average. Sort 100 customers by their time in the store: 63 are done within 15 min, 23 take 15–30 min, 9 take 30–45 min and <strong>5 take more than 45 min</strong>.',
          ],
          note: { title: 'Averages hide the tail', text: 'The few very long waits drive customer anger far more than the average does.' },
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const tm = 60 * t, p = Math.exp(-tm / 15);
          return pharmacy([
            ...crowd('still', -3.6, -1.2, 100 * p, '{c8_still}', 'red', 'm-red'),
            ...crowd('done', 1.2, -1.2, 100 * (1 - p), '{c8_served}', 'green', 'm-green'),
            bdg('clk', 0, -3.2, 2.6, `t = ${Math.round(tm)} {min}:  e^(−${Math.round(tm)}/15) = ${(p * 100).toFixed(1)}%`, 'accent', true),
          ]);
        },
        text: {
          label: 'P(time > t) = e^(−t / T)',
          body: [
            'For one exponential server, the time a customer spends has an exponential spread with mean T:',
            '<span class="f">P(time > t) = e^(−t/T)</span>',
            'Play the clock: of 100 customers who just arrived, how many are still inside after t minutes? At 15 min: e^(−1) = <strong>37%</strong>. At 45 min: e^(−3) = <strong>5%</strong>.',
            'If Dave promises 30 min: e^(−2) = 13.5% are late, so the service level is <strong>86.5%</strong>.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => {
          const td = 15 + 19.54 * t, late = 100 * Math.exp(-td / 15);
          return pharmacy([
            ...crowd('ok', -3.6, -1.2, 100 - late, '{c8_ontime}', 'green', 'm-green'),
            ...crowd('late', 1.2, -1.2, late, '{c8_late}', 'red', 'm-red'),
            bdg('td', 0, -3.2, 2.6, `Td = ${td.toFixed(1)} {min} → SL ${(100 - late).toFixed(0)}%`, 'accent', true),
          ]);
        },
        text: {
          label: 'Promise for a target service level',
          body: [
            'Choose the promised time Td so that a share SL of customers is served within it: e^(−Td/T) = 1 − SL, so',
            '<span class="f">Td = −T × ln(1 − SL)</span>',
            '<strong>Example 8.12:</strong> SL = 90%, T = 15 min: Td = −15 × ln(0.10) = <strong>34.54 min</strong>, announced as "about 35 minutes".',
            '<span class="f">Safety time Ts = Td − T = 34.54 − 15 = 19.54 min</span>',
          ],
        },
      },
      {
        kind: 'edge',
        objs: pharmacy([...crowd('ok', -3.6, -1.2, 63, '{c8_ontime}', 'green', 'm-green'), ...crowd('late', 1.2, -1.2, 37, '{c8_late}', 'red', 'm-red'), bdg('td', 0, -3.2, 2.6, 'Td = T = 15 {min}', 'red', true)]),
        text: {
          label: 'Watch out: never promise the average',
          body: [
            'Promising "15 minutes" means 37% of customers are late. Quote a conservative time instead.',
            'Safety time grows with utilization: the busier Dave is, the longer T and the bigger the cushion he needs.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 44.9, tol: 0.15 },
        objs: pharmacy([...crowd('ok', -3.6, -1.2, 95, '{c8_ontime}', 'green', 'm-green'), ...crowd('late', 1.2, -1.2, 5, '{c8_late}', 'red', 'm-red'), bdg('td', 0, -3.2, 2.6, 'SL = 95%: Td = ?', 'accent', true)]),
        text: {
          label: 'Task: a 95% promise',
          body: [
            'Average time at Dave\'s counter is T = 15 min (exponential). Walgreens wants <strong>95%</strong> of customers served within the promised time.',
            '<strong>What time should be promised, in minutes?</strong>',
          ],
          unit: 'min',
        },
      },
      {
        kind: 'solution',
        objs: pharmacy([...crowd('ok', -3.6, -1.2, 95, '{c8_ontime}', 'green', 'm-green'), ...crowd('late', 1.2, -1.2, 5, '{c8_late}', 'red', 'm-red'), bdg('td', 0, -3.2, 2.6, 'Td = −15 × ln 0.05 = 44.9 {min}', 'green', true)]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Td = −15 × ln(1 − 0.95) = −15 × (−2.996) = 44.9 min</span>',
            'Safety time = 44.9 − 15 ≈ 30 min. This matches Example 8.11: about 5% of customers take more than 45 min.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 11 — Pooling vs segregation
   * ================================================================ */
  function lanes(extra) {
    const L3 = [['l1', -2.2, '{c8_novice}', 'm-yellow', 6], ['l2', 0, '{c8_regular}', 'm-blue', 4], ['l3', 2.2, '{c8_expert}', 'm-green', 2]];
    const out = [];
    L3.forEach(([id, y, lab, mat, n]) => {
      out.push({ type: 'machine', id: id + 'm', look: 'scanner', x: 2.2, y, crew: 1, crewAt: [0, -0.9], status: 'run' });
      out.push({ type: 'pile', id: id + 'q', unit: 'person', x: 0.4, y: y + 0.3, dir: [-1, 0], cols: 9, gap: 0.47, n, mat });
      out.push({ type: 'sign', id: id + 's', x: -3.6, y: y + 0.3, z: 0.9, text: lab });
    });
    return out.concat(extra || []);
  }
  L('c8-pooling', {
    part: 'ch8', order: 110,
    title: 'Pooling vs. segregation',
    floor: [-6.6, -3.9, 12.6, 8],
    steps: [
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 2, -2.4, { servers: 2, gap: 1.2, shared: false, arrive: 600, serve: 720, title: '{c8_separate}', sub: 'T = 8.57 {c8_sec}', seed: 12 }),
          ...qs('qb', 2, 2.4, { servers: 2, gap: 1.2, arrive: 600, serve: 720, title: '{c8_pooled}', sub: 'T = 6.06 {c8_sec}', seed: 12 }),
        ],
        text: {
          label: 'Example 8.13: two scanners, one line or two?',
          body: [
            '10 passengers per minute, two scanners of 12 per minute each, exponential times. Same people, same machines, same u = 41.7%.',
            '<strong>Back:</strong> each passenger picks one of two separate lines (50/50) and stays in it.',
            '<strong>Front:</strong> one shared line feeds whichever scanner is free.',
            'Book result: T = 8.57 s with separate lines, <strong>6.06 s</strong> with one line (about a third less).',
          ],
        },
      },
      {
        kind: 'sim',
        objs: [
          ...qs('qa', 2, -2.4, { servers: 2, gap: 1.2, shared: false, look: 'desk', arrive: 54, serve: 30, scale: X(3), walk: 2.4, title: '{c8_separate}', sub: 'u = 90%', seed: 14, warn: 8 }),
          ...qs('qb', 2, 2.4, { servers: 2, gap: 1.2, look: 'desk', arrive: 54, serve: 30, scale: X(3), walk: 2.4, title: '{c8_pooled}', sub: 'u = 90%', seed: 14, warn: 8 }),
        ],
        text: {
          label: 'Same idea on a busy day',
          body: [
            'Illustration (not from the book): two bank tellers, 2 min per customer, 54 customers per hour, so u = 90%.',
            'In the back, watch a teller sit idle while the other line is long. In front this never happens: a teller is idle only when nobody at all is waiting.',
            'Theory: separate lines wait about 18 min on average, the shared line about 8.5 min.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8, loop: true,
        objs: [
          { type: 'flow', id: 'fin', unit: 'person', path: [[-6.4, 0.3], [-4.4, 0.3]], gap: 0.5, speed: 0.9 },
          { type: 'flow', id: 'fa', unit: 'person', path: [[-4.4, 0.3], [-4.4, -1.7], [0.2, -1.7]], gap: 1, speed: 0.9 },
          { type: 'flow', id: 'fb', unit: 'person', path: [[-4.4, 0.3], [-4.4, 2.3], [0.2, 2.3]], gap: 1, speed: 0.9 },
          { type: 'machine', id: 'm1', look: 'scanner', x: 1.4, y: -2, crew: 1, crewAt: [0, -0.9], status: 'run', label: 'Ri = 5/{min}', sub: 'Rp = 12/{min}' },
          { type: 'machine', id: 'm2', look: 'scanner', x: 1.4, y: 2, crew: 1, crewAt: [0, -0.9], status: 'run', label: 'Ri = 5/{min}', sub: 'Rp = 12/{min}' },
          bdg('ri', -5.6, 0.3, 1.4, '10/{min}', 'blue'),
          bdg('f', -1.4, -3.6, 2.8, 'T = 1 ÷ (12 − 5) {min} = 8.57 {c8_sec}', 'accent', true),
        ],
        text: {
          label: 'Separate lines = two small processes',
          body: [
            'With separate lines, each scanner is its own one-server process with half the arrivals: Ri = 5 per minute against Rp = 12.',
            '<span class="f">T = 1 ÷ Rs = 1 ÷ (12 − 5) = 0.143 min = 8.57 s</span>',
            'Each scanner keeps its 7 per minute of safety capacity to itself. Pooling lets both scanners share it, so the same investment gives T = 6.06 s.',
          ],
          note: { title: 'Same as Chapter 7', text: 'Pooling safety capacity works like centralizing safety stock.' },
        },
      },
      {
        kind: 'edge',
        objs: lanes([bdg('mw', 0, -3.4, 2.6, 'Midway: 10 → 5 {min}', 'green', true)]),
        text: {
          label: 'Watch out: pool only similar customers',
          body: [
            'Pooling assumes customers are alike and every server can serve anyone. Mixing very different jobs raises service-time variability and needs cross-trained staff.',
            '<strong>Segregate</strong> different classes, pool similar ones. Chicago Midway split security into beginner, regular and expert-traveler lanes: average wait fell from <strong>10 to 5 min</strong>.',
            'Other forms: express checkout (≤10 items), business vs. economy check-in, ER triage, paid fast lanes. Priority helps high-value customers and hardly hurts others if the priority share is small, but fairness matters.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 8.57, tol: 0.05 },
        objs: scanner({ second: true, inGap: 1.1, outGap: 2.2, sub: '12/{min}', extra: [bdg('q', -2.4, -3.4, 2.6, 'T = ? {c8_sec}', 'accent', true), bdg('ri', -5.2, 2.4, 1.6, '10/{min} → 5 + 5', 'blue')] }),
        text: {
          label: 'Task: separate lines',
          body: [
            '10 passengers per minute split evenly between two separate lines. Each scanner handles 12 per minute; times are exponential.',
            '<strong>What is the average time in the process, in seconds?</strong>',
          ],
          unit: 's',
        },
      },
      {
        kind: 'solution',
        objs: scanner({ second: true, inGap: 1.1, outGap: 2.2, sub: '12/{min}', extra: [bdg('q', -2.4, -3.4, 2.6, '1 ÷ (12 − 5) {min} = 8.57 {c8_sec}', 'green', true), bdg('ri', -5.2, 2.4, 1.6, '10/{min} → 5 + 5', 'blue')] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">T = 1 ÷ (12 − 5) = 0.1429 min = 8.57 s</span>',
            'Pooling the two lines into one gives 6.06 s with no extra scanner.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 12 — Improvement levers
   * ================================================================ */
  L('c8-levers', {
    part: 'ch8', order: 120,
    title: 'Levers to cut waiting',
    floor: [-6.6, -3.9, 12.2, 8],
    steps: [
      {
        kind: 'concept',
        objs: scanner({ second: true, inGap: 1.1, outGap: 2.2, sub: 'Tp ↓', extra: [bdg('l', -2.4, -3.4, 2.6, '1. u ↓ = Rs ↑', 'accent', true)] }),
        text: {
          label: 'Lever 1: lower utilization',
          body: [
            '<strong>Manage arrivals:</strong> reservations, off-peak prices (matinees, happy hour), online and self-service channels, asking people to come at quiet times.',
            '<strong>Manage capacity:</strong> add servers, or cut Tp by simplifying, specializing, technology (barcodes), doing steps in parallel, pre-processing (online check-in) and letting customers do part of the work.',
            'Removing all delay is rarely economic; aim for the right amount of safety capacity.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: [
          ...qs('qa', 1.6, -2.4, { arrive: 54, serve: 60, scale: X(2), walk: 1.6, cva: 1, cvs: 1, title: 'CV = 1', sub: 'u = 90%', seed: 31, warn: 6 }),
          ...qs('qb', 1.6, 2.4, { arrive: 54, serve: 60, scale: X(2), walk: 1.6, cva: 0.3, cvs: 0.3, title: 'CV = 0.3', sub: 'u = 90%', seed: 31, warn: 6 }),
        ],
        text: {
          label: 'Lever 2: reduce variability',
          body: [
            'The queue formula says the line is proportional to',
            '<span class="f">(Ci² + Cp²) ÷ 2</span>',
            'Both servers run at 90%. Back: fully random times. Front: CVs cut to 0.3, so the variability factor drops from 1 to 0.09.',
            'Arrivals: appointments, scheduling, reliable suppliers (no-shows limit this). Service: limit variety, standardize, train, keep a stable workforce. Some variability always remains, so some safety capacity is always needed.',
          ],
        },
      },
      {
        kind: 'fix', dur: 14,
        objs: (t) => {
          const open = t > 0.45;
          const q = t < 0.45 ? 4 + 26 * (t / 0.45) : Math.max(4, 30 - 40 * (t - 0.45));
          return scanner({ q, inGap: 0.55, outGap: 1.1, second: open, sub: '12/{min}', qTone: q > 20 ? 'red' : 'amber', extra: [
            bdg('l', -2.4, -3.4, 2.6, open ? '{c8_open}' : '{inQueue} → 30 ?', open ? 'green' : 'red', true),
          ] });
        },
        text: {
          label: 'Lever 3: synchronize capacity with demand',
          body: [
            'Short term: open another checkout when the line reaches a limit, pull back-office staff to the front, monitor lines (Disney). That is a control-limit policy, as in Chapter 9.',
            'Longer term: schedule staff to forecast demand. McDonald\'s plans crews in 15-minute intervals with part-timers.',
            'Play it: when the line hits 30, a second scanner opens and the line drains.',
          ],
        },
      },
      {
        kind: 'summary',
        objs: lanes([]),
        text: {
          label: 'Levers 4 and 5: buffer, pool and segregate',
          body: [
            '<strong>4. Buffer capacity:</strong> more room means fewer lost customers but longer waits for those admitted. A restaurant lounge is a buffer that even earns money.',
            '<strong>5. Pool and segregate:</strong> one line for similar customers (visible lines people can switch between work almost like one), separate lanes for different needs. Weigh cross-training cost against the pooling gain.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 2 },
        objs: scanner({ q: 25, inGap: 0.5, outGap: 1.1, sub: '12:00–13:00', extra: [bdg('q', -2.4, -3.4, 2.6, '?', 'accent', true)] }),
        text: {
          label: 'Task: pick the lever',
          body: [
            'A sandwich shop has short lines all day except a predictable rush from 12:00 to 13:00, when the line explodes. Outside the rush, staff are often idle.',
            '<strong>Which lever fits best?</strong>',
          ],
          choices: ['Hire one more full-time worker for the whole day', 'Add more waiting space', 'Schedule extra part-time staff for the lunch hour'],
        },
      },
      {
        kind: 'solution',
        objs: scanner({ q: 3, second: true, inGap: 0.5, outGap: 1.1, sub: '12:00–13:00', extra: [bdg('q', -2.4, -3.4, 2.6, '{c8_follow}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            'Synchronize capacity with demand: add part-timers just for the predictable peak. A full-time hire would sit idle most of the day; more waiting space only lengthens the wait.',
          ],
        },
      },
    ],
  });

  /* ================================================================
   * 13 — Managing perceptions
   * ================================================================ */
  function lounge(o) {
    return [
      { type: 'pile', id: 'q', unit: 'person', x: 0, y: 0.3, dir: [-1, 0], cols: 10, gap: 0.5, n: 8 },
      { type: 'machine', id: 'desk', look: 'desk', x: 1.6, y: 0, crew: 1, crewAt: [0, -0.75], status: 'run', label: '{c8_teller}' },
      o.board ? { type: 'machine', id: 'board', look: 'board', x: -2.2, y: -2, w: 2, cols: [{ cards: [] }], label: '{c8_expected}', sub: o.board, tone: o.tone } : null,
      o.seats ? { type: 'zone', id: 'seat', x: -5, y: 1.4, w: 4, d: 1.6, style: 'fill', label: '{c8_seats}' } : null,
      o.seats ? { type: 'pile', id: 'sat', unit: 'person', x: -4.5, y: 2.2, dir: [1, 0], cols: 6, gap: 0.6, n: 5, mat: 'm-green' } : null,
      ...(o.extra || []),
    ].filter(Boolean);
  }
  L('c8-perceptions', {
    part: 'ch8', order: 130,
    title: 'Managing waiting perceptions',
    floor: [-6, -3.4, 10, 6.8],
    steps: [
      {
        kind: 'concept',
        objs: lounge({ seats: true }),
        text: {
          label: 'A wait is also a feeling',
          body: [
            'Sometimes making the wait <em>feel</em> shorter is as valuable as making it shorter (Maister).',
            '<strong>Comfort:</strong> seats, pleasant decor, friendly staff, music on hold (the wrong music backfires).',
            '<strong>Distraction:</strong> occupied time feels shorter: mirrors by elevators, TVs, entertainment in Disney lines, menus and drinks while you wait, pagers.',
          ],
        },
      },
      {
        kind: 'concept',
        objs: lounge({ seats: true, board: '≈ 20 {min}', tone: 'accent' }),
        text: {
          label: 'Information, explanation, expectations',
          body: [
            '<strong>Information:</strong> a "blind" wait creates anxiety. Theme parks that post expected waits get fewer complaints.',
            '<strong>Explanation:</strong> say why the wait happens and what is being done (weather, safety).',
            '<strong>Expectations:</strong> people accept longer waits for longer services. A slightly pessimistic estimate gives a pleasant surprise (airlines pad schedules). Too pessimistic, and customers leave.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: lounge({ seats: false, extra: [{ type: 'person', id: 'vip', x: 0.9, y: -1.3, mat: 'm-yellow', label: 'VIP' }] }),
        text: {
          label: 'Watch out: fairness and the quality signal',
          body: [
            '<strong>Fairness:</strong> first come, first served feels fair, and one shared line feels fairer than several. Serve priority customers discreetly.',
            '<strong>Speed is not always good:</strong> in fine dining a very fast meal can signal low quality. Match the strategy to what the customer values more, speed or quality.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: lounge({ seats: false, board: '?', tone: 'accent' }),
        text: {
          label: 'Task: the theme park sign',
          body: [
            'A ride\'s real average wait is 40 minutes. The park can post one number at the entrance of the line. <strong>Which is best for customer perception?</strong>',
          ],
          choices: ['"20 minutes", so more people join', '"45 minutes", slightly more than expected', '"120 minutes", to be safe'],
        },
      },
      {
        kind: 'solution',
        objs: lounge({ seats: false, board: '45 {min}', tone: 'green' }),
        text: {
          label: 'Solution',
          body: [
            'A slightly pessimistic estimate: most guests finish earlier than promised and feel pleasantly surprised. "20" makes them angry, "120" drives them away.',
          ],
        },
      },
    ],
  });
})();
