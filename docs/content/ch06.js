/* Chapter 6 — Inventory analysis (Centura Health IV starter kits). */
(function () {
  'use strict';
  const PL = window.PL;
  const F = (n, d) => (window.PL_FMT ? PL.F(n, d) : Number(n).toLocaleString('en-US', { maximumFractionDigits: d || 0 }));

  PL.words({
    c6_supplier: 'Supplier', c6_supplyRoom: 'Supply room', c6_wards: 'Hospital wards', c6_kits: 'kits',
    c6_input: 'Input', c6_inproc: 'In-process', c6_output: 'Output', c6_week: 'week',
    c6_castings: 'Castings', c6_engines: 'Engines', c6_machining: 'Machining', c6_assembly: 'Assembly',
    c6_enginePlant: 'Engine plant', c6_carPlant: 'Assembly plant', c6_dealer: 'Dealership',
    c6_teller: 'Teller', c6_waiting: 'waiting', c6_cycle: 'Cycle stock', c6_safety: 'Safety stock',
    c6_seasonal: 'Seasonal stock', c6_pipeline: 'Pipeline', c6_storage: 'Storage', c6_bank: 'Bank',
    c6_orderCost: 'Ordering $/yr', c6_holdCost: 'Holding $/yr', c6_material: 'Material $/yr',
    c6_orders: 'orders', c6_buyer: 'Central buyer', c6_hosp: 'Hospital', c6_atm: 'ATM cash', c6_bus: 'Bus stop',
    c6_onOrder: 'on order', c6_onHand: 'on hand', c6_review: 'Review', c6_month: 'month', c6_demand: 'Demand',
    c6_promo: 'Promotion', c6_everyday: 'Everyday low price', c6_scrap: 'Obsolete',
  });

  const badge = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const sign = (id, x, y, z, text, sub, tone) => ({ type: 'sign', id, x, y, z, text, sub, tone });
  const frac = (v) => v - Math.floor(v);

  /* ------------------------------------------------------------------ *
   *  Plant scene: input → in-process → output
   * ------------------------------------------------------------------ */
  function plant(o) {
    return [
      { type: 'zone', id: 'zin', x: -6.2, y: -2.3, w: 2.6, d: 3.2, label: '{c6_input}', style: o.zs ? 'blue' : undefined },
      { type: 'zone', id: 'zproc', x: -3.3, y: -2.3, w: 6.0, d: 3.2, label: '{c6_inproc}', style: o.zs ? 'glow' : undefined },
      { type: 'zone', id: 'zout', x: 3.0, y: -2.3, w: 2.6, d: 3.2, label: '{c6_output}', style: o.zs ? 'green' : undefined },
      { type: 'machine', id: 'inTruck', look: 'truck', x: -7.6, y: -0.7, axis: 'x', dir: 1 },
      { type: 'pile', id: 'pin', unit: 'part', x: -5.6, y: -1.7, cols: 4, rows: 4, n: o.inN == null ? 24 : o.inN, count: (n) => `${Math.round(n)}`, tone: 'blue' },
      { type: 'belt', id: 'belt', path: [[-2.6, -0.4], [2.2, -0.4]], w: 0.5 },
      { type: 'machine', id: 'm1', look: 'press', x: -1.6, y: -1.3, label: '{c6_machining}', crew: 1, crewAt: [0, -0.9], status: 'run' },
      { type: 'machine', id: 'm2', look: 'station', x: 1.3, y: -1.3, label: '{c6_assembly}', crew: 1, crewAt: [0, -0.9], status: 'run' },
      { type: 'flow', id: 'wip', unit: 'part', path: [[-2.8, -0.4, 0.32], [2.2, -0.4, 0.32]], gap: o.gap || 0.625, speed: o.speed || 0.5 },
      { type: 'pile', id: 'pout', unit: 'box', x: 3.4, y: -1.7, cols: 4, rows: 3, n: o.outN == null ? 18 : o.outN, count: (n) => `${Math.round(n)}`, tone: 'green' },
      { type: 'mover', id: 'outTruck', unit: 'truck', path: [[7.0, -0.7], [9.6, -0.7]], at: o.truckAt == null ? 0.25 : o.truckAt, label: o.truckLabel },
      ...(o.extra || []),
    ];
  }

  PL.lesson('c6-where', {
    part: 'ch6', order: 10, title: 'Where inventory sits and why it is there',
    floor: [-9.4, -3.2, 19.4, 5.8],
    steps: [
      {
        kind: 'concept',
        objs: plant({ zs: true }),
        text: {
          label: 'Inventory = flow units inside the boundary',
          body: [
            'Inventory is every flow unit that is inside the process boundary right now. Where it sits tells you what kind it is:',
            '<ul><li><strong>Input inventory</strong> (blue): delivered, waiting for processing to start.</li><li><strong>In-process inventory</strong>: units being worked on (work-in-process) plus units being moved (in-transit, or <em>pipeline</em>).</li><li><strong>Output inventory</strong> (green): finished, but not shipped yet.</li></ul>',
            'Total inventory is the sum: <span class="f">I = I<sub>i</sub> + I<sub>p</sub> + I<sub>o</sub></span> Flow time adds up the same way, and Little\'s law <span class="f">I = R × T</span> holds for the whole plant and for each stage.',
          ],
          note: { title: 'Decoupling', text: 'The input and output piles let the line run at its own pace, whatever the supplier and the customers do. If a pile runs empty, the next stage starves.' },
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: (t) => plant({
          inN: 24, outN: 18, gap: 0.625, speed: 0.625,
          extra: [
            { type: 'mover', id: 'tag', unit: 'part', mat: 'm-red', path: [[-2.8, -0.4, 0.32], [2.2, -0.4, 0.32]], at: t },
            badge('rIn', -2.9, -0.4, 1.1, 'R = 2 / {min}', 'blue'),
            badge('tth', 0, -3.0, 3.0, `T_th = 4 {min} · ${F(4 * t, 1)}`, 'accent', true),
            badge('ith', 0.6, 1.8, 0.1, 'I_th = 2 × 4 = 8 {c6s_onBelt}', 'green'),
          ],
        }),
        text: {
          label: 'Theoretical inventory: I_th = R × T_th',
          body: [
            'Picture a line where each unit needs <strong>4 minutes</strong> of pure work (T<sub>th</sub>, theoretical flow time, no waiting anywhere). A new unit enters every 30 seconds: <strong>R = 2 per minute</strong>.',
            'Follow the red unit. In the 4 minutes it spends on the belt, 2 × 4 = <strong>8 new units</strong> enter behind it. So at every moment there are 8 units on the belt.',
            '<span class="f">I<sub>th</sub> = R × T<sub>th</sub> = 2 × 4 = 8 units</span>',
            'This is the <strong>minimum</strong> work-in-process needed to keep the output at R. Any unit beyond it is sitting in a buffer.',
          ],
          note: { title: 'Lever', text: 'Cut I_th by cutting T_th (shorter or parallel activities). Cutting R also cuts it, but that destroys output.' },
        },
      },
      {
        kind: 'example', dur: 8, loop: true,
        objs: (t) => [
          { type: 'zone', id: 'zb', x: [-8, -2.2, 3.4][Math.min(2, Math.floor(t * 3))], y: -2.6, w: 4.6, d: 3.4, style: 'glow', label: '{processBoundary}' },
          { type: 'machine', id: 'pa', look: 'building', icon: 'chimney', x: -5.7, y: -0.8, w: 2.4, d: 2, h: 1.2, label: '{c6_enginePlant}', sub: '{c6_castings} → {c6_engines}' },
          { type: 'mover', id: 'tr1', unit: 'truck', path: [[-4.4, 2.0], [-1.2, 2.0]], at: frac(t * 3), label: '{c6_engines}' },
          { type: 'machine', id: 'pb', look: 'building', icon: 'chimney', x: 0.1, y: -0.8, w: 2.4, d: 2, h: 1.2, label: '{c6_carPlant}', sub: '{c6_engines} → {c6s_car}' },
          { type: 'mover', id: 'tr2', unit: 'truck', path: [[1.4, 2.0], [4.6, 2.0]], at: frac(t * 3 + 0.5), label: '{c6s_car}' },
          { type: 'machine', id: 'pc', look: 'building', x: 5.8, y: -0.8, w: 2.4, d: 2, h: 1.2, label: '{c6_dealer}', sub: '{c6s_car} → {c6s_customer}' },
        ],
        text: {
          label: 'The boundary decides the name',
          body: [
            'The same item changes its name when you move the boundary. In the book\'s car chain:',
            '<ul><li><strong>Engine plant</strong>: castings are input, unfinished engines are in-process, finished engines are output.</li><li><strong>Assembly plant</strong>: those finished engines (and chassis) are now <em>input</em>; the half-built car is in-process; the finished car is output.</li><li><strong>Dealership</strong>: the car is input and in-process; there is no output inventory (once sold, it leaves).</li></ul>',
            'One process\'s output pile is the next process\'s input pile. Always say where your boundary is before you count inventory.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: [
          { type: 'zone', id: 'zs1', x: -6, y: -1.8, w: 6.4, d: 2.8, style: 'blue', label: '{c6_input}' },
          { type: 'pile', id: 'q', unit: 'person', x: -0.3, y: -0.4, dir: [-1, 0], gap: 0.5, cols: 12, n: 9, count: (n) => `${Math.round(n)} {c6_waiting}` },
          { type: 'zone', id: 'zs2', x: 0.6, y: -1.8, w: 2.8, d: 2.8, style: 'glow', label: '{c6_inproc}' },
          { type: 'machine', id: 'tel', look: 'desk', x: 2, y: -0.4, label: '{c6_teller}', crew: 1, crewAt: [0, -0.75], status: 'run' },
          { type: 'person', id: 'served', x: 2, y: 0.25, mat: 'm-yellow' },
          { type: 'flow', id: 'leave', unit: 'person', mat: 'm-green', path: [[3.2, 0.4], [6, 0.4]], gap: 1.6, speed: 0.6 },
          badge('noout', 5.4, -1.2, 1.4, '{c6s_noOutput}', 'amber'),
        ],
        text: {
          label: 'Watch out: services',
          body: [
            'In a bank or a clinic the flow unit is the customer. People in the line are <strong>input inventory</strong>; the person at the desk is <strong>in-process inventory</strong>.',
            'There is normally <strong>no output inventory</strong>: a served customer simply leaves. Waiting customers are the costly "stock" of a service (Chapter 8).',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['Input inventory', 'In-process (pipeline) inventory', 'Output inventory', 'Safety inventory'], answer: 1 },
        objs: plant({ truckAt: 0.55, truckLabel: '?', extra: [badge('q', 8.3, -0.7, 2.4, '?', 'accent', true)] }),
        text: {
          label: 'Task: name the stock',
          body: [
            'Our boundary covers the plant <em>and</em> the road to the customer\'s warehouse. Lamps loaded on the truck are driving down that road.',
            '<strong>What kind of inventory are they?</strong>',
          ],
          choices: ['Input inventory', 'In-process (pipeline) inventory', 'Output inventory', 'Safety inventory'],
        },
      },
      {
        kind: 'solution', dur: 8, loop: true,
        objs: (t) => plant({ truckAt: t, truckLabel: '{c6_pipeline}', extra: [{ type: 'zone', id: 'road', x: 5.8, y: -1.3, w: 4.0, d: 1.2, style: 'glow' }] }),
        text: {
          label: 'Solution',
          body: [
            'Goods being <strong>moved</strong> inside the boundary are in-process inventory of the in-transit kind: <strong>pipeline inventory</strong>.',
            'If the boundary ended at the plant gate, the same lamps would already be outside the process (and would be the customer\'s input inventory once delivered).',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Holding cost
   * ------------------------------------------------------------------ */
  function holdScene(o) {
    return [
      { type: 'pile', id: 'kit', unit: 'box', x: -1.5, y: -0.3, cols: 1, rows: 1, n: 1, label: '{c6s_ivKit}', count: 'C = $3', tone: 'accent' },
      { type: 'machine', id: 'store', look: 'building', x: -5.4, y: -0.8, w: 2.6, d: 2, h: 1.2, label: '{c6_storage}', sub: 'h = 5%/{yr}' },
      { type: 'machine', id: 'bank', look: 'building', x: 4.2, y: -0.8, w: 2.6, d: 2, h: 1.2, label: '{c6_bank}', sub: 'r = 25%/{yr}' },
      { type: 'flow', id: 'c1', unit: 'coin', path: [[-1.9, 0.6], [-4.0, 0.6]], gap: 0.9, speed: 0.6, on: o.flows },
      { type: 'flow', id: 'c2', unit: 'coin', path: [[-1.1, 0.6], [2.8, 0.6]], gap: 0.45, speed: 0.9, on: o.flows },
      { type: 'pile', id: 'p1', unit: 'coin', x: -5.0, y: 1.0, cols: 3, rows: 1, n: o.p1 || 0, per: 0.05, count: o.p1 ? (n) => `$${F(n, 2)}` : null, tone: 'amber' },
      { type: 'pile', id: 'p2', unit: 'coin', x: 3.6, y: 1.0, cols: 5, rows: 3, n: o.p2 || 0, per: 0.05, count: o.p2 ? (n) => `$${F(n, 2)}` : null, tone: 'amber' },
      ...(o.extra || []),
    ];
  }

  PL.lesson('c6-cost', {
    part: 'ch6', order: 20, title: 'Why hold inventory, and what it costs',
    floor: [-9.4, -3.2, 19.4, 5.8],
    steps: [
      {
        kind: 'concept',
        objs: holdScene({ flows: false, extra: [] }),
        text: {
          label: 'Benefits come with costs',
          body: [
            'Firms hold inventory because it buys them something: cheaper batches, smooth production, protection against surprises. But it is never free. Two kinds of cost drive every decision in this chapter:',
            '<ul><li><strong>Fixed order (setup) cost S</strong>: paid once per order or per production run, whatever its size: paperwork, transport, receiving, inspection, cleaning a machine between flavours.</li><li><strong>Holding cost H</strong>: paid per unit per year while the unit sits.</li></ul>',
            'Holding cost has two parts:',
            '<ul><li><strong>Physical holding cost h</strong>: storage space, insurance, spoilage, theft. Written as a fraction of the unit cost C.</li><li><strong>Opportunity cost of capital r</strong>: the money tied up in the unit could earn a return elsewhere (or pay back a loan).</li></ul>',
            'Running case: <strong>Centura Health</strong>, nine hospitals. An IV starter kit costs <strong>C = $3</strong>, physical holding is <strong>5% per year</strong>, cost of capital is <strong>25% per year</strong>.',
          ],
        },
      },
      {
        kind: 'concept', dur: 10, loop: true,
        objs: (t) => plant({
          inN: 24, outN: 18, truckAt: t, truckLabel: '{c6_pipeline}',
          extra: [
            { type: 'pile', id: 'safe', unit: 'part', mat: 'm-green', x: -5.6, y: -0.3, cols: 4, rows: 1, n: 4 },
            badge('bCyc', -5.4, -3.0, 1.8, '{c6_cycle}: {c6s_bigDeliveries}', 'blue'),
            badge('bSafe', -7.8, 1.0, 0.2, '{c6_safety} →', 'green'),
            badge('bSea', 4.6, -3.0, 1.8, '{c6_seasonal}: {c6s_builtAhead}', 'amber'),
          ],
        }),
        text: {
          label: 'Why hold more than the minimum?',
          body: [
            'Real plants hold far more than I<sub>th</sub>. Each extra pile has a reason:',
            '<ul><li><strong>Cycle inventory</strong>: you buy or produce in batches (a full truck, a long production run) because each order or setup has a fixed cost. Half a batch sits around on average.</li><li><strong>Seasonal (anticipation) inventory</strong>: build toys or lawn mowers in the quiet months and sell them at the peak.</li><li><strong>Safety inventory</strong>: a cushion against a late supplier or a demand surge (Chapter 7).</li><li><strong>Pipeline inventory</strong>: goods on the truck between two sites.</li><li><strong>Speculative inventory</strong>: buying ahead of a price rise (commodities).</li></ul>',
          ],
        },
      },
      {
        kind: 'edge', dur: 12, loop: true,
        objs: (t) => {
          const m = t * 12; // month 0..12
          const demand = 100 - 80 * Math.sin(m / 12 * 2 * Math.PI); // quiet first half, peak in autumn
          const stock = 152.8 * (1 - Math.cos(m / 12 * 2 * Math.PI));
          return [
            { type: 'machine', id: 'line', look: 'station', x: -4.5, y: -0.6, label: '{c6s_level}', sub: '100 / {c6_month}', crew: 2, crewAt: [0, -0.9], status: 'run' },
            { type: 'flow', id: 'f', unit: 'box', path: [[-3.6, -0.4], [-1.4, -0.4]], gap: 0.6, speed: 0.6 },
            { type: 'pile', id: 'wh', unit: 'box', mat: 'm-yellow', x: -1, y: -1.4, cols: 5, rows: 3, n: stock, per: 10, max: 60, count: (n) => `${Math.round(n)}`, label: '{c6_seasonal}', tone: 'amber' },
            { type: 'flow', id: 'cust', unit: 'person', path: [[1.8, -0.4], [5.5, -0.4]], gap: 1.6 - demand / 140, speed: 0.8 },
            badge('mon', -1, -3.2, 2.6, `{c6s_m${Math.min(11, Math.floor(m))}} · {c6_demand} ${Math.round(demand)}`, demand > 100 ? 'red' : 'blue', true),
          ];
        },
        text: {
          label: 'Level or chase?',
          body: [
            'Seasonal stock is a choice. The line on the left runs at a steady 100 units per month. While demand is low the yellow pile grows; at the peak, customers take more than the line makes and the pile shrinks.',
            '<strong>Level</strong> production uses inventory instead of capacity changes. <strong>Chase</strong> production changes capacity (hiring, overtime) every month and holds no stock.',
            'Rule of thumb: if changing capacity is expensive, level. If holding stock is expensive, chase. In practice, firms mix both (aggregate planning).',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => holdScene({
          flows: t < 1, p1: 0.15 * t, p2: 0.75 * t,
          extra: [
            badge('yr', -0.6, -2.8, 2.7, `${F(12 * t, 0)} / 12 {c6s_months}`, 'soft', true),
            badge('H', 0.4, 2.9, 0.1, `H = $${F(0.15 * t + 0.75 * t, 2)} / {yr}`, t >= 1 ? 'green' : 'accent', true),
          ],
        }),
        text: {
          label: 'H = (h + r) × C',
          body: [
            'Press play. Over one year the single kit "leaks" coins in two directions:',
            '<span class="f">h × C = 0.05 × $3 = $0.15 to storage</span><span class="f">r × C = 0.25 × $3 = $0.75 to the bank</span>',
            '<span class="f">H = (h + r) × C = 0.30 × $3 = $0.90 per kit per year</span>',
            'So keeping one kit for a year costs <strong>30%</strong> of its price. Note that capital is by far the bigger leak.',
          ],
        },
      },
      {
        kind: 'example',
        objs: [
          { type: 'zone', id: 'room', x: -4.6, y: -2.2, w: 5, d: 3.4, label: '{c6_supplyRoom}' },
          { type: 'pile', id: 'avg', unit: 'box', x: -4, y: -1.6, cols: 5, rows: 3, n: 3000, per: 100, max: 60, label: 'I = 3,000 {c6_kits}', tone: 'blue' },
          { type: 'machine', id: 'tank', look: 'tank', x: 3, y: -0.4, w: 1.2, h: 1.6, fill: 0.75, label: 'H × I', sub: '$2,700 / {yr}', tone: 'amber' },
          badge('mul', 1.2, -0.2, 1.0, '× $0.90', 'amber'),
        ],
        text: {
          label: 'Yearly holding cost = H × I',
          body: [
            'A Centura hospital keeps on average <strong>3,000 kits</strong> in its supply room (we will see why in the next lesson).',
            '<span class="f">Holding cost per year = H × I = $0.90 × 3,000 = $2,700</span>',
            'Two ways to cut it: lower H (negotiate storage or price), or lower the average inventory I. Most of this chapter is about the second.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: [
          { type: 'pile', id: 'old', unit: 'box', x: -3.5, y: -1.2, cols: 4, rows: 3, n: 30, mats: Array.from({ length: 30 }, (_, i) => (i % 3 === 0 ? 'm-red' : 'm-card')) },
          sign('obs', -2.8, -0.6, 2.2, '{c6_scrap}', '{c6s_scrapRed}', 'red'),
          { type: 'machine', id: 'm', look: 'station', x: 2.5, y: -0.6, label: '{c6s_hiddenDefects}', sub: '{c6s_lateFeedback}', crew: 1, crewAt: [0, -0.9], status: 'alert', tone: 'red' },
        ],
        text: {
          label: 'Watch out: costs you do not see on the invoice',
          body: [
            'Besides H, big stocks carry <strong>operational costs</strong>:',
            '<ul><li><strong>Obsolescence</strong>: when the design changes, old stock is scrapped, or the new product is launched late to sell off the old one.</li><li><strong>Hidden problems</strong>: a defect made today is discovered only when the buffer is used up, weeks later.</li><li><strong>Weak teamwork</strong>: stages separated by large buffers stop talking to each other (Chapter 10).</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 0.6, tol: 0.005 },
        objs: holdScene({ flows: false, extra: [badge('q', 0.4, 2.9, 0.1, 'H = ?', 'accent', true)] }).map((o) => (o.id === 'kit' ? Object.assign({}, o, { label: '{c6s_toothpaste}', count: 'C = $3' }) : o.id === 'store' ? Object.assign({}, o, { sub: 'h + r = 20%/{yr}' }) : o.id === 'bank' ? Object.assign({}, o, { sub: '' }) : o)),
        text: {
          label: 'Task: Target and Colgate',
          body: [
            'Book Example 6.11: Target buys Colgate toothpaste at <strong>$3 per tube</strong>. Its total holding cost rate (storage plus capital) is <strong>20% per year</strong>.',
            '<strong>What is the holding cost H per tube per year?</strong>',
          ],
          unit: '$ per tube per year',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => holdScene({ flows: t < 1, p1: 0, p2: 0.6 * t, extra: [badge('q', 0.4, 2.9, 0.1, `H = $${F(0.6 * t, 2)}`, 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">H = (h + r) × C = 0.20 × $3 = $0.60 per tube per year</span>',
            'We will reuse this number for Target\'s best order size in the EOQ lesson.',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Centura supply room
   * ------------------------------------------------------------------ */
  function room(o) {
    const per = o.per || 100;
    return [
      { type: 'machine', id: 'sup', look: 'building', icon: 'chimney', x: -6.4, y: -0.9, w: 2.2, d: 2, h: 1.2, label: '{c6_supplier}' },
      { type: 'path', id: 'road', path: [[-5.2, 2.4], [0.6, 2.4]] },
      { type: 'zone', id: 'room', x: -1.4, y: -2.4, w: 4.4, d: 3.4, label: '{c6_supplyRoom}', style: o.roomStyle },
      { type: 'pile', id: 'stock', unit: 'box', x: -0.8, y: -1.9, cols: 6, rows: 4, n: o.n, per, max: 90, count: o.count || ((n) => `${F(n)} {c6_kits}`), tone: o.tone || 'blue' },
      { type: 'flow', id: 'use', unit: 'box', path: [[1.9, -0.9], [4.3, -0.9]], gap: 0.8, speed: 0.6, on: o.useOn },
      { type: 'machine', id: 'hosp', look: 'building', icon: 'cross', x: 5.6, y: -0.9, w: 2.4, d: 2.2, h: 1.3, label: '{c6_wards}', sub: '600 {c6_kits}/{wk}' },
      ...(o.truckAt != null ? [{ type: 'mover', id: 'truck', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: o.truckAt, label: o.truckLabel, tone: o.truckTone }] : []),
      ...(o.clock ? [badge('clk', 0.6, -3.6, 2.9, o.clock, o.clockTone || 'soft', true)] : []),
      ...(o.extra || []),
    ];
  }
  /* inventory with fixed batch Q, usage R/wk, starting full at week 0 */
  const cyc = (wk, Q, R) => Q - R * ((wk % (Q / R) + Q / R) % (Q / R));
  /* truck: drives during the last `L` weeks before each arrival, then unloads for 0.6 wk */
  function truckAt(wk, Q, R, L) {
    const c = Q / R, ph = ((wk % c) + c) % c;
    if (ph < 0.6) return 1;
    if (ph > c - L) return (ph - (c - L)) / L;
    return 0;
  }

  PL.lesson('c6-cycle', {
    part: 'ch6', order: 30, title: 'Batch ordering creates cycle inventory',
    floor: [-8, -3.2, 15.4, 6.6],
    steps: [
      {
        kind: 'example',
        objs: room({ n: 6000, truckAt: 1, truckLabel: 'Q = 6,000', clock: '{c6_week} 0' }),
        text: {
          label: 'Centura: one hospital\'s supply room',
          body: [
            'Each Centura hospital uses <strong>R = 600 IV starter kits per week</strong> (31,200 per year). The buyer orders <strong>Q = 6,000 kits</strong> at a time, and they arrive in one truck.',
            'On delivery day the shelf jumps to 6,000. Then nurses take 600 kits a week, steadily.',
          ],
          note: { title: 'Flow unit', text: 'One IV starter kit. Each box on the scene stands for 100 kits.' },
        },
      },
      {
        kind: 'sim', dur: 16,
        objs: (t) => {
          const wk = 20 * t;
          return room({ n: cyc(wk, 6000, 600), truckAt: truckAt(wk, 6000, 600, 1), truckLabel: 'Q = 6,000', clock: `{c6_week} ${F(Math.min(19.9, wk), 0)}` });
        },
        text: {
          label: 'Twenty weeks in sixteen seconds',
          body: [
            'Press play. The shelf drains by 600 kits a week. It hits zero after',
            '<span class="f">Q ÷ R = 6,000 ÷ 600 = 10 weeks</span>',
            'and the next truck is timed to arrive exactly then. Full, slowly empty, full again: the stock repeats a cycle every 10 weeks.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10, loop: true,
        objs: (t) => room({
          n: cyc(10 * t, 6000, 600), truckAt: truckAt(10 * t, 6000, 600, 1), truckLabel: 'Q', clock: `{c6_week} ${F(10 * t, 1)}`,
          extra: [
            { type: 'pile', id: 'avg', unit: 'box', mat: 'm-ghost', x: -4.4, y: -1.6, cols: 4, rows: 3, n: 3000, per: 100, label: '{c6s_avgDay}', count: 'Q/2 = 3,000', tone: 'green' },
          ],
        }),
        text: {
          label: 'Cycle inventory: I_cycle = Q / 2',
          body: [
            'The blue pile is real: it swings from 6,000 (delivery day) down to 0 (just before the next truck), at an even pace. The pale pile in front shows what it holds <strong>on an average day</strong>: exactly half.',
            '<span class="f">I<sub>cycle</sub> = Q / 2 = 6,000 / 2 = 3,000 kits</span>',
            'How long does a kit wait? The first kit of a delivery is used at once, the last one after 10 weeks: on average 5. Little\'s law gives the same:',
            '<span class="f">T = I / R = 3,000 / 600 = 5 weeks</span>',
          ],
          note: { title: 'Key point', text: 'Cycle inventory exists only because we order in batches. Halve Q and you halve both the pile and the waiting time.' },
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: (t) => {
          const atm = 1 - frac(t * 2);
          const bus = frac(t * 2);
          return [
            { type: 'machine', id: 'atm', look: 'tank', x: -4, y: -0.6, w: 1.2, h: 1.6, fill: atm, label: '{c6_atm}', sub: '{c6s_fillDrain}' },
            { type: 'flow', id: 'wd', unit: 'coin', path: [[-3.2, 0.2], [-1.4, 0.2]], gap: 0.7, speed: 0.6 },
            { type: 'pile', id: 'stop', unit: 'person', x: 4, y: 0, dir: [-1, 0], gap: 0.5, cols: 10, n: Math.floor(bus * 12), count: (n) => `${Math.round(n)} {pax}` },
            sign('busS', 4.6, -0.8, 2.0, '{c6_bus}', '{c6s_drainFill}'),
            { type: 'mover', id: 'bus', unit: 'truck', path: [[2.6, 1.4], [7.4, 1.4]], at: bus > 0.92 ? (bus - 0.92) / 0.08 : 0 },
          ];
        },
        text: {
          label: 'Other shapes of the same idea',
          body: [
            'Cycle inventory appears whenever something happens in batches, not only when buying:',
            '<ul><li><strong>ATM cash</strong>: refilled all at once, withdrawn bit by bit. Same shape as the supply room.</li><li><strong>A bus stop</strong>: people build up one by one, and the bus takes them all at once. The "stock" grows slowly and drops instantly.</li></ul>',
            'Weekly trash pickup and a training class filled over three months work the same way. In every case the average pile is half the peak.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 1501, tol: 1 },
        objs: room({ n: 3002, truckAt: 1, truckLabel: 'Q = 3,002', clock: 'I_cycle = ?', clockTone: 'accent' }),
        text: {
          label: 'Task: smaller orders',
          body: [
            'The hospital switches to orders of <strong>Q = 3,002 kits</strong> (we will see in the EOQ lesson why this number). Usage stays at 600 per week.',
            '<strong>What is the cycle inventory?</strong>',
          ],
          unit: 'kits',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: (t) => {
          const wk = 10 * t;
          return room({ n: cyc(wk, 3002, 600), truckAt: truckAt(wk, 3002, 600, 1), truckLabel: 'Q = 3,002', clock: `{c6_week} ${F(Math.min(9.9, wk), 0)} · {c6s_avg} 1,501`, clockTone: 'green' });
        },
        text: {
          label: 'Solution',
          body: [
            '<span class="f">I<sub>cycle</sub> = Q / 2 = 3,002 / 2 = 1,501 kits</span>',
            'Now a truck comes about every 3,002 ÷ 600 ≈ <strong>5 weeks</strong>, and a kit waits only 1,501 ÷ 600 ≈ <strong>2.5 weeks</strong>. Smaller batches: smaller pile, faster flow, but twice as many trucks.',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  EOQ
   * ------------------------------------------------------------------ */
  const S0 = 130, R0 = 31200, H0 = 0.9, C0 = 3;
  const ordC = (Q) => S0 * R0 / Q, holdC = (Q) => H0 * Q / 2;
  function eoqScene(Q, extra, o) {
    o = o || {};
    const oc = (o.S || S0) * R0 / Q, hc = holdC(Q);
    return room({
      n: Q, per: 100, count: (n) => `Q = ${F(n)}`, truckAt: 1, truckLabel: `${F(R0 / Q, 1)} {c6_orders}/{yr}`, useOn: true,
      extra: [
        { type: 'machine', id: 'tO', look: 'tank', x: 4.2, y: 3.0, w: 1.1, h: 1.5, fill: Math.min(1, oc / 4100), fillColor: '#e0675a', label: '{c6_orderCost}', sub: `$${F(oc)}`, tone: o.tO },
        { type: 'machine', id: 'tH', look: 'tank', x: 6.7, y: 3.0, w: 1.1, h: 1.5, fill: Math.min(1, hc / 4100), fillColor: '#5a8de0', label: '{c6_holdCost}', sub: `$${F(hc)}`, tone: o.tH },
        badge('tot', 0.6, -3.6, 2.9, o.total || `S·R/Q + H·Q/2 = $${F(oc + hc)}`, o.totTone || 'soft', true),
        ...(extra || []),
      ],
    });
  }

  function target(n, cnt, tl, tone, extra) {
    return room({ n, per: 200, count: () => cnt, tone, truckAt: 1, truckLabel: tl, extra: extra || [] }).map((o) => (o.id === 'hosp' ? Object.assign({}, o, { icon: null, label: '{c6s_targetStores}', sub: '10,000 / {c6_month}' }) : o.id === 'sup' ? Object.assign({}, o, { label: 'Colgate' }) : o.id === 'room' ? Object.assign({}, o, { label: '{c6s_targetDc}' }) : o));
  }

  PL.lesson('c6-eoq', {
    part: 'ch6', order: 40, title: 'EOQ: the cheapest order size (Centura)',
    floor: [-8, -3.2, 16, 7.6],
    steps: [
      {
        kind: 'example',
        objs: eoqScene(6000),
        text: {
          label: 'What does Q = 6,000 cost per year?',
          body: [
            'Centura data per hospital: R = <strong>31,200 kits/yr</strong>, price C = <strong>$3</strong>, holding H = <strong>$0.90</strong>/kit/yr, and every order costs <strong>S = $130</strong> (paperwork, transport, receiving), whatever its size. Lead time is 1 week.',
            '<span class="f">Orders: 31,200 / 6,000 = 5.2 per year → 5.2 × $130 = $676</span><span class="f">Holding: H × Q/2 = 0.90 × 3,000 = $2,700</span><span class="f">Material: C × R = 3 × 31,200 = $93,600</span>',
            'Total: <strong>$96,976</strong> per year. The two tanks show the two costs the buyer can influence with Q.',
          ],
        },
      },
      {
        kind: 'formula', dur: 14, loop: true,
        objs: (t) => {
          const Q = Math.round(1000 + 8000 * (0.5 - 0.5 * Math.cos(t * 2 * Math.PI)));
          return eoqScene(Q);
        },
        text: {
          label: 'TC = S·R/Q + H·Q/2 + C·R',
          body: [
            'Press play: the order size Q swings from 1,000 to 9,000 and back. Watch the two tanks:',
            '<ul><li><strong>Red tank, S × R/Q</strong>: small Q means many trucks per year (badge on the truck) and each costs $130. It empties as Q grows.</li><li><strong>Blue tank, H × Q/2</strong>: the bigger the delivery, the bigger the average pile, and each kit costs $0.90 a year. It fills as Q grows.</li><li><strong>C × R = $93,600</strong> is paid whatever Q is, so it does not affect the choice.</li></ul>',
            'Somewhere in between, the two tanks add up to the smallest total.',
          ],
        },
      },
      {
        kind: 'formula', dur: 6,
        objs: (t) => eoqScene(Math.round(6000 - 2998 * Math.min(1, t * 1.3)), [], { tO: t >= 1 ? 'green' : null, tH: t >= 1 ? 'green' : null, total: t >= 1 ? 'Q* = 3,002 → $2,702' : null, totTone: t >= 1 ? 'green' : null }),
        text: {
          label: 'Q* = √(2SR / H)',
          body: [
            'The total is lowest exactly where the <strong>two tanks are equal</strong>: S·R/Q = H·Q/2. Solving for Q gives the economic order quantity:',
            '<span class="f">Q* = √(2 × 130 × 31,200 / 0.90) = 3,002 kits</span>',
            'Both tanks then hold about $1,351, together <span class="f">√(2SRH) = $2,702 per year</span> Total cost drops from $96,976 to <strong>$96,302</strong>. The average shelf drops to 1,501 kits and a kit waits 2.5 weeks instead of 5.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: eoqScene(3500, [badge('diff', 5.4, 4.2, 0.1, '+$31.86', 'green')], { total: 'Q = 3,500 → $2,734' }),
        text: {
          label: 'Watch out: the bottom is flat',
          body: [
            'Rounding Q up to a convenient <strong>3,500</strong> (16.6% above the EOQ) raises ordering + holding cost by only <strong>$31.86</strong>: +1.18% of those costs, +0.03% of the total.',
            'So do not chase the exact EOQ: a full pallet or truck near it is fine. What matters is not being far off, like 6,000 (which costs $674 a year more).',
            'Book slip: the text says the buyer orders "every five weeks (= 31,200/6,000)". 31,200/6,000 = 5.2 is orders <em>per year</em>; Q = 6,000 means an order every 10 weeks. It is Q* = 3,002 that means about every 5 weeks.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 6325, tol: 5 },
        objs: () => target(6325, 'Q* = ?', 'S = $100', 'accent'),
        text: {
          label: 'Task: Target buys toothpaste',
          body: [
            'Example 6.11 data: Target sells <strong>10,000 tubes per month</strong> (120,000 per year). Each order costs <strong>S = $100</strong>. You found <strong>H = $0.60</strong> per tube per year in the holding-cost lesson.',
            '<strong>What is the economic order quantity?</strong> (round to whole tubes)',
          ],
          unit: 'tubes',
        },
      },
      {
        kind: 'solution',
        objs: () => target(6325, 'Q* ≈ 6,325', '19 {c6_orders}/{yr}', 'green', [badge('eq', 3.7, 4.0, 0.1, 'S·R/Q = H·Q/2 ≈ $1,897', 'green')]),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">Q* = √(2 × 100 × 120,000 / 0.60) = √40,000,000 ≈ 6,325 tubes</span>',
            'About 120,000 / 6,325 ≈ 19 orders a year, and each yearly cost is about $1,897. (This baseline is our calculation from the book\'s data; the book poses the case without solving it.)',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Shrinking cycle inventory: cheaper orders, central buying
   * ------------------------------------------------------------------ */
  const HX = [-6.4, -3, 0.4, -6.4, -3, 0.4, -6.4, -3, 0.4];
  const HY = [-2.6, -2.6, -2.6, 0.4, 0.4, 0.4, 3.4, 3.4, 3.4];
  function nine(o) {
    const out = [];
    for (let i = 0; i < 9; i++) {
      out.push({ type: 'machine', id: 'h' + i, look: 'building', icon: 'cross', x: HX[i], y: HY[i], w: 1.5, d: 1.2, h: 0.8 });
      out.push({ type: 'pile', id: 'hp' + i, unit: 'box', x: HX[i] + 1.2, y: HY[i] - 0.5, cols: 2, rows: 2, n: o.each, per: 250, max: 12 });
      if (o.trucks != null) out.push({ type: 'mover', id: 'ht' + i, unit: 'box', mat: 'm-blue', path: [[HX[i] - 1.6, HY[i] + 0.9], [HX[i] + 0.9, HY[i] + 0.9]], at: frac(o.trucks + i * 0.37) });
    }
    if (o.central != null) {
      out.push({ type: 'mover', id: 'ct1', unit: 'truck', path: [[3.6, -1.1], [-7.6, -1.1]], at: o.central });
      out.push({ type: 'mover', id: 'ct2', unit: 'truck', path: [[3.6, 1.9], [-7.6, 1.9]], at: frac(o.central + 0.5) });
    }
    return out.concat(o.extra || []);
  }

  PL.lesson('c6-setup', {
    part: 'ch6', order: 50, title: 'Cut the order cost to shrink the batch',
    floor: [-8, -3.2, 16, 7.6],
    steps: [
      {
        kind: 'concept',
        objs: () => room({ n: 3002, truckAt: 1, truckLabel: 'S = $130', clock: '{c6s_goal}: I_cycle 1,501 → 750', clockTone: 'accent' }),
        text: {
          label: 'Goal: halve the cycle inventory',
          body: [
            'Book Example 6.6. Centura wants to cut a hospital\'s cycle inventory from 1,501 to about 750 kits, so that kits wait 1.25 weeks instead of 2.5. That means orders of Q = 1,501 instead of 3,002.',
            'Two ways to get there: just order smaller batches, or change the economics so that the smaller batch becomes the <em>cheapest</em> one.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => eoqScene(1501, [], { tO: 'red', total: 'Q 1,501 at S $130 → $3,377 (+$675)', totTone: 'red' }),
        text: {
          label: 'Wrong way: just order less',
          body: [
            'Keep S = $130 and order 1,501 kits. The blue tank halves, but you now need 31,200 ÷ 1,501 ≈ 21 trucks a year and the red tank doubles:',
            '<span class="f">Ordering: 130 × 31,200 / 1,501 = $2,702</span><span class="f">Holding: 0.90 × 1,501 / 2 = $675</span>',
            'Total <strong>$3,377</strong> instead of $2,702. Smaller stock, but more expensive overall: the tanks are unbalanced.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8,
        objs: (t) => {
          const k = Math.min(1, t * 1.2);
          const S = 130 - 97.5 * k;
          const Q = Math.sqrt(2 * S * 31200 / 0.9);
          return room({
            n: Q, truckAt: 1, truckLabel: `S = $${F(S, 2)}`, clock: `Q* = √(2·S·R/H) = ${F(Q)}`, clockTone: k >= 1 ? 'green' : 'soft',
            extra: [
              { type: 'pile', id: 'sc', unit: 'coin', x: -3.8, y: -1.9, cols: 4, rows: 1, n: S, per: 8.125, label: 'S', count: `$${F(S, 0)}`, tone: 'amber' },
            ],
          });
        },
        text: {
          label: 'Q* grows with √S',
          body: [
            'Right way: lower the cost of one order. Press play. The coin pile is S, the cost of one order. It shrinks from four stacks ($130) to one ($32.50), while the best batch on the shelf (Q*) only halves, from 3,002 to 1,501.',
            'Because <span class="f">Q* = √(2SR / H)</span> Q* changes with the <em>square root</em> of S: <strong>to halve Q*, S must drop to a quarter</strong>.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => eoqScene(1501, [], { S: 32.5, tO: 'green', tH: 'green', total: 'S $32.50 → Q* 1,501 → $1,351', totTone: 'green' }),
        text: {
          label: 'How low must S go?',
          body: [
            'Turn the EOQ formula around and solve for S:',
            '<span class="f">S = Q²·H / (2R) = 1,501² × 0.90 / (2 × 31,200) ≈ $32.50</span>',
            'At S = $32.50 the two tanks balance again at about $675 each. Ordering + holding falls to <strong>$1,351</strong> a year, half of today\'s $2,702, and the shelf holds half as much.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => room({ n: 1501, truckAt: 1, truckLabel: 'EDI · {c6s_sharedTruck}', clock: 'S: $130 → $32.50', clockTone: 'green', extra: [{ type: 'machine', id: 'pc', look: 'desk', x: -3.2, y: -1.6, label: '{c6s_electronic}', crew: 1, crewAt: [0, -0.75], status: 'run' }] }),
        text: {
          label: 'Where does a 75% cut in S come from?',
          body: [
            '<ul><li><strong>Information technology</strong>: electronic orders (EDI, internet) instead of paperwork, phone calls and manual matching of invoices.</li><li><strong>Transport</strong>: cheaper carriers, or one truck shared by several products or sites.</li><li><strong>Setup reduction</strong> in production: quick changeovers make small production runs cheap (lean, Chapter 10).</li></ul>',
            'Watch out: halving S alone only cuts Q* by about 29% (√0.5 ≈ 0.71). Expect big batch reductions only from big cuts in S.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 14.44, tol: 0.06 },
        objs: () => room({ n: 1001, truckAt: 1, truckLabel: 'S = ?', clock: 'Q*: 3,002 → 1,001', clockTone: 'accent' }),
        text: {
          label: 'Task: a third of the batch',
          body: [
            'Centura now wants the EOQ to be one third of today\'s: about <strong>1,001 kits</strong> instead of 3,002. R = 31,200 kits/yr and H = $0.90 do not change; today S = $130.',
            '<strong>What must the cost per order S become?</strong> (dollars, two decimals)',
          ],
          unit: '$ per order',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => {
          const S = 130 - (130 - 14.44) * Math.min(1, t * 1.2);
          return room({ n: Math.sqrt(2 * S * 31200 / 0.9), truckAt: 1, truckLabel: `S = $${F(S, 2)}`, clock: '130 ÷ 3² = $14.44', clockTone: 'green', extra: [{ type: 'pile', id: 'sc', unit: 'coin', x: -3.8, y: -1.9, cols: 9, rows: 1, n: S, per: 14.44, label: 'S', count: `$${F(S, 2)}`, tone: 'amber' }] });
        },
        text: {
          label: 'Solution',
          body: [
            'Q* ∝ √S, so dividing Q* by 3 needs S divided by 3² = 9:',
            '<span class="f">S = 130 / 9 ≈ $14.44</span>',
            'Check: Q* = √(2 × 14.44 × 31,200 / 0.90) ≈ 1,001 kits. Nine coins shrink to one.',
          ],
        },
      },
    ],
  });

  PL.lesson('c6-central', {
    part: 'ch6', order: 55, title: 'Central ordering and the square-root law',
    floor: [-8.2, -3.8, 16.4, 8.6],
    steps: [
      {
        kind: 'concept', dur: 8,
        objs: (t) => {
          const R = 600 * (1 + Math.min(1, t * 1.2));
          const Q = Math.sqrt(2 * 130 * R * 52 / 0.9);
          return room({ n: Q, truckAt: 1, truckLabel: `Q* = ${F(Q)}`, clock: `R ${F(R)}/{wk} → I_cycle ${F(Q / 2)}`, extra: [{ type: 'flow', id: 'use2', unit: 'box', path: [[1.9, -0.3], [4.3, -0.3]], gap: 0.8, speed: 0.6, on: t > 0.2 }] }).map((o) => (o.id === 'hosp' ? Object.assign({}, o, { sub: `${F(R)} {c6_kits}/{wk}` }) : o));
        },
        text: {
          label: 'Bigger flows need relatively less stock',
          body: [
            'Q* = √(2SR/H) grows with the <strong>square root of demand</strong>. Press play: demand doubles from 600 to 1,200 kits a week, but the EOQ and the cycle inventory rise by only √2 ≈ 1.41: from 1,501 to <strong>2,123</strong> kits, <strong>+41%</strong>.',
            'Four times the sales need only twice the cycle inventory. This economy of scale is the reason to <em>combine</em> the orders of several sites.',
          ],
        },
      },
      {
        kind: 'example', dur: 8, loop: true,
        objs: (t) => nine({
          each: 1501, trucks: t,
          extra: [
            badge('sum', 4.4, -3.2, 2.6, '9 × 1,501 = 13,509 {c6_kits}', 'blue', true),
            badge('cost', 5.8, 3.4, 0.4, '9 × $2,702 = $24,318 / {yr}', 'red'),
          ],
        }),
        text: {
          label: 'Nine hospitals, nine buyers',
          body: [
            'Example 6.7. Each of Centura\'s 9 hospitals (R = 31,200 kits/yr each, S = $130, H = $0.90) buys on its own: each orders its EOQ of 3,002, keeps 1,501 kits on average and spends $2,702 a year on ordering + holding.',
            '<span class="f">Total cycle inventory = 9 × 1,501 = 13,509 kits</span><span class="f">Total cost = 9 × $2,702 = $24,318 per year</span>',
          ],
        },
      },
      {
        kind: 'formula', dur: 8, loop: true,
        objs: (t) => nine({
          each: 500, central: t,
          extra: [
            { type: 'machine', id: 'buyer', look: 'desk', x: 5.6, y: 0.4, label: '{c6_buyer}', sub: 'R = 9 × 31,200 = 280,800', crew: 1, crewAt: [0, -0.75], status: 'run', tone: 'green' },
            badge('sum', 4.4, -3.2, 2.6, '13,509 ÷ √9 = 4,503 {c6_kits}', 'green', true),
            badge('cost', 5.8, 3.4, 0.4, '$24,318 ÷ 3 = $8,106 / {yr}', 'green'),
          ],
        }),
        text: {
          label: 'Centralize: divide by √n',
          body: [
            'One central buyer orders for all nine hospitals: R = 280,800 kits/yr. One big truck splits its load among the hospitals.',
            '<span class="f">Q* = √(2 × 130 × 280,800 / 0.90) = 9,006 → I<sub>cycle</sub> = 4,503</span><span class="f">Cost = √(2 × 130 × 280,800 × 0.90) = $8,106 per year (−67%)</span>',
            'Each hospital\'s pile shrinks to a third: 13,509 ÷ 4,503 = 3 and $24,318 ÷ $8,106 = 3. With n identical sites, central ordering cuts cycle stock and cost by <strong>√n</strong>.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: nine({
          each: 500,
          extra: [
            { type: 'machine', id: 'buyer', look: 'desk', x: 5.6, y: 0.4, label: '{c6_buyer}', sub: '≈ 31 {c6_orders}/{yr}', crew: 1, crewAt: [0, -0.75], status: 'run', tone: 'green' },
            badge('sum', 4.4, -3.2, 2.6, '{c6s_before}: ≈ 10 {c6_orders}/{yr} {c6s_each}', 'blue', true),
          ],
        }),
        text: {
          label: 'Watch out: what centralizing really means',
          body: [
            '<ul><li>The central buyer orders bigger <em>and</em> more often: 280,800 ÷ 9,006 ≈ <strong>31 orders a year</strong> (the book says "about 30"), against about 10 per hospital before. Each hospital gets kits more often.</li><li><strong>No central warehouse is needed.</strong> Only the buying is centralized: pool the demand data, place one order, split the delivery. This needs IT and coordination.</li><li>The √n saving assumes identical sites with the same S. If combining orders raises the cost per order (more paperwork, longer routes), part of the gain is lost.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 3002, tol: 2 },
        objs: nine({ each: 1501, extra: [badge('sum', 4.4, -3.2, 2.6, '4 {c6_hosp} → I_cycle = ?', 'accent', true)] }).map((o) => (/^h[p]?[4-8]$/.test(o.id) ? Object.assign({}, o, { dim: true }) : o)),
        text: {
          label: 'Task: only four hospitals',
          body: [
            'Suppose only <strong>4</strong> of the hospitals join central buying (same S = $130, H = $0.90, each uses 31,200 kits a year). Alone, each holds 1,501 kits of cycle inventory.',
            '<strong>What is the total cycle inventory of the 4 when one buyer orders for them?</strong>',
          ],
          unit: 'kits',
        },
      },
      {
        kind: 'solution',
        objs: nine({ each: 750, extra: [badge('sum', 4.4, -3.2, 2.6, '6,004 ÷ √4 = 3,002', 'green', true)] }).map((o) => (/^h[p]?[4-8]$/.test(o.id) ? Object.assign({}, o, { dim: true }) : o)),
        text: {
          label: 'Solution',
          body: [
            'Separately: 4 × 1,501 = 6,004 kits. Central: R = 4 × 31,200 = 124,800, so',
            '<span class="f">Q* = √(2 × 130 × 124,800 / 0.90) = 6,004 → I<sub>cycle</sub> = 3,002</span>',
            'The square-root rule gives it in one step: 6,004 ÷ √4 = <strong>3,002 kits</strong>, half of before.',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Lead time and reorder point
   * ------------------------------------------------------------------ */
  PL.lesson('c6-rop', {
    part: 'ch6', order: 60, title: 'Lead time, reorder point, pipeline stock',
    floor: [-8, -3.2, 15.4, 6.6],
    steps: [
      {
        kind: 'concept',
        objs: room({ n: 600, truckAt: 0, truckLabel: '{c6s_arrival}: 1 {wk}', tone: 'amber', clock: '{c6s_orderNow} · {c6s_arrival}: 1 {wk}' }),
        text: {
          label: 'Orders do not arrive instantly',
          body: [
            'So far the truck appeared the moment the shelf was empty. In reality, after you place an order the supplier needs time to pick, load and drive: the <strong>lead time L</strong>. For Centura, L = <strong>1 week</strong>.',
            'So you must order <em>before</em> the shelf is empty, while there is still enough stock to last until the truck arrives.',
          ],
        },
      },
      {
        kind: 'sim', dur: 15,
        objs: (t) => {
          const wk = 10 * t;
          const n = cyc(wk, 3002, 600);
          const moving = n <= 600 + 1;
          return room({
            n, truckAt: truckAt(wk, 3002, 600, 3002 / 600 - (3002 - 600) / 600), truckLabel: moving ? '{c6s_road}' : null,
            tone: n <= 600 ? 'amber' : 'blue', clock: `{c6_week} ${F(Math.min(9.9, wk), 1)}${moving && n > 1 ? ' · {c6s_ordered}' : ''}`, clockTone: moving ? 'amber' : 'soft',
            extra: [sign('ropS', -2.4, -0.4, 1.4, '{c6s_reorderAt}: 600', null, 'amber')],
          });
        },
        text: {
          label: 'Reorder point in action',
          body: [
            'The buyer orders the EOQ, 3,002 kits. Press play: each time the shelf drops to <strong>600 kits</strong> (amber), an order goes out and the truck sets off. One week later it arrives just as the last kit is used.',
            'This is <strong>continuous review</strong>: someone (or the computer) watches the stock all the time and orders the moment it hits the reorder point.',
          ],
        },
      },
      {
        kind: 'formula', dur: 8, loop: true,
        objs: (t) => room({
          n: 600 * (1 - t), truckAt: t, truckLabel: `{c6s_day} ${Math.min(7, Math.floor(t * 7) + 1)}/7`, tone: 'amber', clock: `{c6s_used}: ${F(600 * t)} · {c6s_inTruck}: 3,002`,
          extra: [badge('L', -2.3, 0.4, 1.6, 'L = 1 {wk}', 'accent'), badge('Rb', 3.4, 0.1, 1.2, 'R = 600/{wk}', 'blue'), badge('rop', 0.3, -2.7, 2.2, 'ROP = L × R = 600', 'amber')],
        }),
        text: {
          label: 'ROP = L × R',
          body: [
            'Watch one lead time. The truck is on the road for <strong>L = 1 week</strong>. During that week the wards keep taking kits at <strong>R = 600 per week</strong>. So the shelf must hold exactly what is used while the truck drives:',
            '<span class="f">ROP = L × R = 1 × 600 = 600 kits</span>',
            'Pipeline view: on average there is always <strong>R × L = 600 kits</strong> worth of demand covered by stock on the road or on order. Longer lead time → bigger reorder point and more pipeline stock.',
          ],
          note: { title: 'Here', text: 'L (1 week) is shorter than the cycle Q/R (5 weeks), so when you order, nothing else is on order: ROP = stock on the shelf.' },
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: (t) => [
          ...room({ n: 598 * (1 - 0.2 * t), clock: 'ROP 3,600 = 598 {c6_onHand} + 3,002 {c6_onOrder}', clockTone: 'amber', tone: 'amber' }),
          { type: 'mover', id: 'tA', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: 0.83 + 0.17 * t, label: '3,002 {c6_onOrder}' },
          { type: 'mover', id: 'tB', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: 0.0 + 0.03 * t, label: '{c6s_newOrder}' },
        ],
        text: {
          label: 'Watch out: lead time longer than the cycle',
          body: [
            'Example 6.9: the supplier is far away, <strong>L = 6 weeks</strong>. Then <span class="f">ROP = 6 × 600 = 3,600 kits</span> But the shelf never holds 3,600: right after a delivery it holds about 3,002 at most!',
            'Because one cycle (3,002 ÷ 600 ≈ 5 weeks) is shorter than L, <strong>a previous order is still on the road</strong> every time you order. So do not compare the ROP with the shelf; compare it with the <strong>inventory position</strong>:',
            '<span class="f">position = on hand + on order = 598 + 3,002 = 3,600 → order now</span>',
            'In the book\'s figure, this order goes out at about week 0.997, the earlier truck lands at week 5, and the position peaks at about 6,004.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 1798, tol: 1 },
        objs: () => [
          ...room({ n: 1798, count: () => '? {c6_onHand}', clock: 'L = 8 {wk} · R = 600/{wk} · Q = 3,002', clockTone: 'accent', tone: 'amber' }),
          { type: 'mover', id: 'tA', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: 0.625, label: '3,002 {c6_onOrder}' },
        ],
        text: {
          label: 'Task: an even longer lead time',
          body: [
            'The lead time grows to <strong>L = 8 weeks</strong>. Usage is 600 kits a week, Q = 3,002. When it is time to reorder, exactly one earlier order of 3,002 is still on its way.',
            '<strong>How many kits are on the shelf at the moment you reorder?</strong>',
          ],
          unit: 'kits',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: (t) => [
          ...room({ n: 1798 * (1 - 0.15 * t), count: () => '1,798 {c6_onHand}', clock: 'ROP 4,800 = 1,798 + 3,002', clockTone: 'green', tone: 'amber' }),
          { type: 'mover', id: 'tA', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: 0.625 + 0.05 * t, label: '3,002 {c6_onOrder}' },
          { type: 'mover', id: 'tB', unit: 'truck', path: [[-4.9, 2.4], [-0.6, 2.4]], at: 0.03 * t, label: '{c6s_newOrder}' },
        ],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">ROP = L × R = 8 × 600 = 4,800 kits (inventory position)</span>',
            '<span class="f">on hand = 4,800 − 3,002 on order = 1,798 kits</span>',
            'The earlier truck left about 5 weeks ago, so it is 5/8 of the way here. Pipeline stock on average: R × L = 4,800 kits.',
          ],
          note: { title: 'Edge case', text: 'Here R and L are known exactly. When demand is uncertain, a safety stock is added to the ROP (Chapter 7).' },
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Periodic ordering, discounts, levers
   * ------------------------------------------------------------------ */
  PL.lesson('c6-periodic', {
    part: 'ch6', order: 70, title: 'Periodic ordering: order up to a level',
    floor: [-8, -3.2, 15.4, 6.6],
    steps: [
      {
        kind: 'concept', dur: 15,
        objs: (t) => {
          const wk = 6 * t; // week 0..6, review at 0,2,4 ; arrival at 1,3,5
          const ph = ((wk - 1) % 2 + 2) % 2; // weeks since last arrival
          const n = wk < 1 ? 600 * (1 - wk) : 1200 - 600 * ph;
          const rph = wk % 2;
          const tAt = rph < 1 ? rph : (rph < 1.25 ? 1 : 0);
          return room({
            n, truckAt: tAt, truckLabel: '1,200', clock: `{c6_week} ${F(Math.min(5.9, wk), 1)}${rph < 0.25 ? ' · {c6_review} · {c6s_toLevel}: 1,800' : ''}`, clockTone: rph < 0.25 ? 'amber' : 'soft',
            extra: [{ type: 'machine', id: 'clerk', look: 'desk', x: -3.4, y: -0.3, label: '{c6_review}', sub: '{c6s_every} 2 {wk}', crew: 1, crewAt: [0, -0.75], status: rph < 0.25 ? 'alert' : 'idle' }],
          });
        },
        text: {
          label: 'Periodic review: order on a fixed rhythm',
          body: [
            'Often nobody watches the shelf all the time, or the supplier delivers only on a fixed day. Then use a <strong>periodic review (order-up-to) policy</strong>: every review period T<sub>r</sub>, count the stock and order enough to bring the position up to a fixed level, the <strong>order-up-to level (OUL)</strong>.',
            'Centura variant: review every 14 days (T<sub>r</sub> = 2 weeks), lead time L = 1 week, R = 600 per week. Press play: every second week the clerk orders 1,200, which arrive a week later.',
          ],
        },
      },
      {
        kind: 'formula',
        objs: () => room({
          n: 0, clock: 'OUL = R × (T_r + L) = 600 × 3 = 1,800', clockTone: 'accent', count: () => '',
          extra: [
            { type: 'pile', id: 'wk1', unit: 'box', mat: 'm-blue', x: -1.2, y: -1.5, cols: 3, rows: 2, n: 12, label: 'T_r', count: '600', tone: 'blue' },
            { type: 'pile', id: 'wk2', unit: 'box', mat: 'm-blue', x: 0.6, y: -1.5, cols: 3, rows: 2, n: 12, label: 'T_r', count: '600', tone: 'blue' },
            { type: 'pile', id: 'wk3', unit: 'box', mat: 'm-yellow', x: 2.4, y: -1.5, cols: 3, rows: 2, n: 12, label: 'L', count: '600', tone: 'amber' },
            sign('note', 5.2, 2.6, 0.4, 'Q = R × T_r = 1,200', 'I_cycle 600 · {c6_pipeline} 600'),
          ],
        }).filter((o) => o.id !== 'stock'),
        text: {
          label: 'OUL = R × (T_r + L)',
          body: [
            'Why 1,800? An order placed today must last until the <em>next</em> order arrives. The next order is placed in T<sub>r</sub> = 2 weeks and needs L = 1 more week to arrive: <strong>3 weeks of usage</strong>. Each small pile on the scene is one week of usage, 600 kits (two blue weeks of review period, one amber week of lead time):',
            '<span class="f">OUL = R × (T<sub>r</sub> + L) = 600 × (2 + 1) = 1,800 kits</span>',
            'With zero lead time it would be 1,200. The average order is <strong>Q = R × T<sub>r</sub> = 1,200</strong>, so cycle inventory is <strong>600</strong>, and pipeline stock is R × L = <strong>600</strong>.',
          ],
          note: { title: 'Key point', text: 'Under periodic review the batch size, and so the cycle inventory, is set by the review period, not by the EOQ.' },
        },
      },
      {
        kind: 'example', dur: 12, loop: true,
        objs: (t) => {
          const wk = 4 * t;
          const ph = ((wk - 1) % 2 + 2) % 2;
          const n = 1200 - 600 * ph;
          const rph = wk % 2;
          return room({
            n, truckAt: rph < 1 ? rph : 0, truckLabel: '1,200', clock: `{c6_onHand} ${F(n)} · {c6s_avg} 600 · {c6_pipeline} 600`, clockTone: 'blue',
            extra: [{ type: 'machine', id: 'clerk', look: 'desk', x: -3.4, y: -0.3, label: '{c6_review}', sub: '{c6s_every} 2 {wk}', crew: 1, crewAt: [0, -0.75], status: rph < 0.25 ? 'alert' : 'idle' }],
          });
        },
        text: {
          label: 'What sits where',
          body: [
            'Follow the Centura numbers for one full rhythm:',
            '<ul><li>Each order is <strong>Q = R × T<sub>r</sub> = 600 × 2 = 1,200</strong> kits (two weeks of use).</li><li>The shelf swings from 1,200 (delivery) to 0: <strong>cycle inventory = 600</strong>.</li><li>One week of demand is always "on the road" or on order: <strong>pipeline = R × L = 600</strong>.</li></ul>',
            'Position right after an order = what is on the shelf + what is on order = 1,800 = OUL.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => room({ n: 1200, truckAt: 1, truckLabel: '26 {c6_orders}/{yr}', clock: '$3,380 + $540 = $3,920 {c6s_vs} EOQ $2,702', clockTone: 'red' }),
        text: {
          label: 'Watch out: the rhythm sets the batch, not the EOQ',
          body: [
            'Under periodic review, cycle inventory is decided by the <strong>review period</strong>, not by the EOQ formula. Ordering every 2 weeks means 26 orders a year of 1,200 kits.',
            'Our check with Centura\'s S = $130 and H = $0.90: ordering 26 × $130 = $3,380, holding 0.90 × 600 = $540, total <strong>$3,920</strong> against $2,702 at the EOQ (about every 5 weeks). A convenient rhythm can be expensive when each order is costly.',
            'When is periodic review the right tool? When S is unknown or small, when nobody can watch stock all the time, or when practice fixes the day (for example, every other Monday).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 3000, tol: 1 },
        objs: room({ n: 3000, clock: 'T_r = 4 {wk}, L = 1 {wk} → OUL = ?', clockTone: 'accent', count: () => '?' }),
        text: {
          label: 'Task: monthly review',
          body: [
            'The hospital moves to reviewing stock once every <strong>4 weeks</strong>. Lead time stays 1 week, usage 600 kits a week.',
            '<strong>What is the order-up-to level?</strong>',
          ],
          unit: 'kits',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => room({ n: 3000 * Math.min(1, t * 1.3), clock: '600 × (4 + 1) = 3,000', clockTone: 'green', count: (n) => F(n) }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">OUL = R × (T<sub>r</sub> + L) = 600 × (4 + 1) = 3,000 kits</span>',
            'Average order 2,400, cycle inventory 1,200: twice as much as with a 2-week review. Longer review periods mean bigger piles.',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Price discounts (Appendix 6.2)
   * ------------------------------------------------------------------ */
  function tierScene(o) {
    return [
      { type: 'pile', id: 'a', unit: 'box', x: -5.4, y: -3.0, cols: 5, rows: 3, n: 15, label: '< 5,000', count: '$3.00', tone: o.hi === 0 ? 'green' : 'soft' },
      { type: 'pile', id: 'b', unit: 'box', x: -1.4, y: -3.0, cols: 5, rows: 3, n: 25, label: '5,000 – 10,000', count: '$2.96', tone: o.hi === 1 ? 'green' : 'soft' },
      { type: 'pile', id: 'c', unit: 'box', x: 2.6, y: -3.0, cols: 5, rows: 3, n: 50, label: '≥ 10,000', count: '$2.92', tone: o.hi === 2 ? 'green' : 'soft' },
      ...(o.extra || []),
    ];
  }
  const tierTC = (Q, C) => 130 * 31200 / Q + 0.3 * C * Q / 2 + C * 31200;

  PL.lesson('c6-discount', {
    part: 'ch6', order: 80, title: 'Quantity discounts and forward buying',
    floor: [-7.4, -3.8, 14.8, 8.2],
    steps: [
      {
        kind: 'concept',
        objs: () => tierScene({ extra: [badge('all', -0.8, 0.4, 0.1, '{c6s_allUnits}: 5,500 × $2.96', 'blue'), badge('inc', -0.8, 2.8, 0.1, '{c6s_incremental}: 5,000 × $3.00 + 500 × $2.96', 'amber')] }),
        text: {
          label: 'Bigger orders, lower price',
          body: [
            'Suppliers often reward big orders with a lower price. Two kinds:',
            '<ul><li><strong>All-unit discount</strong>: once Q crosses a break, the lower price applies to <em>every</em> unit of the order.</li><li><strong>Incremental discount</strong>: the lower price applies only to the units <em>above</em> the break.</li></ul>',
            'Book example for 5,500 kits: all-unit, all 5,500 cost $2.96; incremental, the first 5,000 cost $3.00 and only 500 cost $2.96.',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => tierScene({ hi: 1, extra: [badge('ca', -4.6, 0.6, 0.1, 'Q 3,002 → $96,302', 'soft'), badge('cb', -0.6, 1.8, 0.1, 'Q 5,000 → ≈ $95,383', 'green'), badge('cc', 3.4, 0.6, 0.1, 'Q 10,000 → ≈ $95,890', 'soft')] }),
        text: {
          label: 'Centura\'s price list (Example 6.10)',
          body: [
            'All-unit schedule: below 5,000 kits $3.00; 5,000 to 10,000 $2.96; above 10,000 $2.92. Should the buyer still order the EOQ of 3,002?',
            'Method: for each price tier take the cheapest allowed Q (the EOQ at that price, or the tier\'s smallest quantity if the EOQ falls below it) and compare the <strong>total</strong> cost, material included.',
            'The book leaves the answer open. Our check (H = 30% of the price, S = $130): the $2.96 and $2.92 EOQs (3,022 and 3,043) fall below their tiers, so we test 5,000 and 10,000. <strong>Ordering 5,000 wins, saving about $919 a year.</strong>',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: (t) => {
          const k = Math.min(2, Math.floor(t * 3));
          const Q = [3002, 5000, 10000][k], C = [3, 2.96, 2.92][k];
          const oc = 130 * 31200 / Q, hc = 0.3 * C * Q / 2, mc = C * 31200;
          return tierScene({
            hi: k,
            extra: [
              { type: 'machine', id: 'tO', look: 'tank', x: -4.6, y: 2.6, w: 1, h: 1.0, fill: oc / 1500, fillColor: '#e0675a', label: 'S·R/Q', sub: `$${F(oc)}` },
              { type: 'machine', id: 'tH', look: 'tank', x: -0.9, y: 2.6, w: 1, h: 1.0, fill: hc / 4500, fillColor: '#5a8de0', label: 'H·Q/2', sub: `$${F(hc)}` },
              { type: 'machine', id: 'tM', look: 'tank', x: 2.8, y: 2.6, w: 1, h: 1.0, fill: (mc - 90000) / 4000, label: 'C·R', sub: `$${F(mc)}` },
              badge('tot', 3.6, 3.9, 0.1, `Q ${F(Q)} → TC $${F(tierTC(Q, C))}`, k === 1 ? 'green' : 'soft', true),
            ],
          });
        },
        text: {
          label: 'TC = S·R/Q + H·Q/2 + C·R, now C moves too',
          body: [
            'Play: the buyer tries Q = 3,002, then 5,000, then 10,000. With a discount the <strong>material tank C·R</strong> is no longer fixed: it drops as the price drops. And H = 30% × C drops a little too.',
            '<span class="f">5,000 at $2.96: 811 + 2,220 + 92,352 ≈ $95,383</span><span class="f">10,000 at $2.92: 406 + 4,380 + 91,104 ≈ $95,890</span>',
            'Going from 5,000 to 10,000 saves $1,248 of material but adds $2,160 of holding: not worth it.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: (t) => [
          { type: 'zone', id: 'zA', x: -6.4, y: -2.2, w: 5.4, d: 3.4, style: 'red', label: '{c6_promo}' },
          { type: 'pile', id: 'pa', unit: 'box', mat: 'm-white', x: -5.8, y: -1.6, cols: 5, rows: 3, n: t < 0.15 ? 90 : 90 * (1 - (t - 0.15) / 0.85), max: 90, count: (n) => `${Math.round(n / 15 * 10) / 10} {c6s_months}`, tone: 'red' },
          { type: 'zone', id: 'zB', x: 0.6, y: -2.2, w: 5.4, d: 3.4, style: 'green', label: '{c6_everyday}' },
          { type: 'pile', id: 'pb', unit: 'box', mat: 'm-white', x: 1.2, y: -1.6, cols: 5, rows: 3, n: 15 * (1 - frac(t * 6)), max: 90, count: '≤ 1 {c6_month}', tone: 'green' },
          { type: 'flow', id: 'fa', unit: 'person', path: [[-3.6, 1.6], [-1.4, 1.6]], gap: 1.2, speed: 0.6 },
          { type: 'flow', id: 'fb', unit: 'person', path: [[3.4, 1.6], [5.8, 1.6]], gap: 1.2, speed: 0.6 },
        ],
        text: {
          label: 'Watch out: forward buying',
          body: [
            'Example 6.11 again: Colgate offers Target a one-time <strong>5% discount</strong> on everything bought next month (a trade promotion). Target is tempted to buy months of stock at once: <strong>forward buying</strong>. Left: a huge pile that takes months to sell. Right: steady prices, small regular orders.',
            'This is not small: forward-bought stock was <strong>40–50%</strong> of food distributors\' inventory, costing at least <strong>1.15–2.0%</strong> of retail sales.',
            'The cure is <strong>everyday low pricing (EDLP)</strong> at retail and <strong>everyday low purchase prices (EDLPP)</strong> at wholesale: no reason to hoard, so flows and stocks stay smooth along the whole chain.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 16480, tol: 1 },
        objs: () => tierScene({ hi: 1, extra: [badge('q', -0.8, 1.6, 0.1, '5,500 {c6_kits}, {c6s_incremental} → $ ?', 'accent', true)] }),
        text: {
          label: 'Task: an incremental discount',
          body: [
            'Same breaks, but now the discount is <strong>incremental</strong>: the first 5,000 kits of an order cost $3.00, kits from 5,000 to 10,000 cost $2.96.',
            '<strong>What do 5,500 kits cost in total?</strong>',
          ],
          unit: '$',
        },
      },
      {
        kind: 'solution',
        objs: () => tierScene({ hi: 1, extra: [badge('q', -0.8, 1.6, 0.1, '15,000 + 1,480 = $16,480', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">5,000 × $3.00 + 500 × $2.96 = 15,000 + 1,480 = $16,480</span>',
            'Under the all-unit scheme the same order would cost 5,500 × $2.96 = $16,280, $200 less. Average price here: $16,480 ÷ 5,500 ≈ $2.996, barely below $3.',
          ],
        },
      },
    ],
  });

  /* ------------------------------------------------------------------ *
   *  Levers
   * ------------------------------------------------------------------ */
  PL.lesson('c6-levers', {
    part: 'ch6', order: 90, title: 'Levers for managing inventory',
    floor: [-9.4, -3.2, 19.4, 5.8],
    steps: [
      {
        kind: 'concept',
        objs: () => plant({ zs: true, extra: [badge('l1', 0, -3.0, 3.0, '{c6s_cut} T_th', 'accent'), badge('l2', -5.4, -3.0, 1.8, 'S ↓ → Q ↓', 'blue'), badge('l3', 4.6, -3.0, 1.8, '{c6s_smoothDemand}', 'green')] }),
        text: {
          label: 'Levers for each kind of inventory',
          body: [
            '<ul><li><strong>Theoretical</strong> (I<sub>th</sub> = R × T<sub>th</sub>): shorten critical activities, remove non-value-adding work, run steps in parallel. Usually a small share of stock; reduced mainly to shorten flow time.</li><li><strong>Cycle</strong>: smaller batches through lower order/setup cost S (IT, setup reduction, flexible resources), shorter review periods, central buying, EDLP instead of promotions.</li><li><strong>Seasonal</strong>: smooth demand with pricing, flexible capacity, countercyclical products (snowblowers in winter, lawn mowers in summer on the same line).</li><li><strong>Safety</strong>: reduce uncertainty in supply and demand (Chapter 7).</li><li><strong>Speculative</strong>: negotiate stable prices.</li></ul>',
          ],
        },
      },
      {
        kind: 'example',
        objs: () => nine({ each: 500, extra: [badge('sum', 4.4, -3.2, 2.6, '3,000 → 1,501 → 750 / 500', 'green', true), sign('rec', 5.6, 0.6, 1.4, '{c6s_recap}', 'EOQ · S ↓ · {c6s_centralBuying}', 'green')] }),
        text: {
          label: 'Centura: one shelf, three levers',
          body: [
            'Average kits per hospital supply room, lever by lever:',
            '<ul><li>Q = 6,000 → <strong>3,000</strong> kits (5 weeks of use).</li><li>Order the EOQ, 3,002 → <strong>1,501</strong> kits ($674 a year saved per hospital).</li><li>Cut S from $130 to $32.50 → <strong>750</strong> kits.</li><li>Or buy centrally for 9 hospitals → <strong>500</strong> kits per hospital (−67% cost).</li></ul>',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: (t) => {
          const k = Math.min(1, t * 1.2);
          return plant({
            zs: true, inN: 24 - 12 * k, outN: 18 - 9 * k, truckAt: 0.4, truckLabel: '{c6_pipeline}: R × L',
            extra: [
              { type: 'pile', id: 'safe', unit: 'part', mat: 'm-green', x: -5.6, y: -0.3, cols: 4, rows: 1, n: 4 - 2 * k },
              badge('l1', 0, -3.0, 3.0, 'I_th = R × T_th', 'accent'),
              badge('l2', -5.4, -3.0, 1.8, 'Q/2 + {c6_safety}', 'blue'),
              badge('l3', 4.6, -3.0, 1.8, 'Q/2 + {c6_seasonal}', 'green'),
            ],
          });
        },
        text: {
          label: 'I = theoretical + cycle + safety + seasonal + pipeline',
          body: [
            'Total inventory is the sum of the piles you met in this chapter, each with its own driver:',
            '<span class="f">I = R·T<sub>th</sub> + Q/2 + I<sub>safety</sub> + I<sub>seasonal</sub> + R·L</span>',
            'Press play: the levers shrink the piles. Cutting Q (through S) shrinks both the input and output piles; better forecasting shrinks the green safety pile; shorter T<sub>th</sub> and L shrink the belt and the truck load. By Little\'s law, every unit removed also cuts flow time: T = I / R.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: () => plant({ zs: true, gap: 1.25, inN: 12, outN: 9, extra: [badge('bad', 0, -3.0, 3.0, '{c6s_lowerR}', 'red')] }),
        text: {
          label: 'Watch out: levers that destroy value',
          body: [
            '<ul><li>Lowering R also cuts I<sub>th</sub> = R × T<sub>th</sub>, but it simply means selling less. Cut T<sub>th</sub> instead.</li><li>I<sub>th</sub> is usually a small part of total stock; attack it mainly to shorten flow time.</li><li>Trade promotions create forward buying and huge piles; everyday low prices remove the reason to hoard.</li><li>Speculative stock is better handled by negotiating stable prices than by hoarding.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { choices: ['Hire more nurses', 'Cut the fixed cost per order with electronic ordering', 'Raise the safety stock', 'Order every 4 weeks instead of every 2'], answer: 1 },
        objs: () => room({ n: 1501, truckAt: 1, truckLabel: 'S = $130', clock: 'I_cycle ↓ ?', clockTone: 'accent' }),
        text: {
          label: 'Task: pick the lever',
          body: [
            'A hospital wants a smaller cycle inventory <strong>without</strong> paying more for ordering + holding per year.',
            '<strong>Which lever does it?</strong>',
          ],
          choices: ['Hire more nurses', 'Cut the fixed cost per order with electronic ordering', 'Raise the safety stock', 'Order every 4 weeks instead of every 2'],
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: (t) => room({ n: 1501 - 751 * Math.min(1, t * 1.3), truckAt: 1, truckLabel: '{c6s_electronic}: S ↓', clock: 'S ÷ 4 → Q* ÷ 2', clockTone: 'green' }),
        text: {
          label: 'Solution',
          body: [
            'Cutting S lowers the EOQ <em>and</em> the yearly cost: S $130 → $32.50 halves Q* and halves ordering + holding cost.',
            'Ordering less often <em>raises</em> cycle stock; safety stock is another pile entirely; nurses change nothing about batches.',
          ],
        },
      },
    ],
  });
})();
