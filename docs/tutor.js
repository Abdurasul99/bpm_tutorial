/* Shared BPM and Finance problem board. The offline cases work without a server. */
(() => {
  const locales = ['en', 'ru', 'ko', 'uz'];
  const icon = { boxes:'📦', factory:'🏭', money:'💵', clock:'🕒', person:'👤', check:'✓', document:'📄' };
  const L = (...copy) => copy;
  const labels = {
    title: L('AI problem board','Доска задач с ИИ','AI 문제 풀이 보드','AI masalalar doskasi'),
    problem: L('Problem','Условие','문제 조건','Masala sharti'),
    method: L('Formula and symbols','Формула и обозначения','공식과 기호','Formula va belgilar'),
    answer: L('Solution','Решение','풀이','Yechim'),
    prompt: L('Paste your problem, including all the numbers and what to find.','Вставь условие целиком, включая числа и вопрос задачи.','수치와 구하는 항목을 포함해 문제를 붙여넣으세요.','Masalani raqamlari va savoli bilan to‘liq kiriting.'),
    sample: L('Try a course example','Попробовать пример курса','교재 예시로 시작','Kurs misolini sinash'),
    ask: L('Ask AI','Разобрать с ИИ','AI에게 풀이 요청','AI bilan yechish'),
    wait: L('Preparing the explanation…','Готовлю разбор…','풀이를 만드는 중…','Yechim tayyorlanmoqda…'),
    blocked: L('AI is unavailable here. Course examples work offline.','ИИ здесь недоступен. Примеры курса работают без подключения.','이곳에서는 AI를 사용할 수 없습니다. 예시는 오프라인에서도 작동합니다.','Bu yerda AI ishlamaydi. Kurs misollari oflayn ishlaydi.'),
    fail: L('The explanation did not load. Try again.','Разбор не загрузился. Попробуй ещё раз.','풀이를 불러오지 못했습니다. 다시 시도하세요.','Yechim yuklanmadi. Qayta urinib ko‘ring.'),
    data: L('Given','Дано','주어진 값','Berilgan'),
    find: L('Find','Найти','구할 값','Topish kerak'),
    previous: L('Previous','Назад','이전','Oldingi'),
    next: L('Next step','Следующий шаг','다음 단계','Keyingi qadam'),
    play: L('Play animation','Запустить анимацию','애니메이션 재생','Animatsiyani boshlash'),
    pause: L('Pause','Пауза','일시정지','To‘xtatish'),
    access: L('Board access code','Код доступа к доске','보드 접근 코드','Doska kirish kodi'),
    forbidden: L('Enter the board access code.','Введи код доступа к доске.','보드 접근 코드를 입력하세요.','Doska kirish kodini kiriting.'),
  };
  const samples = {
    bpm: {
      problem: L('The warehouse uses 600 kits per week. Delivery takes two weeks and demand is steady. At what stock level should it reorder?', 'Склад расходует 600 наборов в неделю. Поставка занимает две недели, спрос постоянный. При каком остатке нужно сделать заказ?', '창고는 주당 600개를 사용합니다. 조달기간은 2주이고 수요는 일정합니다. 재주문할 재고 수준은 얼마인가요?', 'Ombor haftasiga 600 to‘plam ishlatadi. Yetkazish ikki hafta, talab barqaror. Qaysi zaxira darajasida buyurtma beriladi?'),
      given: [L('Usage: 600 kits/week','Расход: 600 наборов в неделю','사용량: 주당 600개','Sarf: haftasiga 600 to‘plam'), L('Lead time: 2 weeks','Срок поставки: 2 недели','조달기간: 2주','Yetkazish: 2 hafta')],
      find: L('Reorder point (ROP)','Точка заказа (ROP)','재주문점 (ROP)','Qayta buyurtma nuqtasi (ROP)'),
      formula: 'ROP = R × L',
      symbols: [['ROP', L('Reorder point in kits','Точка заказа в наборах','재주문 기준 수량','To‘plamdagi qayta buyurtma nuqtasi')], ['R',L('Usage per week','Расход за неделю','주간 사용량','Haftalik sarf')], ['L',L('Lead time in weeks','Срок поставки в неделях','주 단위 조달기간','Yetkazish muddati, hafta')]],
      steps: [
        ['boxes',L('Warehouse','Склад','창고','Ombor'),L('Weekly demand','Недельный расход','주간 수요','Haftalik talab'),L('Start with weekly usage','Возьми недельный расход','주간 사용량 확인','Haftalik sarfni oling'),L('The warehouse uses 600 kits in each week of waiting.','За каждую неделю ожидания склад расходует 600 наборов.','기다리는 동안 매주 600개가 사용됩니다.','Har kutish haftasida 600 to‘plam sarflanadi.'),'R = 600'],
        ['clock',L('Order sent','Заказ отправлен','발주','Buyurtma yuborildi'),L('Order arrives','Заказ прибыл','입고','Buyurtma keldi'),L('Cover both weeks','Покрой обе недели','두 주의 수요를 합산','Ikki haftani qoplang'),L('Multiply weekly usage by the two weeks until delivery.','Умножь недельный расход на две недели до поставки.','주간 사용량에 조달기간 2주를 곱합니다.','Haftalik sarfni yetkazishgacha ikki haftaga ko‘paytiring.'),'600 × 2 = 1,200'],
        ['check',L('Stock reaches 1,200','Осталось 1 200','재고 1,200개','1 200 ta qoldi'),L('Place the order','Сделать заказ','주문 발행','Buyurtma bering'),L('Reorder at 1,200 kits','Закажи при остатке 1 200 наборов','1,200개에서 재주문','1 200 to‘plam qolganda buyurtma bering'),L('That amount covers the expected demand until delivery.','Этого количества хватает на ожидаемый расход до поставки.','입고 전까지의 예상 수요를 충족합니다.','Bu miqdor yetkazishgacha kutilgan talabni qoplaydi.'),'ROP = 1,200'],
      ],
    },
    finance: {
      problem: L('A machine costs $200,000 today and brings in $210,000 in one year. The discount rate is 6%. Find NPV and decide whether to invest.', 'Станок стоит $200 000 сегодня и принесёт $210 000 через год. Ставка дисконтирования 6%. Найди NPV и реши, стоит ли вкладывать.', '장비에 지금 $200,000을 투자하면 1년 후 $210,000을 받습니다. 할인율은 6%입니다. NPV와 투자 여부를 구하세요.', 'Uskuna bugun $200 000 va bir yilda $210 000 keltiradi. Diskont 6%. NPV va sarmoya qarorini toping.'),
      given:[L('Initial cost: $200,000','Начальные затраты: $200 000','초기 비용: $200,000','Boshlang‘ich xarajat: $200 000'), L('Cash after one year: $210,000','Через год: $210 000','1년 뒤: $210,000','Bir yildan keyin: $210 000'), L('Discount rate: 6%','Ставка дисконтирования: 6%','할인율: 6%','Diskont stavkasi: 6%')],
      find:L('NPV and the investment decision','NPV и решение об инвестиции','NPV와 투자 여부','NPV va investitsiya qarori'),
      formula:'NPV = CF₁ / (1 + r) − I₀',
      symbols:[['NPV',L('Net present value','Чистая приведённая стоимость','순현재가치','Sof joriy qiymat')],['CF₁',L('Cash received in one year','Поступление через год','1년 뒤 현금 유입','Bir yildagi tushum')],['r',L('One-year discount rate','Годовая ставка дисконтирования','연간 할인율','Yillik diskont stavkasi')],['I₀',L('Cost paid today','Затраты сегодня','오늘 지출','Bugungi xarajat')]],
      steps:[
        ['factory',L('Today','Сегодня','오늘','Bugun'),L('After one year','Через год','1년 뒤','Bir yildan keyin'),L('Place each cash flow on its date','Отметь даты платежей','각 현금흐름의 시점 표시','Oqim sanalarini belgilang'),L('The expense is today. The receipt comes one year later.','Расход происходит сегодня, поступление — через год.','비용은 오늘 발생하고 유입은 1년 뒤입니다.','Xarajat bugun, tushum bir yildan keyin.'),'−$200,000 → +$210,000'],
        ['money',L('Year 1: $210,000','Через год: $210 000','1년 뒤: $210,000','1-yil: $210 000'),L('Today: $198,113.21','Сегодня: $198 113,21','오늘: $198,113.21','Bugun: $198 113,21'),L('Discount the receipt','Приведи поступление к сегодняшней дате','유입액을 현재가치로 할인','Tushumni bugungi qiymatga keltiring'),L('Divide by 1.06 because the receipt is one year away.','Раздели на 1,06, потому что до поступления один год.','유입까지 1년이므로 1.06으로 나눕니다.','Tushumga bir yil qolganligi uchun 1,06 ga bo‘ling.'),'$210,000 ÷ 1.06 = $198,113.21'],
        ['check',L('Present value','Текущая стоимость','현재가치','Joriy qiymat'),L('Net value','Чистая стоимость','순가치','Sof qiymat'),L('Subtract the original cost','Вычти первоначальные затраты','초기 비용 차감','Boshlang‘ich xarajatni ayiring'),L('NPV is negative. At 6%, reject the investment.','NPV отрицательная. При ставке 6% проект стоит отклонить.','NPV가 음수이므로 6% 기준으로 투자하지 않습니다.','NPV manfiy. 6% da sarmoyani rad eting.'),'$198,113.21 − $200,000 = −$1,886.79'],
      ],
    },
  };

  function copy(value, lang) { return Array.isArray(value) ? value[locales.indexOf(lang)] : value; }
  function example(course, lang) {
    const s = samples[course], local = value => copy(value, lang);
    return { problem:local(s.problem), given:s.given.map(local), find:local(s.find), formula:s.formula,
      symbols:s.symbols.map(([symbol, meaning])=>({symbol, meaning:local(meaning)})),
      steps:s.steps.map(([object, from, to, title, explanation, calculation])=>({object,from:local(from),to:local(to),title:local(title),explanation:local(explanation),calculation})) };
  }

  const style = `
.tutor { --t-blue:#195ca6; --t-line:#c9dff2; --t-light:#eaf5ff; color:#15304f; }
.tutor h1 { margin:0 0 1rem; }
.tutor h2 { font-size:1.12rem; margin:0 0 .55rem; }
.tutor h3 { font-size:1rem; margin:.8rem 0 .3rem; }
.tutor-form, .tutor-card { border:1px solid var(--t-line); background:white; border-radius:.8rem; padding:1rem; min-width:0; }
.tutor-form label { display:block; font-weight:650; margin-bottom:.35rem; }
.tutor textarea, .tutor input { width:100%; font:inherit; color:inherit; border:1px solid #9ab9d3; border-radius:.5rem; padding:.6rem; margin-bottom:.4rem; background:#fbfdff; }
.tutor textarea { min-height:6rem; resize:vertical; }
.tutor button { border:1px solid var(--t-line); color:#10467f; background:#fff; padding:.45rem .65rem; border-radius:.45rem; font:600 .9rem/1.35 system-ui,sans-serif; cursor:pointer; }
.tutor button:hover:not(:disabled) { background:var(--t-light); }
.tutor button:disabled { opacity:.5; cursor:default; }
.tutor button[data-main] { background:var(--t-blue); border-color:var(--t-blue); color:white; }
.tutor button[data-main]:hover:not(:disabled) { background:#10467f; }
.tutor-actions { display:flex; flex-wrap:wrap; gap:.4rem; align-items:center; margin-top:.55rem; }
.tutor-status { margin: .45rem 0 0; }
.tutor-status:empty, .tutor-results:empty { display:none; }
.tutor-results { display:grid; grid-template-columns:1fr 1fr 1.2fr; gap:.7rem; margin-top:.75rem; align-items:start; }
.tutor-card p, .tutor-card dd, .tutor-card li { overflow-wrap:anywhere; }
.tutor-card p { margin:.35rem 0; }
.tutor-card ul { padding-inline-start:1.1rem; margin:.3rem 0; }
.tutor-card code { display:block; padding:.45rem .58rem; background:var(--t-light); color:#123f70; border-radius:.42rem; white-space:pre-wrap; overflow-wrap:anywhere; }
.tutor-card dl { margin:.3rem 0; }
.tutor-card dt { color:#10467f; font-weight:700; }
.tutor-card dd { margin:0 0 .4rem; }
.tutor-scene { background:#edf7ff; border-radius:.56rem; padding:.55rem; }
.tutor-move { position:relative; height:2.6rem; margin:0 1.28rem; border-bottom:2px dashed #92b9dc; }
.tutor-moving { position:absolute; display:grid; place-items:center; width:2.4rem; height:2.4rem; left:100%; transform:translateX(-50%); border:1px solid #a4c8e7; border-radius:.5rem; font-size:1.35rem; background:white; animation:tutor-transfer .85s ease-out; }
.tutor-stations { display:grid; grid-template-columns:1fr 1fr; gap:.4rem; font-size:.81rem; margin-top:.4rem; overflow-wrap:anywhere; }
.tutor-stations span:last-child { text-align:right; }
@keyframes tutor-transfer { from {left:0} to {left:100%} }
@media(max-width:730px) { .tutor-results {grid-template-columns:1fr} }
@media(prefers-reduced-motion:reduce) { .tutor-moving {animation:none} }
`;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  function ensureStyle() {
    if (document.getElementById('problem-board-style')) return;
    const sheet = document.createElement('style');
    sheet.id = 'problem-board-style';
    sheet.textContent = style;
    document.head.append(sheet);
  }

  function mount(container, course, lang) {
    ensureStyle();
    const t = key => escape(copy(labels[key], lang));
    const state = records[course];
    const localExample = example(course, lang);
    if (state.sample) { state.board = localExample; state.draft = localExample.problem; }
    let step = 0, interval = null;
    const host = document.createElement('section');
    host.className = 'tutor';
    host.innerHTML = `<h1>${t('title')}</h1><form class="tutor-form">
      <label for="tutor-question">${t('prompt')}</label><textarea maxlength="4000" id="tutor-question">${escape(state.draft)}</textarea>
      <details class="tutor-access"${state.needsCode ? ' open' : ''}><summary>${t('access')}</summary><input aria-label="${t('access')}" type="password" maxlength="160" autocomplete="off"></details>
      <div class="tutor-actions"><button type="submit" data-main>${t('ask')}</button><button type="button" data-sample>${t('sample')}</button></div>
      <p class="tutor-status" role="status"></p></form><div class="tutor-results"></div>`;
    container.append(host);
    const results = host.querySelector('.tutor-results');
    const question = host.querySelector('textarea');
    const form = host.querySelector('form');
    const status = host.querySelector('.tutor-status');
    const code = host.querySelector('input');
    const submit = host.querySelector('[data-main]');
    code.value = state.code || '';
    question.addEventListener('input', () => { state.draft = question.value; state.sample = false; });
    const say = key => { status.textContent = key ? copy(labels[key], lang) : ''; };
    function stop() { if (interval !== null) clearInterval(interval); interval = null; }
    function renderBoard() {
      if (!state.board) return;
      const { problem, given, find, formula, symbols, steps } = state.board;
      const work = steps[step];
      results.innerHTML = `<section class="tutor-card"><h2>${t('problem')}</h2><p>${escape(problem)}</p>
        ${given.length ? `<h3>${t('data')}</h3><ul>${given.map(value=>`<li>${escape(value)}</li>`).join('')}</ul>` : ''}
        <h3>${t('find')}</h3><p>${escape(find)}</p></section>
        <section class="tutor-card"><h2>${t('method')}</h2><code>${escape(formula)}</code>
        <dl>${symbols.map(({symbol,meaning})=>`<dt>${escape(symbol)}</dt><dd>${escape(meaning)}</dd>`).join('')}</dl></section>
        <section class="tutor-card"><h2>${t('answer')} · ${step+1}/${steps.length}</h2>
        <div class="tutor-scene"><div class="tutor-move" aria-hidden="true"><span class="tutor-moving">${icon[work.object] || icon.document}</span></div>
        <div class="tutor-stations"><span>${escape(work.from)}</span><span>${escape(work.to)}</span></div></div>
        <div aria-live="polite"><h3>${escape(work.title)}</h3><p>${escape(work.explanation)}</p>${work.calculation ? `<code>${escape(work.calculation)}</code>` : ''}</div>
        <div class="tutor-actions"><button type="button" data-control="previous"${step===0?' disabled':''}>${t('previous')}</button>
        <button type="button" data-control="next"${step===steps.length-1?' disabled':''}>${t('next')}</button>
        <button type="button" data-control="play">${t(interval===null?'play':'pause')}</button></div></section>`;
    }
    function focusControl(key) { results.querySelector(`[data-control="${key}"]:not(:disabled)`)?.focus({preventScroll:true}); }
    results.addEventListener('click', event => {
      const key = event.target.closest('[data-control]')?.dataset.control;
      if (!key) return;
      const wasPlaying = interval !== null;
      stop();
      if (key === 'play' && !wasPlaying && state.board.steps.length > 1) {
        if (step === state.board.steps.length - 1) step = 0;
        interval = setInterval(() => {
          if(!host.isConnected) { stop(); return; }
          const focused = document.activeElement?.dataset.control;
          step++;
          if (step === state.board.steps.length - 1) stop();
          renderBoard();
          if (focused) focusControl(focused);
        }, 2300);
      } else if (key === 'next') step++;
      else if (key === 'previous') step--;
      renderBoard();
      focusControl(key);
    });
    host.querySelector('[data-sample]').addEventListener('click', () => {
      state.request?.abort(); stop(); step=0; state.sample=true; state.board=localExample;
      state.draft=question.value=localExample.problem; say(); renderBoard();
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const problem = question.value.trim();
      if (!problem) { question.focus(); return; }
      if (problem === localExample.problem) { host.querySelector('[data-sample]').click(); return; }
      if (!/^https?:$/.test(location.protocol)) { say('blocked'); return; }
      state.request?.abort();
      const request = new AbortController();
      state.request = request;
      state.code = code.value;
      submit.disabled = true;
      say('wait');
      try {
        const response = await fetch('/.netlify/functions/tutor', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({course, language:lang, problem, code:state.code}), signal:request.signal,
        });
        if (request.signal.aborted || !host.isConnected) return;
        if (response.status === 401) {
          state.needsCode = true; host.querySelector('details').open = true; say('forbidden'); code.focus(); return;
        }
        if (!response.ok) { say([404,503].includes(response.status) ? 'blocked' : 'fail'); return; }
        const board = await response.json();
        if (request.signal.aborted || !host.isConnected) return;
        if (!Array.isArray(board.steps) || !board.steps.length) { say('fail'); return; }
        stop(); step=0; state.sample=false; state.board=board; say(); renderBoard();
      } catch (error) { if (error.name !== 'AbortError') say('fail'); }
      finally { if (state.request === request) { state.request=null; submit.disabled=false; } }
    });
    renderBoard();
  }
  const records = { bpm:{draft:'', sample:true}, finance:{draft:'', sample:true} };
  window.ProblemBoard = { mount, title:lang=>copy(labels.title, lang) };
})();
