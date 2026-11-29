/* Chapter 1 — Products, processes and performance. */
(function () {
  'use strict';
  const PL = window.PL;

  PL.words({
    c1_suppliers: 'Suppliers', c1_customers: 'Customers', c1_receive: 'Receive', c1_shelves: 'Shelves', c1_pick: 'Pick', c1_pack: 'Pack',
    c1_orders: 'Order taking', c1_inputs: 'INPUTS', c1_outputs: 'OUTPUTS', c1_activity: 'activity', c1_buffer: 'buffer',
    c1_capital: 'capital', c1_labor: 'labor', c1_info: 'information', c1_notFound: 'item not found!', c1_wrongShelf: 'wrong shelf',
    c1_flowUnit: 'Flow unit', c1_book: 'book', c1_order: 'customer order', c1_dollar: 'dollar ($)',
    c1_goodsIn: 'goods + orders', c1_goodsOut: 'filled orders', c1_cash: 'cash', c1_cashCycle: 'Cash cycle',
    c1_er: 'Emergency room', c1_reception: 'Registration', c1_waiting: 'Waiting room', c1_doctor: 'Doctor', c1_patient: 'patient',
    c1_table: 'Packing table', c1_warehouse: 'Warehouse', c1_company: 'Company',
    c1_route1: 'route 1', c1_route2: 'route 2', c1_wait: 'waiting = waste', c1_hand: 'hand-off',
    c1_weld: 'Weld', c1_drill: 'Drill', c1_gun: 'worker + gun', c1_oneWorker: 'one worker, two activities',
    c1_village: 'Village eye camp', c1_bus: 'Aravind bus', c1_aravind: 'Aravind', c1_nurses: 'Nurses', c1_surgeon: 'Surgeon',
    c1_free: 'free', c1_paid: 'paying',
    c1_walmart: 'Walmart', c1_ebay: 'eBay', c1_netflix: 'Netflix', c1_blockbuster: 'Blockbuster',
    c1_revenue: 'Revenue', c1_costs: 'Costs', c1_profit: 'Profit', c1_valueGap: 'value − cost',
    c1_financial: 'Financial', c1_external: 'External (customers)', c1_internal: 'Internal (process)', c1_lagging: 'lagging', c1_leading: 'leading, controllable',
    c1_unhappy: 'Dissatisfied customers', c1_complain: 'Complaints desk', c1_lostForever: 'lost forever', c1_newCost: 'new customer = 5× cost',
    c1_airline: 'Airline', c1_reserv: 'Reservations', c1_callc: 'Call center', c1_utility: 'Electric utility',
    c1_mcd: 'Fast food', c1_fine: 'Fine dining', c1_longMeal: 'long, slow meal', c1_bad: 'disappointed', c1_good: 'delighted',
    c1_plant: 'Plant', c1_price: 'price', c1_service: 'service', c1_insurance: 'insurance', c1_disposal: 'disposal',
    c1_cost: 'COST', c1_time: 'TIME', c1_variety: 'VARIETY', c1_quality: 'QUALITY',
    c1_onShelf: 'On the shelf', c1_inDC: 'In a warehouse', c1_mto: 'Made to order', c1_svc: 'Service desk',
    c1_rt0: '≈ 0', c1_rtT: 'transport', c1_rtPT: 'production + transport', c1_rtQ: 'wait for a free clerk',
    c1_gm: 'GM: 4 product lines', c1_ferrari: 'Ferrari: sports cars only', c1_compact: 'compacts', c1_sports: 'sports', c1_luxury: 'luxury', c1_suv: 'SUVs',
    c1_mtbf: 'MTBF: running', c1_mttr: 'MTTR: repairing', c1_machine: 'Machine', c1_repair: 'repair crew',
    c1_reliable: 'reliable delivery', c1_unreliable: 'unreliable delivery', c1_promised: 'promised day', c1_early: 'early', c1_onTime: 'on time', c1_late: 'late',
    c1_pCost: 'process cost', c1_pTime: 'flow time', c1_pFlex: 'flexibility', c1_pQual: 'process quality',
    c1_aCost: '→ product cost', c1_aTime: '→ response time', c1_aVar: '→ variety', c1_aQual: '→ quality',
    c1_processing: 'processing', c1_waitingT: 'waiting', c1_flowTime: 'flow time',
    c1_mcmaster: 'McMaster-Carr', c1_shouldice: 'Shouldice Hospital', c1_hernia: 'hernia only', c1_rejected: 'risk factor: rejected', c1_many: 'any patient',
    c1_steel: 'Steel mill', c1_repairShop: 'Auto repair shop', c1_fixed: 'output hard to change', c1_flexOut: 'cars/day easy to change',
    c1_corolla: 'Corolla: plant in each market', c1_ferrariPlant: 'Ferrari: one plant, Italy', c1_line: 'assembly line', c1_craft: 'skilled craft team',
    c1_europe: 'Europe supplier', c1_asia: 'Asia supplier', c1_zara: 'Zara', c1_fast: 'fast, costly', c1_slow: 'slow, cheap',
    c1_filler: 'Cereal filler', c1_scale: 'Scale: weight vs target', c1_normal: 'normal variation', c1_fault: 'malfunction!',
    c1_dvd: 'DVD warehouse', c1_usps: 'USPS', c1_home: 'Customer home', c1_tracked: 'tracked to here', c1_cares: 'customer cares here',
    c1_q1: '1 Design', c1_q2: '2 Metrics', c1_q3: '3 Planning', c1_q4: '4 Control', c1_q5: '5 Improvement',
    c1_jobShop: 'Job shop', c1_flowShop: 'Flow shop', c1_deptA: 'A', c1_deptB: 'B', c1_deptC: 'C', c1_deptD: 'D',
    c1_p1: 'product 1: A→D→B', c1_p2: 'product 2: C→B→A', c1_line1: 'line 1: A D B', c1_line2: 'line 2: C B A', c1_dup: 'A, B duplicated',
    c1_ford: 'Discrete: assembly line', c1_refinery: 'Continuous: refinery', c1_intro: 'Introduction', c1_mature: 'Maturity', c1_decline: 'Decline',
    c1_setup: 'changeover', c1_groups: 'machine groups',
  });

  const bdg = (id, x, y, z, text, tone, big) => ({ type: 'badge', id, x, y, z, text, tone, big });
  const sgn = (id, x, y, z, text, sub, tone) => ({ type: 'sign', id, x, y, z, text, sub, tone });
  const FLOOR = [-6.6, -3.6, 13.2, 7.2];

  /* ================================================================ *
   *  Warehouse used in lessons 1–3 (the book's Amazon example)
   * ================================================================ */
  function amazon(o) {
    o = o || {};
    const dim = (g) => !!(o.dim && o.dim.includes(g));
    const hl = o.hl || {};
    return [
      { type: 'zone', id: 'bnd', x: -4.6, y: -3.4, w: 10.15, d: 5, label: o.bndLabel || '{processBoundary}', style: o.bnd || 'dash', dim: dim('bnd') },
      { type: 'machine', id: 'tin', look: 'truck', x: -5.7, y: 1.7, axis: 'y', dir: 1, label: '{c1_suppliers}', dim: dim('io') },
      { type: 'flow', id: 'fin', unit: 'box', path: [[-5.7, 0.55], [-5.7, 0.2], [-4.4, 0.2]], gap: 0.6, speed: 0.7, dim: dim('flow') },
      { type: 'machine', id: 'recv', look: 'station', x: -3.6, y: 0, label: '{c1_receive}', crew: 1, status: o.recvStatus || 'run', tone: hl.recv, dim: dim('act') },
      { type: 'flow', id: 'f1', unit: 'box', path: [[-2.8, 0], [-1.8, 0]], gap: 0.55, speed: 0.6, dim: dim('flow') },
      { type: 'machine', id: 'rack', look: 'rack', x: -0.9, y: 0, n: 18, unit: 'box', label: '{c1_shelves}', tone: hl.rack, dim: dim('buf') },
      { type: 'flow', id: 'f2', unit: 'box', path: [[0, 0], [0.95, 0]], gap: 0.55, speed: 0.6, dim: dim('flow') },
      { type: 'machine', id: 'pick', look: 'station', x: 1.7, y: 0, label: '{c1_pick}', crew: 1, status: o.pickStatus || 'run', tone: hl.pick, dim: dim('act') },
      { type: 'pile', id: 'picked', unit: 'kit', x: 2.75, y: -0.2, cols: 2, rows: 2, n: 4, dim: dim('buf') },
      { type: 'machine', id: 'pack', look: 'station', x: 4.25, y: 0, label: '{c1_pack}', crew: 1, status: 'run', tone: hl.pack, dim: dim('act') },
      { type: 'pile', id: 'packed', unit: 'box', x: 5.05, y: 0.75, cols: 2, rows: 1, n: 4, dim: dim('buf') },
      { type: 'flow', id: 'fout', unit: 'box', mat: 'm-green', path: [[5.5, 0.9], [5.9, 0.9], [5.9, 1.0]], gap: 0.3, speed: 0.3, dim: dim('flow') },
      { type: 'machine', id: 'tout', look: 'truck', x: 5.9, y: 2.0, axis: 'y', dir: 1, label: '{c1_customers}', dim: dim('io') },
      { type: 'machine', id: 'desk', look: 'desk', x: 3.6, y: -2.6, label: '{c1_orders}', crew: 1, crewAt: [0, -0.75], tone: hl.desk, dim: dim('info') },
      { type: 'flow', id: 'fdoc', unit: 'doc', path: [[2.9, -2.4], [1.7, -2.4], [1.7, -0.75]], gap: 0.45, speed: 0.4, dim: dim('info') },
      ...(o.extra || []),
    ];
  }

  /* ---------------------------------------------------------------- *
   *  L1 — What is a process: inputs, outputs, flow units
   * ---------------------------------------------------------------- */
  PL.lesson('c1-process-view', {
    part: 'ch1', order: 10,
    title: 'What is a process: inputs, outputs, flow units',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: amazon({ bnd: 'fill', dim: ['act', 'buf', 'info'], extra: [bdg('bi', -5.7, 1.7, 2.9, '{c1_inputs}', 'blue', true), bdg('bo', 4.4, 3.2, 0.3, '{c1_outputs}', 'green', true)] }),
        text: {
          label: 'A process turns inputs into outputs',
          body: [
            'A <strong>process</strong> is any transformation of inputs into outputs. From far away it is a black box: things go in on one side and come out changed on the other.',
            'This is an online retailer\'s warehouse (the book uses Amazon). A truck brings goods from suppliers; another takes filled orders to customers. The dashed line is the <strong>process boundary</strong>: everything inside it is "the process".',
          ],
          note: { title: 'Five elements', text: 'Every process is described by: inputs & outputs, flow units, a network of activities and buffers, resources, and an information structure. This lesson covers the first two.' },
        },
      },
      {
        kind: 'example', dur: 6,
        objs: amazon({ extra: [bdg('bi', -5.7, 1.7, 2.9, '{c1_goodsIn}', 'blue'), bdg('bo', 4.4, 3.2, 0.3, '{c1_goodsOut}', 'green')] }),
        text: {
          label: 'Inputs and outputs',
          body: [
            '<strong>Inputs</strong> flow in from the environment: raw materials, parts, energy, data, or customers who need service. Here: goods from suppliers plus customer orders.',
            '<strong>Outputs</strong> leave the process: finished products, processed information, satisfied customers — and also by-products such as scrap or pollution.',
            '<ul><li>Auto plant: engines, tires, chassis in → cars out to dealers.</li><li>Accounting: data in → financial statements out.</li><li>Billing and collection: accounts receivable in → cash out.</li></ul>',
          ],
        },
      },
      {
        kind: 'concept', dur: 9, loop: true,
        objs: amazon({ extra: [bdg('fu', 0.4, 2.6, 0.2, (t) => '{c1_flowUnit}: ' + ['{c1_book}', '{c1_order}', '{c1_dollar}'][Math.min(2, Math.floor(t * 3))], 'accent', true)] }),
        text: {
          label: 'The flow unit',
          body: [
            'The <strong>flow unit</strong> is the thing we follow through the process. Choose it first: every later number (time, inventory, rate) is counted in it.',
            'The same warehouse can be studied in <strong>books</strong>, in <strong>customer orders</strong>, or in <strong>dollars</strong>. Watch the badge switch: the building does not change, only what we count.',
          ],
        },
      },
      {
        kind: 'example', dur: 9, loop: true,
        objs: amazon({ extra: [bdg('fu', 0.4, 2.6, 0.2, (t) => ['Order fulfilment: order received → delivered', 'Production: raw material → finished product', 'Customer service: customer arrives → leaves', 'Cash cycle: money spent → revenue collected'][Math.min(3, Math.floor(t * 4))], 'accent')] }),
        text: {
          label: 'Book table: processes and their flow units',
          body: [
            'Each process has a natural flow unit and a natural start and end point:',
            '<ul><li>Order fulfilment — <strong>orders</strong>: order received → product delivered</li><li>Production — <strong>products</strong>: raw materials received → finished product</li><li>Outbound logistics — <strong>products</strong>: end of production → delivery</li><li>Supply cycle — <strong>supplies</strong>: purchase order issued → supplies received</li><li>Customer service — <strong>customers</strong>: arrival → departure</li><li>New product development — <strong>projects</strong>: need recognized → launch</li><li>Cash cycle — <strong>cash</strong>: money spent → revenue collected</li></ul>',
          ],
        },
      },
      {
        kind: 'edge',
        objs: amazon({ bnd: 'dash', bndLabel: '{c1_warehouse}', extra: [
          { type: 'zone', id: 'nest1', x: 3.3, y: -0.8, w: 2.6, d: 2.3, label: '{c1_table}', style: 'glow' },
          { type: 'zone', id: 'nest3', x: -6.4, y: -3.55, w: 12.8, d: 6.95, label: '{c1_company}', style: 'blue' }] }),
        text: {
          label: 'Watch out: processes nest',
          body: [
            'Where you draw the boundary decides what "the process" is. The packing table is a process (open boxes in, sealed boxes out). The whole warehouse is a process. The whole company — warehouse, trucks, website — is a process too.',
            'Book example: one seat-installation station on a car assembly line is a process, and so is the whole line. An organization is a process made of connected sub-processes.',
          ],
          note: { title: 'Practical rule', text: 'Before measuring anything, say out loud: which boundary, and which flow unit. Two people who draw different boundaries will get different numbers.' },
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2, 3], answer: 1 },
        objs: amazon({ dim: ['act', 'buf', 'info', 'flow'], bnd: 'fill', bndLabel: '{c1_cashCycle}', extra: [bdg('q', 0.4, 2.7, 0.3, '{c1_flowUnit}: ?', 'accent', true)] }),
        text: {
          label: 'Task: pick the flow unit',
          body: [
            'The finance team wants to study the <strong>cash cycle</strong> of this warehouse: from the moment money is spent on goods and wages until the customer\'s payment is collected.',
            '<strong>Which flow unit should they follow?</strong>',
          ],
          choices: ['Customer orders', 'Cash (dollars)', 'Customers', 'Projects'],
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: amazon({ bnd: 'fill', bndLabel: '{c1_cashCycle}', extra: [
          { type: 'flow', id: 'cash', unit: 'coin', path: [[-5.7, 3.2], [5.0, 3.2], [5.0, 1.6]], gap: 0.6, speed: 0.8 },
          bdg('q', 0.4, 2.7, 0.3, '{c1_flowUnit}: {c1_cash}', 'green', true)] }),
        text: {
          label: 'Solution: cash',
          body: [
            'The cash cycle starts when <strong>money is spent</strong> (costs) and ends when <strong>revenue is collected</strong>, so the flow unit is a <strong>dollar</strong>.',
            'Same building, same trucks — but now we follow coins, not boxes. Orders would fit order fulfilment; customers would fit customer service; projects fit new product development.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L2 — Network of activities and buffers
   * ---------------------------------------------------------------- */
  function er(o) {
    o = o || {};
    return [
      { type: 'machine', id: 'erb', look: 'building', x: -4.6, y: -2, w: 2.6, d: 1.8, h: 1.2, icon: 'cross', label: '{c1_er}' },
      { type: 'flow', id: 'ein', unit: 'person', path: [[-5.8, 2.6], [-3.6, 2.6], [-3.6, 0.7]], gap: 0.9, speed: 0.7 },
      { type: 'machine', id: 'reg', look: 'desk', x: -2.8, y: 0, label: '{c1_reception}', sub: o.regSub, crew: 1, crewAt: [0, -0.75], tone: o.regTone },
      { type: 'pile', id: 'wait', unit: 'person', x: 2.1, y: 0.5, dir: [-1, 0], gap: 0.5, cols: 7, n: 7, label: '{c1_waiting}', count: o.waitCount, tone: o.waitTone },
      { type: 'machine', id: 'doc', look: 'desk', x: 4, y: -0.2, label: '{c1_doctor}', sub: o.docSub, crew: 1, crewAt: [0, -0.75], tone: o.docTone },
      { type: 'flow', id: 'eout', unit: 'person', mat: 'm-green', path: [[4.8, 0.4], [5.8, 0.4], [5.8, 2.8]], gap: 0.9, speed: 0.7 },
      ...(o.extra || []),
    ];
  }
  /* job-shop style network with two routes */
  function routes(o) {
    const st = (id, x, y, lab, mat) => ({ type: 'machine', id, look: 'station', x, y, label: lab, mat, crew: 1, status: 'run' });
    return [
      st('nA', -4.4, -2.2, '{c1_deptA}', 'm-red'), st('nB', 1.4, -2.4, '{c1_deptB}', 'm-blue'), st('nC', -4.4, 1.8, '{c1_deptC}', 'm-yellow'), st('nD', 4.6, 1.6, '{c1_deptD}', 'm-green'),
      { type: 'path', id: 'r1', path: [[-4.4, -2.2], [4.6, 1.6], [1.4, -2.4]] },
      { type: 'path', id: 'r2', path: [[-4.4, 1.8], [1.4, -2.4], [-4.4, -2.2]] },
      { type: 'mover', id: 'm1', unit: 'kit', mat: 'm-red', path: [[-4.4, -1.5, 0.5], [4.6, 2.3, 0.5], [1.4, -1.7, 0.5]], at: (t) => t, label: '{c1_route1}', tone: 'red' },
      { type: 'mover', id: 'm2', unit: 'kit', mat: 'm-blue', path: [[-4.4, 2.5, 0.5], [1.4, -1.7, 0.5], [-4.4, -1.5, 0.5]], at: (t) => t, label: '{c1_route2}', tone: 'blue' },
      ...(o && o.extra || []),
    ];
  }

  PL.lesson('c1-network', {
    part: 'ch1', order: 20,
    title: 'Network of activities and buffers',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: amazon({ dim: ['io', 'info', 'buf'], extra: [bdg('a1', -3.6, 0, 2.75, '{c1_activity}', 'green'), bdg('a2', 1.7, 0, 2.75, '{c1_activity}', 'green'), bdg('a3', 4.25, 0, 2.75, '{c1_activity}', 'green')] }),
        text: {
          label: 'Activities: the building blocks',
          body: [
            'An <strong>activity</strong> is the simplest transformation in a process. We treat it as a small black box: receive, pick, pack.',
            'How small "simplest" is depends on your view. In a supply chain a whole firm can be one activity. In a detailed study: spot-welding sheet metal to a chassis, an airport check-in, entering cost data, receiving an electronic funds transfer.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: amazon({ dim: ['io', 'info', 'act'], extra: [bdg('b1', -0.9, 0.7, 0.2, '{c1_buffer}', 'amber'), bdg('b2', 2.95, 0.9, 0.2, '{c1_buffer}', 'amber'), bdg('b3', 5.3, 1.6, 0.2, '{c1_buffer}', 'amber')] }),
        text: {
          label: 'Buffers: where flow units wait',
          body: [
            'A <strong>buffer</strong> holds flow units that have finished one activity and wait for the next: goods on the shelves, picked orders waiting for packing, sealed boxes waiting for the truck.',
            'A buffer does not have to be a physical place: customer orders waiting in a computer queue are a buffer too. Storage is a special activity that simply delays the unit in time.',
          ],
          note: { title: 'Inventory', text: 'All flow units inside the boundary — in activities plus in buffers — make up the process inventory (Chapter 3).' },
        },
      },
      {
        kind: 'concept', dur: 8, loop: true,
        objs: routes(),
        text: {
          label: 'Precedence and routes',
          body: [
            '<strong>Precedence relationships</strong> say which activities must finish before others can start. An order cannot be packed before it is picked. They strongly drive how long the process takes.',
            'In a firm with several products, each product follows its own <strong>route</strong> through the network. Here product 1 visits A → D → B, product 2 visits C → B → A (the book\'s Figure 1.2 idea). They share resources but not the order of visits.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: amazon({ dim: ['io', 'info'], hl: { recv: 'red', pick: 'red' }, pickStatus: (t) => (t > 0.55 ? 'alert' : 'run'), extra: [
          { type: 'mover', id: 'lost', unit: 'box', mat: 'm-red', path: [[-2.8, 0.6, 0], [-2, 1.1, 0], [-2, 1.9, 0]], at: (t) => Math.min(1, t * 2) },
          bdg('ws', -2, 1.9, 0.9, PL.after(0.5, '{c1_wrongShelf}'), 'red'),
          bdg('nf', 1.7, 0, 2.75, PL.after(0.55, '{c1_notFound}'), 'red')] }),
        text: {
          label: 'Watch out: activities depend on each other',
          body: [
            'A worker at receiving puts an item on the wrong shelf. Nothing looks wrong at receiving. Later the picker goes to the right shelf and finds nothing — the customer\'s order stalls.',
            'Book point (Amazon): picking depends on accurate receiving and replenishment. Fixing the picking station would not help; the error was made two activities earlier. Every process in the chain must be aligned.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: amazon({ dim: ['io', 'info', 'act'], extra: [bdg('w1', -0.9, 0.7, 0.2, '{c1_wait}', 'red'), bdg('w2', 2.95, 0.9, 0.2, '{c1_hand}', 'amber'), bdg('w3', 5.3, 1.6, 0.2, '{c1_hand}', 'amber')] }),
        text: {
          label: 'Watch out: the waste hides in the buffers',
          body: [
            'Buffers mark the <strong>hand-offs</strong> between people, activities and departments. This is usually where most of the time is lost and where most improvement is possible.',
            '<strong>Value stream mapping</strong> draws exactly this network of activities and buffers and marks which steps add value for the customer and which are waste — such as waiting on a shelf.',
          ],
          note: { title: 'Customer-aware', text: 'The process view always includes the customer at the end of the flow, across departments — not just one function\'s piece.' },
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2, 3], answer: 2 },
        objs: er({ waitTone: 'accent', extra: [bdg('q', -0.6, 0.5, 2.6, '?', 'accent', true)] }),
        text: {
          label: 'Task: name the element',
          body: [
            'An emergency room. Patients register at the desk, sit in the waiting room, and then see a doctor.',
            '<strong>In the process view, what is the waiting room full of registered patients?</strong>',
          ],
          choices: ['An input', 'An activity', 'A buffer', 'A resource'],
        },
      },
      {
        kind: 'solution',
        objs: er({ waitTone: 'amber', waitCount: '= {c1_buffer}', regTone: 'green', regSub: '{c1_activity}', docTone: 'green', docSub: '{c1_activity}', extra: [
          bdg('s3', -1.4, 2.9, 0.3, '{c1_flowUnit}: {c1_patient}', 'blue', true)] }),
        text: {
          label: 'Solution: a buffer',
          body: [
            'Registered patients have <strong>finished one activity</strong> (registration) and <strong>wait for the next</strong> (the doctor). That is exactly a <strong>buffer</strong>.',
            'The flow unit is the patient (who is also the input). Registration and examination are activities; the clerk, the doctor and the rooms are resources.',
            'The book\'s examples: a registered ER patient in the waiting room, and painted cars stored before final assembly.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L3 — Resources and information structure (+ Aravind)
   * ---------------------------------------------------------------- */
  function weld(o) {
    return [
      { type: 'machine', id: 'w1', look: 'press', x: -2.2, y: 0, label: '{c1_weld}', sub: o.sub1, status: 'run', mat: 'm-red' },
      { type: 'machine', id: 'w2', look: 'station', x: 2.2, y: 0, label: '{c1_drill}', sub: o.sub2, status: 'run' },
      { type: 'mover', id: 'wk', unit: 'worker', mat: 'm-blue', path: [[-2.2, 1.0], [2.2, 1.0], [-2.2, 1.0]], at: (t) => t },
      { type: 'pile', id: 'wp', unit: 'sheet', x: -5, y: -0.4, cols: 2, rows: 2, n: 8 },
      { type: 'flow', id: 'wf', unit: 'sheet', path: [[-4, 0], [-3, 0]], gap: 0.7, speed: 0.4 },
      { type: 'flow', id: 'wf2', unit: 'sheet', path: [[-1.4, 0], [1.4, 0]], gap: 0.8, speed: 0.4 },
      { type: 'flow', id: 'wf3', unit: 'sheet', mat: 'm-green', path: [[3, 0], [5.5, 0]], gap: 0.8, speed: 0.4 },
      ...(o.extra || []),
    ];
  }
  function aravind(o) {
    o = o || {};
    return [
      { type: 'machine', id: 'camp', look: 'building', x: -4.6, y: -2.1, w: 2.2, d: 1.6, h: 1, label: '{c1_village}', mat: 'm-card' },
      { type: 'mover', id: 'bus', unit: 'truck', mat: 'm-yellow', path: [[-4.6, 0.6], [-4.6, 2.2], [-1.6, 2.2]], at: (t) => Math.min(1, t * 1.4), label: '{c1_bus}', tone: 'amber' },
      { type: 'machine', id: 'hosp', look: 'building', x: 3.6, y: -2.2, w: 3, d: 1.8, h: 1.3, icon: 'cross', label: '{c1_aravind}' },
      { type: 'pile', id: 'pts', unit: 'person', x: -0.6, y: 0.5, dir: [-1, 0], gap: 0.45, cols: 6, n: o.n || 12, mats: o.mats },
      { type: 'machine', id: 'nurse', look: 'desk', x: 0.7, y: 0.2, label: '{c1_nurses}', crew: 2, crewAt: [0, -0.75] },
      { type: 'machine', id: 'surg', look: 'station', x: 4.0, y: 0.5, label: '{c1_surgeon}', sub: o.surgSub, crew: 1, crewMat: 'm-green', status: 'run', tone: o.surgTone },
      { type: 'flow', id: 'aout', unit: 'person', mat: 'm-green', path: [[4.6, 0.8], [5.8, 0.8], [5.8, 2.8]], gap: 0.8, speed: 0.6 },
      ...(o.extra || []),
    ];
  }
  const freeMats = Array.from({ length: 12 }, (_, i) => (i % 4 === 0 ? 'm-yellow' : 'm-white'));

  PL.lesson('c1-resources', {
    part: 'ch1', order: 30,
    title: 'Resources and information structure',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept',
        objs: amazon({ dim: ['flow', 'info', 'buf'], extra: [
          bdg('c1', -0.9, 0, 3.6, '{c1_capital}', 'blue'), bdg('c2', -5.7, 1.7, 2.9, '{c1_capital}', 'blue'), bdg('c3', 4.6, 3.2, 0.3, '{c1_capital}', 'blue'),
          bdg('l1', -3.6, 1.3, 0.9, '{c1_labor}', 'accent'), bdg('l2', 1.7, 1.3, 0.9, '{c1_labor}', 'accent'), bdg('l3', 4.25, 1.3, 0.9, '{c1_labor}', 'accent')] }),
        text: {
          label: 'Resources: capital and labor',
          body: [
            '<strong>Resources</strong> are the tangible assets that do the transforming. Two kinds:',
            '<ul><li><strong>Capital</strong>: land, buildings, facilities, equipment, machines, trucks, information systems.</li><li><strong>Labor</strong>: operators, engineers, customer-service reps, sales staff.</li></ul>',
            'Flow units move <em>through</em> the process; resources <em>stay</em> and do the work again and again.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8, loop: true,
        objs: weld({ sub1: '{c1_gun}', sub2: '', extra: [bdg('one', 0, 2.6, 0.2, '{c1_oneWorker}', 'accent', true)] }),
        text: {
          label: 'Watch out: not one resource per activity',
          body: [
            'Book example: <strong>spot welding</strong> needs two resources at once — a worker <em>and</em> a welding gun.',
            'And one resource can do several activities: the same worker welds and then walks over to drill. Watch him go back and forth.',
            'So resources and activities are linked many-to-many. <strong>Allocating resources to activities</strong> is one of the key decisions of process management.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: amazon({ dim: ['act', 'buf', 'io'], hl: { desk: 'accent' }, extra: [bdg('inf', 2.4, -1.6, 0.25, '{c1_info}', 'accent')] }),
        text: {
          label: 'Information structure',
          body: [
            'The <strong>information structure</strong> says what information is needed to do each activity and to make each decision — and who has it.',
            'Order taking passes each order to the picker: which item, how many, which shelf. Without that slip the picker is stuck, even with full shelves.',
          ],
          note: { title: 'Definition', text: 'Business process = a network of activities separated by buffers, performed by resources, transforming inputs into outputs. Process design fixes this structure; process flow management runs it day to day.' },
        },
      },
      {
        kind: 'example', dur: 8,
        objs: aravind({ n: 12, mats: freeMats }),
        text: {
          label: 'Book example: Aravind Eye Hospital',
          body: [
            'In India many people go blind from cataracts by their 50s. Dr. Venkataswamy founded Aravind to end needless blindness — which needs <strong>access</strong> and <strong>affordability</strong>.',
            '<strong>Access</strong>: eye camps in villages, Aravind\'s own buses, and ophthalmic assistants who stay with patients from the exam through surgery and the ride home.',
            '<strong>Low cost</strong>: expensive resources are kept busy all day. Surgeons only operate; nurses do pre- and post-op care; equipment never stands idle.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: aravind({ n: 12, mats: freeMats, surgTone: 'green', surgSub: '302,180 surgeries/yr', extra: [
          bdg('op', -3.4, 3.0, 0.2, '2,539,615 outpatients', 'blue'), bdg('fr', 1.8, 3.0, 0.2, '75% of surgeries free', 'amber')] }),
        text: {
          label: 'Aravind in numbers (Apr 2009 – Mar 2010)',
          body: [
            '<strong>2,539,615</strong> outpatient visits and <strong>302,180</strong> cataract surgeries in one year.',
            '<strong>67%</strong> of outpatient visits and <strong>75%</strong> of surgeries were free — and Aravind still made a profit that paid for its growth. Paying patients (yellow shirts) subsidize the free ones (white).',
            'The secret is the process: high utilization of doctors and equipment, and quality high enough to attract paying patients. It became the world\'s largest eye-care provider (2008 Gates Prize for Global Health).',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 226635, tol: 1 },
        objs: aravind({ n: 12, mats: freeMats, surgSub: '302,180 surgeries/yr', extra: [bdg('fr', -0.6, 3.0, 0.2, '75% free → ?', 'accent', true)] }),
        text: {
          label: 'Task: how many free surgeries?',
          body: [
            'Aravind did <strong>302,180</strong> cataract surgeries in one year, and <strong>75%</strong> of them were free.',
            '<strong>How many surgeries were done for free?</strong>',
          ],
          unit: 'surgeries',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: aravind({ n: 12, mats: freeMats, surgSub: '302,180 surgeries/yr', extra: [bdg('fr', -0.6, 3.0, 0.2, (t) => '0.75 × 302,180 = ' + PL.F(Math.round(226635 * t)), 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">free surgeries = 0.75 × 302,180 = 226,635</span>',
            'Only about 75,545 surgeries were paid for — yet they covered the cost of all 302,180. That works only because each surgeon and each operating table handles a very large number of patients a day.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L4 — Performance measures
   * ---------------------------------------------------------------- */
  function companies(o) {
    o = o || {};
    const b = (id, x, label, num, tone, crowd, mat, by) => [
      { type: 'machine', id, look: 'building', x, y: -1.6, w: 2.0, d: 1.4, h: 0.9, label, tone, mat },
      { type: 'flow', id: id + 'f', unit: 'person', path: [[x, 0.3], [x, -0.8]], gap: crowd, speed: 0.5, on: crowd > 0 },
      bdg(id + 'n', x, by, 0.2, num, tone === 'red' ? 'red' : 'green'),
    ];
    return [
      ...b('cw', -5.2, '{c1_walmart}', '$12.7B', 'green', 0.45, null, 0.7),
      ...b('ce', -2.6, '{c1_ebay}', '$1.8B', 'green', 0.6, null, 0.7),
      ...b('ca', 0, '{c1_aravind}', '302,180 ops', 'green', 0.45, null, 0.7),
      ...b('cn', 2.6, '{c1_netflix}', '$115M', 'green', 0.55, null, 0.7),
      ...b('cb', 5.2, '{c1_blockbuster}', 'bankrupt', 'red', 0, 'm-ghost', 0.7),
      ...(o.extra || []),
    ];
  }
  function valueGap(o) {
    return [
      { type: 'pile', id: 'cust', unit: 'person', x: -3.4, y: 1.4, dir: [-1, 0], gap: 0.5, cols: 6, n: 12, label: '{c1_customers}' },
      { type: 'flow', id: 'pay', unit: 'coin', path: [[-3, 1.2], [-1.6, 0.4]], gap: 0.4, speed: 0.6, on: o.pay },
      { type: 'pile', id: 'rev', unit: 'coin', x: -1.4, y: -0.6, cols: 6, rows: 3, n: o.rev, per: 50, label: o.revLabel, count: o.revCount, tone: o.revTone },
      { type: 'flow', id: 'spend', unit: 'coin', mat: 'm-red', path: [[0.6, -0.3], [2.4, -0.3]], gap: 0.4, speed: 0.6, on: o.spend },
      { type: 'pile', id: 'cost', unit: 'coin', mat: 'm-red', x: 2.6, y: -0.6, cols: 6, rows: 3, n: o.cost, per: 50, label: '{c1_costs}', count: o.costCount, tone: 'red' },
      { type: 'machine', id: 'dvd', look: 'rack', x: 3.6, y: -2.6, n: 15, unit: 'doc', unitMat: 'm-red', label: '{c1_netflix}' },
      { type: 'machine', id: 'mail', look: 'truck', x: -2.8, y: -2.6, axis: 'x', dir: -1 },
      ...(o.extra || []),
    ];
  }
  function measures(o) {
    o = o || {};
    return [
      { type: 'machine', id: 'mt', look: 'tank', x: -4.4, y: -0.6, fill: 0.6, label: '{c1_financial}', sub: '{c1_lagging}', tone: 'amber' },
      { type: 'pile', id: 'mc', unit: 'person', x: 1, y: 1.6, dir: [-1, 0], gap: 0.5, cols: 6, n: 6, label: '{c1_external}', count: '{c1_lagging}', tone: 'amber' },
      { type: 'machine', id: 'mp', look: 'station', x: 3.6, y: -1.4, label: '{c1_internal}', sub: '{c1_leading}', crew: 1, status: 'run', tone: 'green' },
      { type: 'flow', id: 'mf', unit: 'box', mat: 'm-green', path: [[4.4, -1.4], [5.6, -1.4], [5.6, 2.6], [1.4, 2.6]], gap: 0.7, speed: 0.6 },
      { type: 'flow', id: 'mm', unit: 'coin', path: [[-1.8, 1.6], [-3.6, 0.6]], gap: 0.5, speed: 0.5 },
      ...(o.extra || []),
    ];
  }
  function iceberg(o) {
    return [
      { type: 'pile', id: 'unh', unit: 'person', mat: 'm-white', x: -0.2, y: -0.8, dir: [-1, 0], gap: 0.5, cols: 9, n: o.n, per: 4, max: 54, label: '{c1_unhappy}', count: o.count },
      { type: 'machine', id: 'cdesk', look: 'desk', x: 3.6, y: -2.4, label: '{c1_complain}', sub: o.cSub, crew: 1, crewAt: [0, -0.75] },
      { type: 'pile', id: 'cq', unit: 'person', mat: 'm-yellow', x: 3.3, y: -1.4, dir: [-1, 0], gap: 0.5, cols: 4, n: o.comp },
      { type: 'flow', id: 'gone', unit: 'person', mat: 'm-red', path: [[-1.5, 1.6], [5.6, 1.6], [5.6, 3.2]], gap: 0.85, speed: 0.6, on: o.gone },
      ...(o.extra || []),
    ];
  }
  function targets(o) {
    const d = (id, x, y, lab, sub) => ({ type: 'machine', id, look: 'desk', x, y, label: lab, sub, crew: 1, crewAt: [0, -0.75], status: 'run', tone: 'green' });
    return [
      d('t1', -4.4, -2.2, '{c1_airline}', 'avg delay ≤ 15 {min}'),
      d('t2', 1.6, -2.2, '{c1_reserv}', '≤ 30 s, 95% of calls'),
      d('t3', -2.0, 1.6, '{c1_callc}', '≤ 20% of calls wait'),
      d('t4', 4.0, 1.6, '{c1_utility}', '≤ 30 {min} outage/{yr}'),
      { type: 'pile', id: 'tq', unit: 'person', x: -3.4, y: 2.6, dir: [-1, 0], gap: 0.45, cols: 5, n: 3 },
      ...(o && o.extra || []),
    ];
  }
  function dining(o) {
    return [
      { type: 'machine', id: 'mcd', look: 'building', x: -3.4, y: -1.4, w: 2.6, d: 1.8, h: 1.1, mat: 'm-yellow', label: '{c1_mcd}', tone: 'red' },
      { type: 'machine', id: 'fine', look: 'building', x: 3.2, y: -1.4, w: 2.6, d: 1.8, h: 1.1, mat: 'm-wall', label: '{c1_fine}', tone: 'green' },
      { type: 'person', id: 'g1', x: -3.4, y: 2.4, mat: 'm-red', label: '{c1_longMeal}', sub: '{c1_bad}', tone: 'red' },
      { type: 'person', id: 'g2', x: 3.2, y: 2.4, mat: 'm-green', label: '{c1_longMeal}', sub: '{c1_good}', tone: 'green' },
      ...(o && o.extra || []),
    ];
  }

  PL.lesson('c1-measures', {
    part: 'ch1', order: 40,
    title: 'Performance measures: financial, external, internal',
    floor: FLOOR,
    steps: [
      {
        kind: 'example', dur: 6,
        objs: companies(),
        text: {
          label: 'Why some firms win',
          body: [
            '<strong>Walmart</strong>: about $12.7B profit in 2008, best in retailing — its purchasing and distribution keep shelves full at low cost.',
            '<strong>eBay</strong>: automated auctions; a seller sets one up in minutes instead of weeks. About $1.8B profit in 2008.',
            '<strong>Aravind</strong>: 302,180 cataract surgeries a year, 75% free, still profitable.',
            '<strong>Netflix</strong> moved rentals from store visits to mail and streaming: $1.67B revenue, $115M profit in 2009. <strong>Blockbuster</strong> went bankrupt in 2010.',
          ],
          note: { title: 'Common thread', text: 'Each winner delivers value to customers well above what it costs to produce and deliver — and the difference comes from its processes.' },
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: valueGap({
          pay: (t) => t < 0.45, spend: (t) => t >= 0.45 && t < 0.98,
          rev: PL.keys([0, 0], [0.45, 1670], [1, 115]), cost: PL.keys([0, 0], [0.45, 0], [1, 1555]),
          revLabel: (t) => (t < 0.97 ? '{c1_revenue}' : '{c1_profit}'), revTone: (t) => (t < 0.97 ? 'blue' : 'green'),
          revCount: (n) => '$' + PL.F(Math.round(n)) + 'M', costCount: (n) => '$' + PL.F(Math.round(n)) + 'M',
          extra: [bdg('eq', 0.5, 2.8, 0.2, '$1,670M − $1,555M = $115M', 'accent', true)],
        }),
        text: {
          label: 'The value gap: revenue − cost',
          body: [
            'The money picture of a process: customers pay for what they get (blue coins pile up as <strong>revenue</strong>), and running the process — DVDs, mailing, staff — drains coins away as <strong>cost</strong> (red). What is left is <strong>profit</strong>.',
            '<span class="f">profit = revenue − cost</span>',
            'Netflix 2009: revenue <strong>$1.67B</strong>, profit <strong>$115M</strong>, so costs were about <strong>$1.555B</strong>. Each coin is $50M. Press play: the pile fills from customers, then drains into costs until only the profit remains.',
            'A customer pays only if the product is worth at least the price, so <strong>value ≥ price ≥ cost</strong>. Good processes make that gap wide. If value falls below cost, the firm loses money — Blockbuster.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: measures(),
        text: {
          label: 'Three families of measures',
          body: [
            '<strong>Financial</strong> (the money tank): absolute (revenue, cost, profit), relative to assets (ROA, ROI, inventory turns), and survival (cash flow). Reported every quarter — after the fact. Managing by them alone is "driving while looking in the rear-view mirror".',
            '<strong>External</strong> (the customers): do customers get the cost, response time, variety and quality they expect? Measured by surveys (American Customer Satisfaction Index, J.D. Power, Consumer Reports), complaints, warranty repairs, recalls. Also lagging.',
            '<strong>Internal</strong> (the process): detailed measures the manager controls today, which <em>lead</em> the other two.',
          ],
          note: { title: 'Manage by fact', text: 'Alfred Sloan (GM): a professional manager manages by fact, not by intuition.' },
        },
      },
      {
        kind: 'example', dur: 9,
        objs: iceberg({ n: 100, comp: 4, gone: true, cSub: 'only 4 of 100', count: '100', extra: [bdg('lf', 3.4, 2.6, 1.3, '20 {c1_lostForever}', 'red'), bdg('nc', -2.6, 3.2, 0.2, '{c1_newCost}', 'amber')] }),
        text: {
          label: 'External measures: the tip of the iceberg',
          body: [
            'Picture 100 dissatisfied customers (each figure is 4 people). Only about <strong>4%</strong> of them complain — 4 people at the desk. The other 96 just stay quiet.',
            'About <strong>20%</strong> of unsatisfied customers are lost forever (red, walking out). And winning a new customer costs about <strong>5 times</strong> as much as keeping an existing one.',
            'So "few complaints" does not mean "happy customers". A low complaint count is the visible tip; the problem underneath is 25 times bigger.',
          ],
        },
      },
      {
        kind: 'example',
        objs: targets(),
        text: {
          label: 'Internal measures: concrete targets',
          body: [
            'Internal measures translate customer wishes into numbers the process manager controls:',
            '<ul><li>Airline: average arrival and departure delay ≤ 15 min.</li><li>Reservations: phone answered in ≤ 30 s, 95% of the time.</li><li>Call center: ≤ 20% of calls wait because "all operators are busy".</li><li>Electric utility: ≤ 30 min of outages per year.</li><li>Retailer: fill rate from stock, or stockouts per year.</li></ul>',
            'Cost becomes <em>processing cost</em>, response time becomes <em>flow time</em>, variety becomes <em>flexibility</em> (time or cost to switch products), quality becomes <em>output quality</em> (failure rate, MTBF, MTTR).',
          ],
        },
      },
      {
        kind: 'edge',
        objs: dining(),
        text: {
          label: 'Watch out: performance is judged against expectations',
          body: [
            'The same long, relaxed meal disappoints at a fast-food restaurant — whose customers buy speed and reliability from a cheap limited menu — and delights at a high-end restaurant.',
            'An internal measure is useful only if <strong>(1)</strong> it is linked to an external measure customers care about, and <strong>(2)</strong> the process manager can control it directly. Ignoring either condition has sunk many improvement programs.',
          ],
          note: { title: 'Example', text: 'FedEx customers pay more for speed and reliability; USPS customers accept slower delivery for a lower price. Lexus vs Corolla: same logic.' },
        },
      },
      {
        kind: 'task', task: { answer: 100, tol: 0.5 },
        objs: iceberg({ n: 500, comp: 0, gone: false, cSub: '?', count: '500', extra: [bdg('q', 3.4, 2.6, 1.3, '{c1_lostForever}: ?', 'accent', true)] }),
        text: {
          label: 'Task: the hidden loss',
          body: [
            'A store has <strong>500 dissatisfied customers</strong> this year (each figure = 4 people; drawing is capped).',
            'Using the book\'s rule of thumb, <strong>how many of them will the store lose forever?</strong>',
          ],
          unit: 'customers',
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: iceberg({ n: 500, comp: 20, gone: true, cSub: '20 complaints', count: '500', extra: [bdg('q', 3.4, 2.6, 1.3, (t) => '0.20 × 500 = ' + Math.round(100 * t), 'green', true)] }),
        text: {
          label: 'Solution',
          body: [
            '<span class="f">lost forever = 20% × 500 = 100 customers</span>',
            'Only <span class="f">4% × 500 = 20</span> will complain. Replacing the 100 lost customers costs about 5 times as much as it would have cost to keep them. That is why firms track internal quality measures before customers walk.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L5 — Product attributes
   * ---------------------------------------------------------------- */
  function bundle(o) {
    return [
      { type: 'machine', id: 'bp', look: 'building', x: -3.8, y: -2.0, w: 2.8, d: 2, h: 1.2, icon: 'chimney', label: '{c1_plant}' },
      { type: 'flow', id: 'bf', unit: 'crate', path: [[-2.2, -0.6], [3.4, -0.6]], gap: 1.1, speed: 0.6 },
      { type: 'person', id: 'buyer', x: 4.2, y: -0.6, mat: 'm-blue' },
      bdg('a1', 4.2, -0.6, 1.8, '{c1_cost}', 'accent'), bdg('a2', 4.2, -0.6, 2.55, '{c1_time}', 'blue'), bdg('a3', 4.2, -0.6, 3.3, '{c1_variety}', 'amber'), bdg('a4', 4.2, -0.6, 4.05, '{c1_quality}', 'green'),
      { type: 'pile', id: 'own1', unit: 'coin', x: -4.6, y: 1.6, cols: 2, rows: 2, n: o.c1, label: '{c1_price}' },
      { type: 'pile', id: 'own2', unit: 'coin', x: -2.0, y: 1.6, cols: 2, rows: 2, n: o.c2, label: '{c1_service}' },
      { type: 'pile', id: 'own3', unit: 'coin', x: 0.6, y: 1.6, cols: 2, rows: 2, n: o.c3, label: '{c1_insurance}' },
      { type: 'pile', id: 'own4', unit: 'coin', x: 3.2, y: 1.6, cols: 2, rows: 2, n: o.c4, label: '{c1_disposal}' },
      ...(o.extra || []),
    ];
  }
  function delivery(o) {
    o = o || {};
    return [
      { type: 'machine', id: 'd1', look: 'rack', x: -4.8, y: -2.4, n: 12, unit: 'box', label: '{c1_onShelf}', sub: '{c1_rt0}', tone: o.t1 },
      { type: 'person', id: 'd1p', x: -4.8, y: -1.3 },
      { type: 'machine', id: 'd2', look: 'rack', x: -1.6, y: -1.5, n: 12, unit: 'box', label: '{c1_inDC}', sub: '{c1_rtT}', tone: o.t2 },
      { type: 'mover', id: 'd2t', unit: 'truck', path: [[-1.6, -0.2], [-1.6, 2.6]], at: (t) => t },
      { type: 'machine', id: 'd3', look: 'station', x: 1.6, y: -0.6, label: '{c1_mto}', sub: '{c1_rtPT}', crew: 1, status: 'run', tone: o.t3 },
      { type: 'mover', id: 'd3t', unit: 'truck', path: [[1.6, 1.0], [1.6, 2.8]], at: (t) => Math.max(0, (t - 0.5) * 2) },
      { type: 'machine', id: 'd4', look: 'desk', x: 4.8, y: 0.3, label: '{c1_svc}', sub: '{c1_rtQ}', crew: 1, crewAt: [0, -0.75], tone: o.t4 },
      { type: 'pile', id: 'd4q', unit: 'person', x: 4.8, y: 1.1, dir: [0, 1], gap: 0.5, cols: 6, n: 5 },
      ...(o.extra || []),
    ];
  }
  function variety() {
    const mats = ['m-blue', 'm-red', 'm-dark', 'm-green'];
    return [
      { type: 'machine', id: 'gm', look: 'building', x: -3.6, y: -1.8, w: 3, d: 2, h: 1.2, icon: 'chimney', label: '{c1_gm}' },
      ...mats.map((m, i) => ({ type: 'pile', id: 'gp' + i, unit: 'crate', mat: m, x: -5.4 + i * 1.25, y: 0.6, cols: 2, rows: 2, n: 4 })),
      bdg('gl', -3.2, 3.0, 0.2, '{c1_compact} · {c1_sports} · {c1_luxury} · {c1_suv}', 'soft'),
      { type: 'machine', id: 'fe', look: 'building', x: 3.4, y: -1.8, w: 2.4, d: 1.8, h: 1.1, mat: 'm-red', label: '{c1_ferrari}' },
      { type: 'pile', id: 'fp', unit: 'crate', mat: 'm-red', x: 3.0, y: 1.0, cols: 2, rows: 2, n: 3 },
    ];
  }
  function reliab(o) {
    return [
      { type: 'machine', id: 'rm', look: 'press', x: -0.5, y: -0.6, label: '{c1_machine}', status: (t) => (t % 1 < 0.7 ? 'run' : 'alert'), tone: (t) => (t < 0.7 ? 'green' : 'red') },
      { type: 'flow', id: 'rf', unit: 'part', path: [[-4.5, -0.6], [-1.3, -0.6]], gap: 0.6, speed: 0.6, on: (t) => t < 0.7 },
      { type: 'flow', id: 'rf2', unit: 'part', mat: 'm-green', path: [[0.4, -0.6], [4.5, -0.6]], gap: 0.6, speed: 0.6, on: (t) => t < 0.7 },
      { type: 'mover', id: 'rc', unit: 'worker', mat: 'm-red', path: [[4, 2.6], [0.2, 0.6]], at: (t) => (t < 0.7 ? 0 : Math.min(1, (t - 0.7) * 6)) },
      bdg('r1', -3.4, 1.6, 0.2, '{c1_mtbf}', 'green', true),
      bdg('r2', 3.2, 1.8, 0.2, PL.after(0.7, '{c1_mttr}'), 'red', true),
      ...(o && o.extra || []),
    ];
  }
  function lanes(o) {
    const L = (id, y, lab, days, tone) => [
      { type: 'machine', id: id + 'w', look: 'rack', x: -4.6, y, n: 9, unit: 'box' },
      { type: 'mover', id: id + 't', unit: 'truck', path: [[-2.6, y], [2.6, y]], at: (t) => t },
      { type: 'machine', id: id + 'h', look: 'building', x: 4.8, y, w: 1.6, d: 1.3, h: 0.9 },
      bdg(id + 'b', 0, y + 1.1, 0.2, lab + ': ' + days, tone),
    ];
    return [
      ...L('la', -1.7, '{c1_reliable}', o.a, 'green'),
      ...L('lb', 1.9, '{c1_unreliable}', o.b, 'red'),
      ...(o.extra || []),
    ];
  }

  PL.lesson('c1-attributes', {
    part: 'ch1', order: 50,
    title: 'Product attributes: cost, time, variety, quality',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: bundle({ c1: 4, c2: 3, c3: 2, c4: 1 }),
        text: {
          label: 'A product is a bundle of four attributes',
          body: [
            '<strong>Products</strong> are the outputs the customer wants (heat, scrap, pollution are unwanted <em>by-products</em>). Goods can be stored; many services (a haircut) are produced and consumed at the same moment.',
            'Customers judge every product on four attributes: <strong>cost, delivery-response time, variety, quality</strong>. A product is one point in this four-dimensional "product space".',
            '<strong>Product cost</strong> is the total cost to own and use it — not only the price but lifetime service, maintenance, insurance and disposal (the four coin piles).',
          ],
          note: { title: 'Product value', text: 'The customer\'s utility from the bundle, estimated by the most he or she would pay. Willingness to pay differs between customers.' },
        },
      },
      {
        kind: 'example', dur: 8,
        objs: delivery(),
        text: {
          label: 'Delivery-response time: four cases',
          body: [
            'Response time is the total wait from expressing a need until receiving the product:',
            '<ul><li><strong>On the shelf</strong> in the store: about 0.</li><li><strong>In a warehouse</strong> or distribution center: the transport time.</li><li><strong>Made to order</strong>: production time plus transport (the truck leaves only when the station finishes).</li><li><strong>Services</strong>: depends on free resources — no idle clerk, you queue.</li></ul>',
          ],
        },
      },
      {
        kind: 'example',
        objs: variety(),
        text: {
          label: 'Product variety',
          body: [
            '<strong>Variety</strong> is the range of choices offered.',
            'Low level — <strong>customization</strong>: options on one car model; colors and sizes of jeans. High level — <strong>number of product lines</strong>: GM makes compacts, sports cars, luxury sedans and SUVs, so it offers more variety than Ferrari, which makes only sports cars.',
            'Commodities have little variety. A department store sells suits from a limited selection; a custom tailor offers almost endless variety.',
          ],
        },
      },
      {
        kind: 'example', dur: 10, loop: true,
        objs: reliab(),
        text: {
          label: 'Product quality',
          body: [
            'Quality — how excellently the product performs — is the hardest attribute to define (Juran: "fitness for use"; Crosby: "conformance to requirements"; Taguchi: "closeness to target"). Customers see six dimensions:',
            '<ul><li><strong>Features</strong> and <strong>performance</strong> (styling, options; acceleration, comfort, fuel use) — mainly from good design.</li><li><strong>Reliability</strong> — mainly from production conforming to the design; measured by failure rate and <strong>MTBF</strong>, mean time between failures (green, while it runs).</li><li><strong>Serviceability</strong> — <strong>MTTR</strong>, mean time to repair (red, while the crew fixes it).</li><li>Aesthetics and conformance.</li></ul>',
          ],
        },
      },
      {
        kind: 'edge', dur: 8,
        objs: lanes({ a: 'day 3 · 3 · 3', b: 'day 1 · 6 · 2' }),
        text: {
          label: 'Watch out: reliability of the response time',
          body: [
            'Both suppliers deliver in 3 days <em>on average</em>. The top one is always on day 3; the bottom one swings between day 1 and day 6. Customers usually prefer the top one, because they can plan on it.',
            'Book point: the <strong>reliability</strong> of the response time is often as important as its length.',
            'And a trade-off: customers want good, fast and cheap all at once, but delivering all three is hard. Choosing which mix to offer to which customers is a strategic decision (Chapter 2).',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2, 3], answer: 2 },
        objs: delivery({ t3: 'accent', extra: [bdg('q', -0.4, 3.3, 0.2, '?', 'accent', true)] }),
        text: {
          label: 'Task: what is the response time?',
          body: [
            'You order a tailor-made suit. The tailor starts sewing only after your order arrives and then ships the suit to your home.',
            '<strong>What makes up your delivery-response time?</strong>',
          ],
          choices: ['About zero', 'Transport time only', 'Production time + transport time', 'Waiting for a free clerk'],
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: delivery({ t3: 'green', extra: [bdg('q', -0.4, 3.3, 0.2, '{c1_rtPT}', 'green', true)] }),
        text: {
          label: 'Solution: production + transport',
          body: [
            'Nothing exists before the order, so you wait for the whole <strong>production time</strong> and then the <strong>transport time</strong>. Watch the truck: it leaves only when the station is done.',
            'Made-to-order gives high variety (a tailor offers almost endless choice) at the price of a longer response time — a first glimpse of trade-offs.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L6 — Process competencies
   * ---------------------------------------------------------------- */
  function compMap(o) {
    o = o || {};
    const s = (id, x, y, lab, sub, look) => ({ type: 'machine', id, look: look || 'station', x, y, label: lab, sub, crew: 1, status: 'run', tone: 'accent' });
    return [
      s('k1', -4.5, -2.8, '{c1_pCost}', '{c1_aCost}'),
      s('k2', -1.5, -1.4, '{c1_pTime}', '{c1_aTime}'),
      s('k3', 1.5, 0, '{c1_pFlex}', '{c1_aVar}'),
      s('k4', 4.5, 1.4, '{c1_pQual}', '{c1_aQual}'),
      { type: 'flow', id: 'kf', unit: 'crate', path: [[-5.6, 3.1], [5.6, 3.1]], gap: 1.0, speed: 0.6 },
      ...(o.extra || []),
    ];
  }
  /* one tagged order travelling: activities add processing time, buffers add waiting */
  function journey() {
    const at = (t) => t;
    const proc = PL.keys([0, 0], [0.12, 0], [0.22, 5], [0.5, 5], [0.6, 10], [0.86, 10], [0.96, 15], [1, 15]);
    const wait = PL.keys([0, 0], [0.12, 0], [0.22, 0], [0.5, 30], [0.6, 30], [0.86, 50], [0.96, 50], [1, 50]);
    return [
      { type: 'machine', id: 'j1', look: 'station', x: -4.2, y: -1.4, label: '{c1_receive}', crew: 1, status: 'run' },
      { type: 'pile', id: 'jb1', unit: 'box', x: -2.4, y: -1.8, cols: 3, rows: 2, n: 12, label: '{c1_buffer}', tone: 'amber' },
      { type: 'machine', id: 'j2', look: 'station', x: 0.6, y: -1.4, label: '{c1_pick}', crew: 1, status: 'run' },
      { type: 'pile', id: 'jb2', unit: 'kit', x: 2.2, y: -1.7, cols: 2, rows: 2, n: 8, label: '{c1_buffer}', tone: 'amber' },
      { type: 'machine', id: 'j3', look: 'station', x: 4.6, y: -1.4, label: '{c1_pack}', crew: 1, status: 'run' },
      { type: 'mover', id: 'jo', unit: 'crate', mat: 'm-red', path: [[-5.8, 0.2], [5.8, 0.2]], at },
      bdg('jp', -3.4, 2.8, 0.2, (t) => '{c1_processing}: ' + Math.round(proc(t)) + ' {min}', 'green', true),
      bdg('jw', 0.9, 2.8, 0.2, (t) => '{c1_waitingT}: ' + Math.round(wait(t)) + ' {min}', 'amber', true),
      bdg('jt', 4.4, 2.8, 0.2, (t) => '= ' + Math.round(proc(t) + wait(t)) + ' {min}', 'accent', true),
    ];
  }
  function trio(o) {
    o = o || {};
    const many = ['m-blue', 'm-red', 'm-yellow', 'm-green', 'm-dark', 'm-white'];
    return [
      { type: 'machine', id: 'mc', look: 'rack', x: -4.4, y: -1.6, w: 1.8, n: 24, unit: 'part', levels: 4, h: 1.8, label: '{c1_mcmaster}', sub: 'variety · fast · reliable', tone: o.mcTone },
      { type: 'mover', id: 'mct', unit: 'truck', path: [[-4.4, 0.2], [-4.4, 3]], at: (t) => t },
      { type: 'machine', id: 'sh', look: 'building', x: 0.4, y: -2.2, w: 2.4, d: 1.6, h: 1.1, icon: 'cross', label: '{c1_shouldice}', sub: '{c1_hernia}', tone: o.shTone },
      { type: 'pile', id: 'shq', unit: 'person', x: 0.4, y: -0.6, dir: [0, 1], gap: 0.45, cols: 6, n: 6 },
      { type: 'mover', id: 'shr', unit: 'person', mat: 'm-red', path: [[0.9, 0.9], [2.4, 3.2]], at: (t) => t, label: '{c1_rejected}', tone: 'red' },
      { type: 'machine', id: 'erx', look: 'building', x: 4.6, y: -2.2, w: 2.2, d: 1.6, h: 1.1, icon: 'cross', label: '{c1_er}', sub: '{c1_many}', tone: o.erTone },
      { type: 'pile', id: 'erq', unit: 'person', x: 4.6, y: -0.6, dir: [0, 1], gap: 0.45, cols: 6, n: 6, mats: many },
      ...(o.extra || []),
    ];
  }
  function demandFlex() {
    return [
      { type: 'machine', id: 'sm', look: 'building', x: -3.8, y: -1.6, w: 2.8, d: 2, h: 1.3, icon: 'chimney', mat: 'm-steel', label: '{c1_steel}', sub: '{c1_fixed}', tone: 'red' },
      { type: 'flow', id: 'smf', unit: 'sheet', path: [[-3.8, 0], [-3.8, 2.8]], gap: 0.55, speed: 0.5 },
      { type: 'machine', id: 'rs', look: 'station', x: 3, y: -1, label: '{c1_repairShop}', sub: '{c1_flexOut}', crew: 2, status: 'run', tone: 'green' },
      { type: 'pile', id: 'rsq', unit: 'garage', x: 3, y: 1.2, cols: 4, rows: 1, n: (t) => 1 + Math.round(3 * (0.5 + 0.5 * Math.sin(t * 6.28))) },
    ];
  }

  PL.lesson('c1-competencies', {
    part: 'ch1', order: 60,
    title: 'Process competencies',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: compMap(),
        text: {
          label: 'Four competencies behind four attributes',
          body: [
            'Each product attribute is produced by a matching <strong>process competency</strong>:',
            '<ul><li><strong>Process cost</strong> (raw materials + fixed and variable operating cost) → product cost.</li><li><strong>Process flow time</strong> (input to output) → delivery-response time.</li><li><strong>Process flexibility</strong> (flexible technology, cross-trained "generalists") → variety.</li><li><strong>Process quality</strong> (accuracy in meeting specs, reliable and maintainable equipment) → product quality.</li></ul>',
            'Attributes are measured by customers after the fact; competencies are what the manager can build and control beforehand.',
          ],
          note: { title: 'Operations', text: 'Manufacturing produces goods, service operations perform services; "operations" covers both: designing, producing and delivering them.' },
        },
      },
      {
        kind: 'formula', dur: 12,
        objs: journey(),
        text: {
          label: 'Flow time = processing time + waiting time',
          body: [
            'Follow the red order through the warehouse. While an activity works on it, the green counter (<strong>processing</strong>) runs. While it sits in a buffer, the amber counter (<strong>waiting</strong>) runs.',
            '<span class="f">flow time = processing time + waiting time in buffers</span>',
            'Here (illustrative numbers): 3 activities × 5 min = 15 min of work, but 50 min of waiting — total 65 min. Most of the flow time is waiting, which is typical.',
            'Flow time depends on how many units of each resource there are and how fast each works — the waiting part shrinks when resources are free when the unit arrives.',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: trio(),
        text: {
          label: 'Three firms, three sets of competencies',
          body: [
            '<strong>McMaster-Carr</strong> (maintenance supplies distributor): very flexible, short flow time, high quality — but not low cost. It sells a huge variety quickly and reliably at premium prices. Buyers of large quantities of one item go elsewhere.',
            '<strong>Shouldice Hospital</strong> (Canada): only hernia operations, only on otherwise healthy patients; a standardized procedure with local anesthesia; patients walk around and socialize. Very high quality at relatively low cost — but very inflexible.',
            '<strong>Emergency room</strong>: any patient may walk in, so it needs flexibility, quick response and high quality — very different competencies from Shouldice.',
          ],
        },
      },
      {
        kind: 'edge', dur: 8, loop: true,
        objs: demandFlex(),
        text: {
          label: 'Watch out: flexibility is also about volume',
          body: [
            'Flexibility means coping with different products <em>and</em> with fluctuating demand. A steel mill cannot easily change its output; an auto repair shop easily changes how many cars it fixes per day (watch the pile go up and down).',
            'In services the customer is often present, which adds variability and makes the setting and staff friendliness part of the product. "Back-room" operations are the parts the customer never sees.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2, 3], answer: 2 },
        objs: trio({ shTone: 'accent', extra: [bdg('q', 0.4, -2.2, 3.5, '?', 'accent', true)] }),
        text: {
          label: 'Task: Shouldice\'s weak spot',
          body: [
            'Shouldice treats only hernias, only on healthy patients, with one standardized procedure, and turns away anyone with a risk factor.',
            '<strong>Which competency is Shouldice weakest at?</strong>',
          ],
          choices: ['Process cost', 'Process flow time', 'Process flexibility', 'Process quality'],
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: trio({ shTone: 'red', erTone: 'green', extra: [bdg('q', 0.4, -2.2, 4.0, '{c1_pFlex}', 'red', true)] }),
        text: {
          label: 'Solution: flexibility',
          body: [
            'Shouldice gives up <strong>flexibility</strong> on purpose: one procedure, one kind of patient. In return it gets very high quality at relatively low cost.',
            'The ER is the mirror image: it must be flexible and fast. Competencies decide which products a process is good at — no process is good at everything.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L7 — Enabling process success: five questions
   * ---------------------------------------------------------------- */
  function corolla() {
    return [
      { type: 'machine', id: 'cp1', look: 'building', x: -4.8, y: -2.2, w: 1.8, d: 1.4, h: 1, label: '{c1_corolla}' },
      { type: 'machine', id: 'cp2', look: 'building', x: -2.2, y: -2.2, w: 1.8, d: 1.4, h: 1 },
      { type: 'machine', id: 'cp3', look: 'building', x: -4.8, y: 0.6, w: 1.8, d: 1.4, h: 1 },
      { type: 'belt', id: 'cbl', path: [[-3.6, 2.4], [-0.6, 2.4]] },
      { type: 'flow', id: 'cfl', unit: 'garage', mat: 'm-white', path: [[-3.6, 2.4, 0.32], [-0.6, 2.4, 0.32]], gap: 0.7, speed: 0.9 },
      bdg('cbd', -2.1, 2.6, 1.4, '{c1_line}', 'soft'),
      { type: 'machine', id: 'fp', look: 'building', x: 3.4, y: -2, w: 2.6, d: 1.8, h: 1.2, mat: 'm-red', label: '{c1_ferrariPlant}' },
      { type: 'machine', id: 'fs', look: 'station', x: 3.4, y: 1.0, crew: 4, crewAt: [0, 0.9], status: 'run', mat: 'm-red' },
      bdg('fbd', 3.4, 2.8, 0.2, '{c1_craft}', 'soft'),
    ];
  }
  function zara() {
    return [
      { type: 'machine', id: 'zs', look: 'building', x: 0.2, y: -1.6, w: 2.6, d: 1.8, h: 1.2, label: '{c1_zara}' },
      { type: 'machine', id: 'ze', look: 'station', x: -4.6, y: -1.8, label: '{c1_europe}', sub: '{c1_fast}', crew: 1, status: 'run', tone: 'blue' },
      { type: 'mover', id: 'zet', unit: 'truck', path: [[-4.6, -0.4], [-1.6, -0.4]], at: (t) => Math.min(1, t * 3) },
      { type: 'machine', id: 'za', look: 'station', x: -4.6, y: 1.8, label: '{c1_asia}', sub: '{c1_slow}', crew: 1, status: 'run', tone: 'amber' },
      { type: 'mover', id: 'zat', unit: 'truck', path: [[-3, 2.6], [4.8, 2.6], [4.8, 0.4]], at: (t) => t },
    ];
  }
  function filler(o) {
    const devs = o.devs;
    return [
      { type: 'machine', id: 'fl', look: 'press', x: -2.4, y: 0, label: '{c1_filler}', status: o.status, tone: o.tone },
      { type: 'belt', id: 'fb', path: [[-1.6, 0], [3.6, 0]] },
      { type: 'flow', id: 'fbx', unit: 'box', mat: 'm-yellow', path: [[-1.6, 0, 0.32], [3.6, 0, 0.32]], gap: 0.8, speed: 0.6 },
      { type: 'machine', id: 'fsc', look: 'scale', x: 4.4, y: 0, label: '{c1_scale}', sub: (t) => devs[Math.min(devs.length - 1, Math.floor(t * devs.length))], tone: o.tone },
      { type: 'pile', id: 'fdone', unit: 'box', mat: 'm-yellow', x: 5, y: 1.6, cols: 2, rows: 2, n: 8 },
      ...(o.extra || []),
    ];
  }
  function netflixMail(o) {
    return [
      { type: 'machine', id: 'nw', look: 'rack', x: -4.6, y: -1.4, n: 15, unit: 'doc', unitMat: 'm-red', label: '{c1_dvd}' },
      { type: 'mover', id: 'nt', unit: 'truck', path: [[-3, 0.6], [3, 0.6]], at: (t) => t, label: '{c1_usps}', tone: 'blue' },
      { type: 'machine', id: 'nh', look: 'building', x: 4.6, y: -1.2, w: 2, d: 1.6, h: 1, label: '{c1_home}' },
      bdg('n1', -4.6, 0.6, 0.2, '{c1_tracked}', 'amber'), bdg('n2', 4.6, 1.2, 0.2, '{c1_cares}', 'green'),
      ...(o && o.extra || []),
    ];
  }
  function fiveQ(o) {
    o = o || {};
    const s = (id, x, y, lab, i) => ({ type: 'machine', id, look: 'desk', x, y, label: lab, crew: 1, crewAt: [0, -0.75], tone: o.hl === i ? 'accent' : (o.ok === i ? 'green' : undefined) });
    return [
      s('q1', -4.6, -2.2, '{c1_q1}', 1), s('q2', -2.2, -1.0, '{c1_q2}', 2), s('q3', 0.2, 0.2, '{c1_q3}', 3), s('q4', 2.6, 1.4, '{c1_q4}', 4), s('q5', 5.0, 2.6, '{c1_q5}', 5),
      { type: 'flow', id: 'qf', unit: 'doc', path: [[-4.6, -1.6], [5, 3.2]], gap: 0.8, speed: 0.6 },
      ...(o.extra || []),
    ];
  }

  PL.lesson('c1-enabling', {
    part: 'ch1', order: 70,
    title: 'Enabling process success: five questions',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 6,
        objs: fiveQ(),
        text: {
          label: 'Five questions every process manager answers',
          body: [
            '<ul><li><strong>1 Design</strong>: which architecture builds the competencies we need? (location, capacity, product and process design, resources, scale)</li><li><strong>2 Metrics</strong>: which dimensions do we track?</li><li><strong>3 Planning</strong>: what targets, and which policies reach them?</li><li><strong>4 Control</strong>: is the process running as planned today?</li><li><strong>5 Improvement</strong>: how do we change design or plans to do better in the long run?</li></ul>',
            'They must be answered across processes and across organizations, not one desk at a time.',
          ],
        },
      },
      {
        kind: 'example', dur: 6,
        objs: corolla(),
        text: {
          label: 'Design: Toyota Corolla vs Ferrari',
          body: [
            '<strong>Corolla</strong>: plants in most major markets, high volume, an assembly line where workers stay in place and cars move from station to station. Result: large volume, fast, low cost, limited variety.',
            '<strong>Ferrari</strong>: every car built in one plant in Italy by highly skilled, flexible workers. Each car takes longer and costs more, but customization is high. Volume is small, so one plant gives some economies of scale instead of a plant in every market.',
          ],
        },
      },
      {
        kind: 'example', dur: 8,
        objs: zara(),
        text: {
          label: 'Metrics and planning',
          body: [
            '<strong>Metrics</strong> follow strategy. A firm competing on responsiveness tracks order-fulfilment time and on-time delivery; a firm competing on innovation tracks the % of revenue from products launched in the last 12 months.',
            '<strong>Planning</strong> sets targets and policies: how many units a retailer stocks and when it reorders; how many call-center reps work each hour of each day.',
            '<strong>Zara</strong> decides which items to source from a responsive but costly supplier in Europe (fast truck) and which from a cheap but slow supplier in Asia (long trip).',
          ],
        },
      },
      {
        kind: 'edge', dur: 10,
        objs: filler({ devs: ['+2 g', '−1 g', '+1 g', '−2 g', '+9 g', '+10 g', '+9 g', '+11 g'], status: (t) => (t < 0.5 ? 'run' : 'alert'), tone: (t) => (t < 0.5 ? 'green' : 'red'), extra: [bdg('fx', 1, 1.4, 1.2, PL.after(0.5, '{c1_fault}'), 'red', true)] }),
        text: {
          label: 'Watch out: control ≠ reacting to every wobble',
          body: [
            '<strong>Process control</strong> is short-run: keep actual performance in line with the plan by detecting outside factors that intrude, and correcting them.',
            'Book example: a cereal-box filler. Fill weights always vary a little around the target (natural variation — leave it alone). A malfunction makes boxes <em>consistently</em> over- or under-filled — that must be caught and fixed. (Gram values here are illustrative.)',
            '<strong>Process improvement</strong> is long-run: e.g., Toyota works with suppliers to cut changeover times and catch defects the moment they occur.',
          ],
        },
      },
      {
        kind: 'edge', dur: 6,
        objs: netflixMail(),
        text: {
          label: 'Watch out: measure where the customer is',
          body: [
            'Netflix could track when a DVD leaves its warehouse. But the customer cares when it <strong>arrives</strong> — so Netflix must manage the process together with USPS.',
            'For streaming, the constraints run from Netflix\'s servers all the way to the viewer\'s home, not just Netflix\'s own server capacity.',
          ],
        },
      },
      {
        kind: 'task', task: { choices: [0, 1, 2, 3, 4], answer: 3 },
        objs: filler({ devs: ['+9 g', '+10 g', '+9 g', '+11 g'], status: 'alert', tone: 'red', extra: [bdg('fx', 1, 1.4, 1.2, '?', 'accent', true)] }),
        text: {
          label: 'Task: which question is this?',
          body: [
            'For the past hour every cereal box has come out overfilled. The supervisor must find the fault and reset the filler today.',
            '<strong>Which of the five questions is the supervisor answering?</strong>',
          ],
          choices: ['Design', 'Metrics', 'Planning', 'Control', 'Improvement'],
        },
      },
      {
        kind: 'solution', dur: 8,
        objs: fiveQ({ ok: 4, extra: [bdg('ans', -1.6, 3.0, 0.2, '{c1_q4} ✓', 'green', true)] }),
        text: {
          label: 'Solution: control',
          body: [
            'A consistent drift away from plan, fixed in the short run, is <strong>process control</strong>.',
            'If the team later redesigned the filler so it can no longer drift, that would be <strong>improvement</strong>. Choosing the filler in the first place was <strong>design</strong>; the target weight is <strong>planning</strong>; deciding to track fill weight at all is <strong>metrics</strong>.',
          ],
        },
      },
    ],
  });

  /* ---------------------------------------------------------------- *
   *  L8 — Process architectures: job shop and flow shop
   * ---------------------------------------------------------------- */
  function jobShop(o) {
    o = o || {};
    const dept = (id, x, y, lab, look, mat) => [
      { type: 'zone', id: id + 'z', x: x - 1.6, y: y - 0.9, w: 3.2, d: 1.8, style: 'fill' },
      { type: 'machine', id: id + '1', look, x: x - 0.75, y, mat, status: 'run', crew: 0 },
      { type: 'machine', id: id + '2', look, x: x + 0.75, y, mat, label: lab, status: 'run', labelAt: [-0.75, 0] },
    ];
    return [
      ...dept('dA', -3.6, -2.0, '{c1_deptA}', 'press', 'm-red'),
      ...dept('dB', 2.0, -2.0, '{c1_deptB}', 'station', 'm-blue'),
      ...dept('dC', -3.6, 1.6, '{c1_deptC}', 'station', 'm-yellow'),
      ...dept('dD', 2.0, 1.6, '{c1_deptD}', 'press', 'm-green'),
      { type: 'pile', id: 'jbA', unit: 'kit', x: -1.5, y: -1.1, cols: 2, rows: 2, n: o.buf || 7 },
      { type: 'pile', id: 'jbB', unit: 'kit', x: 4.1, y: -1.1, cols: 2, rows: 2, n: o.buf || 6 },
      { type: 'pile', id: 'jbD', unit: 'kit', x: 4.1, y: 2.5, cols: 2, rows: 2, n: o.buf || 8 },
      { type: 'mover', id: 'p1', unit: 'kit', mat: 'm-red', path: [[-3.6, -0.6, 0.6], [2.0, 0.4, 0.6], [2.0, -0.6, 0.6]], at: (t) => t },
      bdg('p1b', -3.6, 3.2, 0.2, '{c1_p1}', 'red'), bdg('p2b', 1.6, 3.2, 0.2, '{c1_p2}', 'blue'),
      { type: 'mover', id: 'p2', unit: 'kit', mat: 'm-blue', path: [[-3.6, 0.4, 0.6], [2.0, -0.6, 0.6], [-3.6, -0.6, 0.6]], at: (t) => t },
      ...(o.extra || []),
    ];
  }
  function flowShop(o) {
    o = o || {};
    const m = (id, x, y, lab, look, mat, tone) => ({ type: 'machine', id, look, x, y, mat, label: lab, status: 'run', crew: 1, tone });
    return [
      m('l1a', -3.8, -1.8, '{c1_deptA}', 'press', 'm-red', o.dup), m('l1d', 0, -1.8, '{c1_deptD}', 'press', 'm-green'), m('l1b', 3.8, -1.8, '{c1_deptB}', 'station', 'm-blue', o.dup),
      { type: 'flow', id: 'l1f', unit: 'kit', mat: 'm-red', path: [[-5.6, -1.8, 0.6], [5.6, -1.8, 0.6]], gap: 0.9, speed: 1.0 },
      m('l2c', -3.8, 1.6, '{c1_deptC}', 'station', 'm-yellow'), m('l2b', 0, 1.6, '{c1_deptB}', 'station', 'm-blue', o.dup2), m('l2a', 3.8, 1.6, '{c1_deptA}', 'press', 'm-red', o.dup2),
      { type: 'flow', id: 'l2f', unit: 'kit', mat: 'm-blue', path: [[-5.6, 1.6, 0.6], [5.6, 1.6, 0.6]], gap: 0.9, speed: 1.0 },
      bdg('lb1', -1.9, -3.2, 0.2, '{c1_line1}', 'red'), bdg('lb2', -1.9, 2.9, 0.2, '{c1_line2}', 'blue'),
      ...(o.extra || []),
    ];
  }
  function discCont() {
    return [
      { type: 'belt', id: 'fbelt', path: [[-5.6, -0.6], [-0.6, -0.6]] },
      { type: 'flow', id: 'fcar', unit: 'garage', mat: 'm-dark', path: [[-5.6, -0.6, 0.32], [-0.6, -0.6, 0.32]], gap: 0.9, speed: 0.6 },
      { type: 'machine', id: 'fw', look: 'station', x: -3.1, y: -2.2, crew: 3, crewAt: [0, 1], label: '{c1_ford}', sub: '1913', status: 'run' },
      { type: 'machine', id: 'tk1', look: 'tank', x: 2, y: -1.6, fill: 0.7, fillColor: '#3b3f46' },
      { type: 'machine', id: 'tk2', look: 'tank', x: 4.4, y: -1.6, fill: (t) => 0.4 + 0.3 * Math.sin(t * 6.28), fillColor: '#3b3f46', label: '{c1_refinery}' },
      { type: 'flow', id: 'oil', unit: 'part', mat: 'm-dark', path: [[2, 0], [2, 1.2], [4.4, 1.2], [4.4, 0], [5.6, 0], [5.6, 2.8]], gap: 0.3, speed: 0.8 },
    ];
  }
  function lifeCycle() {
    const stage = (id, x, lab, look, n, crew) => [
      { type: 'machine', id: id + 'm', look, x, y: -1.4, label: lab, crew, status: 'run' },
      { type: 'pile', id: id + 'p', unit: 'crate', x: x - 0.8, y: 0.6, cols: 3, rows: 2, n },
    ];
    return [
      ...stage('s1', -4.4, '{c1_intro}', 'station', 2, 2),
      ...stage('s2', 0, '{c1_mature}', 'press', 16, 1),
      ...stage('s3', 4.4, '{c1_decline}', 'station', 3, 2),
      bdg('s1b', -4.4, 2.6, 0.2, '{c1_jobShop}', 'amber'), bdg('s2b', 0, 2.6, 0.2, '{c1_flowShop}', 'green'), bdg('s3b', 4.4, 2.6, 0.2, '{c1_jobShop}', 'amber'),
    ];
  }

  PL.lesson('c1-architectures', {
    part: 'ch1', order: 80,
    title: 'Process architectures: job shop and flow shop',
    floor: FLOOR,
    steps: [
      {
        kind: 'concept', dur: 10, loop: true,
        objs: jobShop(),
        text: {
          label: 'Job shop: functional layout',
          body: [
            '<strong>Process architecture</strong> = which resources a process has and how they are laid out. It is perhaps the most important design decision, because it fixes what the process is good at.',
            'In a <strong>job shop</strong> similar machines are grouped into departments (all presses together, all mills together) — a <strong>functional layout</strong>. Each job takes its own route: product 1 goes A → D → B, product 2 goes C → B → A.',
            'Examples: artisan bakeries, tool-and-die shops, consulting, law and architecture firms.',
          ],
        },
      },
      {
        kind: 'edge', dur: 10, loop: true,
        objs: jobShop({ buf: 12, extra: [bdg('su', 2.0, -2.0, 3.0, '{c1_setup}', 'red')] }),
        text: {
          label: 'Job shop: the price of flexibility',
          body: [
            'Routes cross each other, so flows are jumbled; big buffers pile up in front of departments and jobs wait a long time. A highly structured information system is needed just to direct the work.',
            'Every switch from one product to another needs a <strong>setup / changeover</strong>: delay, lost production and a fluctuating workload.',
            'Competencies: <strong>high flexibility</strong> (customization), but <strong>high cost</strong> and <strong>long flow times</strong>.',
          ],
        },
      },
      {
        kind: 'concept', dur: 6,
        objs: flowShop(),
        text: {
          label: 'Flow shop: product layout',
          body: [
            'A <strong>flow shop</strong> lines up specialized resources in the order of the activities, with little storage between them — a <strong>product layout</strong>. Each product gets its own dedicated line.',
            'Specialists repeat one task with high precision and speed, so quality is consistent. Fixed costs are high but spread over a large volume: low unit cost (economies of scale) and short flow times.',
            'Drawback: very little variety.',
          ],
        },
      },
      {
        kind: 'example', dur: 6, loop: true,
        objs: discCont(),
        text: {
          label: 'Discrete and continuous flow shops',
          body: [
            '<strong>Discrete</strong> flow shops make products one by one — Henry Ford\'s 1913 moving assembly line is the classic.',
            '<strong>Continuous</strong> flow shops ("processing plants") move a stream: beverages and beer, steel, oil refineries, chemicals.',
            'Real processes sit somewhere on the spectrum between a pure job shop and a pure flow shop.',
          ],
        },
      },
      {
        kind: 'edge',
        objs: lifeCycle(),
        text: {
          label: 'Watch out: the right architecture changes over a product\'s life',
          body: [
            '<strong>Introduction</strong>: low, uncertain volume — specialized investment is not justified. Use a job shop.',
            '<strong>Maturity</strong>: high volume; cost, consistency and response time matter. Use a flow shop.',
            '<strong>Decline</strong>: volume falls, maybe only replacement parts. The job shop becomes attractive again.',
          ],
        },
      },
      {
        kind: 'task', task: { answer: 6, tol: 0 },
        objs: jobShop({ extra: [bdg('q', 4.8, -0.3, 0.2, '4 {c1_groups} → ?', 'accent', true)] }),
        text: {
          label: 'Task: the cost of dedicated lines',
          body: [
            'The job shop has <strong>4 machine groups</strong> (A, B, C, D). Product 1 needs A → D → B; product 2 needs C → B → A.',
            'Management wants to turn it into a flow shop with <strong>one dedicated line per product</strong>, each line having its own machine group for every step. <strong>How many machine groups will the flow shop need?</strong>',
          ],
          unit: 'machine groups',
        },
      },
      {
        kind: 'solution', dur: 6,
        objs: flowShop({ dup: 'red', dup2: 'red', extra: [bdg('q', -0.6, 3.2, 0.2, '3 + 3 = 6 {c1_groups}', 'green', true)] }),
        text: {
          label: 'Solution: 6 groups',
          body: [
            '<span class="f">line 1 (A, D, B) + line 2 (C, B, A) = 3 + 3 = 6 machine groups</span>',
            'Groups <strong>A and B are duplicated</strong> (red labels): two extra groups the job shop did not need. That is the extra investment a flow shop pays — in return each line is specialized and has much shorter flow times.',
          ],
          note: { title: 'Summary', text: 'Job shop: flexible, costly, slow. Flow shop: cheap, fast and consistent, but low variety. Success = being good at exactly what your customers value most.' },
        },
      },
    ],
  });

  /* ================================================================ *
   *  Chapter 1 test
   * ================================================================ */
  const Q = (label, body, task, objs, explain, extra) => Object.assign({ kind: 'quiz', task, objs, text: Object.assign({ label, body, explain }, extra || {}) });
  PL.lesson('c1-quiz', {
    part: 'ch1', order: 999, quiz: true,
    title: 'Chapter 1 test',
    floor: FLOOR,
    steps: [
      Q('Q1 · Flow unit', ['A hospital studies its <strong>customer service</strong> process from the moment a patient arrives until the patient leaves. Which flow unit fits?'],
        { choices: [0, 1, 2, 3], answer: 2 }, er({ waitTone: 'accent' }),
        'Customer service runs from a customer\'s arrival to departure, so the flow unit is the <strong>customer</strong> (here, the patient). Cash fits the cash cycle, projects fit product development.',
        { choices: ['Dollars', 'Projects', 'Patients (customers)', 'Medical forms'] }),
      Q('Q2 · Process elements', ['In the warehouse, the picker and the picking station stay in place and work on order after order. In the process view they are…'],
        { choices: [0, 1, 2, 3], answer: 3 }, amazon({ hl: { pick: 'accent' } }),
        'Things that stay and do the transforming are <strong>resources</strong> — labor (the picker) and capital (the station). Flow units move through; buffers hold waiting units.',
        { choices: ['Flow units', 'Buffers', 'Inputs', 'Resources'] }),
      Q('Q3 · Routes', ['Product 2 follows the route C → B → A. Which department does it visit <strong>last</strong>?'],
        { choices: [0, 1, 2, 3], answer: 0 }, routes(),
        'A route lists the activities in precedence order: C first, then B, then <strong>A</strong> last. Different products can share departments but follow different routes.',
        { choices: ['A', 'B', 'C', 'D'] }),
      Q('Q4 · Financial measures', ['Why is managing only by quarterly profit called "driving while looking in the rear-view mirror"?'],
        { choices: [0, 1, 2], answer: 1 }, measures(),
        'Financial measures are <strong>lagging and aggregate</strong>: they report results after the fact and do not tell which process to fix. Internal process measures lead them.',
        { choices: ['Profit numbers are usually wrong', 'They report results after the fact and do not show which action to take', 'Profit cannot be measured every quarter'] }),
      Q('Q5 · Complaints', ['A firm has <strong>1,000 dissatisfied customers</strong>. Using the book\'s rule of thumb, how many of them will actually complain?'],
        { answer: 40, tol: 0.5 }, iceberg({ n: 1000, comp: 0, gone: false, cSub: '?', count: '1000' }),
        'Only about <strong>4%</strong> complain: 0.04 × 1,000 = <strong>40</strong>. The other 960 stay silent, and about 20% (200) are lost forever.',
        { unit: 'customers' }),
      Q('Q6 · Aravind', ['Aravind did <strong>302,180</strong> cataract surgeries in one year; 75% were free. How many surgeries were <strong>paid</strong>?'],
        { answer: 75545, tol: 1 }, aravind({ n: 12, mats: freeMats, surgSub: '302,180 surgeries/yr' }),
        'Paid share = 100% − 75% = 25%: 0.25 × 302,180 = <strong>75,545</strong>. These paying patients cover the cost of all surgeries thanks to very high utilization of surgeons and equipment.',
        { unit: 'surgeries' }),
      Q('Q7 · Response time', ['You order an item that is in stock at a distant <strong>warehouse</strong>. What is your delivery-response time made of?'],
        { choices: [0, 1, 2, 3], answer: 1 }, delivery({ t2: 'accent' }),
        'The product already exists, so you wait only for the <strong>transport time</strong>. Production time would be added only if it were made to order.',
        { choices: ['About zero', 'Transport time', 'Production time + transport time', 'Waiting for a free clerk'] }),
      Q('Q8 · Quality', ['MTTR — mean time to repair — measures which quality dimension?'],
        { choices: [0, 1, 2, 3], answer: 2 }, reliab(),
        'MTTR measures <strong>serviceability</strong>: how fast a failed product is restored. Reliability is measured by failure rate and MTBF.',
        { choices: ['Features', 'Reliability', 'Serviceability', 'Aesthetics'] }),
      Q('Q9 · Competencies', ['Which process competency delivers the product attribute <strong>variety</strong>?'],
        { choices: [0, 1, 2, 3], answer: 2 }, compMap(),
        'Variety comes from <strong>process flexibility</strong>: flexible technology and cross-trained people. Cost ↔ process cost, response time ↔ flow time, quality ↔ process quality.',
        { choices: ['Process cost', 'Process flow time', 'Process flexibility', 'Process quality'] }),
      Q('Q10 · Flow time', ['An order is worked on for <strong>12 minutes</strong> in total and waits in buffers for <strong>48 minutes</strong>. What is its flow time?'],
        { answer: 60, tol: 0.5 }, journey(),
        '<span class="f">flow time = processing + waiting = 12 + 48 = 60 min</span> Most of it (80%) is waiting — typical of real processes.',
        { unit: 'min' }),
      Q('Q11 · Design', ['Ferrari builds every car in one Italian plant with highly skilled, flexible workers. What does this design buy, and what does it cost?'],
        { choices: [0, 1, 2], answer: 0 }, corolla(),
        'A flexible craft process gives <strong>high customization</strong>, but each car takes longer and costs more. The Corolla assembly line is the opposite: fast, cheap, limited variety.',
        { choices: ['High customization, at higher cost and longer time per car', 'Lowest cost per car, with little variety', 'Short flow time and high volume'] }),
      Q('Q12 · Architecture', ['A job shop has machine groups A, B, C. Product 1: A → B. Product 2: B → C. Product 3: C → A. If each product gets its own dedicated line with its own machine group per step, how many machine groups are needed?'],
        { answer: 6, tol: 0 }, jobShop(),
        'Each line needs 2 groups: <span class="f">3 lines × 2 = 6 groups</span> instead of 3 — every group is duplicated. That extra investment is the price of a flow shop\'s speed and low unit cost.',
        { unit: 'machine groups' }),
      {
        kind: 'result',
        objs: amazon({ bnd: 'fill' }),
        text: { label: 'Your result', body: ['A process = inputs → network of activities and buffers, run by resources with information → outputs. Measure it internally (cost, flow time, flexibility, quality), design its architecture to match what customers value, and keep controlling and improving it.'] },
      },
    ],
  });
})();
