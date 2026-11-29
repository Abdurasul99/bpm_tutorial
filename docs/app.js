/* Process Lab — isometric animated scenes for Business Process Management lessons. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Projection & primitives
   * ------------------------------------------------------------------ */
  const U = 34;
  const AX = 0.94, AY = 0.3, BX = 0.6, BY = 0.44;
  const P = (x, y, z) => [(x * AX - y * BX) * U, (x * AY + y * BY) * U - (z || 0) * U];
  const r1 = (n) => Math.round(n * 10) / 10;
  const pt = (x, y, z) => { const p = P(x, y, z); return r1(p[0]) + ',' + r1(p[1]); };
  const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((a) => pt(a[0], a[1], a[2])).join(' ')}"/>`;

  function box(x, y, z, w, d, h, mat) {
    const X = x + w, Y = y + d, Z = z + h;
    return `<g class="${mat}">` +
      poly('fl', [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]) +
      poly('fr', [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]) +
      poly('ft', [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]) + '</g>';
  }
  const cbox = (cx, cy, z, w, d, h, mat) => box(cx - w / 2, cy - d / 2, z, w, d, h, mat);
  function circle(x, y, z, r, cls) { const p = P(x, y, z); return `<circle class="${cls}" cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(r * U)}"/>`; }
  function shadow(x, y, rx) { const p = P(x, y, 0); return `<ellipse class="shadow" cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(rx * U)}" ry="${r1(rx * U * 0.55)}"/>`; }
  function line(a, b, cls) { const p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); return `<line class="${cls}" x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}"/>`; }

  /* text measuring for labels */
  const mctx = document.createElement('canvas').getContext('2d');
  function textW(s, size, weight, mono) {
    mctx.font = `${weight || 700} ${size}px ${mono ? '"JetBrains Mono", monospace' : 'Inter, "Noto Sans KR", sans-serif'}`;
    return mctx.measureText(s).width;
  }
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* ------------------------------------------------------------------ *
   *  People & small units
   * ------------------------------------------------------------------ */
  function person(x, y, z, o) {
    o = o || {};
    const shirt = o.shirt || 'm-blue';
    let s = shadow(x, y, 0.2);
    s += cbox(x, y, z, 0.22, 0.14, 0.3, 'm-dark');
    s += cbox(x, y, z + 0.3, 0.3, 0.18, 0.32, shirt);
    const h = P(x, y, z + 0.8);
    s += `<circle class="skin" cx="${r1(h[0])}" cy="${r1(h[1])}" r="${r1(0.15 * U)}"/>`;
    if (o.hat) {
      const r = 0.17 * U;
      s += `<path class="hat${o.hat === 'blue' ? ' hat--blue' : ''}" d="M${r1(h[0] - r)},${r1(h[1] - 1)} A${r1(r)},${r1(r)} 0 0 1 ${r1(h[0] + r)},${r1(h[1] - 1)} Z"/>`;
    }
    if (o.idle) {
      s += `<text x="${r1(h[0] + 6)}" y="${r1(h[1] - 10)}" class="zone-label" style="font-size:10px">z z</text>`;
    }
    return o.cls ? `<g class="${o.cls}">${s}</g>` : s;
  }

  function gableRoof(x0, y0, x1, y1, z, rise, mat) {
    const cy = (y0 + y1) / 2, zr = z + rise;
    return `<g class="${mat}">` +
      poly('fr', [[x0, y0, z], [x1, y0, z], [x1, cy, zr], [x0, cy, zr]]) +
      poly('ft', [[x0, cy, zr], [x1, cy, zr], [x1, y1, z], [x0, y1, z]]) + '</g>' +
      `<g class="m-wall">${poly('fr', [[x1, y0, z], [x1, y1, z], [x1, cy, zr]])}</g>`;
  }

  const UNITS = {
    box: { w: 0.36, d: 0.36, h: 0.3, draw: (x, y, z, m) => cbox(x, y, z, 0.36, 0.36, 0.3, m || 'm-card') + line([x - 0.18, y, z + 0.3], [x + 0.18, y, z + 0.3], 'tape') },
    kit: { w: 0.32, d: 0.24, h: 0.16, draw: (x, y, z, m) => cbox(x, y, z, 0.32, 0.24, 0.16, m || 'm-blue') },
    doc: { w: 0.34, d: 0.26, h: 0.06, draw: (x, y, z, m) => cbox(x, y, z, 0.34, 0.26, 0.055, m || 'm-white') },
    lamp: { w: 0.22, d: 0.22, h: 0.26, draw: (x, y, z, m) => cbox(x, y, z, 0.22, 0.22, 0.26, m || 'm-yellow') },
    sheet: { w: 0.5, d: 0.36, h: 0.05, draw: (x, y, z, m) => cbox(x, y, z, 0.5, 0.36, 0.045, m || 'm-steel') },
    roof: { w: 0.5, d: 0.36, h: 0.07, draw: (x, y, z, m) => cbox(x, y, z, 0.5, 0.36, 0.07, m || 'm-red') },
    base: { w: 0.5, d: 0.36, h: 0.07, draw: (x, y, z, m) => cbox(x, y, z, 0.5, 0.36, 0.07, m || 'm-blue') },
    coin: { w: 0.26, d: 0.26, h: 0.07, draw: (x, y, z, m) => cbox(x, y, z, 0.26, 0.26, 0.07, m || 'm-yellow') },
    card: { w: 0.3, d: 0.2, h: 0.03, draw: (x, y, z, m) => cbox(x, y, z, 0.3, 0.2, 0.03, m || 'm-yellow') },
    crate: { w: 0.5, d: 0.5, h: 0.4, draw: (x, y, z, m) => cbox(x, y, z, 0.5, 0.5, 0.4, m || 'm-card') + line([x - 0.25, y, z + 0.4], [x + 0.25, y, z + 0.4], 'tape') },
    door: { w: 0.56, d: 0.1, h: 0.42, draw: (x, y, z, m) => cbox(x, y, z, 0.56, 0.1, 0.42, m || 'm-white') },
    part: { w: 0.24, d: 0.24, h: 0.18, draw: (x, y, z, m) => cbox(x, y, z, 0.24, 0.24, 0.18, m || 'm-steel') },
    garage: {
      w: 0.56, d: 0.46, h: 0.5, draw: (x, y, z, m) => cbox(x, y, z, 0.56, 0.46, 0.3, m || 'm-wall') +
        gableRoof(x - 0.3, y - 0.25, x + 0.3, y + 0.25, z + 0.3, 0.2, 'm-roof')
    },
    person: { w: 0.42, d: 0.42, h: 0.95, draw: (x, y, z, m) => person(x, y, z, { shirt: m || 'm-blue' }) },
    worker: { w: 0.42, d: 0.42, h: 0.95, draw: (x, y, z, m) => person(x, y, z, { shirt: m || 'm-blue', hat: true }) },
  };

  /* ------------------------------------------------------------------ *
   *  Machines & buildings
   * ------------------------------------------------------------------ */
  function lampAt(x, y, z, status) {
    if (!status) return '';
    let s = line([x, y, z], [x, y, z + 0.45], 'lamp-post');
    const p = P(x, y, z + 0.5);
    if (status === 'alert') {
      const pulse = r1((1 - (state.clock % 1.2) / 1.2) * 9) / 10;
      s += `<circle class="halo halo--alert" cx="${r1(p[0])}" cy="${r1(p[1])}" r="9" opacity="${pulse}"/>`;
    }
    const opacity = status === 'alert' && state.clock % .7 >= .35 ? ' opacity=".3"' : '';
    s += `<circle class="lamp lamp--${status}" cx="${r1(p[0])}" cy="${r1(p[1])}" r="4.5"${opacity}/>`;
    return s;
  }

  const LOOKS = {
    station(o) { // workbench with a machine
      const { x, y, w, d } = o;
      let s = shadow(x, y, w * 0.55);
      s += cbox(x, y, 0, w, d, 0.5, 'm-wood');
      s += cbox(x, y - d * 0.1, 0.5, w * 0.55, d * 0.55, 0.45, o.mat || 'm-steel');
      s += cbox(x + w * 0.1, y - d * 0.1, 0.95, w * 0.25, d * 0.3, 0.06, 'm-dark');
      return s;
    },
    press(o) {
      const { x, y, w, d } = o;
      let s = shadow(x, y, w * 0.6);
      s += cbox(x, y, 0, w, d, 0.55, 'm-steel');
      s += cbox(x - w * 0.38, y - d * 0.3, 0.55, 0.14, 0.14, 0.75, 'm-dark');
      s += cbox(x + w * 0.38, y - d * 0.3, 0.55, 0.14, 0.14, 0.75, 'm-dark');
      s += cbox(x, y - d * 0.05, 1.05, w * 0.85, d * 0.65, 0.32, o.mat || 'm-red');
      return s;
    },
    desk(o) {
      const { x, y, w, d } = o;
      let s = shadow(x, y, w * 0.55);
      for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += cbox(x + dx * (w / 2 - 0.06), y + dy * (d / 2 - 0.06), 0, 0.07, 0.07, 0.55, 'm-dark');
      s += cbox(x, y, 0.55, w, d, 0.07, 'm-wood');
      s += cbox(x, y - d * 0.15, 0.62, w * 0.42, 0.06, 0.34, 'm-dark');
      s += poly('screen-glow', [[x - w * 0.18, y - d * 0.15 + 0.035, 0.66], [x + w * 0.18, y - d * 0.15 + 0.035, 0.66], [x + w * 0.18, y - d * 0.15 + 0.035, 0.92], [x - w * 0.18, y - d * 0.15 + 0.035, 0.92]]);
      return s;
    },
    scanner(o) {
      const { x, y, w, d } = o;
      let s = shadow(x, y, w * 0.6);
      s += cbox(x, y, 0, w * 1.7, d * 0.6, 0.42, 'm-dark');
      s += cbox(x, y, 0.42, w * 0.8, d, 0.75, o.mat || 'm-steel');
      const X = x + w * 0.4;
      s += poly('screen', [[X + 0.01, y - d * 0.3, 0.45], [X + 0.01, y + d * 0.3, 0.45], [X + 0.01, y + d * 0.3, 0.9], [X + 0.01, y - d * 0.3, 0.9]]);
      return s;
    },
    building(o) {
      const { x, y, w, d } = o; const h = o.h || 1.4;
      const x0 = x - w / 2, y0 = y - d / 2, x1 = x + w / 2, y1 = y + d / 2;
      let s = cbox(x, y, 0, w, d, h, o.mat || 'm-wall');
      // door on front-left face
      s += poly('m-dark fl', [[x - 0.3, y1 + 0.005, 0], [x + 0.3, y1 + 0.005, 0], [x + 0.3, y1 + 0.005, 0.75], [x - 0.3, y1 + 0.005, 0.75]]);
      // windows on front-right face
      const nw = Math.max(1, Math.floor(d / 0.8));
      for (let i = 0; i < nw; i++) {
        const yy = y0 + (i + 0.5) * (d / nw);
        s += poly('window', [[x1 + 0.005, yy - 0.2, h * 0.45], [x1 + 0.005, yy + 0.2, h * 0.45], [x1 + 0.005, yy + 0.2, h * 0.8], [x1 + 0.005, yy - 0.2, h * 0.8]]);
      }
      if (o.icon === 'cross') {
        const zc = h * 0.62, xc = x - w * 0.3;
        s += poly('cross', [[xc - 0.06, y1 + 0.01, zc - 0.22], [xc + 0.06, y1 + 0.01, zc - 0.22], [xc + 0.06, y1 + 0.01, zc + 0.22], [xc - 0.06, y1 + 0.01, zc + 0.22]]);
        s += poly('cross', [[xc - 0.22, y1 + 0.01, zc - 0.06], [xc + 0.22, y1 + 0.01, zc - 0.06], [xc + 0.22, y1 + 0.01, zc + 0.06], [xc - 0.22, y1 + 0.01, zc + 0.06]]);
      }
      if (o.icon === 'chimney') s += cbox(x1 - 0.4, y0 + 0.35, h, 0.3, 0.3, 0.9, 'm-red');
      s += gableRoof(x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05, h, Math.min(0.8, d * 0.3), 'm-roof');
      return s;
    },
    rack(o) {
      const { x, y, w, d } = o; const h = o.h || 1.6; const lv = o.levels || 3;
      let s = '';
      const x0 = x - w / 2, y0 = y - d / 2;
      for (const [px, py] of [[x0, y0], [x0 + w - 0.06, y0]]) s += box(px, py, 0, 0.06, 0.06, h, 'm-blue');
      const unit = UNITS[o.unit || 'box'];
      const per = o.per || 1;
      let left = Math.round((o.n || 0) / per);
      const cols = Math.max(1, Math.floor((w - 0.1) / (unit.w * 1.1)));
      const rows = Math.max(1, Math.floor((d - 0.05) / (unit.d * 1.15)));
      for (let l = 0; l < lv; l++) {
        const z = l * (h / lv) + 0.08;
        s += box(x0, y0, z - 0.05, w, d, 0.05, 'm-steel');
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          if (left <= 0) continue;
          left--;
          s += unit.draw(x0 + 0.08 + unit.w * 0.55 + c * unit.w * 1.1, y0 + unit.d * 0.6 + r * unit.d * 1.15, z, o.unitMat);
        }
      }
      for (const [px, py] of [[x0, y0 + d - 0.06], [x0 + w - 0.06, y0 + d - 0.06]]) s += box(px, py, 0, 0.06, 0.06, h, 'm-blue');
      return s;
    },
    truck(o) {
      const { x, y } = o; const ax = o.axis || 'x'; const dir = o.dir || 1;
      let s = shadow(x, y, 1);
      const L = 1.7, W = 0.8;
      if (ax === 'x') {
        s += cbox(x - dir * 0.3, y, 0.18, L, W, 0.85, o.mat || 'm-white');
        s += cbox(x + dir * (L / 2 + 0.05), y, 0.18, 0.55, W, 0.62, 'm-red');
        s += poly('window', [[x + dir * (L / 2 + 0.32) + (dir > 0 ? 0.005 : -0.55), y - 0.3, 0.5], [x + dir * (L / 2 + 0.32) + (dir > 0 ? 0.005 : -0.55), y + 0.3, 0.5], [x + dir * (L / 2 + 0.32) + (dir > 0 ? 0.005 : -0.55), y + 0.3, 0.72], [x + dir * (L / 2 + 0.32) + (dir > 0 ? 0.005 : -0.55), y - 0.3, 0.72]]);
        for (const wx of [-0.8, 0.1, 0.95]) s += circle(x + wx * dir, y + W / 2, 0.12, 0.13, 'skin" style="fill:#262b33');
      } else {
        s += cbox(x, y - dir * 0.3, 0.18, W, L, 0.85, o.mat || 'm-white');
        s += cbox(x, y + dir * (L / 2 + 0.05), 0.18, W, 0.55, 0.62, 'm-red');
        for (const wy of [-0.8, 0.1, 0.95]) s += circle(x + W / 2, y + wy * dir, 0.12, 0.13, 'skin" style="fill:#262b33');
      }
      return s;
    },
    board(o) { // kanban / andon board facing the viewer (front-left face)
      const { x, y, w } = o; const h = o.h || 1.2;
      let s = cbox(x - w / 2 + 0.05, y, 0, 0.06, 0.06, 0.6, 'm-dark') + cbox(x + w / 2 - 0.05, y, 0, 0.06, 0.06, 0.6, 'm-dark');
      s += cbox(x, y, 0.6, w, 0.06, h, 'm-white');
      const cols = o.cols || [];
      const Y = y + 0.035;
      cols.forEach((col, ci) => {
        const cw = w / cols.length;
        const cx0 = x - w / 2 + ci * cw;
        (col.cards || []).forEach((tone, k) => {
          const zz = 0.6 + h - 0.32 - k * 0.2;
          if (zz < 0.65) return;
          s += poly(`${tone || 'm-yellow'} ft`, [[cx0 + 0.07, Y, zz], [cx0 + cw - 0.07, Y, zz], [cx0 + cw - 0.07, Y, zz + 0.15], [cx0 + 0.07, Y, zz + 0.15]]);
        });
      });
      if (o.andon) {
        o.andon.forEach((st, i) => { s += lampAt(x - w / 2 + 0.25 + i * 0.35, y, 0.6 + h, st); });
      }
      return s;
    },
    scale(o) {
      const { x, y, w, d } = o;
      let s = cbox(x, y, 0, w, d, 0.18, 'm-steel');
      s += cbox(x - w / 2 + 0.06, y - d / 2 + 0.06, 0.18, 0.08, 0.08, 0.9, 'm-dark');
      s += cbox(x - w / 2 + 0.06, y - d / 2 + 0.2, 1.08, 0.12, 0.45, 0.32, 'm-dark');
      return s;
    },
    tank(o) { // silo / tank for cash or liquids
      const { x, y, w } = o; const h = o.h || 1.4;
      const p0 = P(x, y, 0), p1 = P(x, y, h), rx = w / 2 * U * 1.2, ry = rx * 0.55;
      let s = `<path class="m-steel" style="fill:var(--steel-l)" d="M${r1(p0[0] - rx)},${r1(p0[1])} L${r1(p1[0] - rx)},${r1(p1[1])} A${r1(rx)},${r1(ry)} 0 0 0 ${r1(p1[0] + rx)},${r1(p1[1])} L${r1(p0[0] + rx)},${r1(p0[1])} A${r1(rx)},${r1(ry)} 0 0 1 ${r1(p0[0] - rx)},${r1(p0[1])} Z"/>`;
      if (o.fill != null) {
        const pf = P(x, y, h * o.fill);
        s += `<path style="fill:${o.fillColor || '#e9b93f'};opacity:.9" d="M${r1(p0[0] - rx)},${r1(p0[1])} L${r1(pf[0] - rx)},${r1(pf[1])} A${r1(rx)},${r1(ry)} 0 0 0 ${r1(pf[0] + rx)},${r1(pf[1])} L${r1(p0[0] + rx)},${r1(p0[1])} A${r1(rx)},${r1(ry)} 0 0 1 ${r1(p0[0] - rx)},${r1(p0[1])} Z"/>`;
        s += `<ellipse style="fill:${o.fillColor || '#f7d679'}" cx="${r1(pf[0])}" cy="${r1(pf[1])}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
      }
      s += `<ellipse class="m-steel" style="fill:none;stroke:var(--steel-r);stroke-width:1.2" cx="${r1(p1[0])}" cy="${r1(p1[1])}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
      return s;
    },
  };
  const LOOK_SIZE = {
    station: [1.4, 1, 1], press: [1.3, 1, 1.4], desk: [1.2, 0.7, 1], scanner: [1.2, 0.9, 1.2],
    building: [3, 2.4, 2.2], rack: [1.6, 0.6, 1.6], truck: [2.6, 0.9, 1], board: [1.8, 0.1, 1.9], scale: [0.9, 0.7, 1.4], tank: [1, 1, 1.4],
  };

  /* ------------------------------------------------------------------ *
   *  Labels
   * ------------------------------------------------------------------ */
  function sign(x, y, z, title, sub, tone) {
    const p = P(x, y, z);
    const tw = Math.max(textW(title, 12.5, 700), sub ? textW(sub, 11.5, 600, true) : 0);
    const w = tw + 18, h = sub ? 38 : 24;
    const bx = r1(p[0] - w / 2), by = r1(p[1] - h);
    let s = `<g class="sign${tone ? ' t-' + tone : ''}">`;
    s += `<rect x="${bx}" y="${by}" width="${r1(w)}" height="${h}" rx="7"/>`;
    s += `<text x="${r1(p[0])}" y="${r1(by + 16)}" text-anchor="middle">${esc(title)}</text>`;
    if (sub) s += `<text class="sub" x="${r1(p[0])}" y="${r1(by + 31)}" text-anchor="middle">${esc(sub)}</text>`;
    return s + '</g>';
  }
  function badge(x, y, z, text, tone, big) {
    const p = P(x, y, z);
    const size = big ? 17 : 13;
    const w = textW(text, size, 700, true) + (big ? 22 : 16), h = big ? 32 : 24;
    const bx = r1(p[0] - w / 2), by = r1(p[1] - h / 2);
    return `<g class="badge${big ? ' big' : ''}${tone ? ' t-' + tone : ''}"><rect x="${bx}" y="${by}" width="${r1(w)}" height="${h}" rx="${h / 2}"/>` +
      `<text x="${r1(p[0])}" y="${r1(p[1] + size * 0.36)}" text-anchor="middle">${esc(text)}</text></g>`;
  }

  /* ------------------------------------------------------------------ *
   *  Simulation helpers
   * ------------------------------------------------------------------ */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function sample(r, mean, cv) {
    if (!cv) return mean;
    const e = -Math.log(1 - r()) * mean;
    return (1 - cv) * mean + cv * e;
  }

  /* Queue simulation (customers / jobs / calls) driven by the scene clock. */
  function makeQueueSim(o) {
    const r = rng(o.seed || 7);
    const servers = o.servers || 1;
    const sim = {
      t: 0, nextArr: 0, queues: [], busy: [], walkers: [], served: 0, waitSum: 0, blocked: 0, lostWalkers: [],
      areaQ: 0,
    };
    const nq = o.shared === false ? servers : 1;
    for (let i = 0; i < nq; i++) sim.queues.push([]);
    for (let i = 0; i < servers; i++) sim.busy.push(null);
    sim.nextArr = sample(r, 60 / o.arrive, o.cva == null ? 1 : o.cva) * 0.5;
    sim.step = function (dtMin) {
      const end = sim.t + dtMin;
      while (true) {
        let nextDone = Infinity, who = -1;
        sim.busy.forEach((b, i) => { if (b && b.done < nextDone) { nextDone = b.done; who = i; } });
        const ne = Math.min(sim.nextArr, nextDone);
        if (ne > end) break;
        sim.areaQ += sim.queues.reduce((a, q) => a + q.length, 0) * (ne - sim.t);
        sim.t = ne;
        if (ne === nextDone) {
          sim.walkers.push({ i: who, t0: sim.t });
          sim.busy[who] = null;
          sim.served++;
        } else {
          // arrival
          let qi = 0;
          if (nq > 1) qi = Math.floor(r() * nq);
          const total = sim.queues.reduce((a, q) => a + q.length, 0);
          if (o.buffer != null && sim.queues[qi].length >= o.buffer) {
            sim.blocked++;
            sim.lostWalkers.push({ q: qi, t0: sim.t });
          } else {
            sim.queues[qi].push({ arr: sim.t, id: Math.floor(r() * 1e6) });
          }
          sim.nextArr = sim.t + sample(r, 60 / o.arrive, o.cva == null ? 1 : o.cva);
          void total;
        }
        // start service where possible
        sim.busy.forEach((b, i) => {
          if (b) return;
          const qi = nq > 1 ? i : 0;
          const q = sim.queues[qi];
          if (!q.length) return;
          const c = q.shift();
          sim.waitSum += sim.t - c.arr;
          sim.busy[i] = { done: sim.t + sample(r, 60 / o.serve, o.cvs == null ? 1 : o.cvs), id: c.id, start: sim.t };
        });
      }
      sim.areaQ += sim.queues.reduce((a, q) => a + q.length, 0) * (end - sim.t);
      sim.t = end;
      sim.walkers = sim.walkers.filter((w) => sim.t - w.t0 < 1.2 * (o.walk || 1));
      sim.lostWalkers = sim.lostWalkers.filter((w) => sim.t - w.t0 < 1.4 * (o.walk || 1));
    };
    return sim;
  }

  /* ------------------------------------------------------------------ *
   *  App state
   * ------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const PL = window.PL;
  const I18N = window.PL_I18N;
  const LANGS = ['en', 'ru', 'ko', 'uz'];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('plab:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('plab:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };

  const savedLanguage = store.get('lang', 'ru');
  const state = {
    lang: LANGS.includes(savedLanguage) ? savedLanguage : 'ru',
    li: 0, si: 0, home: false, section: 'home', focus: false,
    playing: true, speed: 1,
    t: 0, clock: 0,
    tween: {},
    sims: {},
    done: store.get('done', {}),
    taskInput: store.get('quiz', {}),

  };
  if (store.get('forecastQuizVersion', 0) < 1) {
    for (const key of Object.keys(state.taskInput)) {
      if (key.startsWith('fc-quiz:')) delete state.taskInput[key];
    }
    delete state.done['fc-quiz'];
    const best = store.get('best', {});
    delete best['fc-quiz'];
    store.set('quiz', state.taskInput);
    store.set('done', state.done);
    store.set('best', best);
    store.set('forecastQuizVersion', 1);
  }
  if (store.get('methodQuizOrderVersion', 0) < 1) {
    // These two questions changed places. Keep any prior answers with their question.
    const second = state.taskInput['choose-method:1'];
    const third = state.taskInput['choose-method:2'];
    if (third) state.taskInput['choose-method:1'] = third;
    else delete state.taskInput['choose-method:1'];
    if (second) state.taskInput['choose-method:2'] = second;
    else delete state.taskInput['choose-method:2'];
    store.set('quiz', state.taskInput);
    store.set('methodQuizOrderVersion', 1);
  }
  if (!LANGS.includes(state.lang)) state.lang = 'ru';

  const allLessons = PL.lessons.slice().sort((a, b) => (PL.parts.indexOf(a.part) - PL.parts.indexOf(b.part)) || (a.order - b.order));

  const course = (k) => window.BPM_COURSE[state.lang][k];
  const T = () => I18N[state.lang] || I18N.en;
  const ui = (k) => (T().ui && T().ui[k]) || I18N.en.ui[k] || k;
  const word = (k) => (T().w && T().w[k] != null ? T().w[k] : (I18N.en.w[k] != null ? I18N.en.w[k] : k));
  const tpl = (s) => String(s).replace(/\{(\w+)\}/g, (m, k) => word(k));
  function stepText(l, i) {
    const own = state.lang !== 'en' && (T().lessons || {})[l.id];
    const base = l.steps[i].text || { label: '', body: [] };
    const o = own && own.steps && own.steps[i];
    return o ? Object.assign({}, base, o) : base;
  }
  function hasStepTranslation(l, i) {
    if (state.lang === 'en') return true;
    const original = l.steps[i].text || {};
    const translated = T().lessons?.[l.id]?.steps?.[i] || {};
    return ['label', 'body', 'explain', 'note', 'choices', 'unit'].every(key => {
      const source = original[key];
      if (!source || source.length === 0 || (key === 'unit' && /^[%$€₩₽°]+$/.test(source))) return true;
      if (key === 'choices') return translated.choices?.length === source.length;
      if (key === 'body') return translated.body?.length > 0;
      if (key === 'note') return Boolean(translated.note?.text);
      return Boolean(translated[key]);
    });
  }
  const lessonTitle = (l) => { const own = state.lang !== 'en' && (T().lessons || {})[l.id]; return (own && own.title) || l.title || l.id; };

  window.PL_FMT = function (n, digits) {
    const loc = { en: 'en-US', ru: 'ru-RU', ko: 'ko-KR', uz: 'ru-RU' }[state.lang];
    return Number(n).toLocaleString(loc, { maximumFractionDigits: digits == null ? 0 : digits, minimumFractionDigits: 0 });
  };

  const val = (v) => (typeof v === 'function' ? v(state.t, state) : v);

  /* ------------------------------------------------------------------ *
   *  Scene rendering
   * ------------------------------------------------------------------ */
  const svg = $('scene');
  let view = null;

  function objFootprint(o) {
    const sz = LOOK_SIZE[o.look] || [1, 1, 1];
    switch (o.type) {
      case 'zone': return [o.x, o.y, o.w, o.d, 0.2];
      case 'machine': { const w = o.w || sz[0], d = o.d || sz[1]; return [o.x - w / 2, o.y - d / 2, w, d, (o.h || sz[2]) + (o.label ? 1.9 : 0.6)]; }
      case 'pile': { const n = 4; return [o.x - 0.3, o.y - 0.3, (o.cols || n) * 0.5, (o.rows || 1) * 0.5, 1.4]; }
      case 'person': return [o.x - 0.3, o.y - 0.3, 0.6, 0.6, 1.4];
      case 'week': return [o.x - 0.9, o.y - 0.7, 1.8, 1.4, 2.6];
      case 'qsim': return [o.x - 6, o.y - 1, 9, (o.servers || 1) * (o.gap || 1.3) + 1, 2.4];
      default: return null;
    }
  }

  function computeView(lesson) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const add = (x, y, z) => { const p = P(x, y, z); minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    const f = lesson.floor;
    if (f) { add(f[0], f[1], 0); add(f[0] + f[2], f[1], 0); add(f[0], f[1] + f[3], -0.3); add(f[0] + f[2], f[1] + f[3], -0.3); add(f[0], f[1], 2.6); add(f[0] + f[2], f[1], 2.6); }
    lesson.steps.forEach((st) => {
      const objs = typeof st.objs === 'function' ? [0, .5, 1].flatMap((t) => st.objs(t, state) || []) : st.objs;
      (objs || []).forEach((o) => {
        if (['badge', 'sign'].includes(o.type)) {
          const x = typeof o.x === 'function' ? val(o.x) : o.x;
          const y = typeof o.y === 'function' ? val(o.y) : o.y;
          const z = typeof o.z === 'function' ? val(o.z) : o.z || 0;
          if ([x,y,z].every(Number.isFinite)) {
            const [px, py] = P(x, y, z);
            const title = typeof o.text === 'function' ? val(o.text) : o.text;
            const sub = typeof o.sub === 'function' ? val(o.sub) : o.sub;
            const half = Math.min(240, Math.max(textW(tpl(title || ''), 13, 700), textW(tpl(sub || ''), 11, 600)) / 2 + 16);
            minX = Math.min(minX, px - half); maxX = Math.max(maxX, px + half);
            minY = Math.min(minY, py - 26); maxY = Math.max(maxY, py + 24);
          }
          return;
        }
        if (o.path) {
          o.path.forEach(([x, y, z]) => add(x, y, z || 0));
          return;
        }
        const fp = objFootprint(o); if (!fp || !fp.every(Number.isFinite)) return;
        const [x, y, w, d, h] = fp;
        add(x, y, 0); add(x + w, y, 0); add(x, y + d, 0); add(x + w, y + d, 0); add(x, y, h); add(x + w, y, h);
      });
    });
    const pad = 26;
    if (lesson.view) return lesson.view;
    return [r1(minX - pad), r1(minY - pad - 20), r1(maxX - minX + pad * 2), r1(maxY - minY + pad * 2 + 20)];
  }

  function drawFloor(f) {
    const [x, y, w, d] = f; const X = x + w, Y = y + d, z = -0.25;
    return `<polygon class="floor-side-l" points="${[[x, Y, 0], [X, Y, 0], [X, Y, z], [x, Y, z]].map((a) => pt(...a)).join(' ')}"/>` +
      `<polygon class="floor-side-r" points="${[[X, y, 0], [X, Y, 0], [X, Y, z], [X, y, z]].map((a) => pt(...a)).join(' ')}"/>` +
      `<polygon class="floor" points="${[[x, y, 0], [X, y, 0], [X, Y, 0], [x, Y, 0]].map((a) => pt(...a)).join(' ')}"/>`;
  }

  function pathPoint(path, s) {
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i], b = path[i + 1];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] || 0) - (a[2] || 0));
      if (s <= L || i === path.length - 2) {
        const k = L ? Math.min(1, s / L) : 0;
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * k];
      }
      s -= L;
    }
    return path[path.length - 1];
  }
  const pathLen = (path) => path.reduce((acc, p, i) => i ? acc + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1], (p[2] || 0) - (path[i - 1][2] || 0)) : 0, 0);

  function pileLayout(o, n) {
    const unit = UNITS[o.unit || 'box'];
    const out = [];
    if (o.unit === 'person' || o.unit === 'worker' || o.layout === 'queue') {
      const sp = o.gap || 0.5;
      const dir = o.dir || [-1, 0];
      const lane = [dir[1] === 0 ? 0 : 1, dir[0] === 0 ? 0 : 1];
      const cols = o.cols || 12;
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / cols), k = i % cols;
        const kk = row % 2 ? cols - 1 - k : k;
        out.push([o.x + dir[0] * kk * sp + lane[0] * row * 0.55 * (o.laneSign || 1), o.y + dir[1] * kk * sp + lane[1] * row * 0.55 * (o.laneSign || 1), 0]);
      }
      return out;
    }
    const cols = o.cols || 4, rows = o.rows || 3;
    const gx = unit.w * 1.12, gy = unit.d * 1.15, gz = unit.h * 1.02;
    for (let i = 0; i < n; i++) {
      const layer = Math.floor(i / (cols * rows));
      const j = i % (cols * rows);
      const r = Math.floor(j / cols), c = j % cols;
      out.push([o.x + c * gx, o.y + r * gy, (o.z || 0) + layer * gz]);
    }
    return out;
  }

  function renderObj(o, alpha, dl) {
    const op = alpha < 0.999 ? ` style="opacity:${r1(alpha * 100) / 100}"` : '';
    const dim = val(o.dim) ? ' dim' : '';
    const wrap = (s) => (op || dim ? `<g class="${dim.trim()}"${op}>${s}</g>` : s);
    switch (o.type) {
      case 'zone': {
        const { x, y, w, d } = o;
        const cls = 'zone' + (o.style ? ' zone--' + val(o.style) : '');
        let s = `<polygon class="${cls}" points="${[[x, y, 0.01], [x + w, y, 0.01], [x + w, y + d, 0.01], [x, y + d, 0.01]].map((a) => pt(...a)).join(' ')}"/>`;
        if (o.label) {
          const p = P(x + 0.15, y + d, 0);
          s += `<text class="zone-label" x="${r1(p[0] + 4)}" y="${r1(p[1] + 16)}" transform="rotate(30 ${r1(p[0] + 4)} ${r1(p[1] + 16)})">${esc(tpl(val(o.label)))}</text>`;
        }
        dl.push({ d: -1000 + (o.z || 0), s: wrap(s) });
        break;
      }
      case 'path': {
        const pts = o.path.map((a) => pt(a[0], a[1], a[2] || 0.02)).join(' ');
        dl.push({ d: -900, s: wrap(`<polyline class="path-line" points="${pts}"/>`) });
        break;
      }
      case 'belt': {
        const [a, b] = o.path; const w = o.w || 0.5;
        const ax = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
        const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
        const s = ax ? box(x0, a[1] - w / 2, 0, x1 - x0, w, 0.32, 'm-dark') : box(a[0] - w / 2, y0, 0, w, y1 - y0, 0.32, 'm-dark');
        dl.push({ d: (ax ? (x0 + x1) / 2 + a[1] : (y0 + y1) / 2 + a[0]) - 1.2, s: wrap(s) });
        break;
      }
      case 'machine': {
        const sz = LOOK_SIZE[o.look] || [1, 1, 1];
        const m = Object.assign({ w: sz[0], d: sz[1], h: sz[2] }, o, { mat: val(o.mat) });
        let s = LOOKS[o.look](m);
        const status = val(o.status);
        if (status) s += lampAt(o.x + m.w / 2 - 0.1, o.y - m.d / 2 + 0.1, o.look === 'desk' ? 0.62 : (o.look === 'building' ? m.h : m.h * 0.75), status);
        dl.push({ d: o.x + o.y, s: wrap(s) });
        // crew
        const crew = val(o.crew) || 0; const idle = val(o.idle) || 0;
        const crewAt = o.crewAt || [0, m.d / 2 + 0.45];
        const per = o.crewPer || 1;
        const shown = Math.min(crew, o.crewMax || 8);
        for (let i = 0; i < shown; i++) {
          const off = (i - (shown - 1) / 2) * 0.5;
          const cx = o.x + crewAt[0] + (o.crewAxis === 'y' ? 0 : off), cy = o.y + crewAt[1] + (o.crewAxis === 'y' ? off : 0);
          const isIdle = i >= shown - Math.round(idle / per);
          dl.push({ d: cx + cy + 0.05, s: wrap(person(cx, cy, 0, { shirt: isIdle ? 'm-white' : (o.crewMat || 'm-blue'), hat: o.look === 'desk' ? false : true, idle: isIdle })) });
        }
        const label = val(o.label);
        if (label) {
          const lp = o.labelAt || [0, 0];
          dl.push({ d: 5000 + o.x + o.y, s: wrap(sign(o.x + lp[0], o.y + lp[1], m.h + (o.look === 'building' ? 1.1 : 0.85) + (o.labelZ || 0), tpl(label), o.sub != null ? tpl(val(o.sub)) : '', val(o.tone))) });
        }
        break;
      }
      case 'pile': {
        const per = o.per || 1;
        const n = Math.max(0, Math.min(o.max || 999, Math.round(o._n / per)));
        const unit = UNITS[o.unit || 'box'];
        const pos = pileLayout(o, n);
        const mat = val(o.mat);
        pos.forEach((p, i) => {
          const m = o.mats ? o.mats[i] || mat : mat;
          dl.push({ d: p[0] + p[1] + p[2] * 0.02 + (o.depthBias || 0), s: wrap(unit.draw(p[0], p[1], p[2], m)) });
        });
        if (o.label || o.count) {
          const top = pos.length ? Math.max(...pos.map((p) => p[2])) + unit.h : 0;
          const anchor = o.labelAt || (pos.length ? pos[Math.floor((pos.length - 1) / 2)] : [o.x, o.y]);
          const text = o.count ? tpl(typeof o.count === 'function' ? o.count(o._n, state) : o.count) : '';
          if (o.label) dl.push({ d: 5000 + o.x + o.y, s: wrap(sign(anchor[0], anchor[1], Math.max(top, 0.4) + 0.8 + (o.countZ || 0), tpl(val(o.label)), text, val(o.tone))) });
          else dl.push({ d: 5000 + o.x + o.y, s: wrap(badge(anchor[0], anchor[1], Math.max(top, 0.3) + 0.55 + (o.countZ || 0), text, val(o.tone) || 'soft')) });
        }
        break;
      }
      case 'flow': {
        if (val(o.on) === false) break;
        const unit = UNITS[o.unit || 'box'];
        const L = pathLen(o.path);
        const gap = o.gap || 0.8;
        const speed = o.speed || 1;
        const off = (state.clock * speed) % gap;
        const mat = val(o.mat);
        for (let s = off; s <= L; s += gap) {
          const p = pathPoint(o.path, s);
          const edge = Math.min(1, s / 0.35, (L - s) / 0.35);
          const a = Math.max(0, edge) * alpha;
          dl.push({ d: p[0] + p[1] + 0.01 + (p[2] || 0) * 0.01, s: `<g style="opacity:${r1(a * 100) / 100}">${unit.draw(p[0], p[1], p[2] || 0, mat)}</g>` });
        }
        break;
      }
      case 'mover': { // a single object moving along a path: at = 0..1
        const L = pathLen(o.path);
        const at = Math.max(0, Math.min(1, val(o.at)));
        const p = pathPoint(o.path, at * L);
        let s;
        if (o.unit === 'truck') {
          const a = o.path[0], b = o.path[o.path.length - 1];
          const ax = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]) ? 'x' : 'y';
          const dir = ax === 'x' ? Math.sign(b[0] - a[0]) || 1 : Math.sign(b[1] - a[1]) || 1;
          s = LOOKS.truck({ x: p[0], y: p[1], axis: ax, dir, mat: val(o.mat) });
        } else if (o.unit === 'person' || o.unit === 'worker') {
          s = person(p[0], p[1], 0, { shirt: val(o.mat) || 'm-blue', hat: o.unit === 'worker' });
        } else {
          s = UNITS[o.unit || 'box'].draw(p[0], p[1], p[2] || 0, val(o.mat));
        }
        dl.push({ d: p[0] + p[1] + 0.02, s: wrap(s) });
        const label = val(o.label);
        if (label) dl.push({ d: 6000, s: wrap(badge(p[0], p[1], o.unit === 'truck' ? 1.7 : 1.5, tpl(label), val(o.tone) || 'soft')) });
        break;
      }
      case 'person': {
        dl.push({ d: o.x + o.y + 0.05, s: wrap(person(o.x, o.y, o.z || 0, { shirt: val(o.mat) || 'm-blue', hat: o.hat, idle: val(o.idle) })) });
        const label = val(o.label);
        if (label) dl.push({ d: 5000 + o.x + o.y, s: wrap(sign(o.x, o.y, 1.55, tpl(label), o.sub != null ? tpl(val(o.sub)) : '', val(o.tone))) });
        break;
      }
      case 'badge': {
        const text = tpl(val(o.text));
        if (!text) break;
        dl.push({ d: 8000 + (o.order || 0), s: wrap(badge(o.x, o.y, o.z == null ? 1.6 : o.z, text, val(o.tone), o.big)) });
        break;
      }
      case 'sign': {
        dl.push({ d: 7000 + (o.order || 0), s: wrap(sign(o.x, o.y, o.z == null ? 1.6 : o.z, tpl(val(o.text)), o.sub != null ? tpl(val(o.sub)) : '', val(o.tone))) });
        break;
      }
      case 'week': { // forecasting: a platform holding a week's patients
        const n = o._n;
        const per = o.per || 25;
        const k = Math.round(n / per);
        let s = box(o.x - 0.85, o.y - 0.65, 0, 1.7, 1.3, 0.12, val(o.mat) || (o.ghost ? 'm-ghost' : 'm-wall'));
        dl.push({ d: o.x + o.y - 1.5, s: wrap(s) });
        const cols = 4;
        for (let i = 0; i < k; i++) {
          const r = Math.floor(i / cols), c = i % cols;
          const px = o.x - 0.6 + c * 0.4, py = o.y - 0.45 + r * 0.32;
          dl.push({ d: px + py, s: wrap(o.ghost ? `<g style="opacity:.45">${person(px, py, 0.12, { shirt: 'm-red' })}</g>` : person(px, py, 0.12, { shirt: val(o.shirt) || 'm-blue' })) });
        }
        const rows = Math.ceil(k / cols);
        const topZ = 0.12 + 1.0 + Math.max(0, rows - 3) * 0.1;
        dl.push({ d: 5000 + o.x + o.y, s: wrap(badge(o.x, o.y - 0.4, topZ + 0.55, o.text != null ? tpl(val(o.text)) : window.PL_FMT(n, 2), val(o.tone) || (o.ghost ? 'accent' : 'soft'), o.big)) });
        if (o.label) {
          const p = P(o.x + 0.85, o.y + 0.65, 0);
          dl.push({ d: -800, s: wrap(`<text class="zone-label" x="${r1(p[0] - 30)}" y="${r1(p[1] + 18)}">${esc(tpl(val(o.label)))}</text>`) });
        }
        break;
      }
      case 'qsim': renderQsim(o, alpha, dl); break;
      default: break;
    }
  }

  function renderQsim(o, alpha, dl) {
    const time = state.clock * (o.scale || 0.1);
    let sim = state.sims[o.id];
    if (!sim || time < sim.t) sim = state.sims[o.id] = makeQueueSim(o);
    if (time > sim.t) sim.step(time - sim.t);
    const servers = o.servers || 1;
    const gap = o.gap || 1.4;
    const look = o.look || 'scanner';
    const mat = o.serverMat;
    const shared = o.shared !== false;
    const ys = [];
    for (let i = 0; i < servers; i++) ys.push(o.y + (i - (servers - 1) / 2) * gap);
    ys.forEach((y, i) => {
      const m = Object.assign({ x: o.x, y, w: LOOK_SIZE[look][0], d: LOOK_SIZE[look][1], h: LOOK_SIZE[look][2], mat }, {});
      dl.push({ d: o.x + y, s: LOOKS[look](m) + lampAt(o.x + 0.5, y - 0.35, 0.9, sim.busy[i] ? 'run' : 'idle') });
      // officer behind
      dl.push({ d: o.x + y - 0.6, s: person(o.x + 0.1, y - 0.75, 0, { shirt: 'm-dark', hat: 'blue' }) });
      if (sim.busy[i]) dl.push({ d: o.x - 0.9 + y + 0.1, s: person(o.x - 1.0, y + 0.1, 0, { shirt: 'm-blue' }) });
    });
    // queues
    const qPos = (qi, k) => {
      const baseY = shared ? o.y : ys[qi];
      const sp = 0.48, cols = o.cols || 9;
      const row = Math.floor(k / cols), kk = k % cols;
      const along = row % 2 ? cols - 1 - kk : kk;
      return [o.x - 1.9 - along * sp, baseY + (shared ? 0 : 0) + row * 0.5 * (shared ? 1 : 0.6), 0];
    };
    const cap = o.show || 36;
    sim.queues.forEach((q, qi) => {
      q.slice(0, cap).forEach((c, k) => {
        const p = qPos(qi, k);
        dl.push({ d: p[0] + p[1], s: person(p[0], p[1], 0, { shirt: k === 0 ? 'm-yellow' : 'm-blue' }) });
      });
      if (q.length > cap) {
        const p = qPos(qi, cap);
        dl.push({ d: 8000, s: badge(p[0], p[1], 1.2, '+' + (q.length - cap), 'red') });
      }
    });
    sim.walkers.forEach((w) => {
      const k = (sim.t - w.t0) / (1.2 * (o.walk || 1));
      const y = ys[w.i];
      const x = o.x + 0.9 + k * 2.4;
      dl.push({ d: x + y, s: `<g style="opacity:${r1((1 - k) * 100) / 100}">${person(x, y + 0.2, 0, { shirt: 'm-green' })}</g>` });
    });
    sim.lostWalkers.forEach((w) => {
      const k = (sim.t - w.t0) / (1.4 * (o.walk || 1));
      const y = (shared ? o.y : ys[w.q]) + 0.8 + k * 2;
      const x = o.x - 2.6 - (o.buffer || 0) * 0.48;
      dl.push({ d: x + y, s: `<g style="opacity:${r1((1 - k) * 100) / 100}">${person(x, y, 0, { shirt: 'm-red' })}</g>` });
    });
    const qlen = sim.queues.reduce((a, q) => a + q.length, 0);
    const avgWait = sim.served ? sim.waitSum / Math.max(1, sim.served) : 0;
    if (o.badges !== false) {
      const bx = o.x - 3.4, by = o.y - (servers - 1) / 2 * gap - 1.3;
      dl.push({ d: 8100, s: badge(bx, by, 1.6, tpl(`{inQueue}: ${qlen}`), qlen > (o.warn || 10) ? 'red' : 'soft') });
      dl.push({ d: 8101, s: badge(bx + 2.3, by + 0.2, 1.6, tpl(`{avgWait} ≈ ${avgWait.toFixed(1)} {min}`), 'soft') });
      if (o.buffer != null) dl.push({ d: 8102, s: badge(bx + 4.6, by + 0.4, 1.6, tpl(`{lost}: ${sim.blocked}`), sim.blocked ? 'red' : 'soft') });
    }
    if (o.title) dl.push({ d: 8200, s: sign(o.x, o.y - (servers - 1) / 2 * gap, 2.3, tpl(o.title), o.sub ? tpl(o.sub) : '', o.tone) });
  }

  function currentObjs() {
    const st = animationStep();
    return (typeof st.objs === 'function' ? st.objs(state.t, state) : st.objs) || [];
  }

  let lastFrame = null;
  let sceneDirty = true;
  let previousSvg = '';
  function frame(now) {
    requestAnimationFrame(frame);
    if (state.home) { lastFrame = null; return; }
    const elapsed = lastFrame == null ? 0 : now - lastFrame;
    if (!sceneDirty && (!state.playing || elapsed < 32)) return;

    const dt = state.playing ? Math.min(.1, elapsed / 1000) : 0;
    lastFrame = state.playing ? now : null;
    if (state.playing) {
      const st = animationStep();
      const seconds = duration();
      const clock = state.clock + dt * state.speed;
      state.clock = seconds ? (st.loop ? clock % seconds : Math.min(seconds, clock)) : clock;
      state.t = seconds ? state.clock / seconds : 0;
      if (seconds && !st.loop && state.clock === seconds) state.playing = false;
      updateScrub();
    }
    sceneDirty = false;
    draw(dt);
    drawPhoto();
  }

  function draw(dt) {
    const lesson = allLessons[state.li];
    const objs = currentObjs();
    const targets = selectedSymbol?.objects;
    const hasTarget = targets && objs.some((o) => targets.has(o.id));
    const moving = state.playing && dt > 0;
    const k = 1 - Math.exp(-dt * 7);
    const seen = {};
    const dl = [];
    const floor = animationStep().floor || lesson.floor;
    if (floor) dl.push({ d: -5000, s: drawFloor(floor) });
    objs.forEach((o, idx) => {
      const id = o.id || o.type + idx;
      seen[id] = true;
      let tw = state.tween[id];
      const nTarget = o.n != null ? val(o.n) : 0;
      const tx = val(o.x) ?? 0, ty = val(o.y) ?? 0;
      if (!tw || tw.o.type !== o.type) tw = state.tween[id] = { x: tx, y: ty, n: o.snap === false ? 0 : nTarget, a: 0, o };
      tw.o = o;
      const snap = o.snap || !moving;
      tw.x += (tx - tw.x) * (snap ? 1 : Math.min(1, k * 1.2));
      tw.y += (ty - tw.y) * (snap ? 1 : Math.min(1, k * 1.2));
      tw.n = o.snapN || animationStep().dur || !moving ? nTarget : tw.n + (nTarget - tw.n) * Math.min(1, k * 1.4);
      if (Math.abs(nTarget - tw.n) < 0.02) tw.n = nTarget;
      tw.a = moving ? Math.min(1, tw.a + dt * 3.5) : 1;
      const ro = Object.assign({}, o, { id, x: tw.x, y: tw.y, _n: tw.n });
      const first = dl.length;
      renderObj(ro, tw.a, dl);
      if (hasTarget) {
        const cls = targets.has(id) ? 'symbol-object' : 'symbol-muted';
        for (let i = first; i < dl.length; i++) dl[i].s = `<g class="${cls}">${dl[i].s}</g>`;
      }
    });
    // fade out removed
    for (const id in state.tween) {
      if (seen[id]) continue;
      const tw = state.tween[id];
      tw.a = moving ? tw.a - dt * 4 : 0;
      if (tw.a <= 0) { delete state.tween[id]; delete state.sims[id]; continue; }
      if (tw.o.type === 'qsim') continue;
      renderObj(Object.assign({}, tw.o, { id, x: tw.x, y: tw.y, _n: tw.n }), tw.a, dl);
    }
    dl.sort((a, b) => a.d - b.d);
    const markup = dl.map((e) => e.s).join('');
    if (markup !== previousSvg) {
      svg.innerHTML = markup;
      previousSvg = markup;
    }
  }
  const st0 = () => allLessons[state.li].steps[state.si];

  /* ------------------------------------------------------------------ *
   *  UI
   * ------------------------------------------------------------------ */
  function renderTree() {
    const tree = $('tree');
    const open = new Set([...tree.querySelectorAll('details[open]')].map((el) => el.dataset.part));
    const active = allLessons[state.li];
    const best = store.get('best', {});
    tree.innerHTML = PL.parts.map((pid) => {
      const ls = allLessons.filter((l) => l.part === pid);
      if (!ls.length) return '';
      const label = pid === 'final' ? window.BPM_FINAL.title[studyLang()] : word('part_' + pid);
      const overview = pid === 'final' ? `<a class="tree__lesson" href="#/final">${esc(window.BPM_FINAL.title[studyLang()])}</a>` : '';
      const links = ls.map((l) => {
        const cls = ['tree__lesson', !state.home && l === active ? 'is-active' : '', state.done[l.id] ? 'is-done' : '', l.quiz ? 'is-quiz' : ''].join(' ');
        const num = l.quiz && best[l.id] != null ? best[l.id] + '/' + l.steps.filter((x) => x.task).length : (state.done[l.id] ? '✓' : '');
        return `<a class="${cls}" href="#/${l.id}/1"${!state.home && l === active ? ' aria-current="page"' : ''}><span class="tree__num">${num}</span><span>${esc(lessonTitle(l))}</span></a>`;
      }).join('');
      return `<details data-part="${pid}"${open.has(pid) || (!state.home && active.part === pid) ? ' open' : ''}><summary>${esc(label)}</summary>${overview}${links}</details>`;
    }).join('');
    tree.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => document.querySelector('.app').classList.remove('nav-open')));
    const doneN = allLessons.filter((l) => state.done[l.id]).length;
    $('progressFill').style.width = (doneN / allLessons.length) * 100 + '%';
    $('progressText').textContent = `${doneN} / ${allLessons.length}`;
  }

  function renderLangs() {
    $('langs').innerHTML = LANGS.map((c) => `<button type="button" data-l="${c}" aria-label="${esc(I18N[c].name || c)}" aria-pressed="${c === state.lang}" class="${c === state.lang ? 'is-on' : ''}">${c.toUpperCase()}</button>`).join('');
    $('langs').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      state.lang = b.dataset.l; store.set('lang', state.lang);
      document.documentElement.lang = state.lang;
      renderAll();
    }));
  }

  function renderSpeeds() {
    const sp = [0.5, 1, 2, 4];
    $('speeds').innerHTML = sp.map((s) => `<button data-s="${s}" class="${s === state.speed ? 'is-on' : ''}">${s}×</button>`).join('');
    $('speeds').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { state.speed = +b.dataset.s; renderSpeeds(); }));
  }

  const workbook = window.BPM_FORMULAS;
  const formulaCopy = () => ({
    en: ['Formulas with solved problems', 'What each symbol means', 'Work through the numbers', 'Book example', 'See the calculation', 'Animated workplace', 'What to find', 'Use the units given in the question.'],
    ru: ['Формулы с решёнными задачами', 'Что означает каждый символ', 'Разбор вычислений', 'Пример и источник', 'Перейти к вычислениям', 'Как это выглядит на рабочем месте', 'Что найти', 'Вводи ответ в единицах, указанных в условии.'],
    ko: ['공식과 예제 풀이', '기호의 의미', '단계별 계산', '교재 예제', '계산 보기', '현장 애니메이션', '구할 값', '문제에서 지정한 단위로 답을 입력하세요.'],
    uz: ['Formulalar va yechilgan masalalar', 'Har bir belgi nimani bildiradi', 'Bosqichma-bosqich hisob', 'Kitob misoli', 'Hisobni ko‘rish', 'Ish joyidagi animatsiya', 'Nimani topish kerak', 'Javobni masala shartidagi birlikda kiriting.'],
  })[state.lang];
  const workbookAliases = new Map(Object.entries(workbook).flatMap(([key, sheet]) =>
    Object.entries(sheet.aliases).map(([id, steps]) => [id, { key, steps }])));

  const studyCopy = () => ({
    en: { more: 'More detail', all: 'All symbols and values', back: 'Previous calculation', next: 'Show next calculation', predict: 'Say what you would do next, then check.', hint: 'Need a first step?', recall: 'Answer from memory', compare: 'Check the meaning', play: 'Play the scene to see it happen.' },
    ru: { more: 'Подробнее', all: 'Все обозначения и значения', back: 'Предыдущий расчёт', next: 'Показать следующий расчёт', predict: 'Назови следующий шаг, затем открой его.', hint: 'Подсказка к первому шагу', recall: 'Попробуй объяснить по памяти', compare: 'Сверить свой ответ', play: 'Нажми пуск, чтобы увидеть это на сцене.' },
    ko: { more: '자세히 보기', all: '모든 기호와 값', back: '이전 계산', next: '다음 계산 보기', predict: '다음에 무엇을 할지 말한 뒤 확인하세요.', hint: '첫 단계 힌트', recall: '기억으로 설명하기', compare: '설명 확인', play: '재생을 눌러 장면을 확인하세요.' },
    uz: { more: 'Batafsil', all: 'Barcha belgilar va qiymatlar', back: 'Oldingi hisob', next: 'Keyingi hisobni ko‘rish', predict: 'Keyingi qadamni ayting, so‘ng tekshiring.', hint: 'Birinchi qadamga ishora', recall: 'Xotiradan tushuntiring', compare: 'Ma’noni tekshirish', play: 'Sahnani ko‘rish uchun ijroni bosing.' },
  })[state.lang];

  function studyKey(lesson, index) {
    if (lesson.id.startsWith('review-')) return lesson.id.slice(7).replace(/-chapter$/, '');
    const entry = workbookAliases.get(lesson.id);
    return entry?.steps.includes(index) ? entry.key : undefined;
  }

  const more = (label, content) => `<details class="study-more"><summary>${esc(label)}</summary>${content}</details>`;
  const studyLang = () => LANGS.indexOf(state.lang);
  const actionCopy = () => ({
    en: { symbol: 'Select a symbol to see it on the scene.', first: 'Try the first step', close: 'Clear selection', invalid: 'Enter a number.', reset: 'Start again' },
    ru: { symbol: 'Нажми на обозначение, чтобы увидеть его на сцене.', first: 'Попробуй первый шаг', close: 'Снять выделение', invalid: 'Введи число.', reset: 'Начать заново' },
    ko: { symbol: '기호를 눌러 장면에서 확인하세요.', first: '첫 단계 풀기', close: '선택 해제', invalid: '숫자를 입력하세요.', reset: '다시 시작' },
    uz: { symbol: 'Belgini bosib sahnada ko‘ring.', first: 'Birinchi qadamni sinang', close: 'Tanlovni bekor qilish', invalid: 'Son kiriting.', reset: 'Qaytadan boshlash' },
  })[state.lang];
  let selectedSymbol = null;

  function selectSymbol(key, index) {
    if (selectedSymbol?.index === index && selectedSymbol.key === key) {
      if (selectedSymbol.scene) state.tween = {};
      selectedSymbol = null;
      seekAnimation(state.t);
    } else {
      const [ids, time, id, step] = window.BPM_SYMBOL_SCENES[key]?.[index] || [];
      const review = allLessons.find((item) => item.id === 'review-' + key);
      const [originalId, indices] = Object.entries(workbook[key].aliases)[0] || [];
      const scene = id ? allLessons.find((item) => item.id === id)?.steps[step]
        : review?.steps[1] || allLessons.find((item) => item.id === originalId)?.steps[indices?.[0]];
      const alternate = scene !== st0() ? scene : null;
      if (alternate || selectedSymbol?.scene) state.tween = {};
      selectedSymbol = { key, index, objects: ids ? new Set(ids.split(' ')) : null, scene: alternate };
      if (time != null) seekAnimation(time);
    }
    renderSymbol();
    sceneDirty = true;
  }

  function renderSymbol() {
    const panel = $('symbolFocus');
    panel.hidden = !selectedSymbol;
    const buttons = $('body').querySelectorAll('[data-symbol]');
    for (const button of buttons) button.setAttribute('aria-pressed', String(selectedSymbol?.index === +button.dataset.symbol));
    if (!selectedSymbol) { panel.innerHTML = ''; return; }
    const { index, key } = selectedSymbol;
    const [symbol, value, ...labels] = workbook[key].symbols[index];
    panel.innerHTML = `<div><strong>${esc(symbol)} · ${esc(value)}</strong><span>${esc(labels[studyLang()])}</span></div>
      <button id="clearSymbol" type="button" class="btn">${esc(actionCopy().close)}</button>`;
    panel.querySelector('#clearSymbol')?.addEventListener('click', () => {
      selectSymbol(key, index);
      $('body').querySelector(`[data-symbol="${index}"]`)?.focus();
    });
  }

  function formulaVariables(sheet, showValues, interactive) {
    const lang = studyLang();
    const variables = sheet.symbols.map(([symbol, value, ...meaning], index) => {
      const label = interactive ? `<button class="symbol-button" type="button" data-symbol="${index}" aria-pressed="false">${esc(symbol)}</button>` : esc(symbol);
      return `<div><dt>${label}</dt><dd>${esc(meaning[lang])}${showValues ? `<span class="formula-value">${esc(value)}</span>` : ''}</dd></div>`;
    }).join('');
    return `<dl class="formula-vars">${variables}</dl>`;
  }

  let workedIndex = 0;
  function workedExample(sheet) {
    const copy = studyCopy();
    const [expression, ...instructions] = sheet.work[workedIndex];
    const last = workedIndex === sheet.work.length - 1;
    return `<section class="formula-reference study-work">
      <h2>${esc(formulaCopy()[2])}</h2>
      <div class="work-card">
        <div class="work-counter">${workedIndex + 1} ${esc(ui('of'))} ${sheet.work.length}</div>
        <p>${esc(instructions[studyLang()])}</p><code>${esc(expression)}</code>
      </div>
      ${last ? '' : `<p class="study-prompt">${esc(copy.predict)}</p>`}
      <div class="worked-controls">
        <button type="button" class="btn" id="backWork"${workedIndex === 0 ? ' disabled' : ''}>${esc(copy.back)}</button>
        <button type="button" class="btn btn--primary" id="nextWork"${last ? ' disabled' : ''}>${esc(copy.next)}</button>
      </div>
    </section>`;
  }

  const inReviewFormula = (lesson) => lesson.id.startsWith('review-') && state.si === 1;

  function renderStudyBody(lesson, st, tx, body, key) {
    const sheet = workbook[key];
    const plain = window.BPM_PLAIN[key];
    if (!sheet || !plain) return body;
    const copy = studyCopy();
    const lang = studyLang();
    const [question, meaning] = plain.map((line) => line[lang]);
    const source = `<p class="book-page">${esc(formulaCopy()[3])} · ${esc(sheet.source)}</p>`;
    const formulaStep = inReviewFormula(lesson);
    const all = more(copy.all, formulaVariables(sheet, true, !formulaStep));
    const inReview = lesson.id.startsWith('review-');
    const details = more(copy.more, body + source);
    if (inReview && state.si === 0) {
      return `<h2 class="study-question">${esc(question)}</h2><p>${esc(meaning)}</p><p class="study-prompt">${esc(copy.play)}</p>${details}`;
    }
    if (inReview && state.si === 1) {
      const equation = (tx.body || [])[0] || '';
      return `<p>${esc(question)}</p>${equation}<h2 class="study-question">${esc(formulaCopy()[1])}</h2>${window.BPM_SYMBOL_SCENES[key] ? `<p class="study-prompt">${esc(actionCopy().symbol)}</p>` : ''}${formulaVariables(sheet, false, true)}${all}${details}`;
    }
    if (inReview && st.kind === 'task') {
      const hint = window.BPM_FIRST_STEPS[key]?.[lang];
      return `<h2 class="practice-heading">${esc(formulaCopy()[6])}</h2>${body}${hint ? more(copy.hint, `<p>${esc(hint)}</p>`) : ''}`;
    }
    if (inReview && st.kind === 'solution') {
      const practice = window.BPM_PRACTICE_WORK[key];
      const solution = practice ? workedExample(practice) : '';
      const recall = `<div class="study-recall"><h2>${esc(copy.recall)}</h2><p>${esc(question)}</p>${more(copy.compare, `<p>${esc(meaning)}</p>`)}</div>`;
      return body + solution + recall;
    }
    return `<h2 class="study-question">${esc(question)}</h2>${workedExample(sheet)}${all}${details}`;
  }

  let photoMotion = null;
  let photoPhase = -1;
  const photoURL = (name) => window.BPM_EMBEDDED_PHOTOS?.[name] || `assets/${name}.webp`;

  function renderPhoto(lesson, sheet) {
    const photo = lesson.photo || ({ ch1: 'hospital', ch2: 'production', ch3: 'warehouse', ch4: 'assembly', ch5: 'production', ch6: 'warehouse', ch7: 'warehouse', ch8: 'hospital', ch9: 'quality', ch10: 'assembly', fc: 'hospital' })[lesson.part];
    photoMotion = photo && sheet ? window.BPM_PHOTO_MOTION[sheet.photo] : null;
    photoPhase = -1;
    $('scenePhoto').hidden = !photo;
    if (!window.BPM_PLAIN[studyKey(lesson, state.si)] && state.si === 0 && lesson.photo) $('scenePhoto').open = true;
    if (photo) {
      const src = photoURL(photo);
      if ($('photoImage').getAttribute('src') !== src) $('photoImage').setAttribute('src', src);
    }
    $('photoLabel').textContent = photoMotion ? formulaCopy()[5] : ({ en: 'Workplace illustration', ru: 'Как выглядит рабочее место', ko: '현장 참고 이미지', uz: 'Ish joyi tasviri' })[state.lang];
    $('photoFrame').classList.toggle('has-motion', !!photoMotion);
    $('photoCaption').hidden = !photoMotion;
    if (!photoMotion) {
      $('photoFrame').style.setProperty('--photo-scale', '1');
      $('photoFrame').style.setProperty('--photo-pan', '0px');
    }
    drawPhoto();
  }

  function drawPhoto() {
    if (!photoMotion || !$('scenePhoto').open) return;
    const t = state.t;
    const phase = Math.min(photoMotion.length - 1, Math.floor(t * photoMotion.length));
    const style = $('photoFrame').style;
    const reverse = photoMotion === window.BPM_PHOTO_MOTION.kanban && phase === 1;
    const local = Math.min(1, t * photoMotion.length - phase);
    const x = photoMotion === window.BPM_PHOTO_MOTION.kanban
      ? (reverse ? 80 - 60 * local : 20 + 60 * local)
      : 16 + 68 * t;
    style.setProperty('--photo-x', `${x}%`);
    style.setProperty('--photo-y', phase === 1 ? '49%' : '63%');
    style.setProperty('--photo-scale', String(1.025 + 0.065 * t));
    style.setProperty('--photo-pan', `${5 - 10 * t}px`);
    if (phase !== photoPhase) {
      photoPhase = phase;
      $('photoMover').textContent = photoMotion[phase][0];
      $('photoCaption').textContent = photoMotion[phase][LANGS.indexOf(state.lang) + 1];
    }
  }

  const animationStep = () => selectedSymbol?.scene || st0();
  const duration = () => animationStep().dur || (photoMotion ? 8 : 0);

  function seekAnimation(progress) {
    const seconds = duration();
    state.t = seconds ? Math.max(0, Math.min(1, progress)) : 0;
    state.clock = seconds * state.t;
    state.playing = false;
    lastFrame = null;
    state.sims = {};
    updateScrub();
  }

  function showTimedPhoto() {
    if (photoMotion && !animationStep().dur) $('scenePhoto').open = true;
  }

  function renderCard() {
    sceneDirty = true;
    const lesson = allLessons[state.li];
    const st = lesson.steps[state.si];
    const tx = stepText(lesson, state.si);
    const partTitle = lesson.part === 'final' ? window.BPM_FINAL.title[studyLang()] : word('part_' + lesson.part);
    const partLabel = lesson.part === 'final' ? `<a class="final-return" href="#/final">${esc(partTitle)}</a>` : esc(partTitle);
    $('trail').innerHTML = `${partLabel} · <b>${esc(lessonTitle(lesson))}</b>`;
    const key = studyKey(lesson, state.si);
    const isReviewPractice = lesson.id.startsWith('review-') && (st.kind === 'task' || st.kind === 'solution');
    const sheet = isReviewPractice ? undefined : workbook[key];
    renderPhoto(lesson, sheet);
    $('count').textContent = `${ui('step')} ${state.si + 1} ${ui('of')} ${lesson.steps.length}`;
    $('title').textContent = tx.label || '';
    const translatedStep = T().lessons?.[lesson.id]?.steps?.[state.si];
    const fieldLang = key => state.lang === 'en' || translatedStep?.[key] ? state.lang : 'en';
    $('title').lang = fieldLang('label');
    $('stageLabel').textContent = lessonTitle(lesson);
    const kind = st.kind || 'concept';
    $('kind').textContent = (T().kinds && T().kinds[kind]) || I18N.en.kinds[kind] || kind;
    $('kind').className = 'chip' + (kind === 'task' || kind === 'quiz' || kind === 'result' ? ' is-task' : '');
    const localized = hasStepTranslation(lesson, state.si);
    const mixedLanguageNote = {
      en: 'Some text is still in English',
      ru: 'Часть текста пока на английском',
      ko: '일부 내용은 아직 영어입니다',
      uz: 'Matnning ayrim qismlari hali inglizcha',
    }[state.lang];
    const paired = allLessons.find((item) => item.reviewOf === lesson.id);
    const original = lesson.reviewOf && allLessons.find((item) => item.id === lesson.reviewOf);
    const pages = lesson.pages || window.BPM_PAGES[lesson.part];
    const sourceLesson = st.source && allLessons.find((item) => item.id === st.source);
    $('lessonTools').innerHTML = [
      sourceLesson ? `<a href="#/${sourceLesson.id}/${st.sourceStep + 1}">${esc(lessonTitle(sourceLesson))}</a>` : '',
      !localized ? `<span class="locale-notice">${esc(mixedLanguageNote)}</span>` : '',
      key === 'rop' || key === 'eoq' ? `<a href="#/stock-lab">${esc(window.BPM_STOCK_LAB.title[studyLang()])}</a>` : '',
      paired ? `<a href="#/${paired.id}/1">${esc(course('worked'))}</a>` : '',
      original ? `<a href="#/${original.id}/1">${esc(hasStepTranslation(original, 0) ? course('deep') : course('english'))}</a>` : '',
      pages ? `<span class="book-page">${esc(pages[0])} · ${esc(course('pages'))} ${pages[1]}</span>` : '',
    ].join('');
    $('focusBtn').textContent = course(state.focus ? 'unfocus' : 'focus');
    $('focusBtn').setAttribute('aria-pressed', String(state.focus));
    $('restartBtn').title = course('reset');
    $('playBtn').title = course('play');
    $('restartBtn').setAttribute('aria-label', course('reset'));
    $('playBtn').setAttribute('aria-label', course('play'));
    $('scrub').setAttribute('aria-label', course('timeline'));
    const guided = !!window.BPM_PLAIN[key];
    $('body').lang = guided ? state.lang : fieldLang('body');
    const paragraphs = (tx.body || []).map((p) => (p.startsWith('<') ? p : `<p>${p}</p>`)).join('');
    const body = guided && fieldLang('body') !== state.lang ? `<div lang="en">${paragraphs}</div>` : paragraphs;
    const practice = window.BPM_PRACTICE_WORK[key];
    $('body').innerHTML = renderStudyBody(lesson, st, tx, body, key)
      + (st.kind === 'task' && practice?.source ? `<p class="book-page">${esc(practice.source)}</p>` : '');
    for (const [id, direction] of [['backWork', -1], ['nextWork', 1]]) {
      const button = $('body').querySelector('#' + id);
      button?.addEventListener('click', () => {
        workedIndex += direction;
        renderCard();
        const next = $('body').querySelector('#' + id);
        if (next?.disabled) $('body').querySelector(direction > 0 ? '#backWork' : '#nextWork')?.focus();
        else next?.focus();
      });
    }
    $('note').lang = fieldLang('note');
    $('task').lang = state.lang;
    $('note').innerHTML = tx.note ? `<b>${esc(tx.note.title || '')}</b>${tx.note.text}` : '';
    $('body').querySelectorAll('[data-symbol]').forEach((button) =>
      button.addEventListener('click', () => selectSymbol(key, +button.dataset.symbol)));
    renderSymbol();
    renderCoach(lesson, st, key);
    renderTask(lesson, st, tx);
    $('prevBtn').textContent = ui('back');
    $('nextBtn').textContent = state.si === lesson.steps.length - 1 ? (state.li < allLessons.length - 1 ? ui('nextLesson') : course('home')) : (lesson.quiz && state.si === lesson.steps.length - 2 ? course('end') : ui('next'));
    $('prevBtn').disabled = state.si === 0 && state.li === 0;
    $('dots').innerHTML = lesson.steps.map((_, i) => `<i class="${i === state.si ? 'on' : ''}"></i>`).join('');
    $('keys').innerHTML = ui('keys');
    $('rail').innerHTML = lesson.steps.map((s, i) => `<li><button data-i="${i}" class="${i === state.si ? 'is-active' : ''}${s.task ? ' is-task' : ''}"><span>${i + 1}</span>${esc(stepText(lesson, i).label || '')}</button></li>`).join('');
    $('rail').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => go(state.li, +b.dataset.i)));
    const activeStep = $('rail').querySelector('.is-active');
    if (activeStep) $('rail').scrollLeft = Math.max(0, activeStep.offsetLeft - $('rail').offsetLeft - 24);
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
    svg.setAttribute('aria-label', lessonTitle(lesson) + ' — ' + (tx.label || ''));
  }

  function quizScore(lesson) {
    let ok = 0, n = 0, answered = 0;
    lesson.steps.forEach((st, i) => {
      if (!st.task) return;
      n++;
      const r = state.taskInput[lesson.id + ':' + i];
      if (r && r.fb) { answered++; if (r.ok) ok++; }
    });
    return { ok, n, answered };
  }
  window.PL.quizScore = (id) => { const l = allLessons.find((x) => x.id === id); return l ? quizScore(l) : { ok: 0, n: 0, answered: 0 }; };

  function renderResult(lesson) {
    const box = $('task');
    const sc = quizScore(lesson);
    const pct = sc.n ? Math.round((sc.ok / sc.n) * 100) : 0;
    const grade = sc.answered < sc.n ? null : pct >= 85 ? 'gradeA' : pct >= 60 ? 'gradeB' : 'gradeC';
    let html = `<div class="quiz-score"><div class="quiz-score__big">${sc.ok} / ${sc.n}</div><div class="quiz-score__pct">${pct}%</div><div class="quiz-score__msg">${esc(grade ? ui(grade) : course('remaining') + ' · ' + (sc.n - sc.answered))}</div></div>`;
    html += '<ol class="quiz-list">';
    lesson.steps.forEach((st, i) => {
      if (!st.task) return;
      const r = state.taskInput[lesson.id + ':' + i];
      const mark = r && r.fb ? (r.ok ? '✓' : '✗') : '–';
      const cls = r && r.fb ? (r.ok ? 'ok' : 'no') : '';
      html += `<li><button class="quiz-list__item ${cls}" data-i="${i}"><span>${mark}</span>${esc(stepText(lesson, i).label || '')}</button></li>`;
    });
    html += '</ol>';
    html += `<div class="task__row"><button class="btn btn--primary" id="retakeBtn">${esc(ui('retake'))}</button></div>`;
    box.innerHTML = html;
    box.querySelectorAll('.quiz-list__item').forEach((b) => b.addEventListener('click', () => go(state.li, +b.dataset.i)));
    box.querySelector('#retakeBtn').addEventListener('click', () => {
      lesson.steps.forEach((_, i) => { delete state.taskInput[lesson.id + ':' + i]; });
      store.set('quiz', state.taskInput);
      go(state.li, 0);
    });
    if (sc.n && sc.answered === sc.n) { const best = store.get('best', {}); if (!best[lesson.id] || best[lesson.id] < sc.ok) { best[lesson.id] = sc.ok; store.set('best', best); } }
  }

  function parseAnswer(input, percent = false) {
    let raw = String(input || '').replace(/\s/g, '');
    if (percent) raw = raw.replace(/%$/, '');
    if (['en', 'ko'].includes(state.lang) && /^[+-]?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(raw)) raw = raw.replace(/,/g, '');
    return /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw) ? Number(raw.replace(',', '.')) : NaN;
  }
  const knownMistake = (misses, number) =>
    misses?.find(([value]) => Math.abs(value - number) < .0001)?.[1][studyLang()];

  const coaching = new Map();
  function renderCoach(lesson, st, key) {
    const box = $('coachStep');
    const spec = st.kind === 'task' && !lesson.quiz && window.BPM_COACH[key];
    box.hidden = !spec;
    if (!spec) { box.innerHTML = ''; return; }
    const saved = coaching.get(lesson.id) || {};
    const lang = studyLang();
    const ok = Number.isFinite(saved.number) && Math.abs(saved.number - spec.answer) < .0001;
    const feedback = saved.raw == null ? '' : ok ? spec.correct[lang]
      : !Number.isFinite(saved.number) ? actionCopy().invalid
      : knownMistake(spec.misses, saved.number) || ui('wrong');
    box.innerHTML = `<h2>${esc(actionCopy().first)}</h2>
      <form id="coachForm" class="coach-form">
        <label for="coachAnswer">${esc(spec.question[lang])}</label>
        <div class="task__row"><input id="coachAnswer" inputmode="decimal" value="${esc(saved.raw || '')}">
        <button type="submit" class="btn">${esc(ui('check'))}</button></div>
      </form>
      <p aria-live="polite" class="coach-feedback ${ok ? 'is-right' : ''}"${feedback ? '' : ' hidden'}>${esc(feedback)}</p>`;
    const form = box.querySelector('#coachForm');
    const answer = box.querySelector('#coachAnswer');
    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      const raw = answer.value.trim();
      coaching.set(lesson.id, { raw, number: parseAnswer(raw, true) });
      renderCoach(lesson, st, key);
      box.querySelector('#coachAnswer')?.focus();
    });
  }

  function renderTask(lesson, st, tx) {
    const box = $('task');
    if (st.kind === 'result') { renderResult(lesson); return; }
    if (!st.task) { box.innerHTML = ''; return; }
    const quiz = !!lesson.quiz;
    const key = lesson.id + ':' + state.si;
    const saved = state.taskInput[key] || {};
    const locked = quiz && !!saved.fb;
    const dis = locked ? ' disabled' : '';
    let html = `<div class="note" style="margin:0 0 10px;background:none;border:0;padding:0"><b>${esc(ui('yourAnswer'))}</b></div>`;
    if (st.task.choices) {
      const labels = tx.choices || [];
      html += '<div class="task__choices">' + st.task.choices.map((c, i) => {
        let cls = saved.pick === i ? ' is-picked' : '';
        if (locked && i === st.task.answer) cls += ' is-right';
        if (locked && saved.pick === i && !saved.ok) cls += ' is-wrong';
        return `<button class="task__choice${cls}" data-c="${i}"${dis}>${esc(labels[i] || c)}</button>`;
      }).join('') + '</div>';
      html += `<div class="task__row"><button class="btn btn--primary" id="checkBtn"${dis}>${esc(ui('check'))}</button>${quiz ? '' : `<button class="btn btn--ghost" id="solveBtn">${esc(ui('showSolution'))}</button>`}</div>`;
    } else {
      html += `<div class="task__row"><input id="ans" inputmode="decimal" placeholder="${esc(tx.unit ? ui('answerIn') + ' ' + tx.unit : ui('answer'))}" value="${esc(saved.v || '')}"${dis}/><button class="btn btn--primary" id="checkBtn"${dis}>${esc(ui('check'))}</button></div>`;
      if (!quiz) html += `<div class="task__row" style="margin-top:8px"><button class="btn btn--ghost" id="solveBtn">${esc(ui('showSolution'))}</button></div>`;
    }
    if (saved.fb) {
      const fb = quiz ? (saved.ok ? ui('quizRight') : ui('quizWrong') + (st.task.choices ? '' : ' ' + ui('rightAnswer') + ': ' + window.PL_FMT(st.task.answer, 3))) : (saved.ok ? ui('correct') :
        knownMistake(window.BPM_COACH[studyKey(lesson, state.si)]?.finalMisses, saved.number) || ui('wrong'));
      html += `<div class="task__fb ${saved.ok ? 'ok' : 'no'}">${esc(fb)}</div>`;
      if (quiz && tx.explain) {
        const explained = state.lang === 'en' || T().lessons?.[lesson.id]?.steps?.[state.si]?.explain;
        html += `<div class="task__explain" lang="${explained ? state.lang : 'en'}">${tx.explain}</div>`;
      }
    }
    if (quiz) { const sc = quizScore(lesson); html += `<div class="task__progress">${esc(ui('score'))}: ${sc.ok} / ${sc.n}</div>`; }
    box.innerHTML = html;
    if (!locked) box.querySelectorAll('.task__choice').forEach((b) => b.addEventListener('click', () => {
      state.taskInput[key] = { pick: +b.dataset.c }; renderTask(lesson, st, tx);
    }));
    const inp = box.querySelector('#ans');
    if (inp) {
      inp.addEventListener('input', () => { state.taskInput[key] = { v: inp.value }; });
      inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') check(); });
    }
    function check() {
      if (locked) return;
      const s = state.taskInput[key] || {};
      if (st.task.choices ? s.pick == null : !String(s.v || '').trim()) return;
      const number = st.task.choices ? NaN : parseAnswer(s.v, tx.unit === '%');
      const tol = st.task.tol ?? Math.max(0.01, Math.abs(st.task.answer) * 0.01);
      const ok = st.task.choices ? s.pick === st.task.answer : Math.abs(number - st.task.answer) <= tol;
      state.taskInput[key] = Object.assign({}, s, { number, ok, fb: true });
      if (quiz) store.set('quiz', state.taskInput);
      renderTask(lesson, st, tx);
      renderTree();
    }
    box.querySelector('#checkBtn').addEventListener('click', check);
    const sb = box.querySelector('#solveBtn');
    if (sb) sb.addEventListener('click', () => next());
  }

  function updateScrub() {
    const seconds = duration();
    const sc = $('scrub');
    sc.disabled = !seconds;
    sc.value = Math.round((seconds ? state.t : 1) * 1000);
    document.querySelector('.player').classList.toggle('is-playing', state.playing);
    $('playBtn').setAttribute('aria-pressed', String(state.playing));
    sceneDirty = true;
  }

  const initialStock = () => ({ week: 0, shelf: 1800, ordered: null, shortage: 0, delivered: false });
  let stockLab = initialStock();
  function renderStockLab() {
    const lang = studyLang();
    const copy = window.BPM_STOCK_LAB;
    const lab = stockLab;
    const title = copy.title[lang];
    const moving = lab.ordered !== null && !lab.delivered;
    const delivery = lab.delivered ? copy.arrived[lang] : moving ? copy.transit[lang] : copy.wait[lang];
    const message = lab.delivered
      ? copy[lab.shortage > 0 ? 'late' : lab.ordered === 600 ? 'right' : 'early'][lang]
      : lab.shelf === 0 && !moving ? copy.warn[lang] : '';
    const photo = photoURL('restock');
    const boxes = Array.from({ length: Math.ceil(lab.shelf / 600) }, (_, i) => {
      const units = Math.min(600, lab.shelf - 600 * i);
      return `<i${units < 600 ? ' class="is-partial"' : ''} title="${units}" aria-hidden="true"></i>`;
    }).join('');
    $('trail').textContent = title;
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
    $('home').innerHTML = `<div class="glossary-head"><a href="#/home">${esc(course('home'))}</a><h1>${esc(title)}</h1><p>${esc(copy.goal[lang])}</p></div>
      <section class="panel stock-lab">
        <div class="stock-photo ${moving ? 'is-transit' : ''} ${lab.delivered ? 'is-delivered' : ''}" style="--stock-image:url('${esc(photo)}')">
          <div class="stock-on-shelf"><span>${esc(copy.stock[lang])}</span><strong>${esc(window.PL_FMT(lab.shelf))}</strong><div class="stock-crates">${boxes}</div></div>
          <div class="stock-truck" aria-hidden="true"><i></i><b></b><b></b></div>
        </div>
        <dl class="stock-facts"><div><dt>${esc(copy.week[lang])}</dt><dd>${lab.week + 1}</dd></div><div><dt>${esc(copy.demand[lang])}</dt><dd>600</dd></div><div><dt>${esc(copy.lead[lang])}</dt><dd>${esc(copy.one[lang])}</dd></div></dl>
        <div class="stock-actions">
          <p class="stock-message" role="status">${esc(delivery)}${message ? `<br>${esc(message)}` : ''}</p>
          <div class="home-actions"><button class="btn btn--primary" id="stockOrder"${lab.ordered !== null ? ' disabled' : ''}>${esc(copy.order[lang])}</button>
          <button class="btn" id="stockNext"${lab.delivered || (!moving && lab.shelf === 0) ? ' disabled' : ''}>${esc(copy.next[lang])}</button>
          <button class="btn btn--ghost" id="stockReset">${esc(actionCopy().reset)}</button></div>
          <a class="stock-related" href="#/review-rop/1">ROP</a> · <a class="stock-related" href="#/review-eoq/1">EOQ</a> · <small>Anupindi · §6.5–6.6</small>
        </div>
      </section>`;
    $('stockOrder').addEventListener('click', () => {
      if (lab.ordered !== null) return;
      lab.ordered = lab.shelf;
      renderStockLab();
      $('stockNext').focus();
    });
    $('stockNext').addEventListener('click', () => {
      if (lab.delivered || (!moving && lab.shelf === 0)) return;
      lab.week++;
      const served = Math.min(600, lab.shelf);
      lab.shelf -= served;
      lab.shortage += 600 - served;
      if (moving) {
        lab.shelf += 3002;
        lab.delivered = true;
      }
      renderStockLab();
      $(lab.delivered ? 'stockReset' : lab.shelf === 0 ? 'stockOrder' : 'stockNext').focus();
    });
    $('stockReset').addEventListener('click', () => {
      stockLab = initialStock();
      renderStockLab();
      $('stockNext').focus();
    });
  }

  function renderHome() {
    const topics = [
      ['eoq', 'EOQ', 'warehouse'],
      ['rop', 'ROP', 'restock'],
      ['news', 'Newsvendor', 'seasonal'],
      ['lean', 'Lean · Kanban', 'assembly'],
      ['sma', course('forecasting'), 'hospital'],
    ];
    const visualTopics = topics.map(([key, name, photo]) => `<a class="panel topic-card" href="#/review-${key}/1">
      <img src="${esc(photoURL(photo))}" alt="" loading="lazy"><span><strong>${esc(name)}</strong><small>${esc(window.BPM_PLAIN[key][0][studyLang()])}</small></span></a>`).join('');
    const link = (id, title, sub) => `<a class="panel" href="#/${id}/1"><strong>${esc(title)}</strong>${sub ? `<small>${esc(sub)}</small>` : ''}</a>`;
    const chapters = PL.parts.filter((p) => /^ch/.test(p)).map((p) => {
      const lesson = allLessons.find((l) => l.part === p);
      return link(lesson.id, word('part_' + p), course('pages') + ' ' + window.BPM_PAGES[p][1]);
    });
    $('home').innerHTML = `<div class="hero panel"><div class="hero__copy"><h1>${esc(course('title'))}</h1><p>${esc(course('intro'))}</p><div class="home-actions"><a class="btn btn--primary" href="#/review-eoq/1">${esc(course('start'))}</a><a class="btn" href="#/study">${esc(window.BPM_LEARNING_RESEARCH.title[studyLang()])}</a></div></div><div class="hero__art" aria-hidden="true"></div></div>
      <h2>${esc(course('quiz'))}</h2><div class="course-links visual-topics">${visualTopics}</div>
      <div class="course-links course-formulas"><a class="panel final-entry" href="#/final"><strong>${esc(window.BPM_FINAL.title[studyLang()])}</strong><small>${esc(window.BPM_FINAL.mock[studyLang()])}</small></a><a class="panel" href="#/tutor"><strong>${esc(window.ProblemBoard.title(state.lang))}</strong></a><a class="panel" href="#/stock-lab"><strong>${esc(window.BPM_STOCK_LAB.title[studyLang()])}</strong><small>EOQ · ROP</small></a><a class="panel" href="#/formulas"><strong>${esc(formulaCopy()[0])}</strong><small>${esc(formulaCopy()[1])}</small></a></div>
      <h2>${esc(course('chapters'))}</h2><div class="course-links">${chapters.join('')}</div>
      <div class="course-links course-formulas">${link('choose-method', lessonTitle(allLessons.find((l) => l.id === 'choose-method')))}${link('final-quiz', window.BPM_FINAL.general[studyLang()])}</div>
      <h2>${esc(glossaryCopy().title)}</h2><div class="course-links"><a class="panel" href="#/terms"><strong>${esc(glossaryCopy().title)}</strong><small>Anupindi · ${esc(course('pages'))} 317–323</small></a></div>
      <div class="course-source">${ui('source')}</div>`;
    $('trail').textContent = course('home');
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
  }

  const glossaryCopy = () => ({
    en: { title: 'Book glossary', search: 'Find a term', scene: 'Open the related scene', empty: 'No terms found', intro: 'Open a term for the book definition and its related lesson.' },
    ru: { title: 'Словарь книги', search: 'Найти термин', scene: 'Открыть связанную сцену', empty: 'Термин не найден', intro: 'Открой термин, чтобы увидеть определение из книги и связанный урок.' },
    ko: { title: '교재 용어집', search: '용어 검색', scene: '관련 장면 열기', empty: '검색 결과 없음', intro: '용어를 열어 교재 정의와 관련 수업을 확인하세요.' },
    uz: { title: 'Kitob lug‘ati', search: 'Atamani topish', scene: 'Bog‘liq sahnani ochish', empty: 'Atama topilmadi', intro: 'Atamani ochib, kitobdagi ta’rif va bog‘liq darsni ko‘ring.' },
  })[state.lang];

  const normalized = (s) => String(s).toLowerCase().replace(/<[^>]*>/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  let glossaryScenes;
  function nearestScene(term) {
    if (!glossaryScenes) {
      glossaryScenes = allLessons.filter((l) => !l.quiz && !l.reviewOf).flatMap((l) => l.steps.map((st, i) => ({
        id: l.id, step: i + 1, heading: normalized(l.title + ' ' + st.text.label),
        description: normalized(st.text.body.join(' ')),
      })));
    }
    const key = normalized(term.split(' (')[0]);
    let best = null, max = 0;
    for (const item of glossaryScenes) {
      const score = (' ' + item.heading + ' ').includes(' ' + key + ' ') ? 2 : (' ' + item.description + ' ').includes(' ' + key + ' ') ? 1 : 0;
      if (score > max) { max = score; best = item; }
      if (max === 2) break;
    }
    return best;
  }

  function renderGlossary() {
    const copy = glossaryCopy();
    const slot = LANGS.indexOf(state.lang);
    $('trail').textContent = copy.title;
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
    $('home').innerHTML = `<div class="glossary-head"><a href="#/home">${esc(course('home'))}</a><h1>${esc(copy.title)}</h1><p>${esc(copy.intro)}</p>
      <label for="termSearch">${esc(copy.search)}</label><input type="search" id="termSearch" autocomplete="off"></div>
      <div class="glossary-list" id="termList"></div>`;
    const search = $('termSearch');
    const list = $('termList');
    const translatedTerm = term => slot ? window.BPM_GLOSSARY_LOCAL?.[term]?.[slot - 1] : undefined;
    const render = () => {
      const needle = normalized(search.value || '');
      const matches = window.BPM_GLOSSARY.filter(([term]) => {
        const translated = translatedTerm(term)?.[0] || window.BPM_TERMS[term]?.[slot];
        return normalized(term).includes(needle) || (slot > 0 && translated && normalized(translated).includes(needle));
      });
      list.innerHTML = matches.length ? matches.map(([term, definition, page]) => {
        const entry = window.BPM_TERMS[term];
        const related = entry ? { id: entry[0], step: 1 } : nearestScene(term);
        const translation = translatedTerm(term);
        const label = translation?.[0] || (slot && entry ? entry[slot] : term);
        const title = label === term ? `<span lang="en">${esc(term)}</span>` : `${esc(label)}`;
        return `<details class="panel"><summary>${title}</summary><p lang="${translation ? state.lang : 'en'}">${esc(translation?.[1] || definition)}</p><footer><small>Anupindi · ${esc(course('pages'))} ${page}</small>${related ? `<a href="#/${related.id}/${related.step}">${esc(copy.scene)}</a>` : ''}</footer></details>`;
      }).join('') : `<p>${esc(copy.empty)}</p>`;
    };
    search.addEventListener('input', render);
    render();
  }

  function renderFormulas() {
    const [title, symbols] = formulaCopy();
    const links = Object.entries(workbook).map(([key, sheet]) => {
      const review = allLessons.find((item) => item.id === 'review-' + key);
      const lesson = review || allLessons.find((item) => item.id === Object.keys(sheet.aliases)[0]);
      if (!lesson) return '';
      const step = review ? 1 : sheet.aliases[lesson.id][0] + 1;
      return `<a class="panel" href="#/${lesson.id}/${step}"><strong>${esc(lessonTitle(lesson))}</strong><small>${esc(sheet.source)}</small></a>`;
    }).join('');
    $('trail').textContent = title;
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
    $('home').innerHTML = `<div class="glossary-head"><a href="#/home">${esc(course('home'))}</a><h1>${esc(title)}</h1><p>${esc(symbols)}</p></div><div class="formula-list">${links}</div>`;
  }

  function renderLearningResearch() {
    const lang = studyLang();
    const research = window.BPM_LEARNING_RESEARCH;
    $('trail').textContent = research.title[lang];
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
    const findings = research.rows.map((row) => {
      const links = row.links.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join(' · ');
      return `<section class="panel research-card"><h2>${esc(row.title[lang])}</h2><p>${esc(row.copy[lang])}</p><p class="research-citations">${links}</p></section>`;
    }).join('');
    $('home').innerHTML = `<div class="glossary-head"><a href="#/home">${esc(course('home'))}</a><h1>${esc(research.title[lang])}</h1><p>${esc(research.intro[lang])}</p></div>
      <div class="research-list">${findings}<p class="course-source">${esc(research.limits[lang])}</p>
      <div class="home-actions"><a class="btn btn--primary" href="#/review-eoq/1">${esc(course('start'))}</a><a class="btn" href="#/choose-method/1">${esc(lessonTitle(allLessons.find((l) => l.id === 'choose-method')))}</a></div></div>`;
  }

  function renderFinal() {
    const lang = studyLang();
    const copy = window.BPM_FINAL;
    const quiz = allLessons.find((lesson) => lesson.id === 'anupindi-final');
    const count = quiz.steps.filter((step) => step.task).length;
    const cards = Object.entries(copy.chapters).map(([id, chapter]) => {
      const topicLinks = chapter.topics.map(([lesson, ...labels]) => `<li><a href="#/${esc(lesson)}/1">${esc(labels[lang] || labels[0])}</a></li>`).join('');
      const lessons = allLessons.filter((lesson) => lesson.part === id);
      const fullList = lessons.filter((lesson) => !lesson.quiz).map((lesson) => `<li><a href="#/${esc(lesson.id)}/1">${esc(lessonTitle(lesson))}</a></li>`).join('');
      const chapterQuiz = lessons.find((lesson) => lesson.quiz);
      const pages = window.BPM_PAGES[id][1];
      return `<article class="panel final-chapter"><img alt="" src="${esc(photoURL(chapter.photo))}" loading="lazy">
        <div><h2>${esc(word('part_' + id))}</h2><p class="book-page">Anupindi · ${esc(course('pages'))} ${esc(pages)}</p>
        <ul class="final-topics">${topicLinks}</ul>
        ${more(copy.all[lang], `<ul class="final-topics">${fullList}</ul>`)}
        <a class="btn" href="#/${esc(chapterQuiz.id)}/1">${esc(course('test'))}</a></div></article>`;
    }).join('');
    $('trail').textContent = copy.title[lang];
    $('brandSub').textContent = ui('tagline');
    $('source').innerHTML = ui('source');
    $('home').innerHTML = `<div class="glossary-head"><a href="#/home">${esc(course('home'))}</a><h1>${esc(copy.title[lang])}</h1><p>${esc(copy.intro[lang])}</p><p class="book-page">${esc(copy.scope[lang])}</p></div>
      <div class="final-actions"><a class="btn btn--primary" href="#/anupindi-final/1">${esc(copy.mock[lang])}</a><span>${count} ${esc(course('questions'))}</span></div>
      <div class="final-chapters">${cards}</div>`;
  }

  function renderAll() {
    renderLangs();
    $('home').hidden = !state.home;
    $('workspace').hidden = state.home;
    $('menuBtn').setAttribute('aria-label', course('chapters'));
    if (state.home && state.section === 'terms') renderGlossary();
    else if (state.home && state.section === 'formulas') renderFormulas();
    else if (state.home && state.section === 'study') renderLearningResearch();
    else if (state.home && state.section === 'stock-lab') renderStockLab();
    else if (state.home && state.section === 'final') renderFinal();
    else if (state.home && state.section === 'tutor') {
      $('trail').textContent = window.ProblemBoard.title(state.lang);
      $('home').innerHTML = `<div class="glossary-head"><a href="#/home">${esc(course('home'))}</a></div>`;
      window.ProblemBoard.mount($('home'), 'bpm', state.lang);
    }
    else if (state.home) renderHome();
    else { renderCard(); renderSpeeds(); updateScrub(); }
    renderTree();
  }

  function go(li, si) {
    li = Math.max(0, Math.min(allLessons.length - 1, li));
    const lesson = allLessons[li];
    si = Math.max(0, Math.min(lesson.steps.length - 1, si));
    const changedLesson = li !== state.li || !view;
    const st = lesson.steps[si];
    const priorStep = st0();
    state.home = false;
    if (changedLesson) { state.focus = false; $('workspace').classList.remove('scene-focus'); }
    state.li = li; state.si = si;
    workedIndex = 0;
    if (selectedSymbol?.scene) state.tween = {};
    selectedSymbol = null;
    state.t = 0;
    state.clock = 0;
    lastFrame = null;
    const guided = !!window.BPM_PLAIN[studyKey(lesson, si)];
    state.playing = !guided && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (guided && (changedLesson || priorStep !== st)) $('scenePhoto').open = false;
    if (changedLesson || (lesson.quiz && priorStep !== st)) {
      state.tween = {};
      view = lesson.quiz ? computeView({ floor: st.floor || lesson.floor, steps: [st] }) : computeView(lesson);
      svg.setAttribute('viewBox', view.join(' '));
      svg.style.aspectRatio = `${view[2]} / ${view[3]}`;
    }
    // simulations restart on every step
    state.sims = {};
    if (si === lesson.steps.length - 1 && (!lesson.quiz || quizScore(lesson).answered === quizScore(lesson).n) && !state.done[lesson.id]) { state.done[lesson.id] = true; store.set('done', state.done); }
    const h = `#/${lesson.id}/${si + 1}`;
    if (location.hash !== h) history.replaceState(null, '', h);
    renderAll();
  }
  function next() {
    const lesson = allLessons[state.li];
    if (state.si < lesson.steps.length - 1) go(state.li, state.si + 1);
    else if (state.li < allLessons.length - 1) go(state.li + 1, 0);
    else location.hash = '#/home';
  }
  function prev() {
    if (state.si > 0) go(state.li, state.si - 1);
    else if (state.li > 0) go(state.li - 1, allLessons[state.li - 1].steps.length - 1);
  }

  $('focusBtn').addEventListener('click', () => {
    state.focus = !state.focus;
    $('workspace').classList.toggle('scene-focus', state.focus);
    $('focusBtn').textContent = course(state.focus ? 'unfocus' : 'focus');
    $('focusBtn').setAttribute('aria-pressed', String(state.focus));
  });
  $('nextBtn').addEventListener('click', next);
  $('prevBtn').addEventListener('click', prev);
  $('playBtn').addEventListener('click', () => {
    if (duration() && state.t >= 1) seekAnimation(0);
    state.playing = !state.playing;
    lastFrame = null;
    if (state.playing) showTimedPhoto();
    updateScrub();
  });
  $('restartBtn').addEventListener('click', () => {
    seekAnimation(0);
    state.playing = true;
    showTimedPhoto();
    updateScrub();
  });
  $('scrub').addEventListener('input', (e) => {
    showTimedPhoto();
    seekAnimation(+e.target.value / 1000);
  });
  $('scenePhoto').addEventListener('toggle', () => { sceneDirty = true; });
  $('menuBtn').addEventListener('click', () => document.querySelector('.app').classList.toggle('nav-open'));
  $('scrim').addEventListener('click', () => document.querySelector('.app').classList.remove('nav-open'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelector('.app').classList.remove('nav-open');
    if (state.home || e.target.closest('input, button, a, summary, select, textarea')) return;
    if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
    else if (e.key === ' ') { e.preventDefault(); $('playBtn').click(); }
  });

  function fromHash() {
    const m = location.hash.match(/^#\/([\w-]+)\/?(\d+)?/);
    if (m) {
      const li = allLessons.findIndex((l) => l.id === m[1]);
      if (li >= 0) { go(li, (+m[2] || 1) - 1); return; }
    }
    state.home = true;
    state.section = ['terms', 'formulas', 'study', 'stock-lab', 'final', 'tutor'].includes(m?.[1]) ? m[1] : 'home';
    renderAll();
  }
  window.addEventListener('hashchange', fromHash);
  document.documentElement.lang = state.lang;
  fromHash();
  requestAnimationFrame(frame);
})();
