/* Values and worked calculations use the editions supplied with the course. */
window.BPM_FORMULAS = {
  eoq: {
    source: 'Anupindi · Examples 6.2, 6.4–6.5 · pp. 128–135',
    aliases: { 'c6-eoq': [1, 2] },
    symbols: [
      ['Q', '6,000', 'Kits in one delivery under the old policy', 'Наборов в одной поставке по старому правилу', '기존 정책의 1회 입고량', 'Eski siyosatda bir yetkazishdagi to‘plamlar'],
      ['R', '31,200 / yr', 'Kits used per year: 600 × 52', 'Расход наборов за год: 600 × 52', '연간 사용량: 600 × 52', 'Yillik sarf: 600 × 52'],
      ['S', '$130', 'Fixed cost of placing and receiving one order', 'Фиксированные расходы на оформление и приём одного заказа', '주문 및 입고 1건의 고정비', 'Bir buyurtmani berish va qabul qilishning doimiy xarajati'],
      ['H', '$0.90', 'Cost of holding one kit for one year', 'Хранение одного набора в течение года', '키트 1개의 연간 보유비', 'Bitta to‘plamni bir yil saqlash xarajati'],
      ['C', '$3', 'Purchase price of one kit', 'Закупочная цена одного набора', '키트 1개의 매입가', 'Bitta to‘plamning xarid narxi'],
      ['TC(Q)', '$96,976 / yr', 'Annual total cost at the old order size', 'Годовая сумма затрат при старом размере заказа', '기존 주문량의 연간 총비용', 'Eski buyurtma hajmidagi yillik jami xarajat'],
      ['Q*', '≈ 3,002', 'Order size that gives the lowest annual cost', 'Размер одной партии с минимальными годовыми затратами', '연간 비용을 최소화하는 1회 주문량', 'Yillik xarajatni eng kichik qiladigan bir martalik miqdor'],
    ],
    work: [
      ['R = 600 × 52 = 31,200', 'Convert weekly usage to annual usage.', 'Переведи недельный расход в годовой, чтобы R и H были за один период.', '주간 사용량을 연간 사용량으로 바꿉니다.', 'Haftalik sarfni yillik sarfga aylantiring.'],
      ['H = (0.05 + 0.25) × $3 = $0.90', 'Apply storage and capital rates to the unit price.', 'Сложи 5% расходов на хранение и 25% стоимости капитала. Возьми 30% от закупочной цены набора.', '보관율과 자본비용률을 더해 단가에 곱합니다.', 'Saqlash va kapital stavkalarini qo‘shib birlik narxiga ko‘paytiring.'],
      ['Q/2 = 3,000 · R/Q = 5.2', 'Find average shelf stock and orders per year at Q = 6,000.', 'При партии 6 000 полка опустошается от 6 000 до нуля. В среднем на ней 3 000 наборов. За год расходуется объём 5,2 партии.', 'Q = 6,000일 때 평균 재고와 연간 주문 횟수를 구합니다.', 'Q = 6 000 da o‘rtacha zaxira va yillik buyurtmalar sonini toping.'],
      ['SR/Q + HQ/2 + CR = $676 + $2,700 + $93,600 = $96,976', 'Add yearly ordering, holding and purchasing costs.', 'Сложи три годовые суммы. Первая — оформление заказов, вторая — хранение, третья — закупка всех наборов.', '연간 주문비, 보유비, 매입비를 더합니다.', 'Yillik buyurtma, saqlash va xarid xarajatlarini qo‘shing.'],
      ['Q* = √(2 × 130 × 31,200 ÷ 0.90) ≈ 3,002', 'Calculate the lowest-cost batch. The warehouse orders about 3,002 at a time.', 'Посчитай выражение под корнем, затем извлеки квадратный корень. Заявка поставщику теперь примерно на 3 002 набора за раз.', '제곱근을 구하면 비용이 가장 낮은 1회 주문량은 약 3,002개입니다.', 'Kvadrat ildizni oling. Eng arzon partiya taxminan 3 002 ta.'],
    ],
    photo: 'eoq',
  },
  rop: {
    source: 'Anupindi · Examples 6.8–6.9 · pp. 138–140',
    aliases: { 'c6-rop': [2, 3] },
    symbols: [
      ['L', '1 or 6 wk', 'Time from order to delivery', 'Срок от отправки заказа до получения груза', '발주부터 입고까지의 기간', 'Buyurtmadan yetkazishgacha vaqt'],
      ['R', '600 / wk', 'Kits issued from stock each week', 'Сколько наборов уходит со склада за неделю', '주간 출고량', 'Bir haftada ombordan chiqadigan to‘plamlar'],
      ['ROP', '600 or 3,600', 'Inventory position that triggers a new order', 'Порог позиции запаса для нового заказа', '새 발주를 시작하는 재고 포지션', 'Yangi buyurtmani boshlatadigan zaxira pozitsiyasi'],
      ['IP', '598 + 3,002', 'On-hand stock plus open orders when there are no backorders', 'На полке плюс уже заказанное при отсутствии невыполненных заказов покупателей', '이월 주문이 없을 때 보유량과 발주 잔량의 합', 'Bajarilmagan mijoz buyurtmasi bo‘lmasa tokchadagi va yo‘ldagi zaxira yig‘indisi'],
    ],
    work: [
      ['1 wk × 600/wk = 600', 'Cover the units used during one week of travel.', 'За одну неделю ожидания уйдут 600 наборов. При таком остатке отправь заказ.', '1주 조달 중 사용할 600개를 확보합니다.', 'Bir hafta yetkazish davomida 600 ta sarfni qoplang.'],
      ['6 wk × 600/wk = 3,600', 'Recalculate for a six-week lead time.', 'При шести неделях тот же склад должен покрыть 3 600 наборов.', '조달기간이 6주라면 3,600개입니다.', 'Olti haftada 3 600 ta talabni qoplang.'],
      ['IP = 598 + 3,002 = 3,600', 'The truck still on the road counts in inventory position.', 'На полке всего 598, но груз из прошлого заказа уже едет. Учитываем его и отправляем следующий заказ.', '이미 이동 중인 3,002개를 재고 포지션에 포함합니다.', 'Yo‘ldagi 3 002 ta ham zaxira pozitsiyasiga kiradi.'],
    ],
    photo: 'rop',
  },
  news: {
    source: 'Anupindi · Examples 7.5–7.6, Table 7.3 · pp. 164–168',
    aliases: { 'c7-news': [4, 5] },
    symbols: [
      ['p', '$2,500', 'Selling price per TV', 'Цена продажи одного телевизора', 'TV 1대 판매가', 'Bitta televizor sotuv narxi'],
      ['c', '$1,800', 'Purchase cost per TV', 'Закупочная цена телевизора', 'TV 1대 매입가', 'Bitta televizor xarid narxi'],
      ['v', '$1,700', 'Amount recovered for an unsold TV', 'Сумма, которую вернут за непроданный телевизор', '미판매 TV 1대 회수 금액', 'Sotilmagan televizordan qaytadigan summa'],
      ['MB', '$700', 'Benefit from selling one extra unit', 'Дополнительная прибыль, если лишний телевизор продастся', '추가 1대가 팔렸을 때의 한계편익', 'Qo‘shimcha televizor sotilsa olinadigan foyda'],
      ['MC', '$100', 'Loss on one extra unit that remains', 'Убыток, если лишний телевизор останется', '추가 1대가 남았을 때의 한계손실', 'Qo‘shimcha televizor qolsa zarar'],
      ['SL*', '87.5%', 'Target cumulative probability implied by the costs', 'Целевая вероятность покрыть весь спрос, полученная из затрат', '비용으로 정한 수요 충족 목표 확률', 'Xarajatdan kelib chiqqan talabni qoplash ehtimoli'],
      ['F(q)', 'P(R ≤ q)', 'Probability that demand R is at most q', 'Вероятность, что спрос R не превышает q', '수요 R이 q 이하일 확률', 'Talab R q dan oshmaslik ehtimoli'],
      ['Q*', '180', 'Smallest order that reaches the target probability', 'Самый маленький заказ, который достигает целевой вероятности', '목표 확률을 처음 충족하는 주문량', 'Maqsadli ehtimolga yetadigan eng kichik buyurtma'],
    ],
    work: [
      ['MB = 2,500 − 1,800 = $700', 'Find what one additional sale earns.', 'От цены продажи отними то, что магазин заплатил поставщику.', '판매가에서 매입가를 뺍니다.', 'Sotuv narxidan xarid narxini ayiring.'],
      ['MC = 1,800 − 1,700 = $100', 'Find the loss when the extra TV must be cleared.', 'Из закупочной цены вычти сумму, которую магазин вернёт при распродаже остатка.', '매입가에서 미판매 회수 금액을 뺍니다.', 'Xarid narxidan qoldiq qiymatini ayiring.'],
      ['SL* = 700 ÷ (700 + 100) = 0.875', 'Calculate the critical ratio.', 'Раздели прибыль от продажи на сумму двух величин. 0,875 переводится в 87,5%.', '한계편익을 한계편익과 한계손실의 합으로 나눕니다.', 'Foydani foyda bilan zarar yig‘indisiga bo‘ling.'],
      ['F(170) = 86% < 87.5% ≤ F(180) = 94%', 'Read the first qualifying row in the book’s demand table. Order 180 TVs.', 'В таблице у 170 телевизоров только 86%. У 180 уже 94%. Закажи 180: это первая строка, достигшая цели.', '교재에서 목표를 처음 넘는 행을 고릅니다. 180대를 주문합니다.', 'Kitobda maqsadga yetgan birinchi qatorni tanlang: 180 ta.'],
    ],
    photo: 'sales',
  },
  lean: {
    source: 'Anupindi · §10.4.2 · pp. 281–284 · Kanban sizing exercise',
    aliases: { 'c10-pull': [2, 3] },
    symbols: [
      ['d', '60 / h', 'Parts used by the downstream station per hour', 'Расход деталей на следующем участке за час', '후공정이 시간당 사용하는 수량', 'Keyingi bosqichning soatlik sarfi'],
      ['L', '2 h', 'Time to replenish the consumed container', 'Время от возврата карточки до пополнения', '카드 회수부터 보충까지 걸리는 시간', 'Karta qaytgandan to‘ldirishgacha vaqt'],
      ['C', '20', 'Parts in each container for one card', 'Деталей в контейнере на одну карточку', '카드 한 장당 용기의 수량', 'Bir kartaga to‘g‘ri keladigan idishdagi detallar'],
      ['N', '6', 'Number of whole cards circulating in the loop', 'Число целых карточек в контуре', '순환하는 칸반 카드 수', 'Konturdagi butun kartalar soni'],
    ],
    work: [
      ['d × L = 60 × 2 = 120', 'Find the demand while the container is being refilled.', 'Пока участок ждёт два часа, он успеет использовать 120 деталей.', '보충 기간에 사용할 120개를 계산합니다.', 'To‘ldirish kutilayotganda 120 detal ishlatiladi.'],
      ['N = 120 ÷ 20 = 6', 'Convert the stock requirement to containers. One card authorizes one container.', 'Раздели детали на вместимость контейнера. Одна карточка разрешает восполнить один контейнер.', '용기당 수량으로 나눕니다. 카드 한 장은 한 용기를 승인합니다.', 'Idish sig‘imiga bo‘ling. Bir karta bitta idishga ruxsat beradi.'],
      ['N × C = 6 × 20 = 120', 'Check the maximum buffer supported by the cards as described in the book.', 'Проверь связь из книги: шесть карточек разрешают до 120 деталей в буфере.', '교재의 관계로 확인합니다. 카드 6장은 최대 120개를 허용합니다.', 'Kitobdagi bog‘lanish bilan tekshiring: olti karta 120 donagacha ruxsat beradi.'],
    ],
    photo: 'kanban',
  },
  sma: {
    source: 'Cachon & Terwiesch · §13.3, Table 13.8 · pp. 270–271',
    aliases: { 'fc-sma': [1, 2] },
    symbols: [
      ['t', '10', 'Latest completed week', 'Последняя неделя с известным фактом', '실적이 있는 마지막 주', 'Natijasi ma’lum oxirgi hafta'],
      ['yₜ', '404', 'Recorded count in week t', 'Фактическое число пациентов на неделе t', 't주의 실제 환자 수', 't-haftadagi haqiqiy bemorlar'],
      ['T', '4', 'Number of weeks inside the moving window', 'Число недель, которые берём для среднего', '이동 구간의 주 수', 'O‘rtacha olinadigan haftalar soni'],
      ['y(t−T+1)', '383', 'Oldest observation still in the window: week 7', 'Самый старый факт в окне: неделя 7', '구간 안 가장 오래된 7주차 실적', 'Oynadagi eng eski kuzatuv: 7-hafta'],
      ['ŷₜ₊₁', '401.25', 'Forecast for week 11. The hat marks a forecast.', 'Прогноз на неделю 11. Крышечка над y обозначает прогноз.', '11주차 예측. 모자는 예측을 뜻합니다.', '11-hafta prognozi. y ustidagi belgi prognozni bildiradi.'],
    ],
    work: [
      ['10 − 4 + 1 = 7', 'Start at week 7 and end at week 10.', 'Чтобы взять ровно четыре недели, включи недели 7, 8, 9 и 10.', '7주차부터 10주차까지 포함합니다.', '7–10-haftalarni oling.'],
      ['383 + 399 + 419 + 404 = 1,605', 'Sum the four observed patient counts.', 'Сложи только четыре фактических числа. Неделя 11 ещё неизвестна.', '실제 환자 수 네 값을 더합니다.', 'To‘rt haqiqiy kuzatuvni qo‘shing.'],
      ['ŷ₁₁ = 1,605 ÷ 4 = 401.25', 'Divide by four. For planning, expect about 401 visits next week.', 'Раздели на четыре. Для планирования приёма ожидаем около 401 обращения на следующей неделе.', '4로 나누면 다음 주 예상 방문은 약 401건입니다.', 'To‘rtga bo‘ling. Kelasi hafta taxminan 401 tashrif kutiladi.'],
    ],
    photo: 'sma',
  },
  wma: {
    source: 'Cachon & Terwiesch · §13.3, Table 13.8 · practice weights',
    aliases: { 'fc-wma': [1, 3] },
    symbols: [
      ['yₜ, yₜ₋₁, …', '404, 419, 399, 383', 'Observed counts, newest first', 'Фактические числа от самой свежей недели к самой старой', '최신 주부터 나열한 실제 환자 수', 'Eng yangidan boshlangan haqiqiy sonlar'],
      ['w₁, w₂, …', '0.4, 0.3, 0.2, 0.1', 'Shares assigned to the observations. w₁ applies to the newest.', 'Веса наблюдений. w₁ умножаем на факт самой свежей недели.', '관측값별 비중. w₁은 최신 주에 적용합니다.', 'Kuzatuvlar ulushi. w₁ eng yangi haftaga tegishli.'],
      ['i, Σwᵢ', '1', 'i identifies each weight. Σ means add every weight.', 'i — номер веса. Σ означает сумму всех весов.', 'i는 가중치 번호, Σ는 모든 가중치의 합입니다.', 'i vazn tartibi, Σ esa vaznlar yig‘indisi.'],
      ['ŷₜ₊₁', '405.4', 'Forecast for the next week', 'Прогноз числа пациентов на следующую неделю', '다음 주 예측', 'Keyingi hafta prognozi'],
    ],
    work: [
      ['0.4 + 0.3 + 0.2 + 0.1 = 1', 'Check the weights before multiplying.', 'Сначала проверь сумму весов. Здесь она ровно 1.', '곱하기 전 가중치 합을 확인합니다.', 'Ko‘paytirishdan oldin vaznlar yig‘indisini tekshiring.'],
      ['0.4 × 404 = 161.6 · 0.3 × 419 = 125.7', 'Pair the two largest weights with the latest weeks in order.', 'Вес 0,4 получает неделя 10, а 0,3 — неделя 9.', '최신 두 주와 가장 큰 두 가중치를 순서대로 연결합니다.', 'Eng katta ikki vaznni eng yangi ikki haftaga tartib bilan bering.'],
      ['0.2 × 399 = 79.8 · 0.1 × 383 = 38.3', 'Calculate the two older contributions.', 'Так же посчитай вклад недель 8 и 7.', '이전 두 주의 기여분을 구합니다.', 'Eski ikki haftaning hissasini hisoblang.'],
      ['161.6 + 125.7 + 79.8 + 38.3 = 405.4', 'Add the contributions to plan for about 405 visits.', 'Сложи вклады. Делить на четыре ещё раз не нужно, потому что веса уже дают единицу.', '기여분을 더하면 약 405건입니다. 다시 4로 나누지 않습니다.', 'Hissalarni qo‘shing. Vaznlar yig‘indisi bir bo‘lgani uchun yana to‘rtga bo‘lmang.'],
    ],
    photo: 'wma',
  },
  es: {
    source: 'Cachon & Terwiesch · §13.3 · pp. 271–272',
    aliases: { 'fc-es': [1, 2] },
    symbols: [
      ['yₜ', '404', 'Actual count in the latest week', 'Фактическое число пациентов на последней неделе', '최신 주 실제 인원', 'Oxirgi haftaning haqiqiy soni'],
      ['ŷₜ', '370', 'Forecast made earlier for that same week', 'Прогноз, который был сделан заранее на эту же неделю', '같은 주에 대해 이전에 만든 예측', 'Aynan shu hafta uchun avvalgi prognoz'],
      ['α', '0.10', 'Share of the latest actual in the next forecast', 'Доля последнего факта в новом прогнозе', '최신 실측값에 주는 비중', 'Yangi prognozda oxirgi fakt ulushi'],
      ['1 − α', '0.90', 'Share kept from the old forecast', 'Доля, которую сохраняем из старого прогноза', '이전 예측을 유지하는 비중', 'Eski prognozdan olinadigan ulush'],
      ['ŷₜ₊₁', '373.4', 'Updated forecast for next week', 'Обновлённый прогноз на следующую неделю', '다음 주 갱신 예측', 'Keyingi hafta yangilangan prognozi'],
    ],
    work: [
      ['0.10 × 404 = 40.4', 'Take 10% of week 10 actual demand.', 'Возьми 10% от факта недели 10.', '10주차 실적의 10%를 구합니다.', '10-hafta haqiqiy sonining 10% ini oling.'],
      ['(1 − 0.10) × 370 = 333', 'Keep 90% of the forecast previously made for week 10.', 'Возьми 90% от старого прогноза на неделю 10.', '10주차 이전 예측의 90%를 유지합니다.', '10-hafta uchun eski prognozning 90% ini oling.'],
      ['ŷ₁₁ = 40.4 + 333 = 373.4', 'Add the contributions. The forecast rose only 3.4 because α is small.', 'Сложи две части. Прогноз вырос с 370 до 373,4: при α = 0,1 он продвинулся на десятую часть разницы между фактом и старым прогнозом.', '두 값을 더합니다. α가 작아서 3.4명만 증가합니다.', 'Ikki hissani qo‘shing. α kichik, prognoz atigi 3,4 ga oshadi.'],
    ],
    photo: 'es',
  },
  'news-normal': {
    source: 'Anupindi · Example 7.7 · pp. 168–169',
    aliases: { 'c7-news-normal': [0, 1, 2] },
    symbols: [
      ['MB / MC', '$700 / $100', 'Gain if the last TV sells and loss if it remains', 'Выгода от продажи последнего телевизора и убыток, если он останется', '마지막 TV 판매 시 이익 / 남을 때 손실', 'Oxirgi televizor sotilsa foyda, qolsa zarar'],
      ['SL*', '0.875', 'Critical ratio based on the cost of too much or too little stock', 'Критическая доля из потерь при недостатке и остатке', '과잉 및 부족 비용으로 정하는 임계비율', 'Ortiqcha va yetishmovchilikdan kelgan kritik nisbat'],
      ['μ / σ', '151.6 / 22.44', 'Mean demand / standard deviation in TVs', 'Средний спрос / стандартное отклонение спроса в телевизорах', '평균 수요 / 수요 표준편차', 'O‘rtacha talab / talab standart og‘ishi'],
      ['Φ⁻¹, z', '≈ 1.15', 'Read standard deviations from the standard normal table at probability 0.875.', 'Φ⁻¹ — поиск z по вероятности. z ≈ 1,15 означает 1,15 стандартного отклонения выше среднего.', 'Φ⁻¹로 확률 0.875에 맞는 표준편차 배수 z를 구합니다.', 'Φ⁻¹ orqali 0,875 ehtimoliga mos standart og‘ish soni z topiladi.'],
      ['Q*', '≈ 177.4', 'Continuous estimate of the best order size', 'Непрерывная оценка оптимального заказа', '최적 주문량의 연속 근삿값', 'Eng yaxshi buyurtmaning uzluksiz taxmini'],
    ],
    work: [
      ['700 ÷ 800 = 0.875 → z ≈ 1.15', 'Find the critical ratio and read its normal quantile.', 'Из критической доли 0,875 получи z по таблице нормального распределения.', '임계비율을 구하고 정규분포의 분위수를 읽습니다.', 'Kritik nisbatni topib, normal jadvaldan kvantilni o‘qing.'],
      ['zσ = 1.15 × 22.44 = 25.806', 'Convert standard deviations back into TVs.', 'Переведи z в телевизоры. Получается примерно 25,8 сверх среднего.', '표준편차 배수를 TV 대수로 바꿉니다.', 'Standart og‘ish sonini televizor miqdoriga aylantiring.'],
      ['Q* ≈ 151.6 + 25.806 ≈ 177.4', 'Add the cushion to mean demand. The original discrete table gives 180.', 'Прибавь добавку к среднему. Это оценка по нормальной модели. По исходной дискретной таблице получается 180.', '평균에 추가분을 더합니다. 원래 이산 표의 결과는 180대입니다.', 'Qo‘shimchani o‘rtachaga qo‘shing. Asl diskret jadval 180 tani beradi.'],
    ],
    photo: 'sales',
  },
  'safety-stock': {
    source: 'Anupindi · Example 7.4 · pp. 161–162',
    aliases: { 'c7-target': [1, 2] },
    symbols: [
      ['LTD', '20,000 lamps', 'Demand during replenishment. The bar or μ means its average.', 'Спрос за срок поставки. Черта сверху или μ обозначает его среднее.', '조달기간 수요. 윗줄 또는 μ는 평균입니다.', 'Yetkazish davridagi talab. Ustki chiziq yoki μ — o‘rtacha.'],
      ['σ(LTD)', '5,000 lamps', 'Standard deviation of demand over the entire replenishment time', 'Стандартное отклонение спроса за весь срок поставки', '전체 조달기간 수요의 표준편차', 'Butun yetkazish davri talabining standart og‘ishi'],
      ['SL / z', '85% / 1.04', 'Target stockout-free cycle probability / matching normal quantile', 'Целевая вероятность цикла без дефицита / соответствующий квантиль', '목표 무품절 확률 / 대응 분위수', 'Taqchilliksiz sikl ehtimoli / mos kvantil'],
      ['I(safety)', '5,200 lamps', 'Extra stock above the average demand during delivery', 'Дополнительные лампы сверх среднего спроса за срок поставки', '평균 조달기간 수요보다 더 보유할 재고', 'Yetkazish davri o‘rtacha talabidan ortiqcha zaxira'],
      ['ROP', '25,200 lamps', 'Inventory position that sends the next order', 'Позиция запаса, при которой отправляется новый заказ', '다음 발주를 시작하는 재고 포지션', 'Keyingi buyurtma beriladigan zaxira pozitsiyasi'],
    ],
    work: [
      ['P(Z ≤ z) = 0.85 → z ≈ 1.04', 'Read z using the target in the normal table.', 'По вероятности 0,85 найди в нормальной таблице значение z около 1,04.', '정규분포 표에서 0.85에 맞는 z를 찾습니다.', 'Normal jadvaldan 0,85 ga mos z ni toping.'],
      ['I(safety) = 1.04 × 5,000 = 5,200', 'Convert the cushion into lamps.', 'Умножь z на разброс спроса. Страховой запас — 5 200 ламп.', '여유분을 램프 개수로 바꿉니다.', 'Qo‘shimcha zaxirani lampalar soniga aylantiring.'],
      ['ROP = 20,000 + 5,200 = 25,200', 'Add expected demand plus the extra cushion.', 'К ожидаемым 20 000 ламп прибавь защиту от колебаний. Отправь заказ при позиции 25 200.', '평균 수요와 안전재고를 더합니다.', 'Kutiladigan talabga sug‘urta zaxirasini qo‘shing.'],
    ],
    photo: 'safety-stock',
  },
  critical: {
    source: 'Anupindi · Example 4.4, Table 4.2 · pp. 85–86',
    aliases: { 'c4-critical': [1, 2] },
    symbols: [
      ['T₁', '120 min', 'Total duration along the roof path', 'Длительность полной цепочки через изготовление крыши', '지붕 경로의 총시간', 'Tomning to‘liq yo‘li vaqti'],
      ['T₂', '150 min', 'Total duration along the base path', 'Длительность полной цепочки через изготовление основания', '바닥 경로의 총시간', 'Asosning to‘liq yo‘li vaqti'],
      ['T, max', '150 min', 'Time until completion. max picks the longest required route.', 'Время до готовности. max выбирает более долгую обязательную цепочку.', '완료 시간. max는 가장 긴 필수 경로를 고릅니다.', 'T — yakunlash vaqti, max eng uzun majburiy yo‘lni tanlaydi.'],
    ],
    work: [
      ['T₁ = 20 + 25 + 20 + 15 + 40 = 120', 'Add the activities on the roof route.', 'Сложи подготовку листа, штамповку и формовку крыши, сборку и проверку.', '지붕 경로의 활동 시간을 더합니다.', 'Tom yo‘lidagi ish vaqtlarini qo‘shing.'],
      ['T₂ = 20 + 35 + 10 + 30 + 15 + 40 = 150', 'Add the activities on the base route.', 'Отдельно сложи подготовку листа, работы над основанием, сборку и проверку.', '바닥 경로의 활동 시간을 더합니다.', 'Asos yo‘lidagi ish vaqtlarini qo‘shing.'],
      ['T = max(120, 150) = 150', 'Assembly needs both parts. The 150-minute path determines completion.', 'Сборке нужны обе детали, поэтому основание определяет момент готовности. Суммировать две параллельные ветви не надо.', '두 부품이 모두 필요하므로 150분이 완료시간입니다.', 'Ikkala detal kerak, shuning uchun tayyorlash 150 daqiqa.'],
    ],
    photo: 'assembly',
  },
  capacity: {
    source: 'Anupindi · Example 5.1, Table 5.1 · pp. 104–105',
    aliases: { 'c5-bottleneck': [1, 2] },
    symbols: [
      ['i', '1…4', 'Index of the resource group on the route', 'Номер группы ресурсов на маршруте', '경로상의 자원 그룹 번호', 'Yo‘ldagi resurs guruhi raqami'],
      ['cᵢ', '1, 8, 12, 5', 'Parallel workers in a group', 'Число работников, которые могут работать параллельно', '그룹 내 병렬 작업자 수', 'Guruhdagi parallel xodimlar'],
      ['Tᵢ', '1, 5, 8, 2.5 min', 'Total work time one claim requires from that group', 'Сколько минут работы группы требует одно заявление за все визиты', '청구서 한 건에 그룹이 쓰는 총시간', 'Bir arizaga guruh sarflaydigan jami vaqt'],
      ['cᵢ/Tᵢ, min', '60/h', 'Group capacity. min selects the smallest group capacity.', 'Мощность группы. min берёт наименьшую мощность среди групп.', '그룹 처리능력. min은 가장 낮은 값을 고릅니다.', 'Guruh quvvati. min eng past quvvatni oladi.'],
    ],
    work: [
      ['(1/1, 8/5, 12/8, 5/2.5) = (1, 1.6, 1.5, 2)', 'Divide workers by minutes per claim at each group.', 'Для каждой группы раздели число работников на минуты на заявление. Единица результата — заявлений в минуту.', '그룹별 작업자 수를 건당 분으로 나눕니다.', 'Har guruhda xodimlar sonini bir ariza daqiqasiga bo‘ling.'],
      ['60 × (1, 1.6, 1.5, 2) = (60, 96, 90, 120)', 'Convert each result from claims per minute to claims per hour.', 'Умножь каждый результат на 60, чтобы получить мощности за час.', '각 결과에 60을 곱해 시간당 처리능력을 구합니다.', 'Har natijani 60 ga ko‘paytirib soatlik quvvatga o‘ting.'],
      ['min(60, 96, 90, 120) = 60/h', 'Every claim visits the mailroom. It limits the whole operation to 60 per hour.', 'Каждое заявление проходит через почту, поэтому её 60 заявлений в час ограничивают весь процесс.', '모든 청구서가 우편실을 지나므로 시간당 60건이 전체를 제한합니다.', 'Har ariza pochta orqali o‘tadi, shu bois soatiga 60 ta butun jarayonni cheklaydi.'],
    ],
    photo: 'assembly',
  },
  queues: {
    source: 'Anupindi · Example 8.1, §8.1 · pp. 192–196',
    aliases: { 'c8-utilization': [1, 2] },
    symbols: [
      ['c / Tₚ', '1 / (5 s)', 'Number of parallel scanners / time to scan one traveler', 'Число параллельных сканеров / время проверки одного пассажира', '병렬 스캐너 수 / 승객당 검사시간', 'Parallel skanerlar soni / bitta yo‘lovchini tekshirish vaqti'],
      ['Rₚ', '12/min', 'Maximum processing rate', 'Сколько пассажиров сканер может проверить за минуту', '최대 처리율', 'Eng yuqori ishlov sur’ati'],
      ['R', '10/min', 'Actual rate after arrivals were rescheduled', 'Фактический поток после выравнивания расписания', '도착 조정 후 실제 처리량', 'Jadval moslangandan keyingi haqiqiy oqim'],
      ['u / Rₛ', '83.3% / 2 per min', 'Fraction of capacity used / capacity still available', 'Доля использованной мощности / свободная мощность', '사용한 처리능력 비율 / 남은 처리능력', 'Ishlatilgan quvvat ulushi / bo‘sh quvvat'],
    ],
    work: [
      ['Rₚ = 60 ÷ 5 = 12/min · R = 60 ÷ 6 = 10/min', 'Turn service and arrival intervals into counts per minute.', 'В минуте 60 секунд. Деление на 5 даёт сколько успеет сканер, деление на 6 — сколько приходит.', '처리 및 도착 간격을 분당 인원으로 바꿉니다.', 'Xizmat va kelish oralig‘ini daqiqadagi odam soniga aylantiring.'],
      ['u = 10 ÷ 12 ≈ 83.3%', 'Compare the actual load with what the scanner can handle.', 'Из 12 доступных проверок в минуту используются 10. Отношение равно примерно 83,3%.', '실제 부하를 최대 처리능력으로 나눕니다.', 'Haqiqiy yukni maksimal quvvatga bo‘ling.'],
      ['Rₛ = 12 − 10 = 2/min', 'Two of the 12 slots are spare on average.', 'В среднем остаются две свободные проверки в минуту. При неравномерных прибытиях всё равно может возникнуть очередь.', '평균적으로 분당 검사 여유가 2건 있습니다.', 'Daqiqasiga o‘rtacha ikkita bo‘sh tekshiruv joyi qoladi.'],
    ],
    photo: 'screening',
  },
  capability: {
    source: 'Anupindi · Example 9.8 · p. 257',
    aliases: { 'c9-cpk': [0, 1] },
    symbols: [
      ['LS / US', '75 / 85 kg', 'Lower and upper weight specifications set by the customer', 'Нижний и верхний пределы веса от покупателя', '고객이 정한 무게 하한과 상한', 'Mijoz belgilagan og‘irlikning pastki va yuqori chegarasi'],
      ['μ / σ', '82.5 / 4.2 kg', 'Mean door weight / its standard deviation', 'Средний вес двери / стандартное отклонение веса', '문 무게 평균 / 표준편차', 'Eshik o‘rtacha og‘irligi / standart og‘ish'],
      ['Cₚ / Cₚₖ', '0.397 / 0.198', 'Capability based on width / capability also accounting for off-center mean', 'Индекс по ширине допуска / индекс с учётом смещения среднего', '허용 폭 기준 지수 / 평균 치우침도 고려하는 지수', 'Ruxsat kengligi indeksi / o‘rtacha siljishini ham hisobga oluvchi indeks'],
    ],
    work: [
      ['US − LS = 85 − 75 = 10 · 6σ = 6 × 4.2 = 25.2', 'Compare the permitted width with six standard deviations.', 'Клиент разрешает разброс в пределах 10 кг, а ширина 6σ равна 25,2 кг.', '허용 폭과 표준편차 여섯 배를 비교합니다.', 'Ruxsat oralig‘ini oltita standart og‘ish bilan solishtiring.'],
      ['Cₚ = 10 ÷ 25.2 ≈ 0.397', 'Find the ratio based on width.', 'Раздели допустимую ширину на 6σ. Получишь Cp.', '허용 폭을 6σ로 나누어 Cp를 구합니다.', 'Ruxsat kengligini 6σ ga bo‘lib Cp ni toping.'],
      ['Cₚₖ = min(85 − 82.5, 82.5 − 75) ÷ (3 × 4.2) ≈ 0.198', 'Use the nearest specification for the actual, off-center process.', 'До верхней границы 2,5 кг, до нижней 7,5 кг. Возьми меньший зазор 2,5 кг и раздели на 12,6 кг. Индекс без единиц.', '더 가까운 규격까지의 2.5kg을 12.6kg으로 나눕니다.', 'Eng yaqin chegaragacha 2,5 kg ni 12,6 kg ga bo‘ling.'],
    ],
    photo: 'inspection',
  },
  little: {
    source: 'Anupindi · Example 3.3 · pp. 56–57',
    aliases: { 'c3-little': [0, 3] },
    symbols: [
      ['I', '2,000', 'Average number of garages in the warehouse', 'Среднее число гаражей на складе', '창고의 평균 차고 재고', 'Ombordagi o‘rtacha garajlar soni'],
      ['R', '1,000/wk', 'Average throughput in a stable process', 'Средний фактический выпуск устойчивого процесса', '안정 공정의 평균 처리량', 'Barqaror jarayonning o‘rtacha chiqish sur’ati'],
      ['T', '2 wk', 'Average time that one garage spends in the warehouse', 'Среднее время одного гаража на складе', '차고 하나의 평균 창고 체류시간', 'Bir garajning ombordagi o‘rtacha vaqti'],
    ],
    work: [
      ['R(in) = R(out) = 1,000/wk', 'The warehouse is stable over the eight weeks observed.', 'За восемь недель средний вход и выход совпали. Можно применять закон Литтла к складу.', '8주 평균 입고와 출고가 같아 안정적입니다.', 'Sakkiz hafta davomida o‘rtacha kirish va chiqish teng.'],
      ['I = R × T → T = I/R = 2,000 ÷ 1,000 = 2 wk', 'A garage spends two weeks in stock on average.', 'Ищем T. Делим запас в гаражах на выпуск в гаражах за неделю и получаем две недели в среднем.', '평균 체류시간은 2주입니다.', 'Garaj omborda o‘rtacha ikki hafta qoladi.'],
    ],
    photo: 'delivery',
  },
  takt: {
    source: 'Anupindi · §3.7.1 · p. 70',
    aliases: { 'c3-takt': [1, 2] },
    symbols: [
      ['R', '150,000 / yr', 'Annual demand, converted to units per available production hour if taking its reciprocal', 'Спрос за год. Для формулы 1/R считай его на час доступной работы.', '연간 수요. 역수를 쓰려면 가용 시간당 수요로 바꿉니다.', 'Yillik talab. 1/R uchun uni mavjud soatga o‘tkazing.'],
      ['A', '4,000 h / yr', 'Time during the year when the plant can produce', 'Рабочее время завода за год', '연간 생산 가능 시간', 'Zavodning yillik ishlash vaqti'],
      ['A ÷ R', '96 s / car', 'Time budget for each output unit to keep up with demand', 'Сколько времени есть на один автомобиль, чтобы поспевать за спросом', '수요를 맞추기 위한 차량당 허용 시간', 'Talabga ulgurish uchun bir mashinaga vaqt'],
    ],
    work: [
      ['A = 2 × 8 × 250 = 4,000 h', 'Two eight-hour shifts over 250 working days.', 'Две смены по 8 часов и 250 рабочих дней дают 4 000 часов.', '8시간 교대 두 번과 연 250일입니다.', 'Ikki sakkiz soatlik smena va 250 ish kuni.'],
      ['4,000 × 3,600 ÷ 150,000 = 96 s/car', 'Convert the available hours to seconds, then divide by cars demanded.', 'Переведи часы в секунды и раздели на годовой спрос. С линии должен выходить один автомобиль каждые 96 секунд.', '시간을 초로 바꾸고 연간 수요로 나누면 차량당 96초입니다.', 'Soatlarni sekundga aylantirib, yillik talabga bo‘ling: mashinaga 96 soniya.'],
    ],
    photo: 'assembly',
  },
  buildup: {
    source: 'Anupindi · Example 3.1 · pp. 50–54',
    aliases: { buildup: [2] },
    symbols: [
      ['Rᵢ / Rₒ', '15 / 12 per min', 'Arrivals / departures per minute', 'Прибывают / проходят проверку за минуту', '분당 도착 / 출발 인원', 'Bir daqiqada kiruvchi / chiquvchi odamlar'],
      ['ΔR / Δt', '3/min / 20 min', 'Net inflow / length of the peak interval', 'На сколько растёт очередь за минуту / длительность пика', '순유입률 / 혼잡 구간 길이', 'Sof kirish sur’ati / tig‘iz davr davomiyligi'],
      ['I₀ / I₁', '0 / 60', 'People waiting at the start / end of the interval', 'Людей в очереди в начале / конце интервала', '구간 시작 / 종료 시 대기 인원', 'Davr boshi / oxiridagi navbat'],
    ],
    work: [
      ['ΔR = Rᵢ − Rₒ = 15 − 12 = 3/min', 'Three more people join than leave each minute.', 'Каждую минуту приходит на три пассажира больше, чем обслуживает контроль.', '매분 출발보다 도착이 3명 많습니다.', 'Har daqiqa chiqqandan uch kishi ko‘p keladi.'],
      ['I₁ = I₀ + ΔR × Δt = 0 + 3 × 20 = 60', 'At 9:30, 60 people are waiting.', 'Умножь прирост на 20 минут. К 9:30 в очереди 60 человек.', '9시 30분에 60명이 기다립니다.', '9:30 da 60 kishi kutadi.'],
    ],
    photo: 'screening',
  },
  cycle: {
    source: 'Anupindi · Example 6.3 · pp. 129–131',
    aliases: { 'c6-cycle': [1, 2] },
    symbols: [
      ['Q', '6,000', 'Quantity received in a single batch', 'Сколько наборов приходит за одну поставку', '한 번에 입고되는 수량', 'Bir partiyada keladigan miqdor'],
      ['R', '600/wk', 'Kits issued each week', 'Выдача наборов за неделю', '주간 출고량', 'Haftalik chiqim'],
      ['t(z) / I(cycle)', '10 wk / 3,000', 'Time between deliveries / average inventory caused by batch buying', 'Интервал между поставками / средний запас из-за закупки партиями', '입고 간격 / 일괄 주문으로 발생하는 평균 재고', 'Yetkazish oralig‘i / partiyalab xaridning o‘rtacha zaxirasi'],
    ],
    work: [
      ['t(z) = Q/R = 6,000 ÷ 600 = 10 wk', 'At a constant rate, the batch lasts ten weeks.', 'При постоянном расходе партии хватает на десять недель.', '일정한 사용률로 10주를 버팁니다.', 'Doimiy sarfda partiya o‘n haftaga yetadi.'],
      ['I(cycle) = (6,000 + 0)/2 = 3,000', 'Stock falls evenly from full to empty. Take the average of the two endpoints.', 'Остаток равномерно падает с 6 000 до 0. Среднее — середина между этими значениями.', '재고가 일정하게 줄어 두 끝값의 평균을 씁니다.', 'Zaxira tekis kamayadi. Ikki chegara orasidagi o‘rtachani oling.'],
      ['T = I(cycle)/R = 3,000 ÷ 600 = 5 wk', 'A kit spends five weeks on the shelf on average.', 'Средний набор лежит на полке пять недель.', '키트 평균 보관기간은 5주입니다.', 'To‘plam tokchada o‘rtacha besh hafta qoladi.'],
    ],
    photo: 'delivery',
  },
  periodic: {
    source: 'Anupindi · §6.7, Equation 6.8 · pp. 140–142',
    aliases: { 'c6-periodic': [1, 2] },
    symbols: [
      ['Tᵣ', '2 wk', 'Interval between stock checks', 'Интервал между проверками запаса', '재고 검토 주기', 'Zaxirani tekshirish oralig‘i'],
      ['L', '1 wk', 'Time from ordering to receiving the shipment', 'От заказа до получения поставки', '발주부터 입고까지 걸리는 기간', 'Buyurtmadan kirimgacha vaqt'],
      ['R', '600/wk', 'Usage per week', 'Расход за неделю', '주간 사용량', 'Haftalik sarf'],
      ['OUL / IP', '1,800', 'Target position / current position counted on review day', 'Целевая позиция запаса / текущая позиция в день проверки', '목표 재고 포지션 / 검토일 현재 포지션', 'Maqsadli zaxira pozitsiyasi / tekshiruvdagi joriy pozitsiya'],
    ],
    work: [
      ['Tᵣ + L = 2 + 1 = 3 wk', 'The next review is in two weeks. Its order arrives one week later.', 'Следующая проверка через две недели. Её заказ приедет ещё через неделю. Нужно покрыть все три недели.', '다음 검토는 2주 뒤, 그 주문은 1주 뒤에 도착합니다.', 'Keyingi tekshiruv ikki haftada, uning yetkazilishi yana bir haftada.'],
      ['OUL = R × (Tᵣ + L) = 600 × 3 = 1,800', 'Raise inventory position to 1,800 at review time.', 'Во время проверки доведи позицию запаса до 1 800. Закажи разницу между целью и текущей позицией.', '검토 시 재고 포지션을 1,800까지 채웁니다.', 'Tekshiruvda pozitsiyani 1 800 gacha to‘ldiring.'],
    ],
    photo: 'delivery',
  },
  service: {
    source: 'Anupindi · Example 7.2 · pp. 156–157',
    aliases: { 'c7-measures': [1, 2] },
    symbols: [
      ['SL', '80%', 'Share of whole cycles with no stockout', 'Доля целых циклов, в которых не было дефицита', '품절이 없었던 주기의 비율', 'Taqchilliksiz o‘tgan butun sikllar ulushi'],
      ['D', '15,000', 'Total demand in units over the observed cycles', 'Спрос в штуках за наблюдаемые циклы', '관측 기간의 총 수요 수량', 'Kuzatilgan sikllardagi jami talab'],
      ['U', '1,500', 'Units that could not be supplied from available stock', 'Сколько единиц не удалось выдать из запаса', '재고에서 공급하지 못한 수량', 'Zaxiradan berilmagan dona soni'],
    ],
    work: [
      ['SL = (100 − 20) ÷ 100 = 80%', 'Count cycles. 20 of 100 had a shortage.', 'Сначала считай циклы. В 20 из 100 случился дефицит, значит без дефицита прошли 80.', '100주기 중 20회 품절이므로 80%입니다.', '100 sikldan 20 tasida taqchillik bo‘ldi, demak 80%.'],
      ['Fill rate = (D − U)/D = (15,000 − 1,500)/15,000 = 90%', 'Count units. The warehouse supplied 13,500 of the 15,000 requested.', 'Теперь считай штуки. Из 15 000 запрошенных выдали 13 500. Поэтому доля удовлетворённого спроса — 90%.', '수량으로 보면 15,000개 중 13,500개를 공급했습니다.', 'Dona hisobida 15 000 talabdan 13 500 tasi berildi.'],
    ],
    photo: 'delivery',
  },
  'queue-length': {
    source: 'Anupindi · Example 8.4, Equation 8.10 · pp. 200–202',
    aliases: { 'c8-qformula': [1, 2] },
    symbols: [
      ['Iᵢ', '≈ 1.56', 'Average number waiting before the scanner', 'Среднее число пассажиров, ожидающих проверки', '평균 대기 인원', 'Navbatdagi o‘rtacha yo‘lovchilar'],
      ['c / u', '1 / 5⁄6', 'Scanner count / fraction of processing capacity used', 'Число сканеров / доля занятой мощности', '스캐너 수 / 가동률', 'Skaner soni / band quvvat ulushi'],
      ['Cᵢ / Cₚ', '0.656 / 0.566', 'Coefficients of variation of time between arrivals and time to scan', 'Коэффициенты вариации интервалов между прибытием и времени проверки', '도착 간격 및 검사시간의 변동계수', 'Kelish oralig‘i va tekshirish vaqtining o‘zgaruvchanlik koeffitsientlari'],
      ['Rᵢ / Tᵢ / Tₚ', '1/6 per s / 9.4 s / 5 s', 'Arrival rate / average wait / mean processing time', 'Темп прибытия / среднее ожидание / среднее время проверки', '도착률 / 평균 대기시간 / 평균 검사시간', 'Kelish sur’ati / o‘rtacha kutish / o‘rtacha xizmat vaqti'],
    ],
    work: [
      ['√(2(c+1)) = 2 · u²/(1−u) ≈ 4.17', 'Find the utilization factor at one scanner.', 'При одном сканере показатель степени равен двум. Посчитай множитель загрузки при u = 5/6.', '스캐너 1대의 가동률 항을 구합니다.', 'Bitta skanerda bandlik ko‘paytuvchisini toping.'],
      ['(0.656² + 0.566²)/2 ≈ 0.375 · Iᵢ ≈ 4.17 × 0.375 ≈ 1.56', 'Multiply the utilization factor by the variability factor.', 'Возведи оба коэффициента вариации в квадрат и усредни их, затем умножь на первый множитель.', '가동률 항에 변동성 항을 곱합니다.', 'Bandlik ko‘paytuvchisini o‘zgaruvchanlik ko‘paytuvchisiga ko‘paytiring.'],
      ['Tᵢ = Iᵢ/Rᵢ ≈ 1.56 × 6 ≈ 9.4 s · T ≈ 9.4 + 5 = 14.4 s', 'Separate average waiting from average time in the system.', 'Раздели среднюю очередь на темп прибытия. Получишь ожидание около 9,4 секунды. Прибавь 5 секунд проверки, чтобы получить полное время.', '평균 대기시간에 검사시간을 더해 총시간을 계산합니다.', 'O‘rtacha kutishga tekshirish vaqtini qo‘shib jami vaqtni toping.'],
    ],
    photo: 'screening',
  },
};

/* Independent practice calculations use the inputs on the question slide. */
window.BPM_PRACTICE_WORK = {
  eoq: {
    source: 'Anupindi · Example 6.11 · p. 148 · regular-price baseline',
    work: [
      ['R = 10,000 × 12 = 120,000', 'Convert monthly sales to yearly demand.', 'Спроса за месяц недостаточно: переведи его в тюбики за год.', '월 판매량을 연간 수요로 환산합니다.', 'Oylik sotuvni yillik talabga aylantiring.'],
      ['H = 0.20 × $3 = $0.60', 'Find the annual holding cost of one tube.', '20% — ставка. Умножь её на $3 и получи стоимость хранения одного тюбика за год.', '보유비율을 단가에 곱해 개당 연간 보유비를 구합니다.', 'Stavkani $3 ga ko‘paytirib, bir tyubikning yillik saqlash xarajatini toping.'],
      ['2SR/H = 2 × 100 × 120,000 ÷ 0.60 = 40,000,000', 'Substitute all three values inside the square root.', 'Подставь S = 100, годовой R и рассчитанный H. Сначала посчитай выражение под корнем.', 'S, 연간 R, H를 제곱근 안에 대입합니다.', 'S, yillik R va H ni ildiz ichiga qo‘ying.'],
      ['√40,000,000 ≈ 6,324.56 → 6,325', 'Round to whole tubes per order.', 'Извлеки корень и округли. На одну поставку заказывают 6 325 тюбиков.', '제곱근을 구해 주문량을 정수로 반올림합니다.', 'Ildiz olib, partiyadagi tyubiklarni butun songacha yaxlitlang.'],
    ],
  },
  rop: { work: [
    ['ROP = 8 × 600 = 4,800', 'Find the position that triggers the order.', 'Найди порог позиции: за восемь недель расходуются 4 800 наборов.', '8주 동안의 수요로 발주점을 구합니다.', 'Sakkiz haftalik sarf orqali buyurtma nuqtasini toping.'],
    ['IP = on hand + 3,002 → 4,800 − 3,002 = 1,798', 'The question asks for shelf stock. Remove the open order from the position.', 'Спрашивают остаток на полке. Вычти из позиции 3 002 набора, которые уже в пути.', '구하는 것은 보유 재고입니다. 발주 잔량을 뺍니다.', 'Tokchadagi miqdor so‘ralgan. Yo‘ldagi buyurtmani pozitsiyadan ayiring.'],
  ] },
  news: { work: [
    ['MB = 2,500 − 1,800 = $700', 'The selling price and purchase cost are unchanged.', 'Цена продажи и закупочная цена прежние. Выгода от дополнительной продажи остаётся $700.', '판매가와 매입가는 그대로입니다.', 'Sotuv va xarid narxlari o‘zgarmagan.'],
    ['MC = 1,800 − 1,100 = $700', 'Use the new value of unsold TVs.', 'Подставь новую сумму, которую возвращают за остаток: $1 100. Убыток — $700.', '새 잔존가치로 손실을 구합니다.', 'Sotilmagan tovarning yangi qiymatini oling.'],
    ['700/(700 + 700) = 0.5 = 50%', 'The requested answer is a percentage.', 'Выгода и убыток равны, поэтому дробь — 0,5. В поле ответа введи 50.', '임계비율을 백분율로 답합니다.', 'Kritik nisbatni foizda javob bering.'],
  ] },
  lean: { work: [
    ['40 × 3 = 120', 'Find the parts used during replenishment.', 'Пока предыдущий участок пополняет контейнер, следующий за три часа использует 120 деталей.', '보충 중 사용량을 구합니다.', 'To‘ldirish davridagi sarfni toping.'],
    ['120 ÷ 10 = 12', 'Convert parts to containers and cards.', 'В один контейнер входят 10 деталей. Чтобы покрыть расход, нужны 12 контейнеров и 12 карточек.', '용기와 카드 수로 환산합니다.', 'Detallarni idish va karta soniga aylantiring.'],
  ] },
  sma: { work: [
    ['W8, W9, W10 → 399, 419, 404', 'Take the last three actual counts.', 'Самая свежая известная неделя — 10. Отсчитай от неё три недели: 10, 9 и 8.', '최신 실제값 세 개를 고릅니다.', 'Oxirgi uchta haqiqiy sonni oling.'],
    ['(399 + 419 + 404)/3 = 1,222/3 ≈ 407.33', 'Add and divide by the number of weeks.', 'Сложи три числа и раздели на размер окна. Это прогноз на неделю 11.', '더한 뒤 주 수로 나눕니다.', 'Qo‘shib haftalar soniga bo‘ling.'],
  ] },
  wma: { work: [
    ['0.5 × 404 = 202 · 0.3 × 419 = 125.7 · 0.2 × 399 = 79.8', 'Multiply each input by its weight, newest first.', 'Умножь факт недели 10 на 0,5, недели 9 на 0,3 и недели 8 на 0,2.', '최신 주부터 해당 가중치를 곱합니다.', 'Eng yangi haftadan boshlab har birini o‘z vazniga ko‘paytiring.'],
    ['202 + 125.7 + 79.8 = 407.5', 'Add the three weighted counts.', 'Сложи вклады. Сумма весов 1, поэтому результат уже является прогнозом.', '가중값 세 개를 더합니다.', 'Uchta vaznli hissani qo‘shing.'],
  ] },
  es: { work: [
    ['α = 0.5 → 1 − α = 0.5', 'The actual and prior forecast each get half the weight.', 'При α = 0,5 факту и старому прогнозу достаётся по половине.', '실제값과 이전 예측에 절반씩 배정합니다.', 'Haqiqiy son va eski prognoz ulushi teng.'],
    ['0.5 × 404 = 202 · 0.5 × 402.55 = 201.275', 'Calculate the two weighted contributions.', 'Посчитай две части: половину факта 404 и половину прошлого прогноза 402,55.', '두 가중값을 각각 계산합니다.', 'Ikki vaznli hissani alohida hisoblang.'],
    ['202 + 201.275 = 403.275 ≈ 403.28', 'Add before rounding.', 'Сложи без промежуточного округления. Затем округли до сотых.', '더한 후 반올림합니다.', 'Avval qo‘shing, keyin yaxlitlang.'],
  ] },
};
