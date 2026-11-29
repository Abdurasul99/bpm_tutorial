/* End-of-chapter assessments and mixed final. Fresh questions use the chapter's production props. */
(function () {
  'use strict';
  const { PL, PL_I18N: I18N, BPM_COURSE: UI } = window;
  const langs = Object.keys(UI);
  const lessons = new Map(PL.lessons.map((lesson) => [lesson.id, lesson]));
  const checks = {
    ch1: ['c1-network', 4, '3 → 5 → 4', 5, 'max(3, 5, 4) = 5',
      ['Precedence', 'Предшествование', '선행관계', 'Oldin-ketinlik'],
      ['Three required packing inputs arrive at minute 3, 5 and 4. When can packing start?', 'Три необходимых детали прибывают на 3-й, 5-й и 4-й минутах. На какой минуте можно начинать упаковку?', '포장에 필요한 부품 셋이 3분, 5분, 4분에 도착합니다. 포장은 몇 분에 시작할 수 있나요?', 'Qadoqlash uchun uchta detal 3, 5 va 4-daqiqada keladi. Qadoqlashni nechanchi daqiqada boshlash mumkin?']],
    ch2: ['c2-evolution', 3, '24 ÷ 12', 2, '24 ÷ 12 = 2',
      ['Labor productivity', 'Производительность труда', '노동생산성', 'Mehnat unumdorligi'],
      ['An assembly line completes 24 units in 12 labor-hours. How many units are produced per labor-hour?', 'Линия собрала 24 изделия за 12 человеко-часов. Сколько изделий приходится на человеко-час?', '조립 라인이 12노동시간 동안 24개를 완성했습니다. 노동시간당 몇 개인가요?', 'Yig‘ish liniyasi 12 mehnat-soatida 24 mahsulot chiqardi. Bir mehnat-soatiga nechta mahsulot to‘g‘ri keladi?']],
    ch3: ['c3-little', 0, 'I = 36 · R = 12/h', 3, 'T = I/R = 36/12 = 3 h',
      ['Little’s law', 'Закон Литтла', '리틀의 법칙', 'Little qonuni'],
      ['A stable line has an average of 36 orders in process and completes 12 per hour. Find average flow time in hours.', 'В устойчивом процессе в среднем 36 заказов, выпуск 12 заказов в час. Найди среднее время потока в часах.', '안정적인 라인의 평균 재공 주문은 36건, 처리량은 시간당 12건입니다. 평균 흐름시간을 시간으로 구하세요.', 'Barqaror liniyada o‘rtacha 36 ta buyurtma jarayonda va soatiga 12 tasi yakunlanadi. O‘rtacha oqim vaqtini soatda toping.']],
    ch4: ['c4-critical', 3, '9 · 14 · 3 min', 17, 'max(9, 14) + 3 = 17 min',
      ['Critical path', 'Критический путь', '주공정 경로', 'Kritik yo‘l'],
      ['Two branches take 9 and 14 minutes in parallel. A 3-minute assembly waits for both. Find theoretical flow time in minutes.', 'Две ветви выполняются параллельно за 9 и 14 минут. Сборка длится 3 минуты и ждёт обе ветви. Найди теоретическое время потока в минутах.', '병렬 작업은 각각 9분과 14분입니다. 둘 다 끝난 뒤 3분 동안 조립합니다. 이론적 흐름시간을 분으로 구하세요.', 'Parallel ishlar 9 va 14 daqiqa davom etadi. Uch daqiqalik yig‘ish ikkalasini ham kutadi. Nazariy oqim vaqtini daqiqada toping.']],
    ch5: ['c5-bottleneck', 3, '30 · 48 · 40 /h', 30, 'min(30, 48, 40) = 30/h',
      ['Bottleneck', 'Узкое место', '병목', 'Tor joy'],
      ['A product visits three pools with capacities of 30, 48 and 40 units per hour. What is the process capacity per hour?', 'Изделие проходит три группы ресурсов с мощностями 30, 48 и 40 единиц в час. Какова мощность процесса за час?', '제품은 시간당 처리능력이 각각 30개, 48개, 40개인 자원 그룹을 거칩니다. 시간당 공정 처리능력은 얼마인가요?', 'Mahsulot soatiga 30, 48 va 40 birlik quvvatli uch resurs guruhidan o‘tadi. Jarayonning soatlik quvvati qancha?']],
    ch6: ['c6-eoq', 4, 'R = 24,000 · S = 75 · H = 1', 1897, '√(2 × 75 × 24,000 ÷ 1) ≈ 1,897',
      ['Economic order quantity', 'Экономичный размер заказа', '경제적 주문량', 'Iqtisodiy buyurtma miqdori'],
      ['Annual demand is 24,000 kits. Ordering costs $75 per order and holding costs $1 per kit-year. Find EOQ to the nearest kit.', 'Годовой спрос 24 000 наборов. Заказ стоит $75, хранение набора — $1 в год. Найди EOQ и округли до целого набора.', '연간 수요는 24,000개, 주문비는 건당 $75, 연간 보유비는 개당 $1입니다. EOQ를 정수로 구하세요.', 'Yillik talab 24 000 ta. Buyurtma $75, bir donani bir yil saqlash $1. EOQni butun songacha yaxlitlang.']],
    ch7: ['c7-target', 4, 'μ = 1,200 · σ = 150 · z = 1.65', 1448, '1,200 + 1.65 × 150 = 1,447.5 → 1,448',
      ['Safety inventory', 'Страховой запас', '안전재고', 'Sug‘urta zaxirasi'],
      ['Lead-time demand has mean 1,200 and standard deviation 150. Use z = 1.65 for the target cycle service level. Find the smallest whole-unit reorder point meeting the target.', 'Средний спрос за срок поставки 1 200, стандартное отклонение 150. Для целевого уровня обслуживания z = 1,65. Найди наименьшую целую точку заказа, которая обеспечивает цель.', '조달기간 수요 평균은 1,200개, 표준편차는 150개입니다. 목표 주기 서비스 수준에 z = 1.65를 적용하세요. 목표를 충족하는 최소 정수 재주문점은 얼마인가요?', 'Yetkazish davri talabining o‘rtachasi 1 200, standart og‘ishi 150. Maqsadli sikl xizmat darajasi uchun z = 1,65. Maqsadga mos eng kichik butun qayta buyurtma nuqtasini toping.']],
    ch8: ['c8-utilization', 0, 'R = 18/h · Rₚ = 24/h', 75, 'u = R/Rₚ = 18/24 = 75%',
      ['Utilization', 'Загрузка', '가동률', 'Quvvatdan foydalanish'],
      ['A work station processes 18 jobs per hour with capacity for 24. Find utilization as a percentage.', 'Участок обрабатывает 18 заказов в час при мощности 24. Найди загрузку в процентах.', '작업장의 처리량은 시간당 18건, 처리능력은 24건입니다. 가동률을 백분율로 구하세요.', 'Stansiya quvvati soatiga 24 buyurtma, u 18 tasini bajaradi. Quvvatdan foydalanishni foizda hisoblang.']],
    ch9: ['c9-cpk', 1, 'LS = 74 · US = 86 · μ = 82 · σ = 2', 0.667, 'min(86 − 82, 82 − 74)/(3 × 2) ≈ 0.667',
      ['Process capability (Cpk)', 'Воспроизводимость процесса (Cpk)', '공정능력 (Cpk)', 'Jarayon qobiliyati (Cpk)'],
      ['Door weight specification is 74–86 kg. Process mean is 82 kg and standard deviation is 2 kg. Find Cpk to three decimals.', 'Допуск массы двери 74–86 кг. Среднее 82 кг, стандартное отклонение 2 кг. Найди Cpk до трёх знаков.', '문 무게 규격은 74–86kg, 평균은 82kg, 표준편차는 2kg입니다. Cpk를 소수 셋째 자리까지 구하세요.', 'Eshik og‘irligi talabi 74–86 kg. O‘rtacha 82 kg va standart og‘ish 2 kg. Cpkni uch kasr xonasigacha toping.']],
    ch10: ['c10-pull', 5, 'd = 36/h · L = 1.5 h · C = 12', 5, 'dL/C = 36 × 1.5/12 = 4.5 → 5',
      ['Kanban and demand pull', 'Канбан и вытягивание', '칸반과 수요 견인', 'Kanban va talabga tortish'],
      ['Downstream uses 36 parts per hour. Replenishment takes 1.5 hours with 12 parts per container. How many whole cards cover that demand?', 'Следующий участок использует 36 деталей в час. Пополнение занимает 1,5 часа, в контейнере 12 деталей. Сколько целых карточек нужно?', '후공정은 시간당 36개를 사용합니다. 보충기간은 1.5시간, 용기당 12개입니다. 수요를 충족하려면 카드가 몇 장 필요한가요?', 'Keyingi bosqich soatiga 36 detal ishlatadi. To‘ldirish 1,5 soat, idishda 12 dona. Talabni qoplash uchun nechta butun karta kerak?']],
    fc: ['fc-es', 4, 'α = 0.25 · yₜ = 404 · ŷₜ = 380', 386, '0.25 × 404 + 0.75 × 380 = 386',
      ['Exponential smoothing', 'Экспоненциальное сглаживание', '지수평활', 'Eksponensial tekislash'],
      ['The old week-10 forecast was 380 and actual was 404. Update the forecast with α = 0.25.', 'Прогноз на неделю 10 был 380, фактически было 404 пациента. Обнови прогноз при α = 0,25.', '10주차 예측은 380명이고 실제는 404명이었습니다. α = 0.25로 예측을 갱신하세요.', '10-hafta prognozi 380, haqiqiy son 404. α = 0,25 bilan prognozni yangilang.']],
  };

  const examChecks = {
    rop: ['review-rop', 1, 'L = 3 wk · R = 500/wk', 1500, 'ROP = 3 × 500 = 1,500',
      ['Reorder point', 'Точка повторного заказа', '재주문점', 'Qayta buyurtma nuqtasi'],
      ['A station uses 500 kits every week. Lead time is 3 weeks and demand is constant. At what inventory position should it reorder?', 'Участок расходует 500 наборов каждую неделю. Срок поставки — 3 недели, спрос постоянный. При какой позиции запаса заказывать?', '매주 키트 500개를 사용합니다. 조달기간은 3주이고 수요는 일정합니다. 재고 포지션이 얼마일 때 발주할까요?', 'Stansiya haftasiga 500 ta to‘plam ishlatadi. Yetkazish muddati 3 hafta va talab o‘zgarmaydi. Qaysi zaxira pozitsiyasida buyurtma berish kerak?']],
    news: ['review-news', 2, 'p = 2,500 · c = 1,800 · v = 1,500', 160, '700/(700 + 300) = 70%<br>F(150) = 51% &lt; 70% ≤ F(160) = 71%<br>Q* = 160',
      ['Newsvendor: discrete demand', 'Newsvendor: дискретный спрос', '뉴스벤더: 이산 수요', 'Newsvendor: diskret talab'],
      ['Big George earns $2,500 per sale, pays $1,800 per TV, and salvages leftovers for $1,500. In increasing order quantities, cumulative demand probability is 51% at 150 TVs, 71% at 160 and 86% at 170. What should it order?', 'Big George продаёт телевизор за $2 500, закупает за $1 800 и реализует остаток за $1 500. Накопленная вероятность спроса: 51% при 150 шт., 71% при 160 и 86% при 170. Сколько телевизоров заказать?', 'Big George의 판매가는 $2,500, 매입가는 $1,800, 잔존가치는 $1,500입니다. 수요의 누적확률은 150대일 때 51%, 160대일 때 71%, 170대일 때 86%입니다. 몇 대를 주문할까요?', 'Big George sotuvda $2 500 oladi, xaridga $1 800 to‘laydi va qoldiqni $1 500 ga sotadi. Talabning yig‘indi ehtimoli 150 tada 51%, 160 tada 71%, 170 tada 86%. Nechta buyurtma bersin?']],
    sma: ['review-sma', 1, 'y₉ = 419 · y₁₀ = 404', 411.5, '(419 + 404)/2 = 411.5',
      ['Two-week SMA', 'SMA за две недели', '2주 단순 이동평균', 'Ikki haftalik SMA'],
      ['Weeks 9 and 10 brought 419 and 404 patients. Use a two-week simple moving average to forecast week 11.', 'В недели 9 и 10 пришли 419 и 404 пациента. Найди прогноз на неделю 11 по простой средней за две недели.', '9주차와 10주차 환자는 419명, 404명입니다. 2주 단순 이동평균으로 11주차를 예측하세요.', '9- va 10-haftalarda 419 va 404 bemor kelgan. Ikki haftalik oddiy o‘rtacha orqali 11-haftani prognozlang.']],
    wma: ['review-wma', 1, '0.6 × 404 · 0.4 × 419', 410, '0.6 × 404 + 0.4 × 419 = 410',
      ['Two-week WMA', 'WMA за две недели', '2주 가중 이동평균', 'Ikki haftalik WMA'],
      ['For the same 419 and 404 patients in weeks 9 and 10, use weights 0.6 for the newest week and 0.4 for the previous one. Forecast week 11.', 'В недели 9 и 10 пришли 419 и 404 пациента. Возьми вес 0,6 для свежей недели и 0,4 для предыдущей. Найди прогноз на неделю 11.', '9주차와 10주차 환자는 419명과 404명입니다. 최신 주에 0.6, 그 전 주에 0.4를 적용해 11주차를 예측하세요.', '9- va 10-hafta bemorlari 419 va 404. Yangi haftaga 0,6, avvalgisiga 0,4 vazn bering. 11-haftani prognozlang.']],
  };

  const forecastChecks = {
    window: ['review-sma', 1, '396 · 393 · 383 · 399', 392.75, '(396 + 393 + 383 + 399)/4 = 392.75',
      ['Moving the window', 'Сдвиг окна', '이동 구간 갱신', 'Oynani siljitish'],
      ['Forecast week 9 using the last four observed weeks: 396, 393, 383, and 399 patients.', 'Найди прогноз на неделю 9 по последним четырём известным значениям: 396, 393, 383 и 399 пациентов.', '최근 4주의 실적 396명, 393명, 383명, 399명으로 9주차를 예측하세요.', 'Oxirgi to‘rt kuzatuvda 396, 393, 383 va 399 bemor bo‘lgan. 9-haftani prognozlang.']],
    weights: ['review-wma', 1, '0.5 · 0.3 · 0.3', 1.1, '0.5 + 0.3 + 0.3 = 1.1 ≠ 1',
      ['Check WMA weights', 'Проверка весов WMA', '가중치 확인', 'WMA vaznlarini tekshirish'],
      ['Before using WMA, check the weights 0.5, 0.3 and 0.3. What is their sum?', 'Перед расчётом WMA проверь веса 0,5, 0,3 и 0,3. Чему равна сумма?', 'WMA 계산 전에 가중치 0.5, 0.3, 0.3을 점검하세요. 합은 얼마인가요?', 'WMA hisobidan oldin 0,5, 0,3 va 0,3 vaznlarini tekshiring. Yig‘indi qancha?']],
    alpha: ['review-es', 1, 'α = 1 · yₜ = 404 · ŷₜ = 370', 404, '1 × 404 + 0 × 370 = 404',
      ['ES with α = 1', 'ES при α = 1', 'α = 1의 지수평활', 'α = 1 dagi ES'],
      ['The observed count is 404 and the old forecast is 370. What is the next ES forecast when α = 1?', 'Фактически 404 пациента, прежний прогноз 370. Каким будет следующий прогноз ES при α = 1?', '실제는 404명, 이전 예측은 370명입니다. α = 1이면 다음 예측은 얼마인가요?', 'Haqiqiy son 404, eski prognoz 370. α = 1 bo‘lsa keyingi ES prognozi qancha?']],
    reaction: ['review-es', 1, 'α = 0.5 · ŷ₁ = 400 · y₁ = y₂ = 500', 475, 'ŷ₂ = 0.5 × 500 + 0.5 × 400 = 450<br>ŷ₃ = 0.5 × 500 + 0.5 × 450 = 475',
      ['Two ES updates', 'Два обновления ES', '지수평활 두 번 갱신', 'ESni ikki marta yangilash'],
      ['You start with a forecast of 400. Actual demand is 500 for two weeks in a row. What is the forecast after both updates at α = 0.5?', 'Начальный прогноз 400. Две недели подряд фактический спрос равен 500. Каким будет прогноз после двух обновлений при α = 0,5?', '초기 예측은 400입니다. 2주 연속 실제 수요가 500일 때 α = 0.5로 두 번 갱신한 예측은 얼마인가요?', 'Dastlabki prognoz 400. Ikki hafta ketma-ket talab 500. α = 0,5 da ikki yangilashdan keyingi prognoz qancha?']],
  };

  function freshScene(part, values) {
    const forecast = ['fc', 'sma', 'wma'].includes(part) || Object.hasOwn(forecastChecks, part);
    if (forecast) {
      return (t) => [
        { type: 'machine', id: 'hospital', look: 'building', icon: 'cross', x: 8.4, y: -1, w: 3.4, d: 2.5, h: 1.6, label: '{fc_hosp}' },
        { type: 'week', id: 'history', x: 2, y: .2, n: 10, per: 1, label: '{fc_actual}', text: ' ' },
        { type: 'week', id: 'forecast', x: 5.3, y: 1, n: 0, ghost: true, label: '{fc_fcst}', text: '?' },
        { type: 'mover', id: 'visitor', unit: 'person', path: [[10.7, 1.5], [8.1, 1.3], [8.1, .2]], at: t },
        { type: 'sign', id: 'values', x: 6.7, y: 2.4, z: 0.55, text: values },
      ];
    }
    const medical = ['ch1', 'ch6', 'rop'].includes(part);
    const look = medical ? 'rack' : part === 'ch9' ? 'scale' : 'station';
    const unit = part === 'ch9' ? 'door' : medical ? 'kit' : 'crate';
    return (t) => [
      { type: 'machine', id: 'left', look, x: 2, y: 0, crew: 1, status: 'run' },
      { type: 'machine', id: 'right', look, x: 9, y: 0, crew: 1, status: 'run' },
      { type: 'belt', id: 'belt', path: [[3.5, 0], [7.5, 0]], w: 0.8 },
      { type: 'mover', id: 'goods', unit, path: [[3.4, 0, .35], [7.7, 0, .35]], at: t },
      { type: 'sign', id: 'values', x: 5.6, y: 0, z: 2.15, text: values },
    ];
  }

  function fresh(part, row = checks[part] || examChecks[part] || forecastChecks[part]) {
    const [source, frame, values, answer, explanation, titles, prompts, unit] = row;
    const text = langs.map((lang, i) => ({ label: titles[i], body: [prompts[i]], explain: explanation, unit: unit || (row === checks.ch8 ? '%' : undefined) }));
    return {
      kind: 'quiz', source, sourceStep: frame, dur: 5, loop: true, objs: freshScene(part, values),
      task: { answer, tol: part === 'ch9' || part === 'weights' ? .001 : .05 }, text: text[0], translations: text,
    };
  }

  function fromTask(lesson) {
    const i = lesson.steps.findIndex((step) => step.kind === 'task');
    if (i === -1) return null;
    const task = lesson.steps[i];
    const solution = lesson.steps.slice(i + 1).find((step) => step.kind === 'solution');
    if (!solution) return null;
    return {
      ...task, kind: 'quiz', floor: lesson.floor, source: lesson.id, sourceStep: i,
      text: { ...task.text, label: lesson.title, explain: solution.text.body.join('<br>') },
      translations: langs.map((lang) => {
        const translated = I18N[lang].lessons[lesson.id];
        const tx = translated?.steps[i];
        const sx = translated?.steps[lesson.steps.indexOf(solution)];
        return tx && sx ? { ...tx, label: translated.title, explain: sx.body.join('<br>') } : null;
      }),
    };
  }

  function assessment(id, part, questions, existing, titles) {
    const titleFor = (lang) => titles?.[langs.indexOf(lang)] || (part === 'exam' ? UI[lang].final : UI[lang].test);
    const summary = (lang) => ({ label: UI[lang].result, body: [] });
    const result = { kind: 'result', objs: freshScene('ch5', ''), text: summary('en') };
    const def = { part, order: 999, quiz: true, title: titleFor('en'), floor: [-.5, -2.5, 13, 6], steps: [...questions, result] };
    if (existing) Object.assign(existing, def);
    else PL.lesson(id, def);
    langs.slice(1).forEach((lang, i) => {
      I18N[lang].lessons[id] = {
        title: titleFor(lang),
        steps: [...questions.map((st) => st.translations?.[i + 1] || null), summary(lang)],
      };
    });
  }

  for (const part of Object.keys(checks)) {
    const existing = [...lessons.values()].find((lesson) => lesson.part === part && lesson.quiz);
    if (existing && part !== 'fc') continue;
    const basics = [...lessons.values()].filter((lesson) => lesson.part === part && !lesson.quiz);
    const bySubject = new Map(basics.map((lesson) => [lesson.id, lesson]));
    basics.filter((l) => l.reviewOf).forEach((l) => {
      bySubject.delete(l.id);
      bySubject.set(l.reviewOf, l);
    });
    const questions = part === 'fc'
      ? ['review-sma', 'review-wma', 'review-es'].map((id) => fromTask(lessons.get(id)))
      : [...bySubject.values()].map(fromTask).filter(Boolean);
    const extra = part === 'fc' ? ['sma', 'wma', ...Object.keys(forecastChecks)].map((part) => fresh(part)) : [];
    assessment(existing?.id || 'c' + part.slice(2) + '-quiz', part, [fresh(part), ...extra, ...questions], existing);
  }
  const final = [...Object.keys(checks).map((part) => fresh(part)), ...Object.keys(examChecks).map((part) => fresh(part))];
  assessment('final-quiz', 'exam', final, null, window.BPM_FINAL.general);

  const finalByChapter = window.BPM_FINAL_CASES;
  const finalGroups = Object.keys(window.BPM_FINAL.chapters).map((chapter) => {
    const extra = chapter === 'ch6' ? [fresh('rop')] : chapter === 'ch7' ? [fresh('news')] : [];
    return [fresh(chapter), ...extra, ...finalByChapter[chapter].map((row) => fresh(chapter, row))];
  });
  const finalQuestions = finalGroups[0].flatMap((_, index) => finalGroups.map((group) => group[index]));
  assessment('anupindi-final', 'final', finalQuestions, null, window.BPM_FINAL.mock);

  const methodCases = [
    ['eoq', 'ch6', ['ROP', 'EOQ', 'Newsvendor'], 1,
      ['Kits are bought year-round. Each purchase order costs money, and keeping kits on the shelf also costs money. Which method finds the size of one regular order?',
       'Наборы закупают круглый год. Платят и за оформление каждого заказа, и за хранение на полке. Как найти размер одной регулярной партии?',
       '키트를 연중 구매합니다. 주문할 때마다 비용이 들고 재고를 보유해도 비용이 듭니다. 정기 주문 한 번의 수량을 구하는 방법은?',
       'To‘plamlar yil bo‘yi xarid qilinadi. Har buyurtma va tokchada saqlash xarajatli. Doimiy xariddagi bitta partiya miqdorini qaysi usul topadi?']],
    ['rop', 'rop', ['ROP', 'EOQ', 'Newsvendor'], 0,
      ['A warehouse already knows how many kits to buy per order. The truck needs one week to arrive. The buyer needs the stock threshold for sending the next order. Which method fits?',
       'Склад уже знает, сколько наборов брать за раз. Машина едет неделю. Закупщику нужен порог запаса, при котором отправляют следующий заказ. Какой метод подходит?',
       '창고는 1회 주문량을 이미 압니다. 배송에 일주일이 걸립니다. 다음 주문을 넣을 재고 기준을 구하는 방법은?',
       'Ombor bir safar qancha xarid qilishni biladi. Yetkazish bir hafta. Keyingi buyurtma uchun zaxira chegarasini qaysi usul topadi?']],
    ['sma', 'fc', ['ES', 'WMA', 'SMA'], 2,
      ['The clinic will forecast next week with the last four counts, all given equal importance. Which method fits?',
       'Больница прогнозирует следующую неделю по четырём последним наблюдениям. Каждое одинаково важно. Какой метод подходит?',
       '병원은 최근 4회의 관측값을 모두 똑같이 반영하여 다음 주를 예측합니다. 어떤 방법일까요?',
       'Kelasi hafta uchun shifoxona oxirgi to‘rtta kuzatuvga teng ahamiyat beradi. Qaysi usul mos?']],
    ['lean', 'ch10', ['EOQ', 'ROP', 'Kanban'], 2,
      ['When assembly takes one container, its card authorizes the previous station to make one replacement container. Which method is this?',
       'Когда сборка забирает контейнер, его карточка разрешает предыдущему участку восполнить один контейнер. Как называется этот способ?',
       '조립에서 용기를 가져가면 카드가 앞 공정에 용기 하나를 보충하라고 알립니다. 이 방식은 무엇일까요?',
       'Yig‘ish idishni olganda uning kartasi oldingi bosqichga bitta idishni to‘ldirishga ruxsat beradi. Bu qaysi usul?']],
    ['es', 'fc', ['ES', 'WMA', 'SMA'], 0,
      ['The clinic uses only last week’s forecast and actual count to predict the next week. Which method fits?',
       'Чтобы обновить прогноз, больница берёт два числа за последний период: прежний прогноз и фактическое число пациентов. Какой метод подходит?',
       '병원은 직전 기간의 예측과 실측 두 수치로 새 예측을 만듭니다. 어떤 방법일까요?',
       'Shifoxona yangi prognoz uchun oxirgi davrning eski prognozi va haqiqiy sonidan foydalanadi. Qaysi usul mos?']],
    ['news', 'ch6', ['EOQ', 'Newsvendor', 'ROP'], 1,
      ['A store can make one order before the holiday. Unsold TVs will be cleared for less than they cost. Which method helps decide the order quantity under uncertain demand?',
       'Магазин может сделать один заказ к празднику. Остатки телевизоров продадут дешевле закупочной цены. Как определить размер заказа при неизвестном спросе?',
       '가게는 명절 전에 한 번만 주문할 수 있습니다. 남은 TV는 매입가보다 싸게 팔아요. 불확실한 수요에서 주문량을 구하는 방법은?',
       'Do‘kon bayramdan oldin bir marta buyurtma beradi. Qolgan televizor xarid narxidan arzonga sotiladi. Talab noma’lum bo‘lsa, qaysi usul miqdorni topadi?']],
    ['wma', 'fc', ['SMA', 'WMA', 'ES'], 1,
      ['The clinic uses three actual observations and gives the newest counts weights of 0.5, 0.3 and 0.2 in that order. Which method is it?',
       'Больница берёт три фактических наблюдения. От самого свежего к более старым веса равны 0,5, 0,3 и 0,2. Какой это метод?',
       '최근 세 실측값에 최신 순으로 0.5, 0.3, 0.2를 곱합니다. 어떤 방법일까요?',
       'Uch haqiqiy kuzatuvga eng yangidan 0,5, 0,3 va 0,2 vazn beriladi. Bu qaysi usul?']],
  ];
  const methodTitles = ['Choose the method', 'Выбери метод', '방법 고르기', 'Usulni tanlang'];
  const methodChecks = methodCases.map(([key, scene, choices, answer, prompts], index) => {
    const translations = langs.map((lang, i) => ({
      label: methodTitles[i] + ' · ' + (index + 1), body: [prompts[i]], choices,
      explain: window.BPM_PLAIN[key][1][i] + `<p><a href="#/review-${key}/1">${UI[lang].worked}</a></p>`,
    }));
    return { kind: 'quiz', task: { choices, answer }, objs: freshScene(scene, '?'), dur: 5, loop: true, text: translations[0], translations };
  });
  assessment('choose-method', 'exam', methodChecks, null, methodTitles);

  // The forecasting module is confined to SMA, WMA, ES and their parameter choices.
  const naive = PL.lessons.findIndex((lesson) => lesson.id === 'fc-naive');
  if (naive >= 0) PL.lessons.splice(naive, 1);
})();
