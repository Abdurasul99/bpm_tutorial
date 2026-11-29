/* Book appendices connected to the production scenes already used in the chapter lessons. */
(function () {
  'use strict';
  const { PL, PL_I18N: I18N } = window;
  const langs = ['en', 'ru', 'ko', 'uz'];

  const topics = [
    {
      id: 'appendix-mbpf', part: 'ch10', pages: ['Anupindi · Appendix I', '303–305'], order: 980,
      base: 'c5-bottleneck', frame: 2, followup: 3, number: 20, formula: '80 − 60 = 20/h',
      copy: {
        en: ['Appendix I · MBPF checklist', 'Name the flow unit and draw the boundary around the activities and buffers. Measure flow time, throughput and inventory. Compare actual throughput with effective capacity and theoretical capacity.', 'A growing pile before one station identifies where to check capacity. For long flow time, find critical activities and wait time. For stock, distinguish batches from variability. For quality, separate stability from capability. For a network, check the pulls and replenishment between stages.', 'NewLife receives 80 claims per hour. The mailroom processes 60 per hour. How many claims are added to its queue per hour?', 'The queue grows by 20 per hour. Improve the limiting mailroom first, then measure again because the bottleneck can shift.'],
        ru: ['Приложение I · Чек-лист MBPF', 'Определи единицу потока и границу операций и буферов. Измерь время потока, темп и запас. Сравни фактический выпуск с эффективной и теоретической мощностью.', 'Растущая очередь перед участком показывает, где измерять мощность. Для долгого потока ищи критические операции и ожидание. Для запасов различай партии и изменчивость. Для качества различай стабильность и воспроизводимость. Для сети проверь вытягивание и пополнение между шагами.', 'NewLife получает 80 заявлений в час, почта обрабатывает 60. На сколько заявлений в час растёт очередь?', 'Очередь растёт на 20 в час. Сначала улучши ограничивающую почту и измерь мощность снова: узкое место может перейти дальше.'],
        ko: ['부록 I · MBPF 점검표', '흐름 단위를 정하고 활동과 버퍼의 경계를 설정합니다. 흐름시간, 처리량, 재고를 측정합니다. 실제 처리량을 유효 및 이론 처리능력과 비교합니다.', '한 작업장 앞에 쌓이는 재공품을 보고 용량을 확인합니다. 흐름시간이 길면 주공정과 대기를 살피고, 재고는 로트와 변동성을 구분합니다. 품질은 안정성과 공정능력을 구분하고, 네트워크는 공정 간 신호와 보충을 봅니다.', 'NewLife에 시간당 80건이 오고 우편실에서 60건을 처리합니다. 대기 건수는 시간당 몇 건 늘어날까요?', '시간당 20건이 쌓입니다. 병목인 우편실을 개선한 뒤 병목이 옮겨갈 수 있으므로 다시 측정합니다.'],
        uz: ['I-ilova · MBPF tekshiruv ro‘yxati', 'Oqim birligini belgilang, faoliyat va buferlarning chegarasini tanlang. Oqim vaqti, chiqish sur’ati va zaxirani o‘lchang. Haqiqiy chiqishni samarali va nazariy quvvatga solishtiring.', 'Bir stansiya oldida zaxira o‘ssa, quvvatni shu yerda tekshiring. Uzoq oqimda kritik ish va kutishni toping. Zaxirada partiya bilan o‘zgaruvchanlikni ajrating. Sifat uchun barqarorlik va qobiliyatni ajrating. Tarmoqda tortish va to‘ldirishni tekshiring.', 'NewLifega soatiga 80 ariza keladi, pochta 60 tasini ishlaydi. Navbat soatiga nechtaga o‘sadi?', 'Navbat soatiga 20 taga o‘sadi. Avval pochta tor joyini yaxshilang, keyin quvvatni qayta o‘lchang, chunki tor joy ko‘chishi mumkin.'],
      },
    },
    {
      id: 'appendix-probability', part: 'ch7', pages: ['Anupindi · Appendix II', '306–310'], order: 980,
      base: 'c7-news', frame: 4, followup: 5, number: 29, formula: 'P(R > 160) = 1 − F(160) = 1 − 0.71 = 29%',
      copy: {
        en: ['Appendix II · Probability', 'Demand is a random variable R. F(q) is the probability that demand is no greater than q. In the TV example, each possible group of customers has a probability, and the cumulative value includes all groups up to q.', 'Expected demand is the probability-weighted sum of the possible demands. Standard deviation measures variation around that mean. For a normal random variable the standardized value is z = (q − μ)/σ. Independent demands have additive variances.', 'The book’s Big George distribution gives F(160) = 0.71. If 160 TVs are available, what is the probability of demand exceeding stock? Enter a percentage.', 'The cumulative probability is 71% through 160 inclusive. The remaining 29% is the chance that demand is strictly greater than 160.'],
        ru: ['Приложение II · Вероятность', 'Спрос R — случайная величина. F(q) — вероятность, что спрос не превышает q. В примере с телевизорами у каждого возможного числа покупателей есть вероятность. Накопленное значение включает все варианты до q включительно.', 'Ожидаемый спрос — сумма возможных значений спроса с весами-вероятностями. Стандартное отклонение измеряет разброс вокруг среднего. Для нормальной величины z = (q − μ)/σ. Дисперсии независимых величин складываются.', 'В таблице Big George F(160) = 0,71. Если в наличии 160 телевизоров, какова вероятность, что спрос превысит этот запас? Введи процент.', 'До 160 включительно накоплено 71%. Оставшиеся 29% — вероятность спроса строго выше 160.'],
        ko: ['부록 II · 확률', '수요 R은 확률변수입니다. F(q)는 수요가 q 이하일 확률입니다. TV 사례의 가능한 수요마다 확률이 있고 누적값은 q 이하의 모든 경우를 포함합니다.', '기대수요는 가능한 수요의 확률 가중합입니다. 표준편차는 평균 주변의 변동을 나타냅니다. 정규분포에서 z = (q − μ)/σ입니다. 독립 수요의 분산은 합산됩니다.', 'Big George 표에서 F(160) = 0.71입니다. 160대가 있을 때 수요가 재고보다 클 확률은 몇 퍼센트인가요?', '160 이하의 확률은 71%입니다. 남은 29%는 수요가 160보다 클 확률입니다.'],
        uz: ['II-ilova · Ehtimollik', 'Talab R — tasodifiy miqdor. F(q) — talab q dan oshmasligi ehtimoli. Televizor misolida har mumkin bo‘lgan xaridorlar sonining ehtimoli bor, yig‘indi qiymat q gacha bo‘lgan barcha holatlarni qo‘shadi.', 'Kutiladigan talab — mumkin bo‘lgan talablarning ehtimolga vaznlangan yig‘indisi. Standart og‘ish o‘rtacha atrofidagi tarqalishni bildiradi. Normal miqdor uchun z = (q − μ)/σ. Mustaqil talablar dispersiyasi qo‘shiladi.', 'Big George jadvalida F(160) = 0,71. Omborda 160 ta televizor bo‘lsa, talab zaxiradan oshishi ehtimolini foizda toping.', '160 gacha, shu jumladan 160 da, yig‘indi ehtimol 71%. Qolgan 29% — talab 160 dan qat’iy katta bo‘lishi ehtimoli.'],
      },
    },
  ];

  for (const entry of topics) {
    const original = PL.lessons.find((l) => l.id === entry.base);
    const first = original.steps[entry.frame];
    const last = original.steps[entry.followup];
    const { id, part, pages, order } = entry;
    const text = (lang) => {
      const [title, setup, explanation, question, result] = entry.copy[lang];
      const kind = I18N[lang].kinds;
      return {
        title,
        steps: [
          { label: title, body: [setup, explanation] },
          { label: kind.task, body: [question] },
          { label: kind.solution, body: [`<span class="f">${entry.formula}</span>`, result] },
        ],
      };
    };
    const en = text('en');
    const promptScene = () => [
      { type: 'machine', id: 'station', look: 'station', x: 5, y: 0, crew: 1, status: 'run' },
      { type: 'pile', id: 'input', unit: 'box', x: 1, y: 0, n: 8, max: 8 },
      { type: 'sign', id: 'info', x: 5, y: -0.7, z: 2.75, text: part === 'ch7' ? 'F(160) = 0.71' : '80/h · 60/h' },
      { type: 'flow', id: 'input-flow', unit: 'doc', path: [[0, 0], [4, 0]], gap: .8 },
    ];
    PL.lesson(id, {
      part, order, pages, title: en.title, photo: part === 'ch7' ? 'warehouse' : 'production', floor: original.floor,
      steps: [
        { kind: 'concept', objs: first.objs, dur: first.dur, text: en.steps[0] },
        { kind: 'task', task: { answer: entry.number, tol: .01 }, objs: promptScene, text: en.steps[1] },
        { kind: 'solution', objs: last.objs, dur: last.dur, text: en.steps[2] },
      ],
    });
    langs.slice(1).forEach((lang) => { I18N[lang].lessons[id] = text(lang); });
  }
})();
