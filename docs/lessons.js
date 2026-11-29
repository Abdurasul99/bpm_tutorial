/* Course registry + scene helpers. Chapter files in content/ call PL.lesson(...) and PL.words(...). */
(function () {
  'use strict';
  window.PL_I18N = window.PL_I18N || {};
  window.PL_I18N.en = window.PL_I18N.en || { ui: {}, kinds: {}, w: {}, lessons: {} };

  /* early number formatter (app.js replaces it with the language-aware one) */
  if (!window.PL_FMT) window.PL_FMT = (n, d) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d == null ? 0 : d });

  const PL = (window.PL = {
    /* chapter order (sidebar). Each id needs a word "part_<id>" in i18n. */
    parts: ['exam', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'fc', 'final'],
    lessons: [],

    /* Register a lesson: { part, title, floor:[x,y,w,d], steps:[{kind, dur?, task?, objs, text:{label, body:[], note?, choices?, unit?}}] } */
    lesson(id, def) {
      def.id = id;
      def.order = def.order == null ? PL.lessons.length : def.order;
      PL.lessons.push(def);
      return def;
    },

    /* Add English words used in scene labels: PL.words({ mailroom: 'Mailroom' }) */
    words(obj) { Object.assign(window.PL_I18N.en.w, obj); },

    /* ---- helpers for scene values (functions of the step timeline t ∈ [0,1]) ---- */
    lerp: (a, b) => (t) => a + (b - a) * t,
    /* piecewise linear: PL.keys([0,0],[0.5,60],[1,15]) */
    keys: (...pts) => (t) => {
      if (t <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) {
        const [t1, v1] = pts[i], [t0, v0] = pts[i - 1];
        if (t <= t1) return v0 + (v1 - v0) * ((t - t0) / (t1 - t0 || 1));
      }
      return pts[pts.length - 1][1];
    },
    /* clock text: PL.clock(9, 10, 20) → "9:10" … "9:30" as t goes 0 → 1 */
    clock: (h, m, span) => (t) => {
      const total = Math.round(h * 60 + m + span * t);
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
    },
    /* locale number format: PL.F(1234.5, 1) */
    F: (n, d) => window.PL_FMT(n, d),
    /* show text only after timeline point: PL.after(0.6, 'text') */
    after: (t0, v, before) => (t) => (t >= t0 ? (typeof v === 'function' ? v(t) : v) : (before == null ? '' : before)),
  });
})();
