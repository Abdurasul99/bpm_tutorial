/* Objects and timeline positions for the book cases used in the formula views. */
window.BPM_SYMBOL_SCENES = {
  eoq: [['stock truck', 0], ['use hosp', .18], ['tO truck', 0], ['tH stock', 0], ['stock', 0], ['tot tO tH', 0], ['stock tO tH', 1]],
  rop: [['truck road L', .48], ['Rb use stock', .38], ['rop ropS stock', 0], ['stock tA tB', 0, 'c6-rop', 3]],
  news: [['px buy', .3], ['px tv', 0], ['salv', .75], ['buy px', .35], ['salv tv', .8], ['clk px', .55], ['clk tv', .55, 'c7-news', 4], ['tv clk', 1, 'c7-news', 4]],
  'news-normal': [['px buy salv', .45], ['px clk', .45], ['tv ss', .6], ['ss clk', .8], ['tv ss clk', 1]],
  lean: [['cus', .32], ['lp lt sup k0 k1 k2 k3 k4 k5', .63], ['mkt', .3], ['mkt fm k0 k1 k2 k3 k4 k5', .25]],
  sma: [['w10 tag10', 0], ['w10', 0], ['w7 w8 w9 w10', 0], ['w7 tag7', 0], ['g11 fm', 1]],
  wma: [['w7 w8 w9 w10', 0], ['tag7 tag8 tag9 tag10', 0], ['tag7 tag8 tag9 tag10 fm', 0], ['g11 fm', 1]],
  es: [['w10', 0], ['old', 0], ['tag10 w10', .2], ['oa old', .2], ['g11 fm', 1]],
  'safety-stock': [['wh cyc', .3, 'c7-target', 1], ['sp0 sp1 sp2 sp3', .5], ['sm0 sm1 sm2 sm3', .5], ['safe', .9, 'c7-target', 1], ['cyc safe clk', 1, 'c7-target', 1]],
};

/* A short first calculation, then the original problem can be answered in full. */
window.BPM_COACH = {
  eoq: {
    question: ['How many tubes are sold in one year?', 'Сколько тюбиков продают за год?', '1년에 몇 개를 판매하나요?', 'Bir yilda nechta tyubik sotiladi?'],
    answer: 120000,
    correct: ['10,000 × 12 = 120,000. Now use annual demand in EOQ.', '10 000 × 12 = 120 000. Теперь у тебя есть годовой спрос для EOQ.', '10,000 × 12 = 120,000. 이제 연간 수요를 공식에 넣으세요.', '10 000 × 12 = 120 000. Endi EOQ uchun yillik talab bor.'],
    misses: [[10000, ['10,000 is for one month. How many months are in one year?', '10 000 — спрос за месяц. Умножь его на число месяцев в году.', '10,000은 한 달 판매량이에요. 1년의 개월 수를 곱하세요.', '10 000 — bir oylik sotuv. Yildagi oylar soniga ko‘paytiring.']]],
  },
  rop: {
    question: ['How many kits will be used over all eight weeks?', 'Сколько наборов уйдёт за все восемь недель?', '8주 전체에 키트가 몇 개 필요한가요?', 'Sakkiz haftada jami nechta to‘plam sarflanadi?'],
    answer: 4800,
    correct: ['8 × 600 = 4,800. The full question asks how many of those kits are on the shelf.', '8 × 600 = 4 800. Теперь найди, какая часть этой позиции запаса уже на полке.', '8 × 600 = 4,800. 다음으로 이 중 선반에 있는 수량을 구하세요.', '8 × 600 = 4 800. Endi shundan qanchasi tokchada ekanini toping.'],
    misses: [[600, ['600 kits cover one week. The truck needs eight weeks in this problem.', '600 наборов хватает на одну неделю. В этой задаче машина едет восемь недель.', '600개는 한 주 분량이에요. 이 문제에서 배송은 8주 걸려요.', '600 ta bir haftaga yetadi. Bu masalada yuk sakkiz hafta yo‘lda.']]],
    finalMisses: [[4800, ['4,800 is the inventory position. Subtract the 3,002 kits on the way to find shelf stock.', '4 800 — позиция запаса. Вычти 3 002 набора в пути, чтобы получить остаток на полке.', '4,800은 재고 포지션이에요. 입고 예정인 3,002개를 빼면 선반 수량이 나와요.', '4 800 — zaxira pozitsiyasi. Tokchadagisini topish uchun yo‘ldagi 3 002 tani ayiring.']]],
  },
  news: {
    question: ['What is the loss in dollars if one TV stays unsold under the new offer?', 'Сколько долларов теряем на одном непроданном телевизоре при новом предложении?', '새 조건에서 TV 한 대가 남으면 손실은 몇 달러인가요?', 'Yangi shartda bitta sotilmagan televizor qancha dollar zarar keltiradi?'],
    answer: 700,
    correct: ['1,800 − 1,100 = 700. Use that loss as MC in the ratio.', '1 800 − 1 100 = 700. Подставь этот убыток как MC.', '1,800 − 1,100 = 700. 이 손실을 MC로 쓰세요.', '1 800 − 1 100 = 700. Bu zararni MC sifatida ishlating.'],
    misses: [[1100, ['1,100 is what you recover. Subtract it from the purchase price.', '1 100 — сколько возвращают. Вычти эту сумму из закупочной цены.', '1,100은 회수 금액이에요. 매입가에서 빼세요.', '1 100 — qaytadigan pul. Uni xarid narxidan ayiring.']]],
    finalMisses: [[0.5, ['0.5 is right as a fraction. Enter it as a percentage.', '0,5 — верная доля. Поле ответа ждёт число в процентах.', '0.5는 비율로 맞아요. 백분율로 입력하세요.', '0,5 ulush sifatida to‘g‘ri. Foizda kiriting.']]],
  },
  lean: {
    question: ['How many parts are used during the three-hour wait?', 'Сколько деталей израсходуют за три часа ожидания?', '3시간을 기다리는 동안 부품을 몇 개 쓸까요?', 'Uch soat kutishda nechta detal ishlatiladi?'],
    answer: 120,
    correct: ['40 × 3 = 120 parts. Now convert them into containers.', '40 × 3 = 120 деталей. Теперь переведи детали в контейнеры.', '40 × 3 = 120개. 이제 용기 수로 바꾸세요.', '40 × 3 = 120 detal. Endi idishlar soniga aylantiring.'],
    finalMisses: [[120, ['120 counts parts. Each card covers a container of 10 parts.', '120 — число деталей. Одна карточка соответствует контейнеру на 10 деталей.', '120은 부품 수예요. 카드 1장은 부품 10개가 든 용기에 해당해요.', '120 — detallar soni. Bir kartaga 10 detalli idish to‘g‘ri keladi.']]],
  },
  sma: {
    question: ['Add just the last three observed counts. What sum do you get?', 'Сложи только три последних известных наблюдения. Какая получилась сумма?', '최근 3주의 실측 수치만 더하면 얼마인가요?', 'Faqat oxirgi uch haqiqiy sonni qo‘shing. Yig‘indi qancha?'],
    answer: 1222,
    correct: ['404 + 419 + 399 = 1,222. Divide by the number of observations.', '404 + 419 + 399 = 1 222. Теперь раздели на число наблюдений.', '404 + 419 + 399 = 1,222. 이제 관측값 수로 나누세요.', '404 + 419 + 399 = 1 222. Endi kuzatuvlar soniga bo‘ling.'],
    misses: [[1605, ['That sum includes four weeks. The task asks for three.', 'В эту сумму попали четыре недели. В задаче нужны три.', '이 합계에는 네 주가 들어갔어요. 문제는 세 주를 묻습니다.', 'Bu yig‘indiga to‘rt hafta kirgan. Masalada uch hafta kerak.']]],
  },
  wma: {
    question: ['What is the newest week’s contribution at weight 0.5?', 'Какой вклад даёт самая свежая неделя с весом 0,5?', '최신 주에 가중치 0.5를 적용한 값은 얼마인가요?', 'Eng yangi haftaning 0,5 vaznli hissasi qancha?'],
    answer: 202,
    correct: ['0.5 × 404 = 202. Calculate the other two contributions the same way.', '0,5 × 404 = 202. Так же посчитай вклады двух остальных недель.', '0.5 × 404 = 202. 다른 두 주도 같은 방식으로 계산하세요.', '0,5 × 404 = 202. Qolgan ikki hissani ham shunday hisoblang.'],
    misses: [[404, ['404 is the original count. Apply its weight of 0.5.', '404 — исходное число. Умножь его на вес 0,5.', '404는 원래 수치예요. 가중치 0.5를 곱하세요.', '404 — dastlabki son. Uni 0,5 vazniga ko‘paytiring.']]],
  },
  es: {
    question: ['At α = 0.5, what weight remains for the old forecast? Give a decimal.', 'При α = 0,5 какой вес остаётся старому прогнозу? Введи десятичную дробь.', 'α = 0.5라면 이전 예측의 가중치는 얼마인가요? 소수로 입력하세요.', 'α = 0,5 bo‘lsa eski prognozga qancha vazn qoladi? Kasrda kiriting.'],
    answer: 0.5,
    correct: ['1 − 0.5 = 0.5. Actual and old forecast each contribute half.', '1 − 0,5 = 0,5. Факт и старый прогноз дают по половине.', '1 − 0.5 = 0.5. 실측과 이전 예측을 절반씩 반영해요.', '1 − 0,5 = 0,5. Haqiqiy son va eski prognoz yarimdan ulush beradi.'],
    misses: [[50, ['50% is the right share. In decimal form, divide it by 100.', '50% — верная доля. Чтобы записать её дробью, раздели 50 на 100.', '50%는 맞아요. 소수로 바꾸려면 100으로 나누세요.', '50% to‘g‘ri. Kasrga aylantirish uchun 100 ga bo‘ling.']]],
  },
};

window.BPM_STOCK_LAB = {
  title: ['Run the supply room', 'Управляй запасом на складе', '창고 재고 관리하기', 'Ombor zaxirasini boshqaring'],
  goal: [
    'Start with 1,800 kits. Every week the wards use 600. Send the order so the new batch reaches the shelf just as the old one runs out.',
    'На полке 1 800 наборов. Отделения берут 600 в неделю. Отправь заказ так, чтобы груз пришёл как раз к концу старой партии.',
    '처음에 키트 1,800개가 있어요. 병동이 매주 600개를 씁니다. 기존 재고가 떨어지는 시점에 새 물량이 도착하도록 주문하세요.',
    'Avval 1 800 ta to‘plam bor. Bo‘limlar haftasiga 600 ta ishlatadi. Eski zaxira tugagan paytda yangi partiya kelishi uchun buyurtma bering.',
  ],
  stock: ['On the shelf', 'На полке', '선반 재고', 'Tokchada'],
  order: ['Send order', 'Отправить заказ', '발주하기', 'Buyurtma berish'],
  next: ['Use one week of stock', 'Расход за неделю', '일주일 사용하기', 'Bir haftalik sarf'],
  wait: ['Truck not ordered', 'Заказ ещё не отправлен', '아직 발주 전', 'Hali buyurtma berilmagan'],
  transit: ['Truck on the way · 1 week', 'Груз в пути · 1 неделя', '배송 중 · 1주', 'Yuk yo‘lda · 1 hafta'],
  arrived: ['Truck delivered 3,002 kits', 'Машина привезла 3 002 набора', '키트 3,002개 입고', '3 002 ta to‘plam keldi'],
  demand: ['Used per week', 'Расход в неделю', '주간 사용량', 'Haftalik sarf'],
  lead: ['Delivery time', 'Срок поставки', '조달기간', 'Yetkazish muddati'],
  week: ['Week', 'Неделя', '주차', 'Hafta'],
  one: ['1 week', '1 неделя', '1주', '1 hafta'],
  warn: [
    'The shelf is empty. A new order still needs a week to arrive.',
    'Полка опустела. Если заказать сейчас, до поставки всё равно пройдёт неделя.',
    '선반이 비었어요. 지금 주문해도 입고까지 한 주가 필요해요.',
    'Tokcha bo‘sh. Hozir buyurtma berilsa ham yetkazish bir hafta oladi.',
  ],
  early: [
    'The truck arrived before the old batch ran out. You covered demand, but carried extra stock.',
    'Груз пришёл раньше, чем кончилась старая партия. Спрос покрыт, но некоторое время на полке лежал лишний запас.',
    '기존 재고를 다 쓰기 전에 새 물량이 도착했어요. 수요는 충족했지만 재고가 더 많이 남았어요.',
    'Yuk eski zaxira tugashidan oldin keldi. Talab qoplandi, ammo ortiqcha zaxira qoldi.',
  ],
  right: [
    'Right on time. You ordered at 600. Those 600 kits covered the full week until delivery.',
    'Точно вовремя. Ты заказал при 600 наборах. Их хватило на всю неделю до приезда машины.',
    '딱 맞았어요. 600개에서 주문했고 그 물량이 입고까지 한 주를 버텼어요.',
    'Ayni vaqtida. 600 ta qolganda buyurtma berdingiz. Ular yetkazishgacha bir haftaga yetdi.',
  ],
  late: [
    'The truck arrived after a shortage. Try ordering when there is still enough stock for one full week.',
    'До приезда машины возник дефицит. Попробуй отправить заказ, пока на полке хватает наборов на полную неделю.',
    '트럭이 오기 전에 재고가 부족했어요. 한 주치 재고가 남았을 때 주문해 보세요.',
    'Yuk kelguncha zaxira yetishmadi. Tokchada bir haftalik zaxira qolganda buyurtma qilib ko‘ring.',
  ],
};

Object.assign(window.BPM_SYMBOL_SCENES, {
  critical: [['wsRoof ws1 ws3 ws5 mRoof', .35], ['wsBase ws1 ws2 ws4 ws6 mBase', .55], ['wsBase ws7 ws8 wsDone clk', .95]],
  capacity: [['zmail zentry zproc zsup', 0], ['dmail0 dentry0 dentry1 dproc0 dsup0', 0], ['smail sentry sproc ssup', 0], ['dmail0 qmail smail', .7]],
  queues: [['xray tau', 0], ['xray tau', .15], ['inq ri w0 w1', .35], ['xray ri tau', .45]],
  capability: [['ls us zs', 0], ['arm zs c', 0], ['ls us c', .7]],
  little: [['crowd bI', 0, 'c3-little', 3], ['rin rout bR', .3, 'c3-little', 3], ['bT', .8, 'c3-little', 3]],
  takt: [['cars belt', 0, 'c3-takt', 2], ['hrs', .3, 'c3-takt', 2], ['cars takt', .7, 'c3-takt', 2]],
  buildup: [['rin rout in out', .3], ['grow clk', .6], ['queue grow', 1]],
  cycle: [['stock truck', 0], ['use hosp', .3], ['stock clk', .5]],
  periodic: [['wk1 wk2 clk', 0], ['wk3 road', .4], ['use hosp', .3], ['wk1 wk2 wk3 note', .65]],
  service: [['csl c3 c7', .2], ['served short', .4, 'c7-measures', 2], ['short', .8, 'c7-measures', 2]],
  'queue-length': [['queue in', .3], ['xray u uf', .3], ['vf', .4], ['in queue xray out', .6]],
});
