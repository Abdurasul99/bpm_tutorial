/* Use an existing translation where a repeated source field has one unambiguous match. */
(() => {
  const { PL, PL_I18N } = window;
  const fields = ['label','body','note','unit','choices','explain'];
  for (const language of ['ru','ko','uz']) {
    const locale = PL_I18N[language];
    const matches = new Map();

    function remember(field, source, translated) {
      if (!source || !translated || source.length === 0 || translated.length === 0) return;
      const key = field + ':' + JSON.stringify(source);
      if (!matches.has(key)) matches.set(key,translated);
      else if (JSON.stringify(matches.get(key)) !== JSON.stringify(translated)) matches.set(key,null);
    }
    const find = (field, source) => source && matches.get(field + ':' + JSON.stringify(source));

    for (const [key,source] of Object.entries(PL_I18N.en.w)) remember('word',source,locale.w[key]);
    for (const {id,steps} of PL.lessons) {
      steps.forEach((step,i)=>{
        const localized = locale.lessons[id]?.steps?.[i];
        if (!step.text || !localized) return;
        for (const field of fields) remember(field,step.text[field],localized[field]);
      });
    }

    for (const [key,source] of Object.entries(PL_I18N.en.w)) {
      const translation=find('word',source);
      if (translation) locale.w[key] ??= translation;
    }
    for (const {id,steps} of PL.lessons) {
      steps.forEach((step,i)=>{
        if (!step.text) return;
        const updates = fields.flatMap(field=>{
          const translation=find(field,step.text[field]);
          return translation && !locale.lessons[id]?.steps?.[i]?.[field] ? [[field,translation]] : [];
        });
        if (!updates.length) return;
        const lesson=locale.lessons[id] ??= {};
        const slots=lesson.steps ??= [];
        const localized=slots[i] ??= {};
        Object.assign(localized,Object.fromEntries(updates));
      });
    }
  }
})();
