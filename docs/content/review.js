/* Short, localized worked examples. Original figures are animated by the chapter scenes. */
(function () {
  'use strict';
  const { PL, PL_I18N: I18N, BPM_COURSE: UI } = window;
  const languages = ['en', 'ru', 'ko', 'uz'];
  const formula = (value) => `<span class="f">${value}</span>`;
  const cases = [
    {
      id: 'eoq', original: 'c6-eoq', frames: [0, 1, 2, 4, 5], pages: ['Anupindi §6.3–6.5', '128–138'],
      equation: 'TC(Q) = SR/Q + HQ/2 + CR<br>Q* = √(2SR/H)',
      calculation: '√(2 × 130 × 31,200 ÷ 0.90) = 3,002',
      answer: '√(2 × 100 × 120,000 ÷ 0.60) ≈ 6,325',
      photo: 'warehouse',
      copy: {
        en: ['Economic order quantity (EOQ)', 'Centura uses 600 IV kits per week. On the shelf, Q is the size of one delivery. R = 31,200 kits/year, S = $130/order, H = $0.90 per kit-year, C = $3 per kit.', 'Follow the shelf as stock falls from Q to zero. Average cycle inventory is Q/2. The order count is R/Q. Larger batches save on orders and raise the cost of keeping stock. At the EOQ the two annual costs match. CR is constant at a fixed unit price.', 'Use the same time period for R and H. Substitute, take the square root and round the practical order quantity. At about 3,002 kits per delivery the average cycle inventory is about 1,501 kits.', 'Target sells 10,000 toothpaste tubes per month. One order costs $100. At the regular price of $3 per tube, annual holding cost is 20% of the price. How many tubes per order are economical at the regular price?', 'About 6,325 tubes per order. The number describes one batch.'],
        ru: ['Экономичный размер заказа (EOQ)', 'Centura расходует 600 наборов для капельниц в неделю. Q — размер одной поставки, R = 31 200 наборов в год, S = $130 за заказ, H = $0,90 за хранение одного набора в год, C = $3 за набор.', 'Следи за полкой. Запас падает с Q до нуля, поэтому средний циклический запас равен Q/2. За год нужно R/Q заказов. Большая партия экономит на заказах и повышает затраты на хранение. При EOQ эти два годовых расхода равны. При фиксированной цене CR постоянно.', 'Вырази R и H за один период. Подставь числа, извлеки корень и округли. При поставке 3 002 наборов средний циклический запас около 1 501 набора.', 'Target продаёт 10 000 тюбиков пасты в месяц. Оформление одного заказа стоит $100. Закупочная цена без скидки — $3 за тюбик. Хранение за год стоит 20% закупочной цены. Найди экономичный размер одного заказа при обычной цене и округли до целого тюбика.', 'Около 6 325 тюбиков в одной партии.'],
        ko: ['경제적 주문량 (EOQ)', 'Centura는 정맥주사 키트를 주당 600개 사용합니다. Q는 한 번에 받는 수량, R은 연 31,200개, S는 주문당 $130, H는 키트 한 개의 연간 보유비 $0.90, C는 개당 $3입니다.', '선반의 재고가 Q에서 0으로 줄어듭니다. 평균 순환재고는 Q/2이고 연간 주문 횟수는 R/Q입니다. 주문량이 늘면 주문비는 줄고 보유비는 늘며, EOQ에서 두 연간 비용이 같습니다. 단가가 일정하면 CR은 고정입니다.', 'R과 H의 기간 단위를 맞춘 뒤 대입하고 제곱근을 구하세요. 약 3,002개를 한 번에 주문하면 평균 순환재고는 약 1,501개입니다.', 'Target은 치약을 월 10,000개 판매합니다. 주문비는 건당 $100입니다. 정상 매입가가 개당 $3이고 연간 보유비율은 20%입니다. 정상 가격에서 경제적 1회 주문량은 몇 개인가요?', '한 번에 약 6,325개를 주문합니다.'],
        uz: ['Iqtisodiy buyurtma miqdori (EOQ)', 'Centura haftasiga 600 ta tomir ichiga yuborish to‘plamini ishlatadi. Q — bir yetkazib berish hajmi, R = yiliga 31 200 ta, S = buyurtmaga $130, H = bir to‘plamni bir yil saqlashga $0,90, C = donasiga $3.', 'Tokchadagi zaxira Q dan nolgacha kamayadi. O‘rtacha sikl zaxirasi Q/2, yiliga buyurtmalar soni R/Q. Katta partiya buyurtma xarajatini kamaytirib, saqlash xarajatini oshiradi. EOQda bu ikki yillik xarajat teng. Narx o‘zgarmasa, CR ham o‘zgarmaydi.', 'R va H uchun bir xil vaqt birligini tanlang, qiymatlarni qo‘ying va kvadrat ildiz oling. Partiya taxminan 3 002 ta bo‘lsa, o‘rtacha sikl zaxirasi 1 501 ta.', 'Target oyiga 10 000 ta tish pastasi sotadi. Buyurtma $100, chegirmasiz narx donasiga $3 va yillik saqlash narxning 20% ini tashkil etadi. Odatdagi narxda har safar nechta buyurtma berish kerak?', 'Har bir partiyada taxminan 6 325 ta tyubik.'],
      },
    },
    {
      id: 'rop', original: 'c6-rop', frames: [0, 2, 3, 4, 5], pages: ['Anupindi §6.6', '138–140'],
      equation: {
        en: 'ROP = L × R<br>IP = on hand + on order − backorders',
        ru: 'ROP = L × R<br>IP = на полке + в пути − невыполненные заказы',
        ko: 'ROP = L × R<br>IP = 보유 재고 + 발주 잔량 − 이월 주문',
        uz: 'ROP = L × R<br>IP = tokchada + yo‘lda − bajarilmagan buyurtmalar',
      },
      calculation: '1 × 600 = 600<br>6 × 600 = 3,600 = 598 + 3,002',
      answer: '8 × 600 − 3,002 = 1,798',
      photo: 'restock',
      copy: {
        en: ['Reorder point (ROP)', 'In the Centura warehouse, 600 kits leave each week. L is delivery lead time in weeks, R is usage per week. A truck is on its way while the shelf stock continues to fall.', 'Multiply the time you wait by the units used per time period. That is the demand the available stock and open orders must cover. The reorder point is compared with inventory position (IP), which includes kits on order and subtracts unfilled backorders.', 'With one week of lead time, order when IP reaches 600. With six weeks, order at IP = 3,600. The scene shows 598 on the shelf and 3,002 already ordered. One delivery does not change inventory position when it moves kits from on order to on hand.', 'Suppose the lead time is eight weeks. At the reorder point exactly 3,002 kits are on order and there are no backorders. How many kits are physically on the shelf?', 'The threshold is 4,800 kits in inventory position. Subtract the open order to find 1,798 kits on the shelf.'],
        ru: ['Точка повторного заказа (ROP)', 'Со склада Centura уходит 600 наборов в неделю. L — время поставки в неделях, R — расход за неделю. Пока грузовик едет, запас на полке уменьшается.', 'Умножь срок поставки на расход за период. Получишь спрос за время ожидания. С ROP сравнивай позицию запаса (IP). Сложи запас на полке и товары в пути, затем вычти невыполненные заказы покупателей.', 'При L = 1 закажи при IP = 600. При L = 6 порог равен 3 600. На сцене 598 наборов на полке и 3 002 в пути. При получении поставки наборы перемещаются с одной части IP в другую, поэтому IP в момент доставки сохраняется.', 'Срок поставки восемь недель. В момент достижения порога в пути ровно 3 002 набора, невыполненных заказов покупателей нет. Сколько наборов на полке?', 'Порог IP равен 4 800. Вычти наборы в пути и получишь 1 798 на полке.'],
        ko: ['재주문점 (ROP)', 'Centura 창고에서는 매주 키트 600개가 나갑니다. L은 주 단위 조달기간, R은 주당 사용량입니다. 트럭이 이동하는 동안 선반 재고는 감소합니다.', '조달기간에 기간당 사용량을 곱하면 입고를 기다리는 동안의 수요가 됩니다. 재주문점은 재고 포지션(IP)과 비교합니다. 보유량과 발주 잔량을 더하고 미충족 이월 주문을 뺍니다.', 'L이 1주면 IP가 600일 때 발주합니다. 6주라면 기준은 3,600개입니다. 선반에 598개, 발주 잔량은 3,002개입니다. 입고 시 발주 잔량이 보유량으로 옮겨가므로 IP는 그대로입니다.', '조달기간이 8주입니다. 재주문점에서 이미 발주한 키트는 3,002개이고 이월 주문은 없습니다. 선반에 몇 개가 있나요?', 'IP 기준은 4,800개입니다. 발주 잔량을 빼면 선반에 1,798개가 있습니다.'],
        uz: ['Qayta buyurtma nuqtasi (ROP)', 'Centura omboridan haftasiga 600 ta to‘plam chiqadi. L — yetkazish muddati haftalarda, R — haftalik sarf. Yuk mashinasi yo‘lda bo‘lganida tokchadagi zaxira kamayadi.', 'Kutish muddatini bir davrdagi sarfga ko‘paytiring. Bu yetkazish davridagi talabdir. ROPni zaxira pozitsiyasi (IP) bilan solishtiring. Tokchadagi va buyurtma qilingan miqdorni qo‘shing, bajarilmagan mijoz buyurtmalarini ayiring.', 'Bir hafta uchun IP = 600 da buyurtma bering. Olti hafta uchun chegara 3 600. Sahnada 598 ta tokchada, 3 002 ta yo‘lda. Yuk kelganda to‘plamlar yo‘ldagi qismdan tokchadagi qismga o‘tadi va IP o‘zgarmaydi.', 'Yetkazish sakkiz hafta. Chegaraga yetganda 3 002 ta to‘plam yo‘lda, bajarilmagan mijoz buyurtmasi yo‘q. Tokchada nechta to‘plam bor?', 'IP chegarasi 4 800 ta. Yo‘ldagi to‘plamlarni ayiring, tokchada 1 798 ta qoladi.'],
      },
    },
    {
      id: 'news', original: 'c7-news', frames: [1, 2, 4, 7, 8], pages: ['Anupindi §7.3', '163–170'],
      equation: 'MB = p − c<br>MC = c − v<br>SL* = MB/(MB + MC)',
      calculation: 'MB = 2,500 − 1,800 = 700<br>MC = 1,800 − 1,700 = 100<br>SL* = 700/(700 + 100) = 87.5%',
      answer: 'MC = 1,800 − 1,100 = 700<br>SL* = 700/(700 + 700) = 50%',
      photo: 'seasonal',
      copy: {
        en: ['Newsvendor and the critical ratio', 'Big George orders TVs once, before demand is known. The sale price p is $2,500, purchase cost c is $1,800 and salvage value v is $1,700. When 180 TVs are ordered and 150 sell, 30 are left for salvage.', 'Think about one extra TV. If it sells, the marginal benefit MB is $700. If it is salvaged, the marginal cost MC is $100. The fraction MB/(MB+MC) is the target probability of covering all demand.', 'Accumulate the demand probabilities from smallest to largest. Select the first order quantity whose cumulative probability reaches 87.5%. In the book’s discrete Big George example that is 180 TVs.', 'The supplier now offers only $1,100 for each unsold TV. What is the new critical ratio? Enter a percentage.', 'The cost of a leftover rises to $700. A 50% critical ratio leads to 150 TVs using the book’s demand distribution.'],
        ru: ['Newsvendor и критическая доля', 'Big George закупает телевизоры один раз до того, как узнает спрос. Цена продажи p = $2 500, закупочная цена c = $1 800, цена реализации остатка v = $1 700. Заказали 180 и продали 150. Оставшиеся 30 уйдут по цене реализации остатка.', 'Представь один дополнительный телевизор. При продаже он приносит предельную выгоду MB = $700. При реализации остатка он приносит предельный убыток MC = $100. Доля MB/(MB+MC) задаёт целевую вероятность покрыть весь спрос.', 'Суммируй вероятности спроса от меньших значений к большим. Возьми первое количество, на котором накопленная вероятность достигает 87,5%. По таблице Big George это 180 телевизоров.', 'За непроданный телевизор теперь возвращают только $1 100. Найди новую критическую долю в процентах.', 'Потеря от остатка выросла до $700. Критическая доля 50% соответствует 150 телевизорам по распределению спроса из книги.'],
        ko: ['뉴스벤더와 임계비율', 'Big George는 수요를 알기 전에 TV를 한 번 주문합니다. 판매가 p = $2,500, 매입가 c = $1,800, 잔존가치 v = $1,700입니다. 180대를 주문하고 150대를 팔면 30대가 남습니다.', 'TV를 한 대 추가한다고 생각하세요. 팔리면 한계편익 MB는 $700, 남으면 한계비용 MC는 $100입니다. MB/(MB+MC)는 모든 수요를 충족할 목표 확률입니다.', '작은 수요부터 확률을 누적하세요. 누적확률이 87.5%에 처음 도달하는 주문량을 선택합니다. 교재의 Big George 이산 수요 예에서는 180대입니다.', '팔리지 않은 TV 한 대의 잔존가치가 $1,100으로 내려갑니다. 새 임계비율을 백분율로 입력하세요.', '남은 한 대의 비용은 $700입니다. 교재 수요분포에서 임계비율 50%에 해당하는 주문량은 150대입니다.'],
        uz: ['Newsvendor va kritik nisbat', 'Big George talab ma’lum bo‘lishidan oldin televizorga bir marta buyurtma beradi. Sotuv narxi p = $2 500, xarid narxi c = $1 800, qoldiq qiymati v = $1 700. 180 ta olinib 150 tasi sotilsa, 30 tasi qoldiq bo‘ladi.', 'Bitta ortiqcha televizorni tasavvur qiling. Sotilsa chegaraviy foyda MB = $700, qoldiq bo‘lsa chegaraviy xarajat MC = $100. MB/(MB+MC) — butun talabni qoplashning maqsadli ehtimoli.', 'Ehtimollarni eng kichik talabdan boshlab yig‘ing. Yig‘indi ehtimol 87,5% ga birinchi marta yetgan miqdorni tanlang. Kitobdagi Big George misolida bu 180 ta.', 'Sotilmagan televizordan endi $1 100 qaytariladi. Yangi kritik nisbatni foizda kiriting.', 'Qoldiq xarajati $700 ga chiqadi. Kitobdagi talab taqsimotida 50% kritik nisbat 150 ta televizorga mos keladi.'],
      },
    },
    {
      id: 'lean', original: 'c10-pull', exampleKind: 'sim', frames: [1, 3, 3, 5, 6], pages: ['Anupindi §10.4.2', '281–284'],
      equation: 'N = d × L ÷ C',
      calculation: '60 × 2 ÷ 20 = 6',
      answer: '40 × 3 ÷ 10 = 12',
      photo: 'assembly',
      copy: {
        en: ['Lean · Demand pull and kanban', 'A downstream operator uses one container from the supermarket buffer. Watch the card move back upstream. It authorizes replacing the consumed container.', 'd is the downstream demand per hour, L is the replenishment time in hours and C is units per container. Multiplying d by L gives the units consumed while the next container is being made. Dividing by C converts units to cards.', 'At 60 units per hour and two hours to refill, the loop must cover 120 units. At 20 per container, plan for six cards. Where fractions occur, round up to a whole container.', 'The next station uses 40 pieces per hour. Replenishment takes three hours and each container holds ten pieces. How many cards cover the replenishment time?', 'The next station needs 120 pieces during replenishment. Each container holds 10 pieces, so the loop needs 12 cards.'],
        ru: ['Lean · Вытягивание и канбан', 'Следующий участок забирает контейнер из промежуточного запаса. Следи, как карточка возвращается на предыдущий участок и разрешает восполнить использованный контейнер.', 'd — расход следующего участка за час, L — время пополнения в часах, C — деталей в контейнере. Произведение d × L даёт расход за время ожидания. Деление на C переводит детали в контейнеры и карточки.', 'При расходе 60 деталей в час и пополнении за два часа нужно покрыть 120 деталей. При 20 деталях в контейнере требуется шесть карточек. Дробный результат округляй вверх до целого контейнера.', 'Следующий участок тратит 40 деталей в час. Пополнение занимает три часа, в контейнере 10 деталей. Сколько нужно карточек?', 'За время пополнения уйдут 120 деталей. По 10 в контейнере — 12 карточек.'],
        ko: ['린 운영 · 수요 견인과 칸반', '후공정 작업자가 중간 재고에서 용기 하나를 꺼냅니다. 카드가 전공정으로 돌아가는 것을 보세요. 카드는 사용한 용기 하나를 보충하라는 신호입니다.', 'd는 후공정의 시간당 수요, L은 시간 단위 보충기간, C는 용기 하나의 수량입니다. d × L은 보충을 기다리는 동안의 소비량입니다. C로 나누면 필요한 카드 수가 됩니다.', '시간당 60개, 보충기간 2시간이면 120개가 필요합니다. 용기당 20개이므로 카드 6장이 필요합니다. 소수는 올림해 용기 수를 정합니다.', '후공정은 시간당 40개를 사용합니다. 보충에 3시간이 걸리고 용기 하나에 10개가 들어갑니다. 카드가 몇 장 필요한가요?', '보충 중 120개를 사용합니다. 용기 하나에 10개이므로 12장이 필요합니다.'],
        uz: ['Tejamkor ishlab chiqarish · Talabga tortish va kanban', 'Keyingi bosqich oraliq zaxiradan bitta idishni oladi. Kartaning oldingi bosqichga qaytishini kuzating. U ishlatilgan idishni to‘ldirishga ruxsat beradi.', 'd — keyingi bosqichning soatlik talabi, L — to‘ldirish vaqti soatlarda, C — idishdagi detallar soni. d × L kutish davridagi sarfni beradi. C ga bo‘lsangiz, idish va kartalar soni chiqadi.', 'Soatiga 60 dona va ikki soat to‘ldirish vaqti uchun 120 dona kerak. Har idishda 20 dona bo‘lsa, olti karta zarur. Kasrli natijani butun idishgacha yuqoriga yaxlitlang.', 'Keyingi bosqich soatiga 40 dona sarflaydi. To‘ldirish uch soat davom etadi, bir idishda o‘nta detal bor. Nechta karta kerak?', 'To‘ldirish vaqtida 120 dona sarflanadi. Idishda 10 tadan bo‘lsa, 12 karta kerak.'],
      },
    },
    {
      id: 'sma', original: 'fc-sma', frames: [0, 1, 1, 4, 5], pages: ['Cachon & Terwiesch §13.3', '270–271'],
      equation: 'ŷ<sub>t+1</sub> = (y<sub>t</sub> + … + y<sub>t−T+1</sub>) ÷ T',
      calculation: '(404 + 419 + 399 + 383) ÷ 4 = 1,605 ÷ 4 = 401.25',
      answer: '(404 + 419 + 399) ÷ 3 = 407.33',
      photo: 'hospital',
      copy: {
        en: ['Simple moving average (SMA)', 'An average US hospital wants to estimate flu-related visits in week 11. Each group of people is one week of actual observations. T is the window length. yₜ is the actual count in week t and ŷₜ₊₁ is the next forecast.', 'Start at week 10 and take just four weeks. Watch their equal shares join in week 11. Each week in the window contributes ¼, each week outside it contributes zero.', 'Add the counts for weeks 7 through 10, divide by four, and read 401.25 as a forecast of patients. At the next update add week 11 and drop week 7.', 'Use a three-week window to forecast week 11. Round to two decimals.', 'Use weeks 8–10, which are the last three known observations. The forecast is 407.33 patients.'],
        ru: ['Простая скользящая средняя (SMA)', 'Больница в США оценивает число пациентов с гриппом на 11-й неделе. Каждая группа людей — фактические наблюдения за неделю. T — размер окна, yₜ — факт недели t, ŷₜ₊₁ — прогноз на следующую неделю.', 'Начни с недели 10 и возьми последние четыре недели. Смотри, как их равные доли объединяются. Каждая неделя внутри окна вносит четверть, а за пределами окна — ноль.', 'Сложи значения недель 7–10 и раздели на четыре. 401,25 — прогноз числа пациентов. Когда придёт факт за неделю 11, добавь его и убери неделю 7.', 'Найди прогноз на неделю 11 по трёхнедельному окну. Округли до двух знаков.', 'Возьми недели 8–10, последние три известных наблюдения. Прогноз равен 407,33 пациента.'],
        ko: ['단순 이동평균 (SMA)', '미국의 한 평균적인 병원이 11주차 독감 환자 수를 예측합니다. 사람들의 각 그룹은 한 주의 실적입니다. T는 이동 구간의 길이, yₜ는 t주의 실제 인원, ŷₜ₊₁은 다음 주 예측입니다.', '10주차에서 거꾸로 네 주를 선택하세요. 각 주의 같은 비중이 11주차에 합쳐집니다. 구간 안의 각 주는 ¼, 밖의 주는 0을 기여합니다.', '7–10주차를 더하고 4로 나누면 예측은 401.25명입니다. 다음 갱신에서는 11주차를 추가하고 7주차를 뺍니다.', '3주 이동평균으로 11주차를 예측하세요. 소수 둘째 자리까지 반올림하세요.', '마지막 관측값인 8–10주차를 사용합니다. 예측치는 407.33명입니다.'],
        uz: ['Oddiy sirg‘aluvchi o‘rtacha (SMA)', 'AQShdagi o‘rtacha shifoxona 11-hafta gripp bemorlari sonini prognozlaydi. Har bir odamlar guruhi bir haftalik kuzatuv. T — oyna uzunligi, yₜ — t-haftadagi haqiqiy son, ŷₜ₊₁ — keyingi hafta prognozi.', '10-haftadan boshlab oxirgi to‘rt haftani oling. Teng ulushlarning 11-haftada birlashishini kuzating. Oyna ichidagi har hafta ¼, tashqaridagisi nol ulush beradi.', '7–10-hafta sonlarini qo‘shib to‘rtga bo‘ling. 401,25 — bemorlar soni prognozi. 11-hafta ma’lum bo‘lganda uni qo‘shib, 7-haftani chiqarib tashlang.', 'Uch haftalik oyna bilan 11-haftani prognozlang. Ikki kasr xonasigacha yaxlitlang.', 'Oxirgi uch kuzatuv, ya’ni 8–10-haftalarni oling. Prognoz 407,33 bemor.'],
      },
    },
    {
      id: 'wma', original: 'fc-wma', exampleKind: 'sim', frames: [0, 1, 1, 4, 5], pages: ['Cachon & Terwiesch §13.3', '270–272'],
      equation: 'ŷₜ₊₁ = w₁yₜ + w₂yₜ₋₁ + …<br>Σwᵢ = 1',
      calculation: '0.4 × 404 + 0.3 × 419 + 0.2 × 399 + 0.1 × 383 = 405.4',
      answer: '0.5 × 404 + 0.3 × 419 + 0.2 × 399 = 407.5',
      photo: 'hospital',
      copy: {
        en: ['Weighted moving average (WMA)', 'Keep the hospital demand from Table 13.8. This exercise uses custom weights to extend the equal-weight moving average and weighted-average reasoning in §13.3.', 'Match the first weight to the newest observation. Each group sends its weighted share to the forecast. The weights add to one so the forecast stays in units of patients.', 'Multiply each of the four counts by its own weight, then sum. There is no further division when weights add to one. The forecast is 405.4 patients.', 'Use weights 0.5, 0.3 and 0.2 on the three latest weeks, newest first. What is the forecast for week 11?', 'Multiply 404, 419 and 399 by the respective weights and add. The result is 407.5 patients.'],
        ru: ['Взвешенная скользящая средняя (WMA)', 'Используем спрос больницы из таблицы 13.8. В этом упражнении веса заданы для практики на основе обычной скользящей средней и взвешивания из §13.3.', 'Первый вес соответствует самой свежей неделе. Каждая группа отдаёт в прогноз свою долю. Сумма весов равна единице, поэтому результат измеряется в пациентах.', 'Умножь каждое из четырёх значений на его вес и сложи. При сумме весов один дополнительного деления нет. Получаем прогноз 405,4 пациента.', 'Дай трём последним неделям веса 0,5, 0,3 и 0,2 от самой свежей к более ранней. Найди прогноз на неделю 11.', 'Умножь 404, 419 и 399 на соответствующие веса и сложи. Получается 407,5 пациента.'],
        ko: ['가중 이동평균 (WMA)', '표 13.8의 병원 수요를 사용합니다. 이 연습에서는 §13.3의 이동평균과 가중평균 개념을 응용해 별도의 연습용 가중치를 정했습니다.', '첫 가중치를 가장 최근 관측값에 연결합니다. 각 그룹은 가중치를 곱한 몫을 예측에 보탭니다. 가중치 합이 1이므로 결과의 단위는 환자 수입니다.', '네 값에 각각의 가중치를 곱하고 더합니다. 가중치 합이 1이면 다시 나누는 과정이 없습니다. 예측은 405.4명입니다.', '가장 최근 주부터 0.5, 0.3, 0.2를 곱하세요. 11주차 예측은 얼마인가요?', '404, 419, 399에 각 가중치를 곱해 더하면 407.5명입니다.'],
        uz: ['Vaznli sirg‘aluvchi o‘rtacha (WMA)', '13.8-jadvaldagi shifoxona ma’lumotidan foydalaning. Mashqdagi vaznlar §13.3 dagi sirg‘aluvchi va vaznli o‘rtachani qo‘llash uchun tanlangan.', 'Birinchi vaznni eng yangi kuzatuvga bog‘lang. Har guruh prognozga vaznli ulushini beradi. Vaznlar yig‘indisi bir bo‘lgani uchun natija bemorlar sonida chiqadi.', 'To‘rtta sonni o‘z vazniga ko‘paytirib yig‘ing. Vaznlarning yig‘indisi bir bo‘lsa, qayta bo‘lmaysiz. Prognoz 405,4 bemor.', 'Eng yangi haftadan boshlab 0,5, 0,3 va 0,2 vaznlarini qo‘llang. 11-hafta prognozi qancha?', '404, 419 va 399 ni tegishli vaznlariga ko‘paytirib qo‘shing. Natija 407,5 bemor.'],
      },
    },
    {
      id: 'es', original: 'fc-es', frames: [0, 1, 1, 4, 5], pages: ['Cachon & Terwiesch §13.3', '271–273'],
      equation: 'ŷₜ₊₁ = αyₜ + (1−α)ŷₜ',
      calculation: '0.1 × 404 + 0.9 × 370 = 40.4 + 333 = 373.4',
      answer: '0.5 × 404 + 0.5 × 402.55 = 403.275 ≈ 403.28',
      photo: 'hospital',
      copy: {
        en: ['Exponential smoothing (ES)', 'In week 10, the hospital observed 404 patients. The previous forecast for that same week was 370. The two crowds represent the actual yₜ and the old forecast ŷₜ.', 'The smoothing parameter α is the share of the current observation in the next forecast. The remaining share comes from the old forecast, which carries past information. Larger α responds more quickly to changes.', 'Keep 10% of the actual group and 90% of the forecast group. Their contributions are 40.4 and 333 patients, giving a week-11 forecast of 373.4.', 'If the given week-10 forecast is 402.55 and α = 0.5, update it with actual demand 404. Round to two decimals.', 'Use the supplied old forecast. The next forecast is 403.28 patients.'],
        ru: ['Экспоненциальное сглаживание (ES)', 'За неделю 10 в больнице было 404 пациента. На ту же неделю прогноз был 370. Две группы на сцене — факт yₜ и прежний прогноз ŷₜ.', 'Параметр сглаживания α — доля текущего факта в следующем прогнозе. Остальная доля приходит из старого прогноза, который хранит историю. Чем больше α, тем быстрее реакция на изменения.', 'Возьми 10% от факта и 90% от прогноза. Получается 40,4 и 333 пациента. В сумме прогноз на неделю 11 равен 373,4.', 'Для недели 10 дан прогноз 402,55, факт 404 и α = 0,5. Вычисли следующий прогноз. Округли до двух знаков.', 'Подставь именно данный прежний прогноз. Новый прогноз — 403,28 пациента.'],
        ko: ['지수평활법 (ES)', '10주차 실제 환자는 404명이었습니다. 같은 주에 대한 이전 예측은 370명이었습니다. 두 그룹은 실제 수요 yₜ와 이전 예측 ŷₜ를 뜻합니다.', '평활계수 α는 최신 실측값의 비중입니다. 나머지 비중은 과거 자료가 담긴 이전 예측에 주어집니다. α가 클수록 변화에 더 빠르게 반응합니다.', '실제 그룹의 10%와 이전 예측 그룹의 90%를 더합니다. 40.4명과 333명을 합하면 11주차 예측은 373.4명입니다.', '10주차 예측이 402.55명, 실제 수요가 404명, α가 0.5일 때 다음 예측을 구하세요. 소수 둘째 자리까지 반올림하세요.', '주어진 이전 예측을 사용합니다. 새 예측은 403.28명입니다.'],
        uz: ['Eksponensial tekislash (ES)', '10-haftada 404 bemor keldi. Aynan shu hafta uchun avvalgi prognoz 370 edi. Ikki guruh haqiqiy yₜ va eski prognoz ŷₜ ni ifodalaydi.', 'Tekislash parametri α — yangi prognozdagi joriy haqiqiy son ulushi. Qolgan qismi tarixni aks ettirgan eski prognozdan olinadi. α katta bo‘lsa, prognoz o‘zgarishga tez javob beradi.', 'Haqiqiy guruhdan 10%, eski prognozdan 90% oling. 40,4 va 333 qo‘shilib, 11-haftaga 373,4 bemor prognoz qilinadi.', '10-hafta uchun 402,55 prognoz, 404 haqiqiy talab va α = 0,5 berilgan. Keyingi prognozni ikki kasr xonasigacha hisoblang.', 'Berilgan eski prognozni qo‘llang. Yangi natija 403,28 bemor.'],
      },
    },
  ];

  const bufferChoices = {
    en: ['Activity', 'Buffer', 'Resource'],
    ru: ['Операция', 'Буфер', 'Ресурс'],
    ko: ['활동', '버퍼', '자원'],
    uz: ['Faoliyat', 'Bufer', 'Resurs'],
  };
  const practiceUnits = {
    eoq: ['tubes', 'тюбиках', '개', 'tyubik'],
    rop: ['kits', 'наборах', '키트 수', 'to‘plam'],
    lean: ['cards', 'карточках', '카드 수', 'karta'],
    sma: ['patients', 'пациентах', '명', 'bemor'],
    wma: ['patients', 'пациентах', '명', 'bemor'],
    es: ['patients', 'пациентах', '명', 'bemor'],
    'news-normal': ['TVs', 'телевизорах', '대', 'televizor'],
    'safety-stock': ['lamps', 'лампах', '램프 수', 'lampa'],
    critical: ['minutes', 'минутах', '분', 'daqiqa'],
    capacity: ['claims/hour', 'заявлениях в час', '건/시간', 'ariza/soat'],
  };
  function register(entry, index) {
    const original = PL.lessons.find((lesson) => lesson.id === entry.original);
    const id = 'review-' + entry.id;
    const kinds = ['concept', 'formula', entry.exampleKind || 'example', 'task', 'solution'];
    const textFor = (lang) => {
      const [title, setup, why, interpretation, task, conclusion] = entry.copy[lang];
      const ui = UI[lang];
      return {
        title,
        steps: [
          { label: ui.setup, body: [setup] },
          { label: ui.equation, body: [formula(typeof entry.equation === 'string' ? entry.equation : entry.equation[lang]), why] },
          { label: ui.solve, body: [formula(entry.calculation), interpretation] },
          { label: I18N[lang].kinds.task, body: [task], unit: entry.id === 'news' || entry.id === 'strategy' || entry.id === 'queues' ? '%' : practiceUnits[entry.id.replace(/-chapter$/, '')]?.[languages.indexOf(lang)] || '', choices: entry.id === 'process' ? bufferChoices[lang] : entry.choices?.[lang] },
          { label: I18N[lang].kinds.solution, body: [formula(entry.answer), conclusion] },
        ],
      };
    };
    const en = textFor('en');
    PL.lesson(id, {
      part: entry.part || 'exam', order: entry.order ?? index, title: en.title, reviewOf: original.id, pages: entry.pages, photo: entry.photo, floor: original.floor,
      steps: entry.frames.map((index, i) => {
        const { dur, loop, objs } = original.steps[index];
        let task = i === 3 ? original.steps[index].task : undefined;
        if (i === 3 && entry.id === 'news') task = { answer: 50, tol: 0.01 };
        if (i === 3 && entry.id === 'process') task = { choices: [0, 1, 2], answer: 1 };
        if (i === 3 && entry.choices) task = { ...task, choices: entry.choices.en };
        return { kind: kinds[i], dur, loop, objs, task, text: en.steps[i] };
      }),
    });
    languages.slice(1).forEach((lang) => { I18N[lang].lessons[id] = textFor(lang); });
  }
  cases.forEach(register);
  const entries = { eoq: 'ch6', lean: 'ch10', sma: 'fc', wma: 'fc', es: 'fc' };
  cases.filter((item) => entries[item.id]).forEach((item, index) => {
    register({ ...item, id: item.id + '-chapter', part: entries[item.id], order: -10 + index }, index);
  });
  PL.registerReview = register;
})();
