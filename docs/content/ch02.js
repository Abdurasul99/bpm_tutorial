/* Chapter 2 — Operations strategy and management. */
(function () {
  'use strict';
  const PL = window.PL;

  PL.words({
    c2_southwest: 'Southwest', c2_legacy: 'United / Delta', c2_profit20: 'profitable 20 yrs', c2_bankrupt: 'United bankrupt 2003–06',
    c2_lowcost: 'Song, Ted: closed', c2_gate: 'quick turnaround', c2_connect: '⅓ connecting (2009)',
    c2_firmA: 'Firm A: low cost, standard', c2_firmB: 'Firm B: customized, costly', c2_cheaper: '→ even cheaper', c2_moreVar: '→ even more variety',
    c2_fedex: 'FedEx hub', c2_speed: 'speed + reliability', c2_swCost: 'low cost',
    c2_corp: 'Corporate strategy', c2_corpSub: 'which businesses?', c2_bu1: 'Business unit 1', c2_bu2: 'Business unit 2', c2_buSub: 'position: attributes',
    c2_mkt: 'Marketing', c2_ops: 'Operations', c2_fin: 'Finance',
    c2_lean: 'low cost → lean', c2_flex: 'variety → flexible', c2_resp: 'speed → stock / spare capacity', c2_prec: 'quality → precision',
    c2_inbound: 'inbound', c2_outbound: 'outbound', c2_xdock: 'Cross-dock: no storage', c2_retailLink: 'Retail Link (POS data)',
    c2_walmart: 'Walmart', c2_target: 'Target', c2_day: 'day', c2_supercenter: 'Supercenter', c2_urban: 'Small urban store',
    c2_position: 'Strategic position', c2_arch: 'Process architecture', c2_policies: 'Managerial policies',
    c2_effective: 'efficient + effective', c2_notEff: 'efficient, not effective', c2_posCost: 'position: low cost', c2_posVar: 'position: variety',
    c2_fms: 'Flexible manufacturing system', c2_fewProducts: 'a handful of products, huge volume', c2_costUp: 'cost ↑, no benefit',
    c2_dell: 'Dell', c2_ato: 'assemble to order', c2_direct: 'direct to customer', c2_bts: 'built to stock (outsourced)', c2_retail: 'Retail store',
    c2_marketDriven: 'Market-driven', c2_processDriven: 'Process-driven', c2_commodity: 'commodity producer', c2_innov: 'Apple, eBay, Google',
    c2_aravind: 'Aravind surgery', c2_up100: 'up to 100/day per surgeon', c2_aldi: 'Aldi', c2_fewItems: 'few items, private label', c2_stockout: 'stockout',
    c2_oakwood: 'Oakwood ER', c2_guar: 'seen ≤ 30 min, guaranteed', c2_wait22: 'avg wait 22 min', c2_late: 'late',
    c2_a1: 'short-haul pairs', c2_a2: 'single class', c2_a3: 'one aircraft type', c2_a4: 'quick turnarounds', c2_rival: 'Rival copies one piece',
    c2_er: 'ER mini-plant', c2_erSub: 'flexible, on-call doctors', c2_elect: 'Non-emergency mini-plant', c2_electSub: 'specialists', c2_hospital: 'One hospital',
    c2_harley: 'Harley-Davidson plant', c2_small: '833cc line', c2_big: '1,340cc line',
    c2_united: 'United', c2_ted: 'Ted (57 A320s)', c2_cross: 'crews & aircraft cross over',
    c2_hub: 'Hub', c2_delay: 'delay', c2_p2p: 'point-to-point', c2_spread: 'delay spreads', c2_isolated: 'delay isolated',
    c2_oneOff: 'one of a kind', c2_models: 'model homes + upgrades', c2_commod: 'commodity (beer, paper)',
    c2_jobshop: 'Job shop', c2_batch: 'Batch', c2_lineFlow: 'Line flow', c2_cont: 'Continuous flow',
    c2_printer: 'commercial printer', c2_repair: 'auto repair', c2_assembly: 'auto assembly', c2_refinery: 'oil refinery',
    c2_hiVar: 'high variety, low volume', c2_loVar: 'low variety, high volume',
    c2_oppCost: 'opportunity cost', c2_oneProduct: 'flexible shop, one product', c2_changeover: 'changeover!', c2_oopCost: 'out-of-pocket cost', c2_manyProducts: 'rigid line, many products',
    c2_plantA: 'Firm A', c2_plantB: 'Firm B', c2_plantC: 'Firm C', c2_best: 'best practice (on frontier)', c2_behind: 'behind', c2_farBehind: 'far behind',
    c2_waste: 'waste', c2_faster: 'faster, but costlier', c2_both: 'cheaper AND faster',
    c2_tps: 'Toyota line (TPS)', c2_mixed: 'mixed models, little stock', c2_gbl: 'Global Body Line 2002', c2_switch: 'model switch: fast',
    c2_common: 'common part', c2_defect: 'defective!', c2_recall: '≈ 12 million cars recalled',
    c2_redbox: 'Redbox kiosk', c2_blockbuster: 'Blockbuster store', c2_dollar: '$1 / day', c2_wmcom: 'Walmart.com warehouse',
    c2_city1: 'New York', c2_city2: 'Boston', c2_cart: 'horse: 3 days', c2_steam: 'steam: 20× faster',
    c2_func: 'Functional specialization', c2_prod: 'Product specialization', c2_parts: 'interchangeable parts', c2_noFit: 'no fitting needed',
    c2_craftT: 'Before 1913: car built at a stand', c2_fordLine: '1913: moving line', c2_hours: 'labor-hours',
    c2_modelT: 'Ford Model T: black only', c2_gm: 'GM: a car for every purse', c2_e1: 'COST · Ford', c2_e2: 'VARIETY · Sloan', c2_e3: 'QUALITY · Japan', c2_e4: 'TIME · TPS',
    c2_erp: 'ERP: one shared system', c2_sales: 'Sales', c2_plant: 'Plant', c2_finance: 'Finance', c2_purch: 'Purchasing',
    c2_farmer: 'Farmers', c2_market: 'Market A', c2_market2: 'Market B', c2_phone: 'prices by phone: < $1.50/month',
    c2_dvdBox: 'DVD: $34.49', c2_download: 'download: $11.88', c2_home: 'Viewer',
    c2_auction: 'Auction house', c2_lots: 'big lots, bidders present', c2_ebay: 'eBay', c2_selfServe: 'self-service, any item',
    c2_center: 'Remote order-taking center', c2_rest: 'Drive-through',
    c2_eyeHosp: 'Main eye hospital', c2_vision: 'Vision center', c2_para: 'paramedic', c2_video: 'video link',
  });

  const bdg = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const FLOOR = [-6.6, -3.6, 13.2, 7.2];
  const bld = (id, x, y, label, sub, o) => Object.assign({ type: 'machine', id, look: 'building', x, y, w: 2.4, d: 1.6, h: 1.1, label, sub }, o || {});

  /* ================================================================ *
   *  L1 — Strategic positioning vs operational effectiveness
   * ================================================================ */
  function airlines(o) {
    o = o || {};
    return [
      bld('sw', -3.8, -2.2, '{c2_southwest}', '{c2_profit20}', { tone: 'green', mat: 'm-blue' }),
      { type: 'flow', id: 'swf', unit: 'person', path: [[-5.8, 0.4], [-3.8, 0.4], [-3.8, -1.3]], gap: 0.5, speed: 1.2 },
      { type: 'pile', id: 'swc', unit: 'coin', x: -2.0, y: -0.4, cols: 3, rows: 3, n: 18, count: o.swCount || '$645M (2000) … $99M (2009)', tone: 'green' },
      bld('ua', 3.4, -0.8, '{c2_legacy}', '{c2_bankrupt}', { tone: 'red' }),
      { type: 'flow', id: 'uaf', unit: 'person', path: [[3.4, 2.6], [3.4, 0.1]], gap: 1.0, speed: 0.5 },
      { type: 'pile', id: 'uac', unit: 'coin', mat: 'm-red', x: 5.2, y: 0.8, cols: 2, rows: 1, n: 1, count: 'loss', tone: 'red' },
      bld('song', -0.4, 2.0, '{c2_lowcost}', '', { w: 1.6, d: 1.2, h: 0.8, mat: 'm-ghost', dim: true }),
      ...(o.extra || []),
    ];
  }
  function firms(o) {
    o = o || {};
    const mats = ['m-blue', 'm-red', 'm-yellow', 'm-green', 'm-white'];
    return [
      { type: 'machine', id: 'fa', look: 'press', x: -3.6, y: -1.6, label: '{c2_firmA}', sub: 'Hyundai', status: 'run', crew: 1, tone: o.aTone },
      { type: 'flow', id: 'faf', unit: 'box', path: [[-2.8, -1.6], [-1.6, -1.6], [-1.6, 0.4]], gap: 0.4, speed: 1.0 },
      { type: 'pile', id: 'fap', unit: 'box', x: -5.2, y: 0.6, cols: 6, rows: 3, n: 40 },
      bdg('fab', -3.8, 3.0, 0.2, '{c2_cheaper}', 'blue'),
      { type: 'machine', id: 'fb', look: 'station', x: 3.4, y: -1.0, label: '{c2_firmB}', sub: 'Rolls-Royce', status: 'run', crew: 3, tone: o.bTone },
      { type: 'pile', id: 'fbp', unit: 'crate', x: 2.6, y: 1.2, cols: 5, rows: 1, n: 5, mats },
      bdg('fbb', 3.6, 3.0, 0.2, '{c2_moreVar}', 'amber'),
      ...(o.extra || []),
    ];
  }
  function oe(o) {
    o = o || {};
    return [
      bld('fx', -3.8, -2.0, '{c2_fedex}', '{c2_speed}', { tone: o.fxTone || 'blue', mat: 'm-white' }),
      { type: 'mover', id: 'fxt1', unit: 'truck', path: [[-3.8, -0.6], [-3.8, 2.8]], at: (t) => (t * 3) % 1 },
      { type: 'mover', id: 'fxt2', unit: 'truck', path: [[-1.6, -1.6], [-1.6, 2.8]], at: (t) => (t * 3 + 0.5) % 1 },
      bld('swg', 3.4, -0.8, '{c2_southwest}', '{c2_swCost}', { tone: 'green', mat: 'm-blue' }),
      { type: 'flow', id: 'swp', unit: 'person', path: [[1.2, 2.6], [3.4, 2.6], [3.4, 0.1]], gap: 0.45, speed: 1.3 },
      bdg('turn', 3.4, 2.6, 1.5, '{c2_gate}', 'green'),
      ...(o.extra || []),
    ];
  }

  PL.lesson('c2-positioning', {
    part: 'ch2', order: 10,
    title: 'Strategic positioning vs operational effectiveness',
    floor: FLOOR,
    steps: [
      {
        kind: 'example', dur: 6,
        objs: airlines(),
        text: {
          label: 'Same industry, opposite results',
          body: [
            'Warren Buffett on airlines: a farsighted capitalist at Kitty Hawk "would have done his successors a huge favor by shooting Orville down". As a whole the industry has earned investors nothing.',
            'Yet <strong>Southwest</strong> was profitable every year for the 20 years to 2009 — from <strong>$645M</strong> (2000) to <strong>$99M</strong> (2009). It targets low fares with friendly, punctual service, using short-haul city pairs, one class, one aircraft type and quick gate turnarounds, so its planes fly many more hours a day.',
            '<strong>United</strong> was bankrupt 2003–2006; Delta lost money in 2008. Their low-cost spin-offs (Delta Express → Song, United\'s Ted) were folded back.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: firms(),
        text: {
          label: 'Strategic positioning: where to compete',
          body: [
            'Strategy = a plan to reach sustained superior performance, which means being <strong>different</strong> from and better than rivals.',
            'Picture every firm\'s products in the space of the four attributes (cost, time, variety, quality). <strong>Strategic positioning</strong> = choosing which point of that space to occupy.',
            '<strong>Firm A</strong> makes a low-cost standard product in huge piles and wants to get even cheaper (Hyundai aims for low cost). <strong>Firm B</strong> makes customized, expensive products and wants even more variety (Rolls-Royce aims for top quality). Their processes look completely different.',
          ],
          note: { title: 'Sustainable', text: 'A position gives a lasting advantage only if it is hard to imitate.' },
        },
      },
      {
        kind: 'concept', dur: 9, loop: true,
        objs: oe(),
        text: {
          label: 'Operational effectiveness ≠ efficiency',
          body: [
            '<strong>Operational effectiveness</strong> = having the process competencies that support <em>your</em> chosen position. It includes efficiency but goes further: fewer defects, faster development (Porter, 1996).',
            '<strong>FedEx</strong> builds competencies in speed and reliability (trucks constantly moving), not lowest cost. <strong>Southwest</strong> builds them in low cost (passengers boarded fast, planes turned around quickly).',
            'Both are operationally effective — for different positions. Lowest cost (efficiency) is the goal only if low cost is your position.',
          ],
          note: { title: 'Formula for advantage', text: 'Competitive advantage needs both: a good position AND operational effectiveness.' },
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: airlines({ extra: [bdg('e1', -3.8, 0.4, 1.6, '{c2_connect}', 'amber'), bdg('e2', -1.8, 3.1, 0.2, 'labor cost ↑ · JetBlue cheaper · longer routes need new aircraft', 'red')] }),
        text: {
          label: 'Watch out: a position is never permanent',
          body: [
            'Southwest\'s labor costs keep rising while rivals cut theirs in bankruptcy; JetBlue has lower labor costs. About <strong>one third</strong> of its passengers connected in 2009, and it is considering longer flights (Mexico, Caribbean) that need new aircraft types.',
            'Each of these chips at the processes that made it cheap. A strategic position cannot stay static: process design must be reviewed regularly so competencies keep supporting the position.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: oe({ fxTone: 'accent', extra: [bdg('q', -3.8, -2.0, 3.6, '?', 'accent', true)] }),
        text: {
          label: 'Task: is FedEx effective?',
          body: [
            'FedEx spends more per parcel than the postal service so that parcels arrive overnight and reliably. Its customers pay a premium for exactly that.',
            '<strong>Is FedEx operationally effective?</strong>',
          ],
          choices: ['No — its costs are not the lowest in the industry', 'Yes — its competencies (speed, reliability) support its chosen position', 'Only if it becomes cheaper than the postal service'],
        },
      },
      {
        kind: 'solution', dur: 9, loop: true,
        objs: oe({ fxTone: 'green', extra: [bdg('q', -3.8, -2.0, 3.6, '✓ effective', 'green', true)] }),
        text: {
          label: 'Solution: yes',
          body: [
            'Operational effectiveness is measured against the firm\'s <strong>own position</strong>. FedEx\'s position is speed and reliability, and its processes deliver exactly that.',
            'Judging FedEx by lowest cost confuses effectiveness with <em>efficiency</em>. Southwest, positioned on low cost, is judged by cost — and it would be wrong to judge it by overnight reliability.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L2 — The strategy hierarchy (+ Walmart)
   * ================================================================ */
  function campus(o) {
    o = o || {};
    const hl = o.hl || {};
    return [
      bld('hq', 0, -2.5, '{c2_corp}', '{c2_corpSub}', { w: 3, d: 1.6, h: 1.3, tone: hl.corp, mat: 'm-wall' }),
      bld('bu1', -4.2, -0.5, '{c2_bu1}', '{c2_buSub}', { w: 2.2, d: 1.4, h: 1.0, tone: hl.bu }),
      bld('bu2', 4.2, -0.5, '{c2_bu2}', '{c2_buSub}', { w: 2.2, d: 1.4, h: 1.0, tone: hl.bu }),
      { type: 'machine', id: 'fm', look: 'desk', x: -3.6, y: 2.2, label: '{c2_mkt}', crew: 1, crewAt: [0, -0.75], tone: hl.fn },
      { type: 'machine', id: 'fo', look: 'station', x: 0, y: 2.0, label: '{c2_ops}', crew: 1, status: 'run', tone: hl.ops || hl.fn },
      { type: 'machine', id: 'ff', look: 'tank', x: 4.4, y: 2.6, fill: 0.55, label: '{c2_fin}', tone: hl.fn },
      { type: 'path', id: 'p1', path: [[0, -1.6], [-4.2, -0.5]] }, { type: 'path', id: 'p2', path: [[0, -1.6], [4.2, -0.5]] },
      { type: 'path', id: 'p3', path: [[-4.2, 0.3], [-3.6, 2.2]] }, { type: 'path', id: 'p4', path: [[-4.2, 0.3], [0, 2.0]] }, { type: 'path', id: 'p5', path: [[-4.2, 0.3], [4.4, 2.6]] },
      ...(o.extra || []),
    ];
  }
  function opsMatch() {
    const s = (id, x, y, lab, sub, look) => ({ type: 'machine', id, look: look || 'station', x, y, label: lab, sub, crew: 1, status: 'run', tone: 'accent' });
    return [
      s('o1', -4.5, -2.8, '{c2_lean}', 'Southwest', 'press'),
      s('o2', -1.5, -1.4, '{c2_flex}', 'Zara'),
      { type: 'machine', id: 'o3', look: 'rack', x: 1.5, y: 0, n: 18, unit: 'box', label: '{c2_resp}', tone: 'accent' },
      s('o4', 4.5, 1.4, '{c2_prec}', '', 'scale'),
      { type: 'flow', id: 'of', unit: 'crate', path: [[-5.6, 3.1], [5.6, 3.1]], gap: 1.0, speed: 0.6 },
    ];
  }
  function xdock(o) {
    o = o || {};
    return [
      { type: 'zone', id: 'xz', x: -1.8, y: -1.6, w: 3.6, d: 3.0, style: 'fill', label: '{c2_xdock}' },
      { type: 'machine', id: 'ti1', look: 'truck', x: -4.4, y: -1.0, axis: 'x', dir: 1 },
      { type: 'machine', id: 'ti2', look: 'truck', x: -4.4, y: 0.8, axis: 'x', dir: 1 },
      { type: 'machine', id: 'to1', look: 'truck', x: 4.6, y: -1.0, axis: 'x', dir: 1 },
      { type: 'machine', id: 'to2', look: 'truck', x: 4.6, y: 0.8, axis: 'x', dir: 1 },
      { type: 'flow', id: 'xf1', unit: 'box', path: [[-3.0, -1.0], [3.6, -1.0]], gap: 0.6, speed: 1.0 },
      { type: 'flow', id: 'xf2', unit: 'box', path: [[-3.0, 0.8], [3.6, -0.9]], gap: 0.8, speed: 1.0 },
      { type: 'flow', id: 'xf3', unit: 'box', path: [[-3.0, 0.9], [3.6, 0.8]], gap: 0.6, speed: 1.0 },
      bdg('xi', -4.4, -0.1, 1.9, '{c2_inbound}', 'blue'), bdg('xo', 4.6, -0.1, 1.9, '{c2_outbound}', 'green'),
      { type: 'machine', id: 'rl', look: 'desk', x: 0.4, y: -3.0, label: '{c2_retailLink}', crew: 1, crewAt: [0, -0.75] },
      { type: 'flow', id: 'rlf', unit: 'doc', path: [[-0.3, -3.0], [-4.4, -3.0], [-4.4, -1.6]], gap: 0.5, speed: 0.6 },
      ...(o.extra || []),
    ];
  }
  /* shelves as queues: a tagged red box shows how long a unit stays */
  function turns(o) {
    const lane = (id, y, lab, sub, days, tone, show) => [
      { type: 'pile', id: id + 'p', unit: 'box', x: -3.6, y, cols: 12, rows: 1, n: 12, dim: !show },
      { type: 'flow', id: id + 'in', unit: 'box', path: [[-5.8, y], [-4.0, y]], gap: 0.5, speed: 0.4, dim: !show },
      { type: 'flow', id: id + 'out', unit: 'box', mat: 'm-green', path: [[1.0, y], [3.0, y]], gap: 0.5, speed: 0.4, dim: !show },
      { type: 'mover', id: id + 'tag', unit: 'box', mat: 'm-red', path: [[-3.6, y - 0.45, 0], [0.8, y - 0.45, 0], [3.4, y - 0.45, 0]], at: show ? (t) => Math.min(1, (60 * t) / days) * 0.63 + (60 * t >= days ? 0.37 * Math.min(1, (60 * t - days) / 6) : 0) : 0 },
      { type: 'machine', id: id + 's', look: 'building', x: 4.8, y: y - 0.3, w: 1.8, d: 1.3, h: 0.9, label: lab, sub, tone, dim: !show },
    ];
    return [
      ...lane('wm', -1.6, '{c2_walmart}', '9.2 turns/{yr}', o.wDays || 39.7, 'blue', true),
      ...lane('tg', 2.0, '{c2_target}', '6.1 turns/{yr}', o.tDays || 59.8, 'red', o.showT),
      bdg('clock', -2.6, 3.4, 0.2, (t) => '{c2_day} ' + Math.round(60 * t), 'accent', true),
      ...(o.extra || []),
    ];
  }

  PL.lesson('c2-hierarchy', {
    part: 'ch2', order: 20,
    title: 'The strategy hierarchy',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: campus({ hl: { corp: 'accent' } }),
        text: {
          label: 'Three levels of strategy',
          body: [
            '<strong>Corporate strategy</strong> (headquarters): which businesses to be in, and how to acquire and allocate resources among them — like picking a portfolio, looking for synergy.',
            '<strong>Business strategy</strong> (each unit): which market segments and which product attributes to offer — this is where the <em>strategic position</em> is chosen, after analysing competitors and the unit\'s own skills.',
            '<strong>Functional strategies</strong>: marketing (customers, products, competition), finance (getting and allocating money), and <strong>operations</strong>.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: opsMatch(),
        text: {
          label: 'Operations strategy: from attributes to processes',
          body: [
            'Business strategy picks the product attributes; <strong>operations strategy</strong> configures the processes (activities, resources, architecture) and builds the competencies that deliver them:',
            '<ul><li><strong>Low cost</strong> → efficient, lean processes: Southwest\'s high asset utilization and labor productivity.</li><li><strong>Variety</strong> → flexible processes: Zara brings new items to market fast and restocks in small lots.</li><li><strong>Short response time</strong> → more inventory (goods) or spare capacity (goods and services).</li><li><strong>High quality</strong> → precision equipment and highly trained workers.</li></ul>',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: xdock({ extra: [bdg('w1', -2.4, 3.2, 0.2, 'turns 9.2 vs 6.1', 'blue'), bdg('w2', 2.4, 3.2, 0.2, '$425 vs $273 /sq ft', 'green')] }),
        text: {
          label: 'Example 2.1: Walmart',
          body: [
            'Position: low cost, medium quality, stores everywhere, products always on the shelf. Operations strategy: <strong>short flow times and low inventory</strong> at the same time.',
            'How: its own truck fleet, a satellite network, <strong>Retail Link</strong> (store sales data sent straight to suppliers for quick replenishment), and <strong>cross-docking</strong> — inbound trucks unload directly into outbound trucks, goods cross the dock without being stored.',
            '2009, Walmart vs Target: inventory turns <strong>9.2 vs 6.1</strong>; sales per sq ft <strong>$425 vs $273</strong>; sales about <strong>$405B vs $63B</strong>; plus fewer stockouts and markdowns.',
          ],
        },
      },
      {
        kind: 'formula', dur: 10,
        objs: turns({ showT: false }),
        text: {
          label: 'Inventory turns → days on the shelf',
          body: [
            'The shelf is a line of boxes: new boxes join on the left, sold boxes leave on the right. Follow the red box. "9.2 turns a year" means the whole shelf is sold and refilled 9.2 times a year, so each box sits there:',
            '<span class="f">days on shelf = 365 ÷ inventory turns</span>',
            '<span class="f">Walmart: 365 ÷ 9.2 ≈ 40 days</span>',
            'Press play: the day counter runs, and the red box reaches the exit around day 40. Fewer days on the shelf = less money tied up in stock and fresher goods.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 59.8, tol: 0.6 },
        objs: turns({ showT: true, tDays: 999, wDays: 999, extra: [bdg('q', 4.8, 2.0, 2.8, '? {days}', 'accent', true)] }),
        text: {
          label: 'Task: Target\'s shelf',
          body: [
            'Target turned its inventory <strong>6.1 times</strong> in 2009.',
            '<strong>On average, how many days does an item sit in Target\'s stock?</strong>',
          ],
          unit: 'days',
        },
      },
      {
        kind: 'solution', dur: 10,
        objs: turns({ showT: true, extra: [bdg('q', 4.8, 2.0, 2.8, '365 ÷ 6.1 ≈ 60 {days}', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">365 ÷ 6.1 ≈ 59.8 days</span>',
            'Play it: Walmart\'s red box leaves at about day 40, Target\'s at about day 60. For the same sales, Target holds about 1.5 times as much stock — that is the payoff of Walmart\'s cross-docking and Retail Link.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: [
          bld('sc', -3.4, -1.6, '{c2_supercenter}', 'out of town', { w: 3.2, d: 2, h: 1.2, tone: 'green' }),
          { type: 'machine', id: 'sct', look: 'truck', x: -3.4, y: 1.4, axis: 'x', dir: 1 },
          bld('ur', 3.4, -0.8, '{c2_urban}', '?', { w: 1.6, d: 1.2, h: 1.4, tone: 'red' }),
          { type: 'machine', id: 'urt', look: 'truck', x: 3.4, y: 1.8, axis: 'x', dir: 1, mat: 'm-ghost', dim: true },
        ],
        text: {
          label: 'Watch out: new positions need new processes',
          body: [
            'To keep growing in the US, Walmart needs smaller stores in cities — very different from its big out-of-town boxes served by full trucks from cross-docks.',
            'Its current processes probably do not fit tiny urban stores (small deliveries, little backroom space). A new position will need new processes, not just a smaller building.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L3 — Strategic fit (+ Dell)
   * ================================================================ */
  function fitChain(o) {
    o = o || {};
    return [
      { type: 'sign', id: 'fp', x: -4.4, y: -2.4, z: 1.2, text: '{c2_position}', sub: o.pos || '{c2_posCost}', tone: o.tone || 'green' },
      { type: 'machine', id: 'fa', look: 'press', x: 0, y: -0.6, label: '{c2_arch}', sub: o.arch || 'lean flow line', status: 'run', crew: 1, tone: o.tone || 'green' },
      { type: 'flow', id: 'faf', unit: 'box', path: [[0.8, -0.6], [3.0, -0.6], [3.0, 1.4]], gap: 0.5, speed: 0.8 },
      { type: 'machine', id: 'fb', look: 'board', x: 4.2, y: 1.8, w: 1.8, cols: [{ cards: ['m-green', 'm-green'] }, { cards: ['m-green'] }, { cards: ['m-yellow', 'm-green'] }], label: '{c2_policies}', tone: o.tone || 'green' },
      { type: 'path', id: 'fl', path: [[-4.4, -2.4], [0, -0.6], [4.2, 1.8]] },
      ...(o.extra || []),
    ];
  }
  function twoUses() {
    return [
      { type: 'machine', id: 'l1', look: 'press', x: -3.8, y: -1.8, label: '{c2_posCost}', sub: '{c2_effective}', status: 'run', crew: 1, tone: 'green' },
      { type: 'flow', id: 'l1f', unit: 'box', path: [[-3.0, -1.8], [-1.6, -1.8], [-1.6, 0.4]], gap: 0.45, speed: 0.9 },
      { type: 'pile', id: 'l1p', unit: 'box', x: -5.0, y: 0.6, cols: 5, rows: 3, n: 30 },
      { type: 'machine', id: 'l2', look: 'press', x: 3.4, y: -0.6, label: '{c2_posVar}', sub: '{c2_notEff}', status: 'run', crew: 1, tone: 'red' },
      { type: 'flow', id: 'l2f', unit: 'box', path: [[4.2, -0.6], [5.6, -0.6], [5.6, 1.6]], gap: 0.45, speed: 0.9 },
      { type: 'pile', id: 'l2c', unit: 'person', mat: 'm-red', x: 2.6, y: 2.4, dir: [-1, 0], gap: 0.5, cols: 5, n: 4, count: 'want variety', tone: 'red' },
    ];
  }
  function fms() {
    return [
      { type: 'zone', id: 'fz', x: -5, y: -2.8, w: 7.2, d: 3.4, style: 'fill', label: '{c2_fms}' },
      ...[-3.8, -1.4, 1.0].map((x, i) => ({ type: 'machine', id: 'fm' + i, look: 'station', x, y: -1.6, status: 'run', crew: 1, mat: 'm-blue' })),
      { type: 'flow', id: 'fmf', unit: 'box', path: [[-5.2, -0.6], [3.4, -0.6]], gap: 0.4, speed: 1.0 },
      { type: 'pile', id: 'fmp', unit: 'box', x: 3.0, y: 0.6, cols: 6, rows: 3, n: 50, count: '{c2_fewProducts}' },
      bdg('fmc', -1.4, 2.6, 0.2, '{c2_costUp}', 'red', true),
    ];
  }
  function dell(o) {
    const after = o.after;
    return [
      { type: 'pile', id: 'dc', unit: 'person', x: -3.6, y: -2.4, dir: [-1, 0], gap: 0.5, cols: 5, n: after ? 0 : 5, label: after ? null : '{c1_customers}' },
      { type: 'flow', id: 'dord', unit: 'doc', path: [[-3.6, -1.9], [-1.2, -1.0]], gap: 0.5, speed: 0.7, on: !after },
      { type: 'machine', id: 'dp', look: 'station', x: -0.4, y: -0.6, label: '{c2_dell}', sub: after ? '{c2_bts}' : '{c2_ato}', status: 'run', crew: 2, tone: after ? 'amber' : 'green' },
      { type: 'pile', id: 'dstk', unit: 'box', x: 1.2, y: -1.4, cols: 3, rows: 2, n: after ? 18 : 0 },
      { type: 'mover', id: 'dt', unit: 'truck', path: after ? [[1.4, 1.2], [4.2, 1.2]] : [[-0.4, 1.0], [-0.4, 2.8], [-4.0, 2.8]], at: (t) => t },
      after ? bld('dr', 4.6, -1.4, '{c2_retail}', 'Walmart', { w: 2, d: 1.4, h: 1 }) : bdg('dd', -4.0, 2.8, 1.5, '{c2_direct}', 'green'),
      ...(o.extra || []),
    ];
  }
  function drivers() {
    return [
      { type: 'pile', id: 'mc', unit: 'person', x: -3.0, y: -2.2, dir: [-1, 0], gap: 0.45, cols: 6, n: 6, label: '{c2_marketDriven}', count: '{c2_commodity}' },
      { type: 'flow', id: 'mf', unit: 'doc', path: [[-4.0, -1.6], [-4.0, 0.4]], gap: 0.5, speed: 0.6 },
      { type: 'machine', id: 'mp', look: 'press', x: -4.0, y: 1.4, status: 'run', crew: 1 },
      { type: 'machine', id: 'pp', look: 'station', x: 2.6, y: -1.6, label: '{c2_processDriven}', sub: '{c2_innov}', status: 'run', crew: 1, mat: 'm-blue', tone: 'blue' },
      { type: 'flow', id: 'pf', unit: 'kit', path: [[2.6, -0.8], [2.6, 1.4]], gap: 0.5, speed: 0.6 },
      { type: 'pile', id: 'pc', unit: 'person', mat: 'm-green', x: 4.6, y: 2.2, dir: [-1, 0], gap: 0.45, cols: 6, n: 6 },
    ];
  }

  PL.lesson('c2-fit', {
    part: 'ch2', order: 30,
    title: 'Strategic fit',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: fitChain(),
        text: {
          label: 'Fit = position, architecture and policies agree',
          body: [
            '<strong>Strategic fit</strong> = consistency among (1) the strategic position, (2) the process architecture, and (3) the managerial policies that run the process. Top-down: choose the position first, then design processes to reach it.',
            'Fit breaks when top managers do not understand processes, or hand process decisions to managers who do not know the strategy. Skinner (1969) called manufacturing "the missing link in corporate strategy"; business process reengineering (early 1990s) put process design back on top management\'s agenda.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: twoUses(),
        text: {
          label: 'Efficient is not the same as effective',
          body: [
            '<strong>Efficient</strong> = the desired output with minimal inputs (low cost). <strong>Effective</strong> = supports the firm\'s strategy.',
            'The same lean, low-cost line is both efficient and effective for a firm positioned on low cost (Walmart). For a firm in the same industry positioned on variety, it is efficient but <em>not</em> effective — its customers walk away wanting choice.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: fms(),
        text: {
          label: 'Watch out: flexibility you do not use only costs',
          body: [
            'Jaikumar (1986) studied firms that bought expensive <strong>flexible manufacturing systems</strong> — and then used them to make only a handful of products in large volumes. They simply raised their costs.',
            'Flexibility pays only when the position needs high variety at low volume. Buying a process competency that the position does not need is a fit failure.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: dell({ after: false, extra: [bdg('g', 2.8, 3.2, 0.2, 'growth 80% → 60% → 20%/yr', 'green')] }),
        text: {
          label: 'Dell: a fit that worked…',
          body: [
            'Founded 1984. Position: high variety and customization at low cost, with acceptable response time and quality. Architecture: <strong>direct sales</strong> plus a lean, responsive <strong>assemble-to-order</strong> process — a PC is built only after the customer orders it.',
            'Growth: about 80% a year for the first 8 years, 60% for the next 6, then about 20%. Global market share near 18% in 2004.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: dell({ after: true, extra: [bdg('g', -2.6, 3.2, 0.2, 'revenue $49B → $53B · net income >$3B → <$1.5B', 'red')] }),
        text: {
          label: '…and why no fit is permanent',
          body: [
            '2005–2010 was a rough patch: revenue rose only from <strong>$49B</strong> (2004) to <strong>$53B</strong> (2009), while net income fell from over <strong>$3B</strong> to under <strong>$1.5B</strong>.',
            'Reason: PCs became commodities; customers now wanted low cost more than customization. Michael Dell returned in 2007 and changed both architecture choices: sell through <strong>retailers</strong> (e.g., Walmart) alongside direct sales, and <strong>outsource</strong> some assembly, often built to stock.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: drivers(),
        text: {
          label: 'Market-driven vs process-driven strategy',
          body: [
            '<strong>Market-driven</strong>: start from customers\' priorities, then build processes. Typical for commodity producers.',
            '<strong>Process-driven</strong>: start from distinctive competencies, then find the market they serve best. Typical for technology innovators: Apple (iPod, iPhone, iPad, iTunes), eBay, Google, Facebook. Even they win only by meeting a need — eBay and Google made auctions and search quicker and cheaper.',
            'Good fit uses both directions, again and again (Stalk et al.: the building blocks of strategy are processes, not just products and markets).',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: dell({ after: false, extra: [bdg('q', 2.8, 3.2, 0.2, 'PCs = commodity → ?', 'accent', true)] }),
        text: {
          label: 'Task: restore the fit',
          body: [
            'PCs have become commodities. Most customers no longer pay for customization; they want the lowest price.',
            '<strong>Which change of process architecture restores the fit?</strong>',
          ],
          choices: ['Offer even more options in the assemble-to-order process', 'Add retail channels and outsource assembly, building standard models to stock', 'Buy flexible manufacturing systems to customize faster'],
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: dell({ after: true, extra: [bdg('q', -2.6, 3.2, 0.2, '✓ retail + build to stock', 'green', true)] }),
        text: {
          label: 'Solution: retail + build to stock',
          body: [
            'When the position moves to <strong>low cost</strong>, the process must move too: standard models built in volume (outsourced, to stock) and sold where customers already shop. That is what Dell did from 2007.',
            'More options or flexible machines would build competencies the new position no longer values — the Jaikumar trap.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L4 — Focused operations
   * ================================================================ */
  function aravind(o) {
    o = o || {};
    const mats = Array.from({ length: 14 }, (_, i) => (i % 10 < 3 ? 'm-yellow' : 'm-white'));
    return [
      { type: 'pile', id: 'aq', unit: 'person', x: -0.6, y: 0.6, dir: [-1, 0], gap: 0.45, cols: 11, n: 14, mats },
      { type: 'machine', id: 'as1', look: 'station', x: 1.6, y: -1.0, label: '{c2_aravind}', sub: '{c2_up100}', status: 'run', crew: 1, crewMat: 'm-green', tone: 'green' },
      { type: 'machine', id: 'as2', look: 'station', x: 1.6, y: 1.0, status: 'run', crew: 1, crewMat: 'm-green' },
      { type: 'flow', id: 'aout', unit: 'person', mat: 'm-green', path: [[2.6, 0], [5.6, 0], [5.6, 2.8]], gap: 0.6, speed: 0.9 },
      ...(o.extra || []),
    ];
  }
  function aldi(o) {
    o = o || {};
    return [
      bld('al', -3.6, -2.0, '{c2_aldi}', '8,000+ stores', { w: 2.6, d: 1.8, h: 1.1, mat: 'm-blue' }),
      { type: 'machine', id: 'ar', look: 'rack', x: 1.4, y: -0.8, w: 2.2, n: o.n == null ? 10 : o.n, unit: 'box', levels: 3, label: '{c2_fewItems}' },
      { type: 'pile', id: 'aq2', unit: 'person', x: 1.4, y: 1.4, dir: [-1, 0], gap: 0.5, cols: 6, n: 4 },
      bdg('so', 4.6, 0.4, 1.2, '{c2_stockout}', 'red'),
      bdg('e', -3.6, 1.2, 0.2, 'first store 1948, Essen', 'soft'),
    ];
  }
  function oakwood(o) {
    o = o || {};
    const mats = ['m-blue', 'm-red', 'm-yellow', 'm-green', 'm-white', 'm-dark', 'm-blue', 'm-red'];
    return [
      bld('ow', -3.8, -2.2, '{c2_oakwood}', 'Dearborn, MI', { icon: 'cross', tone: o.tone }),
      { type: 'pile', id: 'oq', unit: 'person', x: 0.8, y: 0.2, dir: [-1, 0], gap: 0.5, cols: 8, n: 8, mats },
      { type: 'machine', id: 'od', look: 'desk', x: 2.6, y: -0.6, label: '{c1_doctor}', sub: '{c2_guar}', crew: 2, crewAt: [0, -0.75], tone: 'green' },
      { type: 'flow', id: 'oo', unit: 'person', mat: 'm-green', path: [[3.4, 0], [5.6, 0], [5.6, 2.8]], gap: 0.7, speed: 0.8 },
      bdg('ob', -1.4, 2.6, 0.2, o.badge || 'avg wait: several hours → 22 min', o.badgeTone || 'green', true),
    ];
  }
  function interlock(o) {
    const row = (pre, y, tones, lab) => [
      ...['{c2_a1}', '{c2_a2}', '{c2_a3}', '{c2_a4}'].map((t, i) => ({ type: 'machine', id: pre + i, look: 'station', x: -4.5 + i * 3, y: y + i * 0.5, label: t, status: tones[i] === 'red' ? 'alert' : 'run', tone: tones[i], crew: 1 })),
      { type: 'flow', id: pre + 'f', unit: 'person', path: [[-5.6, y + 0.9], [5.6, y + 2.75]], gap: 0.6, speed: 0.8 },
      bdg(pre + 'b', -5.0, y + 1.6, 0.2, lab, tones[1] === 'red' ? 'red' : 'green'),
    ];
    return [...row('sw', -3.2, ['green', 'green', 'green', 'green'], '{c2_southwest}'), ...row('rv', 0.4, o.rival, '{c2_rival}')];
  }

  PL.lesson('c2-focus', {
    part: 'ch2', order: 40,
    title: 'Focused operations',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 8,
        objs: aravind({ extra: [bdg('a1', -2.8, 2.6, 0.2, '300,000+ surgeries (2009)', 'blue'), bdg('a2', 2.6, 3.2, 0.2, 'gross margin 40% · 70% pay ~nothing', 'green')] }),
        text: {
          label: 'Focus: decide what NOT to do',
          body: [
            'Because of trade-offs, no single process fits every strategy. Porter: "the essence of strategy is choosing what <em>not</em> to do."',
            'A <strong>focused</strong> operation pursues a limited, consistent set of goals on demand (products, markets) and supply (inputs, technology, volume). All its products sit in a small region of the product space.',
            '<strong>Aravind</strong> chose high quality and low price and gave up variety: cataract surgery, standardized instruments and procedure, up to <strong>100 surgeries a day</strong> per surgeon, over 300,000 a year. Gross margin <strong>40%</strong>, although 70% of patients pay nothing or almost nothing — and no donations.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: aldi(),
        text: {
          label: 'Aldi: focus on extreme low cost',
          body: [
            'First store in Essen, Germany in 1948; now over <strong>8,000</strong> stores in Europe, the US and Australia. A limited assortment of high-quality private-label goods, lean and frugal operations (the founder reportedly wrote on both sides of the paper and switched off lights when leaving a room).',
            'The price of low prices: little variety and frequent <strong>stockouts</strong> (the empty shelf slots). Aldi accepts both on purpose.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: oakwood(),
        text: {
          label: 'Watch out: focus does not mean few products',
          body: [
            'A job shop can be focused too: its products vary, but they share similar cost, quality and time attributes. An ER focuses on <strong>variety and responsiveness</strong> (any patient, quickly). McMaster-Carr focuses on speed and variety, not low cost.',
            '<strong>Oakwood Hospital ER</strong> (Dearborn, MI) redesigned its whole process and in July 2000 began <strong>guaranteeing</strong> that every patient sees a physician within 30 minutes. Average wait fell from several hours to <strong>22 minutes</strong>.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: interlock({ rival: ['red', 'green', 'red', 'red'] }),
        text: {
          label: 'Watch out: focus is hard to copy',
          body: [
            'One activity is easy to copy; a set of activities that interlock is not (Porter). Southwest\'s short-haul pairs, single class, one aircraft type and quick turnarounds reinforce each other.',
            'A rival who copies only the single class (bottom row) gets none of the benefit: the other pieces still do not fit. Copying a focused process means cloning the whole organization — and copying the position means making the same trade-offs, i.e., giving up your own position.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 99.95, tol: 0.01 },
        objs: oakwood({ badge: '60,000 patients · 32 late → ? %', badgeTone: 'accent' }),
        text: {
          label: 'Task: how good is the guarantee?',
          body: [
            'One year after the redesign, all but <strong>32</strong> of Oakwood\'s <strong>60,000</strong> ER patients were seen within 30 minutes.',
            '<strong>What percentage of patients was seen within 30 minutes?</strong> (two decimals)',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: oakwood({ badge: '(60,000 − 32) ÷ 60,000 = 99.95%', badgeTone: 'green' }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">(60,000 − 32) ÷ 60,000 = 59,968 ÷ 60,000 = 0.99947 ≈ 99.95%</span>',
            'Only about 1 patient in 1,900 waited too long. That reliability comes from focusing the whole ER process on one promise — speed for any patient.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L5 — Plant-within-a-plant
   * ================================================================ */
  function pwpHospital(o) {
    o = o || {};
    const mixed = ['m-red', 'm-yellow', 'm-blue', 'm-green', 'm-white', 'm-dark'];
    return [
      { type: 'zone', id: 'hz', x: -6.2, y: -3.2, w: 12.4, d: 6.2, label: '{c2_hospital}', style: 'dash' },
      { type: 'zone', id: 'ez', x: -6.0, y: -3.0, w: 5.6, d: 5.8, style: o.split ? 'red' : 'fill' },
      { type: 'zone', id: 'nz', x: 0.4, y: -3.0, w: 5.6, d: 5.8, style: o.split ? 'blue' : 'fill' },
      { type: 'machine', id: 'ed', look: 'desk', x: -3.2, y: -1.6, label: o.split ? '{c2_er}' : '{c1_doctor}', sub: o.split ? '{c2_erSub}' : '', crew: 3, crewAt: [0, -0.75] },
      { type: 'pile', id: 'eq', unit: 'person', x: -2.0, y: 0.6, dir: [-1, 0], gap: 0.5, cols: 7, n: 6, mats: mixed },
      { type: 'machine', id: 'nd', look: 'desk', x: 3.2, y: -1.0, label: o.split ? '{c2_elect}' : '{c1_doctor}', sub: o.split ? '{c2_electSub}' : '', crew: 2, crewAt: [0, -0.75] },
      { type: 'pile', id: 'nq', unit: 'person', x: 4.4, y: 1.2, dir: [-1, 0], gap: 0.5, cols: 7, n: 6 },
      ...(o.extra || []),
    ];
  }
  function harley() {
    return [
      { type: 'zone', id: 'hz', x: -6.2, y: -3.2, w: 12.4, d: 6.2, label: '{c2_harley}', style: 'dash' },
      { type: 'zone', id: 'h1', x: -6.0, y: -3.0, w: 12, d: 2.6, style: 'blue' },
      { type: 'zone', id: 'h2', x: -6.0, y: 0.2, w: 12, d: 2.6, style: 'green' },
      ...[-3.6, 0, 3.6].map((x, i) => ({ type: 'machine', id: 'hs' + i, look: 'station', x, y: -1.8, status: 'run', crew: 1, label: i === 1 ? '{c2_small}' : null })),
      { type: 'flow', id: 'hf1', unit: 'part', path: [[-5.8, -1.3, 0.5], [5.8, -1.3, 0.5]], gap: 0.5, speed: 1.0 },
      ...[-3.6, 0, 3.6].map((x, i) => ({ type: 'machine', id: 'hb' + i, look: 'press', x, y: 1.4, status: 'run', crew: 2, crewMat: 'm-green', label: i === 1 ? '{c2_big}' : null, mat: 'm-dark' })),
      { type: 'flow', id: 'hf2', unit: 'crate', mat: 'm-dark', path: [[-5.8, 2.1, 0.2], [5.8, 2.1, 0.2]], gap: 0.9, speed: 0.6 },
    ];
  }
  function ted(o) {
    o = o || {};
    return [
      { type: 'zone', id: 'uz', x: -6.0, y: -3.0, w: 5.6, d: 5.8, style: 'blue', label: '{c2_united}' },
      { type: 'zone', id: 'tz', x: 0.4, y: -3.0, w: 5.6, d: 5.8, style: o.ok ? 'green' : 'red', label: '{c2_ted}' },
      bld('ub', -3.2, -1.6, '{c2_united}', 'hub', { w: 2.2, d: 1.4, h: 1.0, mat: 'm-blue' }),
      bld('tb', 3.2, -1.6, '{c2_ted}', 'all economy', { w: 2.2, d: 1.4, h: 1.0, mat: 'm-white' }),
      { type: 'mover', id: 'c1', unit: 'worker', mat: 'm-blue', path: [[-3.4, 1.0], [3.4, 1.0]], at: (t) => (t * 2) % 1 },
      { type: 'mover', id: 'c2', unit: 'worker', mat: 'm-blue', path: [[-2.4, 1.6], [3.0, 1.6]], at: (t) => (t * 2 + 0.4) % 1 },
      { type: 'mover', id: 'c3', unit: 'person', mat: 'm-yellow', path: [[3.6, 2.2], [-3.6, 2.2]], at: (t) => (t * 2 + 0.2) % 1 },
      bdg('cx', 0, 3.2, 0.2, '{c2_cross}', 'red', true),
      ...(o.extra || []),
    ];
  }
  function hubs(o) {
    const spoke = (id, x, y) => ({ type: 'machine', id, look: 'building', x, y, w: 1.4, d: 1.1, h: 0.8, tone: 'red', label: '{c2_delay}' });
    return [
      { type: 'machine', id: 'hub', look: 'building', x: -3.4, y: 0, w: 1.8, d: 1.4, h: 1.0, label: '{c2_hub}', sub: '{c2_spread}', tone: 'red', status: 'alert' },
      spoke('s1', -5.4, -2.6), spoke('s2', -1.0, -2.4), spoke('s3', -5.6, 2.4), spoke('s4', -1.2, 2.4),
      { type: 'path', id: 'hp', path: [[-5.4, -2.6], [-3.4, 0], [-1.0, -2.4], [-3.4, 0], [-5.6, 2.4], [-3.4, 0], [-1.2, 2.4]] },
      { type: 'machine', id: 'pA', look: 'building', x: 2.4, y: -2.4, w: 1.4, d: 1.1, h: 0.8, label: '{c2_delay}', tone: 'red', status: 'alert' },
      { type: 'machine', id: 'pB', look: 'building', x: 5.2, y: -1.6, w: 1.4, d: 1.1, h: 0.8 },
      { type: 'machine', id: 'pC', look: 'building', x: 2.4, y: 1.4, w: 1.4, d: 1.1, h: 0.8, tone: 'green', label: 'OK' },
      { type: 'machine', id: 'pD', look: 'building', x: 5.2, y: 2.2, w: 1.4, d: 1.1, h: 0.8 },
      { type: 'path', id: 'pp1', path: [[2.4, -2.4], [5.2, -1.6]] }, { type: 'path', id: 'pp2', path: [[2.4, 1.4], [5.2, 2.2]] },
      bdg('pb', 3.8, 0, 0.2, '{c2_p2p}: {c2_isolated}', 'green'),
    ];
  }

  PL.lesson('c2-pwp', {
    part: 'ch2', order: 50,
    title: 'Plant-within-a-plant',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: pwpHospital({ split: false }),
        text: {
          label: 'One broad strategy, one confused process',
          body: [
            'A general hospital that handles emergencies and planned (non-emergency) cases in one process covers too large an area of the product space. Its doctors must be ready for anything and also do routine work efficiently — it cannot be best at both.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: pwpHospital({ split: true }),
        text: {
          label: 'Split it: plant-within-a-plant (Example 2.4)',
          body: [
            'A <strong>plant-within-a-plant (PWP)</strong> splits a broad strategy into focused sub-strategies, each with its own mini-plant, mission, process and people — even inside one building.',
            'ER mini-plant: on-call, flexible doctors who handle varied cases quickly. Non-emergency mini-plant: specialized doctors, each treating a small set of cases. Each is now closer to world-class on its own dimensions.',
            'Real cases: Massachusetts General has separate units for hip/knee replacement and rehab; separate ambulatory cancer units give high service at low cost and free capacity for complex cases. Shouldice is a whole hospital that is one focused unit.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: harley(),
        text: {
          label: 'Harley-Davidson and Briggs & Stratton',
          body: [
            '<strong>Harley-Davidson</strong> runs separate flow processes for the small <strong>833cc</strong> engine/transmission and the large <strong>1,340cc</strong> power train. Each line has its own process and enough volume to justify it.',
            '<strong>Briggs & Stratton</strong> goes further: separate plants, and PWP assembly lines within each plant.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8, loop: true,
        objs: ted(),
        text: {
          label: 'Watch out: a PWP must really be separate — United\'s Ted',
          body: [
            'In 2004 United created <strong>Ted</strong>, an "airline within an airline", with <strong>57 Airbus A320s</strong>, all economy, to fight low-cost carriers.',
            'But Ted flights were flown by United crews, United aircraft were swapped onto Ted routes, and confused passengers connected between Ted and United. The crossover of crews, aircraft and passengers destroyed the focus.',
            'Business travelers on Ted were unhappy, and costs never reached low-cost levels. Dismantling was announced in June 2008.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: hubs(),
        text: {
          label: 'Watch out: hubs tie everything together',
          body: [
            'Legacy carriers route passengers through hubs. Short connection times create uneven workload peaks, so labor cannot be cut, and one delay at the hub spreads to every connecting flight (left).',
            'Southwest\'s point-to-point network keeps city pairs separate, so a delay stays where it happened (right). Still, by 2009 about one third of Southwest passengers connected — about half the legacy share — which challenges its pure model.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2, 3], answer: 1 },
        objs: ted({ extra: [bdg('q', 3.2, -1.6, 3.4, '?', 'accent', true)] }),
        text: {
          label: 'Task: why did Ted fail?',
          body: [
            '<strong>What was the main reason United\'s "airline within an airline" did not reach low-cost-carrier costs?</strong>',
          ],
          choices: ['Its A320 aircraft were too old', 'Crews, aircraft and passengers crossed over with United, so it was never a separate focused process', 'Its fares were set too low', 'It had too few aircraft to matter'],
        },
      },
      {
        kind: 'solution', dur: 8, loop: true,
        objs: ted({ extra: [bdg('q', 3.2, -1.6, 3.4, 'no real separation', 'red', true)] }),
        text: {
          label: 'Solution: no real separation',
          body: [
            'A PWP works only if its resources, people and customers are its own. Ted shared United\'s crews (with United labor costs), United\'s aircraft and United\'s hub connections, so its process stayed a legacy process with a new paint job.',
            'Compare Harley\'s two lines: separate machines, separate crews, separate flows.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L6 — Product–process matrix (as a factory floor)
   * ================================================================ */
  function varietyRow() {
    return [
      { type: 'pile', id: 'v1', unit: 'crate', mat: 'm-red', x: -4.6, y: -1.8, cols: 1, rows: 1, n: 1, label: '{c2_oneOff}', count: 'suit · skyscraper · report' },
      { type: 'pile', id: 'v2', unit: 'garage', x: -0.8, y: -0.6, cols: 4, rows: 2, n: 8, mats: ['m-wall', 'm-card', 'm-wall', 'm-yellow', 'm-wall', 'm-card', 'm-wall', 'm-green'], label: '{c2_models}' },
      { type: 'pile', id: 'v3', unit: 'box', x: 2.6, y: 0.8, cols: 6, rows: 3, n: 60, label: '{c2_commod}' },
    ];
  }
  function matrixFloor(o) {
    o = o || {};
    const hl = o.hl || {};
    return [
      { type: 'zone', id: 'z1', x: -6.2, y: -3.4, w: 3.4, d: 2.4, style: 'fill' },
      { type: 'machine', id: 'j1', look: 'station', x: -5.4, y: -2.6, status: 'run', mat: 'm-red' },
      { type: 'machine', id: 'j2', look: 'press', x: -3.6, y: -1.8, status: 'run', label: '{c2_jobshop}', sub: '{c2_printer}', tone: hl.j, labelAt: [-0.9, -0.4] },
      { type: 'mover', id: 'jm', unit: 'kit', mat: 'm-red', path: [[-5.4, -1.8, 0.6], [-3.6, -2.8, 0.6], [-4.8, -1.4, 0.6], [-5.4, -2.6, 0.6]], at: (t) => (t * 2) % 1 },
      { type: 'machine', id: 'b1', look: 'station', x: -1.4, y: -1.0, status: 'run', label: '{c2_batch}', sub: '{c2_repair}', crew: 1, tone: hl.b },
      { type: 'pile', id: 'bp', unit: 'part', x: -2.6, y: -0.2, cols: 3, rows: 2, n: 12 },
      { type: 'belt', id: 'lb', path: [[0.4, 0.4], [3.4, 0.4]] },
      { type: 'flow', id: 'lf', unit: 'garage', mat: 'm-wall', path: [[0.4, 0.4, 0.32], [3.4, 0.4, 0.32]], gap: 0.7, speed: 0.8 },
      { type: 'machine', id: 'l1', look: 'station', x: 1.9, y: -0.6, status: 'run', label: '{c2_lineFlow}', sub: '{c2_assembly}', crew: 0, tone: hl.l },
      { type: 'machine', id: 'c1', look: 'tank', x: 4.6, y: 1.6, fill: 0.7, fillColor: '#3b3f46', label: '{c2_cont}', sub: '{c2_refinery}', tone: hl.c },
      { type: 'flow', id: 'cf', unit: 'part', mat: 'm-dark', path: [[4.6, 2.4], [4.6, 3.2], [1.0, 3.2]], gap: 0.25, speed: 0.8 },
      bdg('hv', -4.6, 0.6, 0.2, '{c2_hiVar}', 'amber'), bdg('lv', 2.0, 2.4, 0.2, '{c2_loVar}', 'blue'),
      ...(o.extra || []),
    ];
  }
  function offDiag(o) {
    o = o || {};
    return [
      { type: 'zone', id: 'oz1', x: -6.2, y: -3.2, w: 5.6, d: 5.6, style: 'fill', label: '{c2_oneProduct}' },
      ...[[-5, -2.2], [-2.0, -2.2], [-5, 0.4], [-2.0, 0.4]].map(([x, y], i) => ({ type: 'machine', id: 'om' + i, look: i % 2 ? 'press' : 'station', x, y, status: i < 1 ? 'run' : 'idle', crew: 1, idle: i < 1 ? 0 : 1, mat: ['m-red', 'm-blue', 'm-yellow', 'm-green'][i] })),
      { type: 'pile', id: 'op', unit: 'box', x: -4.8, y: 1.6, cols: 3, rows: 1, n: 3 },
      bdg('oc', -3.4, -0.9, 2.4, '{c2_oppCost}', o.left || 'amber', true),
      { type: 'zone', id: 'oz2', x: 0.4, y: -3.2, w: 5.8, d: 5.6, style: 'fill', label: '{c2_manyProducts}' },
      { type: 'belt', id: 'ob', path: [[0.8, -0.4], [5.8, -0.4]] },
      { type: 'flow', id: 'of', unit: 'box', path: [[0.8, -0.4, 0.32], [5.8, -0.4, 0.32]], gap: 0.6, speed: 0.6, mat: (t) => ['m-red', 'm-blue', 'm-yellow', 'm-green'][Math.floor(t * 8) % 4] },
      ...[1.8, 4.6].map((x, i) => ({ type: 'machine', id: 'ol' + i, look: 'press', x, y: -1.6, status: (t) => (Math.floor(t * 8) % 2 ? 'alert' : 'run'), crew: 1 })),
      bdg('ocx', 3.2, 1.4, 0.2, '{c2_changeover}', 'red'),
      bdg('ooc', 3.2, 2.4, 0.2, '{c2_oopCost}', o.right || 'red', true),
    ];
  }

  PL.lesson('c2-matrix', {
    part: 'ch2', order: 60,
    title: 'Matching products and processes',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: varietyRow(),
        text: {
          label: 'Products range from one-of-a-kind to commodity',
          body: [
            'Hayes & Wheelwright (1979) matched products to processes. Start with the <strong>product</strong>: how much variety, how much volume?',
            '<ul><li><strong>One of a kind</strong>, made to order, low volume: skyscrapers, tailor-made suits, consulting reports, plastic surgery.</li><li><strong>In between</strong>: a developer\'s houses built from model homes with some upgrades.</li><li><strong>Commodities</strong>, standardized, high volume: beer from a brewery, commercial paper.</li></ul>',
          ],
        },
      },
      {
        kind: 'concept', dur: 8, loop: true,
        objs: matrixFloor(),
        text: {
          label: 'Four process types, walking down the floor',
          body: [
            'Walk from the back-left corner to the front-right: process <strong>flexibility falls</strong> as product <strong>variety falls and volume rises</strong>.',
            '<ul><li><strong>Job shop</strong> — jumbled flow, loosely linked resources: commercial printer, architecture firm.</li><li><strong>Batch</strong> — still jumbled but with a dominant flow: heavy equipment, auto repair.</li><li><strong>Line flow</strong> — connected assembly line: auto assembly, auto lube shop.</li><li><strong>Continuous flow</strong> — automated, rigid, tightly linked: oil refinery.</li></ul>',
            'Matching variety to flexibility (staying on this "diagonal") is the efficient choice.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8, loop: true,
        objs: offDiag(),
        text: {
          label: 'Watch out: the two mismatches',
          body: [
            '<strong>Flexible process, standard product</strong> (left): a job shop making just one product. Its general-purpose machines and skilled people sit underused — an <strong>opportunity cost</strong> of not offering the variety it could.',
            '<strong>Rigid process, many products</strong> (right): a specialized line making many low-volume products. It must stop for <strong>changeovers</strong> all the time — real, <strong>out-of-pocket costs</strong>.',
          ],
        },
      },
      {
        kind: 'concept', dur: 8, loop: true,
        objs: matrixFloor({ hl: { l: 'green', c: 'green' } }),
        text: {
          label: 'What else moves with the process type',
          body: [
            'The matrix links one attribute (variety) to one competency (flexibility). Other links:',
            '<ul><li>Less flexibility (standardization) → economies of scale and lower variable cost.</li><li>Flow shops have shorter flow times.</li><li><strong>Quality</strong> has no direct link to layout: both job shops and flow shops can achieve high quality.</li></ul>',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: offDiag({ left: 'soft', right: 'soft' }),
        text: {
          label: 'Task: name the cost',
          body: [
            'An automated bottling line, built for one beer in huge volume, is now asked to bottle 40 different small-batch beers each week.',
            '<strong>What kind of cost does this mismatch mainly create?</strong>',
          ],
          choices: ['Opportunity cost of unused flexibility', 'Out-of-pocket changeover costs', 'No extra cost — it is a match'],
        },
      },
      {
        kind: 'solution', dur: 8, loop: true,
        objs: offDiag({ left: 'soft', right: 'green' }),
        text: {
          label: 'Solution: out-of-pocket changeover costs',
          body: [
            'A rigid, specialized line facing high variety sits <strong>below the diagonal</strong>: every switch between beers means stopping, cleaning and resetting — real money and lost output.',
            'The opposite mistake (a flexible shop with one product) wastes potential rather than cash: an opportunity cost.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L7 — Operations frontier and trade-offs
   * ================================================================ */
  function threeFirms(o) {
    o = o || {};
    const f = (id, x, y, lab, sub, tone, waste, queue, crew, idle) => [
      { type: 'machine', id, look: 'station', x, y, label: lab, sub, status: 'run', tone, crew, idle },
      { type: 'pile', id: id + 'w', unit: 'part', mat: 'm-red', x: x - 0.4, y: y + 1.6, cols: 3, rows: 2, n: waste, count: waste > 0.5 ? '{c2_waste}' : null, tone: 'red' },
      { type: 'pile', id: id + 'q', unit: 'box', x: x - 2.4, y: y - 0.3, cols: 2, rows: 2, n: queue },
    ];
    return [
      ...f('fA', -3.6, -2.4, '{c2_plantA}', '{c2_best}', 'green', 0, o.qa == null ? 1 : o.qa, o.crewA || 2, o.idleA || 0),
      ...f('fB', 0.2, -1.2, '{c2_plantB}', '{c2_behind}', 'amber', 4, 6, 2, 0),
      ...f('fC', 4.2, 0, '{c2_plantC}', '{c2_farBehind}', o.cTone || 'red', o.wc == null ? 12 : o.wc, o.qc == null ? 14 : o.qc, 2, 0),
      ...(o.extra || []),
    ];
  }
  function tps(o) {
    o = o || {};
    return [
      { type: 'belt', id: 'tb', path: [[-5.6, -0.4], [4.6, -0.4]] },
      { type: 'flow', id: 'tf', unit: 'garage', path: [[-5.6, -0.4, 0.32], [4.6, -0.4, 0.32]], gap: 0.8, speed: 0.8, mat: (t) => ['m-wall', 'm-red', 'm-blue', 'm-yellow'][Math.floor(t * 12) % 4] },
      ...[-3.6, -0.6, 2.4].map((x, i) => ({ type: 'machine', id: 'ts' + i, look: 'station', x, y: -1.8, status: 'run', crew: 1, label: i === 1 ? o.label || '{c2_tps}' : null, sub: i === 1 ? o.sub || '{c2_mixed}' : null, tone: 'green' })),
      { type: 'machine', id: 'tbd', look: 'board', x: 4.6, y: -2.4, w: 1.6, cols: [{ cards: ['m-yellow'] }, { cards: ['m-yellow'] }, { cards: ['m-yellow'] }] },
      ...(o.extra || []),
    ];
  }
  function recall() {
    return [
      { type: 'pile', id: 'cp', unit: 'part', mat: 'm-red', x: -5.4, y: -0.6, cols: 3, rows: 3, n: 18, label: '{c2_common}', count: '{c2_defect}', tone: 'red' },
      ...[-2.4, 0, 2.4].map((y, i) => [
        { type: 'flow', id: 'rp' + i, unit: 'part', mat: 'm-red', path: [[-4.0, 0], [-2.6, y]], gap: 0.5, speed: 0.6 },
        { type: 'belt', id: 'rb' + i, path: [[-2.4, y], [4.4, y]] },
        { type: 'flow', id: 'rf' + i, unit: 'garage', mat: ['m-wall', 'm-card', 'm-steel'][i], path: [[-2.4, y, 0.32], [4.4, y, 0.32]], gap: 0.8, speed: 0.6 },
      ]).flat(),
      bdg('rc', 1, 3.3, 0.2, '{c2_recall}', 'red', true),
    ];
  }
  function movies() {
    return [
      bld('bb', -3.6, -2.0, '{c2_blockbuster}', 'few stores', { w: 2.6, d: 1.8, h: 1.1, mat: 'm-ghost', tone: 'red' }),
      { type: 'flow', id: 'bbw', unit: 'person', path: [[-5.8, 1.2], [-3.6, 1.2], [-3.6, -1.0]], gap: 1.2, speed: 0.6 },
      ...[[1.0, -2.4], [3.6, -1.6], [1.0, 0.6], [3.6, 1.4], [5.6, -0.2]].map(([x, y], i) => ({ type: 'machine', id: 'rb' + i, look: 'board', x, y, w: 0.9, h: 0.8, cols: [{ cards: ['m-red', 'm-red'] }], label: i === 0 ? '{c2_redbox}' : null, sub: i === 0 ? '{c2_dollar}' : null, tone: 'green' })),
      ...[[1.0, -1.6], [3.6, -0.8], [1.0, 1.4], [3.6, 2.2]].map(([x, y], i) => ({ type: 'person', id: 'rp' + i, x, y, mat: 'm-green' })),
    ];
  }
  function wmcom() {
    return [
      bld('ss', -3.6, -2.0, '{c2_supercenter}', '≈ 100,000 items', { w: 2.6, d: 1.8, h: 1.1 }),
      { type: 'machine', id: 'wr1', look: 'rack', x: 1.4, y: -1.2, w: 2.0, n: 30, unit: 'doc', unitMat: 'm-blue', levels: 4, h: 1.8, label: '{c2_wmcom}', sub: '≈ 600,000 items' },
      { type: 'machine', id: 'wr2', look: 'rack', x: 3.6, y: -1.2, w: 2.0, n: 30, unit: 'doc', unitMat: 'm-red', levels: 4, h: 1.8 },
      { type: 'mover', id: 'wt', unit: 'truck', path: [[2.4, 0.6], [2.4, 3.0]], at: (t) => t },
      bdg('wb', -2.6, 2.2, 0.2, '500,000 books + 80,000 CDs online', 'blue'),
      bdg('wp', 2.6, 3.4, 0.2, '40% pick up free in store (2008)', 'green'),
    ];
  }

  PL.lesson('c2-frontier', {
    part: 'ch2', order: 70,
    title: 'The operations frontier and trade-offs',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: threeFirms(),
        text: {
          label: 'The frontier = today\'s best practice',
          body: [
            'Three firms with the <strong>same strategic priorities</strong> (same direction): they want the same mix of cost and responsiveness. Firm A runs a clean process — best practice; B has some waste and stock; C has piles of scrap and a long queue.',
            'The <strong>operations frontier</strong> is the set of best positions anyone in the industry has reached — world-class practice today. Firm A sits on it; C is farthest away and has the lowest <strong>operational effectiveness</strong>, measured as the distance to the frontier along its own direction.',
            '<strong>Positioning</strong> asks "what should we do and not do?" (rarely changes). <strong>Operational effectiveness</strong> asks "how can we design and run our processes better?"',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: threeFirms({ crewA: (t) => 2 + Math.round(2 * t), idleA: (t) => Math.round(2 * t), qa: 0, extra: [bdg('ta', -3.6, -2.4, 3.6, '{c2_faster}', 'amber')] }),
        text: {
          label: 'On the frontier you face trade-offs',
          body: [
            'Firm A wants even faster response. It is already best practice, so there is no waste left to remove: it must add spare capacity — extra people who are sometimes idle (white). Faster, but costlier.',
            'A <strong>trade-off</strong> = giving up some of one thing to get more of another. Because the frontier bulges outward, a firm <em>on</em> it must sacrifice one dimension to gain another.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: threeFirms({ wc: (t) => 12 * (1 - t), qc: (t) => 14 - 12 * t, cTone: (t) => (t > 0.8 ? 'green' : 'red'), extra: [bdg('tc', 4.2, 0, 3.6, PL.after(0.5, '{c2_both}'), 'green')] }),
        text: {
          label: 'Watch out: inside the frontier there is no trade-off',
          body: [
            'Firm C is far inside the frontier. Press play: it removes scrap and shrinks its queue. Cost falls <strong>and</strong> response improves at the same time — no sacrifice needed.',
            'Firms inside the frontier can improve several dimensions together. This is why firms that first copied Toyota said "trade-offs are dead": they were simply far from best practice.',
          ],
        },
      },
      {
        kind: 'example', dur: 8, loop: true,
        objs: tps(),
        text: {
          label: 'Example 2.3: Toyota moved the frontier',
          body: [
            'Late 1960s–early 1970s Japan: depressed economy, little space, small markets — so variety was a necessity. Taiichi Ohno and colleagues built the <strong>Toyota Production System</strong>: produce exactly what is needed, whatever the variety, exactly when needed.',
            'No room for error: it needs reliable suppliers and equipment, flexible production, high quality, and suppliers as flexible as Toyota. TPS reinvented Ford\'s flow with flexibility added — wide variety, high quality, low cost and short response together. It pushed the frontier outward.',
          ],
        },
      },
      {
        kind: 'example', dur: 8, loop: true,
        objs: tps({ label: '{c2_gbl}', sub: '{c2_switch}' }),
        text: {
          label: 'Toyota Global Body Line (2002)',
          body: [
            'Goal: build any product in any country in any volume. Vehicles flow faster through the body shop, and model switches and model changes take much less time.',
            'It improved efficiency <em>and</em> flexibility at once — moving the frontier again. World-class firms must keep improving just to hold their place, because technology keeps shifting the frontier outward.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: recall(),
        text: {
          label: 'Watch out: improving one dimension can hurt another',
          body: [
            'Toyota cut the cost of variety by using <strong>common parts</strong> across many models. Around 2009 that magnified a quality problem: about <strong>12 million</strong> cars were recalled across North America, Europe and Asia.',
            'Lesson: improving some dimensions must not damage others that customers value — here, quality.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: movies(),
        text: {
          label: 'The Internet moves frontiers: movies and groceries',
          body: [
            '<strong>Netflix</strong> mailed DVDs with far more variety than Blockbuster (customers wait), then added instant streaming. <strong>Redbox</strong> put vending kiosks in grocery stores and fast-food restaurants — many more locations than Blockbuster stores, limited variety, reserve online, <strong>$1 a day</strong>. Both moved the frontier: better responsiveness at lower cost.',
            'Groceries are different: Peapod and Tesco improved service with home delivery but at higher cost and less variety (Peapod ≈ 10,000 items vs ≈ 40,000 in a supermarket, 2003). Webvan, competing on price, failed.',
            'B2B: Walmart and P&G share demand, inventory and capacity data online (CPFR) — lower costs, better availability.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: wmcom(),
        text: {
          label: 'Example 2.5: Walmart.com',
          body: [
            'In 2003 a Supercenter stocked about <strong>100,000</strong> items; Walmart.com about <strong>600,000</strong> — mostly 500,000 book titles and 80,000 CDs kept in one central warehouse.',
            'Slow-moving, unpredictable items are cheapest to hold in one place (scale economies and <strong>inventory pooling</strong>, Chapters 6–7). So online gives more variety at lower cost: the frontier moves out. But very cheap items (a few dollars) were dropped — picking and shipping each order costs too much.',
            'Bricks and clicks: in 2008 about 40% of Walmart.com customers picked up orders free at a nearby store.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2], answer: 1 },
        objs: threeFirms({ cTone: 'accent', extra: [bdg('q', 4.2, 0, 3.6, '?', 'accent', true)] }),
        text: {
          label: 'Task: what does C\'s success prove?',
          body: [
            'Firm C copies some lean practices and, within a year, cuts its costs <em>and</em> its response time.',
            '<strong>What does this show?</strong>',
          ],
          choices: ['Trade-offs between cost and responsiveness no longer exist', 'C was far inside the frontier, so it faced no trade-off yet', 'C changed its strategic position'],
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: threeFirms({ wc: (t) => 12 * (1 - t), qc: (t) => 14 - 12 * t, cTone: 'green', extra: [bdg('q', 4.2, 0, 3.6, 'inside the frontier', 'green', true)] }),
        text: {
          label: 'Solution: C was inside the frontier',
          body: [
            'C improved both dimensions because it was removing <strong>waste</strong>, not trading one dimension for another. Its direction (priorities) did not change, so its position did not change either.',
            'Once C reaches best practice (like A), further gains will need either trade-offs or a new technology that moves the frontier itself.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L8 — Evolution of strategy and operations
   * ================================================================ */
  function travel() {
    return [
      bld('ny', -4.6, -2.2, '{c2_city1}', '', { w: 2, d: 1.4, h: 1.2 }),
      bld('bo', 4.6, 1.0, '{c2_city2}', '', { w: 2, d: 1.4, h: 1.2 }),
      { type: 'path', id: 'rd', path: [[-4.6, -1.2], [-4.6, 0], [3.4, 0], [3.4, 1.0]] },
      { type: 'mover', id: 'cart', unit: 'crate', mat: 'm-wood', path: [[-4.6, -1.2], [-4.6, 0], [3.4, 0], [3.4, 1.0]], at: (t) => t * 0.3, label: '{c2_cart}', tone: 'amber' },
      { type: 'mover', id: 'steam', unit: 'truck', mat: 'm-dark', path: [[-4.6, 2.4], [3.4, 2.4]], at: (t) => Math.min(1, t * 6), label: '{c2_steam}', tone: 'blue' },
      bdg('km', -0.6, -0.6, 0.2, '288 km (175 mi)', 'soft'),
    ];
  }
  function special() {
    const st = (id, x, y, mat) => ({ type: 'machine', id, look: 'station', x, y, status: 'run', crew: 1, mat });
    return [
      { type: 'zone', id: 'sz1', x: -6.2, y: -3.2, w: 12.4, d: 2.8, style: 'blue', label: '{c2_func}' },
      st('f1', -4.4, -2.0, 'm-red'), st('f2', -1.4, -2.0, 'm-blue'), st('f3', 1.6, -2.0, 'm-yellow'), st('f4', 4.6, -2.0, 'm-green'),
      { type: 'flow', id: 'ff', unit: 'part', path: [[-6, -1.5, 0.6], [6, -1.5, 0.6]], gap: 0.45, speed: 1.2 },
      { type: 'zone', id: 'sz2', x: -6.2, y: 0.2, w: 12.4, d: 2.8, style: 'green', label: '{c2_prod}' },
      ...[-4.4, -1.4, 1.6, 4.6].map((x, i) => ({ type: 'machine', id: 'p' + i, look: 'station', x, y: 1.4, status: 'run', crew: 1, mat: ['m-red', 'm-blue', 'm-yellow', 'm-green'][(Math.floor(i) + 1) % 4] })),
    ];
  }
  function parts() {
    return [
      { type: 'pile', id: 'pa', unit: 'part', x: -5.4, y: -2.4, cols: 4, rows: 3, n: 24, label: '{c2_parts}' },
      { type: 'pile', id: 'pb', unit: 'sheet', x: -5.4, y: 0.8, cols: 3, rows: 2, n: 12 },
      { type: 'flow', id: 'pf', unit: 'part', path: [[-3.6, -2.0], [0, -0.6]], gap: 0.5, speed: 0.8 },
      { type: 'machine', id: 'pm', look: 'press', x: -2.0, y: 1.4, status: 'run', label: 'stamping (1890s)', mat: 'm-red' },
      { type: 'machine', id: 'pas', look: 'station', x: 1.0, y: -0.6, status: 'run', crew: 1, label: 'assembly', sub: '{c2_noFit}', tone: 'green' },
      { type: 'flow', id: 'po', unit: 'part', mat: 'm-green', path: [[1.8, -0.6], [5.6, -0.6]], gap: 0.6, speed: 0.8 },
    ];
  }
  function ford(o) {
    const L = o.L;
    return [
      { type: 'machine', id: 'cs', look: 'station', x: -3.8, y: -1.8, crew: 2, status: 'run', label: '{c2_craftT}', sub: '12.5 {c2_hours}/car' },
      { type: 'pile', id: 'ch', unit: 'card', x: -5.4, y: 0.2, cols: 5, rows: 1, n: o.hoursOld, per: 0.5, label: '{c2_hours}', count: (n) => PL.F(n, 1) + ' {h}', tone: 'amber' },
      { type: 'pile', id: 'cc', unit: 'garage', mat: 'm-dark', x: -5.0, y: 2.0, cols: 4, rows: 1, n: o.carsOld, count: (n) => PL.F(Math.floor(n + 0.001), 0) + ' car', tone: 'soft' },
      { type: 'belt', id: 'fb', path: [[0.2, -1.2], [5.8, -1.2]] },
      { type: 'flow', id: 'ff', unit: 'garage', mat: 'm-dark', path: [[0.2, -1.2, 0.32], [5.8, -1.2, 0.32]], gap: 0.8, speed: L ? 0.9 : 0 },
      ...[1.4, 3.0, 4.6].map((x, i) => ({ type: 'person', id: 'fw' + i, x, y: -2.2, hat: true })),
      { type: 'sign', id: 'fs', x: 3.0, y: -2.4, z: 2.0, text: '{c2_fordLine}', sub: '1.5 {c2_hours}/car' },
      { type: 'pile', id: 'fh', unit: 'card', x: 1.2, y: 0.4, cols: 5, rows: 1, n: o.hoursNew, per: 0.5, label: '{c2_hours}', count: (n) => PL.F(n, 1) + ' {h}', tone: 'amber' },
      { type: 'pile', id: 'fc', unit: 'garage', mat: 'm-dark', x: 1.6, y: 2.0, cols: 9, rows: 1, n: o.carsNew, count: (n) => PL.F(Math.floor(n + 0.001), 0) + ' cars', tone: 'green' },
      ...(o.extra || []),
    ];
  }
  function sloan() {
    return [
      bld('ft', -3.6, -2.0, '{c2_modelT}', '1913–1927', { w: 2.6, d: 1.8, h: 1.1 }),
      { type: 'pile', id: 'ftp', unit: 'garage', mat: 'm-dark', x: -5.0, y: 0.8, cols: 5, rows: 2, n: 10 },
      bld('gm', 3.4, -1.2, '{c2_gm}', 'Sloan, 1927', { w: 2.6, d: 1.8, h: 1.1 }),
      { type: 'pile', id: 'gmp', unit: 'garage', x: 2.0, y: 1.4, cols: 5, rows: 1, n: 5, mats: ['m-red', 'm-blue', 'm-yellow', 'm-green', 'm-wall'] },
    ];
  }
  function eras() {
    const s = (id, x, y, lab, look) => ({ type: 'machine', id, look, x, y, label: lab, status: 'run', crew: 1, tone: 'accent' });
    return [
      s('e1', -4.5, -2.8, '{c2_e1}', 'press'), s('e2', -1.5, -1.4, '{c2_e2}', 'station'), s('e3', 1.5, 0, '{c2_e3}', 'scale'),
      { type: 'machine', id: 'e4', look: 'board', x: 4.5, y: 1.4, w: 1.6, cols: [{ cards: ['m-yellow'] }, { cards: ['m-yellow', 'm-yellow'] }], label: '{c2_e4}', tone: 'accent' },
      { type: 'flow', id: 'ef', unit: 'garage', path: [[-5.6, 3.1], [5.6, 3.1]], gap: 0.9, speed: 0.6 },
    ];
  }
  function erp() {
    const d = (id, x, y, lab) => ({ type: 'machine', id, look: 'desk', x, y, label: lab, crew: 1, crewAt: [0, -0.75] });
    return [
      { type: 'machine', id: 'eb', look: 'board', x: 0, y: -0.4, w: 2.2, cols: [{ cards: ['m-green', 'm-yellow'] }, { cards: ['m-blue', 'm-green'] }, { cards: ['m-red'] }], label: '{c2_erp}', tone: 'accent' },
      d('d1', -4.4, -2.6, '{c2_sales}'), d('d2', 4.2, -2.0, '{c2_plant}'), d('d3', -4.0, 2.2, '{c2_purch}'), d('d4', 4.4, 2.4, '{c2_finance}'),
      { type: 'flow', id: 'ed1', unit: 'doc', path: [[-3.6, -2.2], [-0.8, -0.6]], gap: 0.5, speed: 0.6 },
      { type: 'flow', id: 'ed2', unit: 'doc', path: [[0.8, -0.6], [3.6, -1.8]], gap: 0.5, speed: 0.6 },
      { type: 'flow', id: 'ed3', unit: 'doc', path: [[-0.8, 0], [-3.4, 1.8]], gap: 0.5, speed: 0.6 },
      { type: 'flow', id: 'ed4', unit: 'doc', path: [[0.8, 0], [3.8, 2.0]], gap: 0.5, speed: 0.6 },
    ];
  }

  PL.lesson('c2-evolution', {
    part: 'ch2', order: 80,
    title: 'The evolution of operations management',
    floor: FLOOR,
    steps: [
      {
        kind: 'example', dur: 8,
        objs: travel(),
        text: {
          label: 'Before 1765: the speed of a horse',
          body: [
            'From Greek and Roman times until the 18th century, little changed. On land nothing moved faster than a horse; at sea, faster than the wind. At the end of the 16th century, New York to Boston — <strong>288 km (175 miles)</strong> — took <strong>3 days</strong>.',
            'Then steam transport moved goods about <strong>20 times</strong> faster, and the telegraph removed the limit on the speed of information.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: special(),
        text: {
          label: '1765: the factory system',
          body: [
            'The industrial revolution ended the artisan and cottage-industry system with three innovations:',
            '<ul><li><strong>Adam Smith\'s division of labor</strong> — <em>functional specialization</em> (top: each person does one task). Better cost and quality, less flexibility. The alternative is <em>product specialization</em> (bottom: each person does every task for one product line).</li><li><strong>James Watt\'s steam engine</strong> — machines replace muscle.</li><li><strong>Centralizing work</strong> in one facility — economies of scale, later the assembly line.</li></ul>',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: parts(),
        text: {
          label: '1810: the American system — interchangeable parts',
          body: [
            'Eli Whitney, Samuel Colt and the Springfield armory made parts so precisely that any part fits any product: no custom fitting during assembly. Standardization begins.',
            'The 1890s "bicycle boom" added sheet-metal stamping and electrical-resistance welding — the tools Ford would need.',
          ],
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: ford({ L: true, hoursOld: (t) => 12.5 * t, carsOld: (t) => (t > 0.98 ? 1 : 0), hoursNew: (t) => 12.5 * t, carsNew: (t) => (12.5 * t) / 1.5, extra: [bdg('pf', 0, 3.4, 0.2, 'productivity = cars ÷ labor-hours', 'accent', true)] }),
        text: {
          label: 'Ford 1913: productivity = output ÷ labor-hours',
          body: [
            'On April 1, 1913, Ford\'s Highland Park plant started the first moving assembly line. Assembly labor per Model T fell from <strong>12.5</strong> to <strong>1.5</strong> labor-hours.',
            'Press play: both sides spend the same labor (amber hour cards pile up to 12.5 h). The old stand finishes <strong>1</strong> car; the moving line finishes <strong>12.5 ÷ 1.5 ≈ 8.3</strong> cars.',
            '<span class="f">productivity = cars ÷ labor-hours</span>',
            '<span class="f">before: 1 ÷ 12.5 = 0.08 car/h · after: 1 ÷ 1.5 ≈ 0.67 car/h → about 8.3× more</span>',
            'The fully integrated Rouge plant later turned raw materials into cash in <strong>36 hours</strong> — focused on one product, low cost, no variety ("any color as long as it\'s black").',
          ],
        },
      },
      {
        kind: 'edge',
        objs: sloan(),
        text: {
          label: 'Watch out: 1927 — variety beats pure cost',
          body: [
            'Ford\'s change from the Model T to the Model A (1927) ended its lead. Alfred Sloan\'s GM offered annual models and "a car for every purpose and every purse" — <strong>flexible mass production</strong>. Variety became the second mode of competition.',
            'The <strong>productivity dilemma</strong>: lower productivity with frequent product changes, or higher productivity with no variety.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: eras(),
        text: {
          label: 'Four competitive dimensions, in order',
          body: [
            '<strong>Taylor\'s scientific management</strong>: time-and-motion studies and the search for the "one best way" — it shaped Ford\'s line and industrial engineering, and led to statistical quality control (Shewhart, 1930s) and the Hawthorne studies (worker involvement).',
            'After WWII the US focused on demand and scale. In the 1970s–80s Japan added <strong>quality</strong> to cost, and TPS added a fourth dimension: <strong>time</strong> — giving TQM, JIT, time-based competition and reengineering.',
            'Order of appearance: <strong>cost</strong> (Ford) → <strong>variety</strong> (Sloan) → <strong>quality</strong> (Japan) → <strong>time</strong> (TPS).',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: erp(),
        text: {
          label: 'Information technology changes the rules',
          body: [
            '<strong>ERP</strong> systems track materials, orders, schedules, inventory and receivables across the whole firm, so functions plan together (plus CRM, MES, SRM).',
            '<strong>Goldcorp</strong> published its mine data and offered a prize for ideas; two Australian firms\' ideas raised production almost <strong>10-fold</strong>. <strong>Groupon</strong> (2008) sends local deals instantly and cheaply instead of slow print ads.',
            'Watch out: customers now expect much faster responses — Amazon and Zappos win with responsive processes.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 88, tol: 0.5 },
        objs: ford({ L: false, hoursOld: 12.5, carsOld: 1, hoursNew: 1.5, carsNew: 1, extra: [bdg('pf', 0, 3.4, 0.2, '12.5 h → 1.5 h : ? %', 'accent', true)] }),
        text: {
          label: 'Task: how big was Ford\'s cut?',
          body: [
            'Assembly labor per Model T fell from 12.5 labor-hours to 1.5 labor-hours.',
            '<strong>By what percentage did the labor per car fall?</strong>',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution', dur: 12,
        objs: ford({ L: true, hoursOld: (t) => 12.5 * t, carsOld: (t) => (t > 0.98 ? 1 : 0), hoursNew: (t) => 12.5 * t, carsNew: (t) => (12.5 * t) / 1.5, extra: [bdg('pf', 0, 3.4, 0.2, '(12.5 − 1.5) ÷ 12.5 = 88%', 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">(12.5 − 1.5) ÷ 12.5 = 11 ÷ 12.5 = 0.88 = 88%</span>',
            'An 88% cut in labor per car means the same workers build about 8.3 times as many cars. The line removed the last bottleneck — assembly — once interchangeable parts and sheet steel could supply unlimited components.',
          ],
        },
      },
    ],
  });

  /* ================================================================ *
   *  L9 — Service operations today
   * ================================================================ */
  function ovi() {
    return [
      bld('vil', -4.6, -2.2, '{c2_farmer}', 'India', { w: 2, d: 1.4, h: 0.9, mat: 'm-card' }),
      { type: 'pile', id: 'crop', unit: 'crate', mat: 'm-green', x: -5.4, y: 0.2, cols: 3, rows: 2, n: 8 },
      { type: 'person', id: 'farm', x: -3.4, y: 0.4, mat: 'm-yellow' },
      bld('m1', 3.4, -2.2, '{c2_market}', 'low price', { w: 2, d: 1.4, h: 0.9, tone: 'red' }),
      bld('m2', 4.2, 1.2, '{c2_market2}', 'high price', { w: 2, d: 1.4, h: 0.9, tone: 'green' }),
      { type: 'flow', id: 'info', unit: 'doc', mat: 'm-yellow', path: [[3.0, 0.4], [-3.0, 0.6]], gap: 0.6, speed: 1.2 },
      { type: 'mover', id: 'ftr', unit: 'truck', path: [[-3.6, 2.6], [2.8, 2.6]], at: (t) => t },
      bdg('ph', -0.6, -0.6, 1.0, '{c2_phone}', 'blue'),
    ];
  }
  function digital() {
    return [
      { type: 'machine', id: 'dw', look: 'rack', x: -4.6, y: -2.0, n: 15, unit: 'doc', unitMat: 'm-blue', label: '{c2_dvdBox}', tone: 'red' },
      { type: 'mover', id: 'dtr', unit: 'truck', path: [[-3.2, -0.8], [2.6, -0.8]], at: (t) => t * 0.6 },
      { type: 'machine', id: 'srv', look: 'rack', x: -4.6, y: 1.6, n: 0, label: '{c2_download}', tone: 'green' },
      { type: 'flow', id: 'dl', unit: 'doc', mat: 'm-green', path: [[-3.6, 1.6, 0.8], [3.6, 1.6, 0.8]], gap: 0.3, speed: 4 },
      bld('vh', 4.6, -0.2, '{c2_home}', '', { w: 2, d: 1.6, h: 1 }),
    ];
  }
  function auctions() {
    return [
      bld('ah', -3.8, -2.0, '{c2_auction}', '{c2_lots}', { w: 2.6, d: 1.8, h: 1.1 }),
      { type: 'pile', id: 'ab', unit: 'person', x: -2.6, y: 0.8, dir: [-1, 0], gap: 0.45, cols: 6, n: 12 },
      { type: 'pile', id: 'al', unit: 'crate', x: -5.6, y: 2.4, cols: 4, rows: 1, n: 4 },
      { type: 'machine', id: 'eb', look: 'desk', x: 3.2, y: -1.0, label: '{c2_ebay}', sub: '{c2_selfServe}', crew: 0, tone: 'green', status: 'run' },
      { type: 'flow', id: 'ef1', unit: 'doc', path: [[5.6, -3.0], [3.4, -1.0]], gap: 0.4, speed: 1.0 },
      { type: 'flow', id: 'ef2', unit: 'doc', path: [[0.6, 3.0], [2.8, -0.4]], gap: 0.4, speed: 1.0 },
      { type: 'flow', id: 'ef3', unit: 'part', mat: 'm-green', path: [[3.8, -0.4], [5.8, 2.6]], gap: 0.5, speed: 1.0 },
      bdg('ebn', 3.4, 3.2, 0.2, '$10.6B sold, H1 2005 (US)', 'green'),
    ];
  }
  function mcd() {
    return [
      { type: 'machine', id: 'cc', look: 'desk', x: -3.6, y: -1.6, label: '{c2_center}', crew: 4, crewAt: [0, -0.75], idle: 0, status: 'run', tone: 'blue' },
      ...[[2.4, -2.4], [4.6, -0.2], [2.4, 2.0]].map(([x, y], i) => [
        { type: 'machine', id: 'r' + i, look: 'building', x, y, w: 1.6, d: 1.2, h: 0.8, mat: 'm-yellow', label: i === 0 ? '{c2_rest}' : null },
        { type: 'flow', id: 'rf' + i, unit: 'doc', path: [[-2.8, -1.6], [x - 0.9, y]], gap: 0.5, speed: 1.0 },
      ]).flat(),
    ];
  }
  function tele() {
    return [
      { type: 'machine', id: 'mh', look: 'building', x: -4.0, y: -1.8, w: 2.6, d: 1.8, h: 1.2, icon: 'cross', label: '{c2_eyeHosp}', sub: '1 ophthalmologist', tone: 'blue' },
      ...[[1.6, -2.6], [4.4, -1.0], [1.6, 1.0], [4.4, 2.6]].map(([x, y], i) => [
        { type: 'machine', id: 'vc' + i, look: 'desk', x, y, crew: 1, crewAt: [0, -0.75], label: i === 0 ? '{c2_vision}' : null, sub: i === 0 ? '{c2_para}' : null },
        { type: 'pile', id: 'vq' + i, unit: 'person', x: x - 0.8, y: y + 0.6, dir: [-1, 0], gap: 0.4, cols: 3, n: 2 },
        { type: 'flow', id: 'vl' + i, unit: 'doc', mat: 'm-blue', path: [[-2.6, -1.8, 0.8], [x - 0.6, y, 0.8]], gap: 0.6, speed: 1.5 },
      ]).flat(),
      bdg('tv', -3.4, 2.6, 0.2, 'access ×10 · cost ÷10', 'green', true),
    ];
  }

  PL.lesson('c2-services', {
    part: 'ch2', order: 90,
    title: 'The opportunity in service operations',
    floor: FLOOR,
    steps: [
      {
        kind: 'example', dur: 8,
        objs: ovi(),
        text: {
          label: 'More access at lower cost: Nokia Ovi Life Tools',
          body: [
            'Internet and phones let service processes reach more people while cutting cost and response time — at the high end and at the very low end.',
            'With Nokia\'s Ovi Life Tools (China, India, Indonesia, Nigeria), Indian farmers get weather and wholesale prices by phone for <strong>under $1.50 a month</strong>. They pick where and when to sell (Market B, not A) to maximize revenue. Customers this poor can be served only by very low-cost processes.',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: digital(),
        text: {
          label: 'Digital goods skip the physical process',
          body: [
            'December 2010, Amazon: <em>Monk</em> Season 1 cost <strong>$34.49</strong> on DVD but <strong>$11.88</strong> as a download.',
            'The download needs no pressing, packing, warehouse or truck: fewer resources and instant delivery. The DVD truck is still on the road while the download has long arrived.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: auctions(),
        text: {
          label: 'Standardize and automate: eBay',
          body: [
            'A traditional auction is customized, starts only when the seller arrives, and needs bidders in the room — so only big lots are worth auctioning.',
            'eBay standardized everything except the seller, the product description and the reserve price, and automated the rest. Sellers serve themselves and buyers bid from anywhere, so items worth a few dollars became worth auctioning. US members sold about <strong>$10.6B</strong> in the first half of 2005.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: mcd(),
        text: {
          label: 'Keep expensive resources busy: remote order taking',
          body: [
            'Some McDonald\'s drive-throughs send your order to a central center of specially trained order takers; the order appears instantly on the restaurant\'s screen.',
            'Any idle order taker can serve any restaurant (<strong>pooling</strong>), so fewer people are needed: labor cost fell and service improved.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: tele(),
        text: {
          label: 'Aravind telemedicine',
          body: [
            'Old model: eye camps about twice a year, covering <strong>under 10%</strong> of rural need.',
            'New model: vision centers staffed by paramedics trained for standardized tasks; difficult cases go by <strong>video link</strong> to an ophthalmologist at the main hospital. One scarce expert serves several centers, so the expert stays busy while simple work moves close to patients.',
            'Reported result: access up more than <strong>10 times</strong>, and the cost of access for poor patients down <strong>10-fold</strong>.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 65.6, tol: 0.3 },
        objs: digital(),
        text: {
          label: 'Task: how much cheaper is digital?',
          body: [
            '<em>Monk</em> Season 1: <strong>$34.49</strong> on DVD, <strong>$11.88</strong> to download.',
            '<strong>By what percentage is the download cheaper than the DVD?</strong> (one decimal)',
          ],
          unit: '%',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: [...digital(), bdg('s', 0, 3.3, 0.2, '(34.49 − 11.88) ÷ 34.49 = 65.6%', 'green', true)],
        text: {
          label: 'Solution',
          body: [
            '<span class="f">saving = 34.49 − 11.88 = $22.61</span>',
            '<span class="f">22.61 ÷ 34.49 = 0.656 = 65.6%</span>',
            'About two thirds of the DVD price paid for physical production and distribution. Removing those activities is the service-operations opportunity in one number.',
          ],
          note: { title: 'Chapter takeaway', text: 'Strategic fit in three steps: (1) prioritize customer needs (cost, quality, variety, time); (2) derive the competencies needed; (3) design the process that delivers them — and keep improving, because the frontier keeps moving.' },
        },
      },
    ],
  });
})();
