/* Text engraved on scene objects and month markers in chapter 6. */
(() => {
  const rows = {
    onBelt: ['on the belt', 'на линии', '라인 위', 'liniyada'],
    car: ['car', 'машина', '자동차', 'avtomobil'],
    customer: ['customer', 'клиент', '고객', 'mijoz'],
    noOutput: ['No output inventory', 'Нет выходного запаса', '산출 재고 없음', 'Chiqish zaxirasi yo‘q'],
    ivKit: ['IV kit', 'Набор для капельницы', '정맥주사 키트', 'Infuziya to‘plami'],
    bigDeliveries: ['large deliveries', 'крупные поставки', '대량 입고', 'katta yetkazmalar'],
    builtAhead: ['made in advance', 'выпуск заранее', '사전 생산', 'oldindan tayyorlangan'],
    level: ['Level production', 'Постоянный выпуск', '평준화 생산', 'Tekis ishlab chiqarish'],
    months: ['months', 'мес.', '개월', 'oy'],
    scrapRed: ['red boxes = scrap', 'красные коробки = списание', '빨간 상자 = 폐기', 'qizil qutilar = chiqit'],
    hiddenDefects: ['Hidden defects', 'Скрытый брак', '숨은 결함', 'Yashirin nuqson'],
    lateFeedback: ['large buffer → delayed feedback', 'большой буфер → задержка обратной связи', '큰 버퍼 → 늦은 피드백', 'katta bufer → kech axborot'],
    toothpaste: ['Toothpaste', 'Зубная паста', '치약', 'Tish pastasi'],
    avgDay: ['average day', 'в среднем за день', '하루 평균', 'kunlik o‘rtacha'],
    fillDrain: ['fills at once, drains slowly', 'быстро пополняется, медленно расходуется', '한꺼번에 채우고 서서히 사용', 'birdan to‘ladi, asta sarflanadi'],
    drainFill: ['fills slowly, empties at once', 'медленно накапливается, быстро исчезает', '서서히 모이고 한꺼번에 떠남', 'asta to‘ladi, birdan bo‘shaydi'],
    avg: ['average', 'среднее', '평균', 'o‘rtacha'],
    targetDc: ['Target distribution centre', 'Распределительный центр Target', 'Target 물류센터', 'Target taqsimot markazi'],
    targetStores: ['Target stores', 'Магазины Target', 'Target 매장', 'Target do‘konlari'],
    goal: ['Goal', 'Цель', '목표', 'Maqsad'],
    sharedTruck: ['shared truck', 'общая машина', '공동 트럭', 'umumiy yuk mashinasi'],
    electronic: ['Electronic ordering', 'Электронные заказы', '전자 발주', 'Elektron buyurtma'],
    before: ['Before', 'Раньше', '이전', 'Avval'],
    each: ['each', 'на больницу', '병원당', 'har shifoxonaga'],
    orderNow: ['Order now', 'Заказать сейчас', '지금 주문', 'Hozir buyurtma bering'],
    arrival: ['Time to arrival', 'До поставки', '입고까지', 'Yetkazishgacha'],
    road: ['On the road', 'В пути', '운송 중', 'Yo‘lda'],
    ordered: ['ORDERED', 'ЗАКАЗАНО', '발주 완료', 'BUYURTMA BERILDI'],
    reorderAt: ['Reorder at', 'Заказать при', '재주문 기준', 'Qayta buyurtma nuqtasi'],
    day: ['Day', 'День', '일차', 'Kun'],
    used: ['used', 'израсходовано', '사용량', 'sarflandi'],
    inTruck: ['in truck', 'в машине', '트럭 적재량', 'mashinada'],
    newOrder: ['New order', 'Новый заказ', '새 주문', 'Yangi buyurtma'],
    toLevel: ['Order up to', 'Заказать до', '목표 재고', 'To‘ldirish darajasi'],
    every: ['Every', 'Раз в', '주기', 'Har'],
    vs: ['versus', 'против', '대비', 'bilan taqqoslash'],
    allUnits: ['All units', 'Весь заказ', '전량', 'Butun partiya'],
    incremental: ['Incremental', 'Ступенчато', '구간별', 'Bosqichli'],
    cut: ['Reduce', 'Снизить', '축소', 'Kamaytirish'],
    smoothDemand: ['Smooth demand', 'Выравнять спрос', '수요 평준화', 'Talabni tekislash'],
    centralBuying: ['Central purchasing', 'Общие закупки', '통합 구매', 'Umumiy xarid'],
    recap: ['Centura summary', 'Итог Centura', 'Centura 요약', 'Centura xulosasi'],
    lowerR: ['Half the rate → half the inventory and output', 'Половина темпа → половина запаса и выпуска', '처리율 절반 → 재고와 산출량도 절반', 'Sur’at yarmi → zaxira va chiqish ham yarmi'],
  };
  const months = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ru: ['Янв.', 'Февр.', 'Март', 'Апр.', 'Май', 'Июнь', 'Июль', 'Авг.', 'Сент.', 'Окт.', 'Нояб.', 'Дек.'],
    ko: Array.from({ length: 12 }, (_, i) => (i + 1) + '월'),
    uz: ['Yan.', 'Fev.', 'Mart', 'Apr.', 'May', 'Iyun', 'Iyul', 'Avg.', 'Sent.', 'Okt.', 'Noy.', 'Dek.'],
  };
  for (const [index, language] of ['en', 'ru', 'ko', 'uz'].entries()) {
    const words = window.PL_I18N[language].w;
    for (const [key, values] of Object.entries(rows)) words['c6s_' + key] = values[index];
    months[language].forEach((month, position) => { words['c6s_m' + position] = month; });
  }
})();
