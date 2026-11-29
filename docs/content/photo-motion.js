/* Photo overlays show the movement of a physical unit and the same counts used in the worked case. */
window.BPM_PHOTO_MOTION = {
  delivery: [
    ['▣', 'Order sent', 'Заказ отправлен', '발주 완료', 'Buyurtma yuborildi'],
    ['▣▣', 'On order', 'Партия в пути', '발주 잔량 이동 중', 'Partiya yo‘lda'],
    ['▣▣▣', 'Received into stock', 'Партия поступила на склад', '창고 입고', 'Partiya omborga keldi'],
  ],
  sales: [
    ['▣', 'One extra unit arrives', 'Привезли ещё один телевизор', 'TV 한 대 추가 입고', 'Yana bir televizor keldi'],
    ['✓', 'If it sells: +$700', 'Если продастся: +$700', '판매되면 +$700', 'Sotilsa +$700'],
    ['↶', 'If it remains: −$100', 'Если останется: −$100', '남으면 −$100', 'Qolsa −$100'],
  ],
  kanban: [
    ['▣', 'Downstream takes a container', 'Следующий участок забирает контейнер', '후공정이 용기를 가져감', 'Keyingi bosqich idishni oladi'],
    ['▤', 'Card returns upstream', 'Карточка возвращается назад', '카드가 전공정으로 돌아감', 'Karta oldingi bosqichga qaytadi'],
    ['▣', 'Upstream refills one container', 'Предыдущий участок восполняет контейнер', '전공정이 용기 하나를 보충함', 'Oldingi bosqich idishni to‘ldiradi'],
  ],
  patients: [
    ['●', 'Count observed visits', 'Считаем фактические посещения', '실제 방문을 집계', 'Haqiqiy tashriflarni sanash'],
    ['●●', 'Combine the selected counts', 'Считаем вклад выбранных наблюдений', '선택한 관측값을 합산', 'Tanlangan kuzatuvlarni birlashtirish'],
    ['●●●', 'Plan next week’s arrivals', 'Планируем приём на следующую неделю', '다음 주 방문 계획', 'Kelasi hafta tashrifini rejalash'],
  ],
  screening: [
    ['●', 'One traveler arrives', 'Приходит пассажир', '승객 한 명 도착', 'Bitta yo‘lovchi keladi'],
    ['◉', 'Scanner processes the traveler', 'Сканер проверяет пассажира', '스캐너에서 검사', 'Skaner yo‘lovchini tekshiradi'],
    ['✓', 'The scanner becomes free', 'Сканер освобождается', '스캐너 사용 가능', 'Skaner bo‘shaydi'],
  ],
  assembly: [
    ['▰', 'A part enters the process', 'Деталь поступает в работу', '부품이 공정에 들어감', 'Detal ishlovga kiradi'],
    ['◆', 'A station works on the unit', 'Участок обрабатывает деталь', '작업장에서 부품 가공', 'Stansiya detalga ishlov beradi'],
    ['✓', 'The unit moves to the next step', 'Деталь переходит на следующий этап', '부품이 다음 단계로 이동', 'Detal keyingi bosqichga o‘tadi'],
  ],
  inspection: [
    ['▰', 'Door arrives at inspection', 'Дверь поступает на контроль', '문이 검사에 들어감', 'Eshik tekshiruvga keladi'],
    ['◉', 'Weigh the door', 'Взвешиваем дверь', '문의 무게를 측정', 'Eshikni tortamiz'],
    ['✓', 'Compare weight with 75–85 kg', 'Сравниваем вес с допуском 75–85 кг', '무게를 75–85kg 규격과 비교', 'Og‘irlikni 75–85 kg talabi bilan solishtiramiz'],
  ],
};

Object.assign(window.BPM_PHOTO_MOTION, {
  eoq: [
    ['6,000', 'A bulk delivery fills the shelf', 'После поставки на полке 6 000 наборов', '대량 입고로 6,000개가 채워짐', 'Yetkazishdan keyin tokchada 6 000 ta'],
    ['3,000', 'The stock reaches the halfway point', 'Половина партии израсходована', '재고가 절반까지 감소', 'Partiyaning yarmi ishlatildi'],
    ['0', 'The batch is used up after 10 weeks', 'Через 10 недель партия израсходована', '10주 후 해당 로트를 모두 사용', 'O‘n haftada partiya tugadi'],
  ],
  rop: [
    ['600', 'At 600 kits the buyer places the order', 'При остатке 600 наборов оформляем заказ', '재고 600개에서 발주', '600 ta qolganda buyurtma beriladi'],
    ['▣', 'The truck travels for one week while kits are issued', 'Груз едет одну неделю. Со склада продолжают выдавать наборы.', '배송 1주 동안 키트가 계속 나감', 'Yuk bir hafta yo‘lda, sarf davom etadi'],
    ['0', 'The old stock reaches zero as the next batch arrives', 'К приезду машины предыдущая партия израсходована', '다음 입고 시점에 기존 재고가 소진됨', 'Keyingi partiya kelganda eski zaxira tugaydi'],
  ],
  'safety-stock': [
    ['20,000', 'Plan for average use during replenishment', 'Закладываем 20 000 ламп на обычный спрос за срок поставки', '평균 조달기간 수요 20,000개를 준비', 'O‘rtacha yetkazish davri talabi 20 000 ta'],
    ['+5,200', 'Reserve lamps for higher-than-average demand', 'Добавляем 5 200 ламп на случай повышенного спроса', '평균보다 높은 수요에 대비해 5,200개 추가', 'Yuqori talab ehtimoli uchun 5 200 ta qo‘shiladi'],
    ['25,200', 'Order when the inventory position reaches this level', 'Отправляем заказ при позиции запаса 25 200', '재고 포지션 25,200개에서 발주', 'Zaxira pozitsiyasi 25 200 da buyurtma'],
  ],
  sma: [
    ['4 W', 'Take the last four observed weeks', 'Берём четыре последние недели с известным фактом', '실적이 있는 최근 4주를 선택', 'So‘nggi to‘rt haqiqiy haftani oling'],
    ['1,605', 'Combine their patient counts', 'Складываем числа пациентов за эти недели', '4주의 환자 수를 합산', 'Haftalardagi bemorlar sonini qo‘shing'],
    ['401.25', 'Divide by four for the next-week forecast', 'Делим сумму на четыре и получаем прогноз', '4로 나누어 다음 주를 예측', 'Yig‘indini to‘rtga bo‘lib prognozni oling'],
  ],
  wma: [
    ['40%', 'Give the newest week the largest share', 'Ставим самый большой вес на последнюю неделю', '최신 주에 가장 큰 비중을 배정', 'Eng yangi haftaga eng katta vaznni bering'],
    ['Σ', 'Multiply each week by its own weight and add', 'Умножаем каждую неделю на её вес и складываем вклады', '주별 가중값을 더함', 'Har haftani o‘z vazniga ko‘paytirib qo‘shing'],
    ['405.4', 'Use the weighted sum as the forecast', 'Взвешенная сумма — прогноз на следующую неделю', '가중합이 다음 주 예측', 'Vaznli yig‘indi keyingi hafta prognozi'],
  ],
  es: [
    ['404', 'Record the actual visits in week 10', 'Фиксируем факт за неделю 10: 404 пациента', '10주차 실제 방문 404명', '10-haftadagi haqiqiy tashriflar: 404'],
    ['40.4+333', 'Combine 10% of the actual and 90% of the old forecast', 'Складываем 10% факта и 90% старого прогноза', '실제의 10%와 이전 예측의 90%를 더함', 'Haqiqiy sonning 10% ini eski prognozning 90% iga qo‘shing'],
    ['373.4', 'Use the result to plan week 11', 'Планируем приём на неделю 11 по новому прогнозу', '결과로 11주차를 계획', 'Natija bilan 11-haftani rejalang'],
  ],
});
