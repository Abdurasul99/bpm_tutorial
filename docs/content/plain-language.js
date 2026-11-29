/* Short questions and plain-language meanings. Order: English, Russian, Korean, Uzbek. */
window.BPM_PLAIN = {
  eoq: [
    ['How many kits should we buy in one order?', 'Сколько наборов купить за один раз?', '한 번에 키트를 몇 개 주문할까?', 'Bir safar nechta to‘plam buyurtma qilamiz?'],
    ['A small order means more orders. A large order means more stock to store. EOQ finds the batch size with the lowest combined cost.', 'Маленькая партия — чаще платим за оформление. Большая — больше тратим на хранение. EOQ находит размер партии с наименьшими общими затратами.', '작게 주문하면 주문 횟수가 늘고, 많이 주문하면 보유비가 늘어요. EOQ는 두 비용의 합이 가장 작은 주문량이에요.', 'Kichik partiyada buyurtma tez-tez beriladi. Katta partiyani saqlash qimmat. EOQ ikkala xarajat yig‘indisi eng kichik miqdorni topadi.'],
  ],
  rop: [
    ['When should we send the next order?', 'Когда отправить следующий заказ?', '다음 주문은 언제 할까?', 'Keyingi buyurtmani qachon beramiz?'],
    ['The warehouse keeps using kits while the truck travels. ROP is the stock threshold at which we send another order.', 'Пока машина едет, наборы продолжают расходоваться. ROP — порог запаса, при котором пора отправить следующий заказ.', '트럭이 오는 동안에도 키트를 계속 써요. ROP는 새 주문을 넣는 재고 기준점이에요.', 'Yuk yo‘lda bo‘lganda ham to‘plamlar sarflanadi. ROP — yangi buyurtma berish kerak bo‘lgan zaxira chegarasi.'],
  ],
  news: [
    ['How many TVs should the store order for one season?', 'Сколько телевизоров заказать на один сезон?', '한 시즌에 TV를 몇 대 주문할까?', 'Bir mavsumga nechta televizor buyurtma qilamiz?'],
    ['The store orders once before it knows demand. An extra TV earns money if it sells and loses money if it is cleared at the end.', 'Магазин заказывает один раз, пока спрос неизвестен. Лишний телевизор принесёт прибыль, если его купят, или убыток, если его придётся распродать.', '수요를 알기 전에 한 번 주문해요. TV를 한 대 더 들여오면 팔릴 때 이익, 남을 때 손실이 생겨요.', 'Do‘kon talabni bilmasdan bir marta buyurtma beradi. Qo‘shimcha televizor sotilsa foyda, qoldiq bo‘lsa zarar keltiradi.'],
  ],
  'news-normal': [
    ['If demand follows a normal distribution, where should the order sit?', 'Как найти размер заказа при нормальном распределении спроса?', '수요가 정규분포라면 주문량을 어떻게 정할까?', 'Talab normal taqsimlansa buyurtma hajmini qanday topamiz?'],
    ['Start with average demand. Use the target probability to decide how far above or below the average to order.', 'Начни со среднего спроса. Целевая вероятность подскажет, на сколько единиц поднять или опустить заказ относительно среднего.', '평균 수요에서 시작해요. 목표 확률을 쓰면 평균보다 몇 대 더 많거나 적게 주문해야 하는지 알 수 있어요.', 'O‘rtacha talabdan boshlang. Maqsadli ehtimol buyurtmani o‘rtachadan qancha oshirish yoki tushirishni ko‘rsatadi.'],
  ],
  lean: [
    ['What tells the upstream station to make more?', 'Что даёт предыдущему участку сигнал начать работу?', '앞 공정은 언제 부품을 더 만들까?', 'Oldingi bosqichga ishlab chiqarish zarurligini nima bildiradi?'],
    ['When the next station uses a container, its card goes back. That card tells the upstream station to refill one container.', 'Следующий участок забрал контейнер — его карточка возвращается назад. Она даёт сигнал восполнить один контейнер.', '다음 공정이 용기를 가져가면 카드를 돌려보내요. 그 카드가 용기 하나를 보충하라는 신호예요.', 'Keyingi bosqich idishni olsa, kartani qaytaradi. Karta bitta idishni to‘ldirishga ruxsat beradi.'],
  ],
  sma: [
    ['What is a simple forecast for next week?', 'Как просто оценить спрос на следующую неделю?', '다음 주 수요를 간단히 어떻게 예측할까?', 'Kelasi hafta talabini sodda usulda qanday hisoblaymiz?'],
    ['Choose a fixed number of recent weeks. Add their actual counts and divide by the number of weeks.', 'Возьми несколько последних недель. Сложи фактические числа и раздели на количество недель.', '최근 몇 주를 골라 실제 수치를 더하고, 선택한 주 수로 나눠요.', 'Oxirgi bir necha haftaning haqiqiy sonlarini qo‘shib, haftalar soniga bo‘ling.'],
  ],
  wma: [
    ['How can newer weeks count more?', 'Как сделать так, чтобы свежие недели влияли сильнее?', '최근 주에 더 큰 비중을 주려면?', 'Yangi haftalarga qanday ko‘proq vazn beramiz?'],
    ['Give each week a weight. Multiply each actual count by its weight and add. All weights together make 1.', 'Назначь каждой неделе вес. Умножь число на его вес и сложи результаты. Все веса вместе дают 1.', '주마다 가중치를 정해 실제 수에 곱하고 더해요. 가중치의 합은 1이에요.', 'Har haftaga vazn bering. Har haqiqiy sonni vazniga ko‘paytirib qo‘shing. Vaznlar yig‘indisi 1.'],
  ],
  es: [
    ['We have an old forecast and a new result. How do we update?', 'Есть старый прогноз и новый факт. Как обновить прогноз?', '이전 예측을 최신 실적으로 어떻게 갱신할까?', 'Eski prognozni yangi haqiqiy natija bilan qanday yangilaymiz?'],
    ['Mix the latest actual count with the old forecast. Alpha is the share given to the latest actual.', 'Смешай последний факт со старым прогнозом. α — доля нового факта в этом расчёте.', '최신 실적과 이전 예측을 섞어요. α는 최신 실적에 주는 비중이에요.', 'Oxirgi haqiqiy natija bilan eski prognozni aralashtiring. α — oxirgi haqiqiy natija ulushi.'],
  ],
  'safety-stock': [
    ['How much extra stock should we keep?', 'Сколько запаса добавить на случай повышенного спроса?', '수요가 늘 때를 대비해 재고를 얼마나 더 둘까?', 'Talab ortishi uchun qancha qo‘shimcha zaxira kerak?'],
    ['We expect some demand during delivery. Safety stock adds extra units for times when demand is higher than expected.', 'На время доставки нужен запас под обычный спрос. Страховой запас — дополнительные единицы на случай, если спрос окажется выше.', '입고까지 예상 수요만큼 필요해요. 안전재고는 실제 수요가 더 높을 때를 위한 추가 수량이에요.', 'Yetkazish davrida odatdagi talabni qoplang. Sug‘urta zaxirasi talab yuqori chiqqanda ishlatiladigan qo‘shimcha birliklar.'],
  ],
  critical: [
    ['Which chain decides when the shed is ready?', 'Какая цепочка определяет срок готовности сарая?', '어느 작업 경로가 완성 시점을 결정할까?', 'Qaysi ish yo‘li tayyor bo‘lish vaqtini belgilaydi?'],
    ['The roof and base can run in parallel. Assembly waits for both. The longer required path sets the completion time.', 'Крышу и основание делают параллельно. Сборка ждёт обе детали. Более длинная обязательная цепочка задаёт срок готовности.', '지붕과 바닥은 동시에 만들 수 있어요. 조립은 둘 다 기다려요. 더 긴 필수 경로가 완성 시간을 정해요.', 'Tom va asos parallel tayyorlanadi. Yig‘ish ikkalasini kutadi. Uzunroq zarur yo‘l tugash vaqtini belgilaydi.'],
  ],
  capacity: [
    ['Where does the whole process slow down?', 'Какой участок ограничивает выпуск всего процесса?', '어느 작업장이 전체 처리량을 제한할까?', 'Qaysi stansiya butun jarayon chiqishini cheklaydi?'],
    ['Find how many units each required group can handle per hour. The group with the smallest capacity sets the limit.', 'Посчитай, сколько единиц за час обработает каждый обязательный участок. Самая маленькая мощность задаёт предел выпуска.', '필수 작업장마다 시간당 처리능력을 구해요. 가장 낮은 값이 전체 한계예요.', 'Har zarur stansiyaning soatlik quvvatini toping. Eng kichik quvvat chiqish chegarasini belgilaydi.'],
  ],
  queues: [
    ['How busy is the scanner?', 'Насколько занят сканер?', '스캐너는 얼마나 바쁠까?', 'Skaner qanchalik band?'],
    ['Divide the actual rate by the maximum rate to find utilization. Subtract the rates to find spare capacity.', 'Раздели фактический темп на максимальный — это загрузка. Вычти фактический темп из максимального — это резерв.', '실제 처리율을 최대 처리율로 나누면 가동률이에요. 두 처리율의 차이는 여유 용량이에요.', 'Haqiqiy sur’atni maksimal sur’atga bo‘lsangiz bandlik chiqadi. Ikki sur’at farqi — zaxira quvvati.'],
  ],
  capability: [
    ['Can the factory consistently make doors within the weight limits?', 'Укладываются ли двери в допуск по весу?', '문 무게가 규격 범위에 안정적으로 들어올까?', 'Eshiklar vazn talabi ichiga muntazam tushadimi?'],
    ['Compare the spread of the weights with the allowed range. Cpk also checks how close the average is to the nearer limit.', 'Сравни разброс веса дверей с допустимым диапазоном. Cpk ещё учитывает, насколько средний вес близок к ближайшей границе.', '문 무게의 변동 폭과 허용 범위를 비교해요. Cpk는 평균이 가까운 한계에 얼마나 붙어 있는지도 봐요.', 'Eshik vaznlarining tarqalishini ruxsat oralig‘iga solishtiring. Cpk o‘rtacha eng yaqin chegaraga qanchalik yaqinligini ham hisobga oladi.'],
  ],
  little: [
    ['How long does one garage spend in stock, on average?', 'Сколько времени гараж в среднем проводит на складе?', '차고 한 개가 창고에 평균 얼마나 머물까?', 'Bitta garaj omborda o‘rtacha qancha vaqt turadi?'],
    ['Count what is inside on average. Divide by the average number leaving per week to get the average time in weeks.', 'Возьми средний запас и раздели на средний выпуск за неделю. Получишь среднее время на складе в неделях.', '평균 재고를 주당 평균 출고량으로 나누면 평균 체류 주 수가 나와요.', 'O‘rtacha zaxirani haftalik o‘rtacha chiqishga bo‘ling. Ombordagi o‘rtacha vaqt haftada chiqadi.'],
  ],
  takt: [
    ['How often should one car roll off the line?', 'Как часто с линии должен выходить один автомобиль?', '자동차가 얼마마다 한 대씩 나와야 할까?', 'Liniyadan har qancha vaqtda bitta avtomobil chiqishi kerak?'],
    ['Divide the available production time by demand. The result is the pace the line needs to keep.', 'Раздели доступное рабочее время на спрос. Получишь интервал между готовыми автомобилями, чтобы успеть выполнить спрос.', '가용 작업시간을 수요량으로 나눠요. 라인이 맞춰야 할 생산 간격이에요.', 'Mavjud ish vaqtini talabga bo‘ling. Liniya ushlashi kerak bo‘lgan chiqish oralig‘i shu.'],
  ],
  buildup: [
    ['How many people will be waiting at the end of the rush?', 'Сколько людей будет в очереди к концу часа пик?', '혼잡 시간이 끝나면 몇 명이 기다릴까?', 'Tig‘iz davr oxirida navbatda nechta odam qoladi?'],
    ['Subtract departures from arrivals per minute. Multiply the difference by the length of the rush and add the starting queue.', 'Вычти число прошедших контроль из числа пришедших за минуту. Умножь прирост на длительность пика и прибавь очередь в начале.', '분당 출발을 도착에서 빼요. 그 차이에 혼잡 시간을 곱하고 처음 대기 인원을 더해요.', 'Daqiqadagi kelishdan chiqishni ayiring. Farqni tig‘iz vaqtga ko‘paytirib, dastlabki navbatni qo‘shing.'],
  ],
  cycle: [
    ['How much stock sits on the shelf between deliveries?', 'Сколько наборов в среднем лежит на полке между поставками?', '입고 사이에 평균 몇 개가 선반에 남을까?', 'Yetkazishlar orasida tokchada o‘rtacha qancha zaxira turadi?'],
    ['With constant use, stock falls evenly from a full batch to zero. Average cycle stock is halfway between the two.', 'При постоянном расходе запас плавно падает от полной партии до нуля. Средний циклический запас — половина партии.', '사용량이 일정하면 재고가 한 로트에서 0까지 고르게 줄어요. 평균은 로트의 절반이에요.', 'Sarf doimiy bo‘lsa, zaxira to‘liq partiyadan nolgacha tekis kamayadi. O‘rtacha zaxira partiyaning yarmi.'],
  ],
  periodic: [
    ['How high should we bring stock on review day?', 'До какого уровня пополнить запас в день проверки?', '재고를 확인하는 날 어느 수준까지 채울까?', 'Tekshiruv kuni zaxirani qaysi darajagacha to‘ldiramiz?'],
    ['Stock needs to last until the next review and through the delivery time of that next order.', 'Запаса должно хватить до следующей проверки и ещё на время доставки заказа, который сделают в тот день.', '다음 검토일까지 버티고, 그날 넣은 주문이 입고될 때까지도 버텨야 해요.', 'Zaxira keyingi tekshiruvgacha va o‘sha kuni berilgan buyurtma kelguncha yetishi kerak.'],
  ],
  service: [
    ['What does good service mean when there are stockouts?', 'Как оценить обслуживание, если иногда товара не хватает?', '품절이 있을 때 서비스 수준을 어떻게 볼까?', 'Taqchillik bo‘lganda xizmatni qanday baholaymiz?'],
    ['Cycle service level counts cycles without any shortage. Fill rate counts the share of requested units that were supplied.', 'Цикловой уровень обслуживания считает циклы без дефицита. Fill rate считает долю запрошенных единиц, которые удалось выдать.', '주기 서비스 수준은 품절이 없던 주기를 세요. 충족률은 요청한 물량 중 공급한 비율이에요.', 'Sikl xizmat darajasi taqchilliksiz sikllarni sanaydi. Fill rate so‘ralgan donalardan berilgan ulushni hisoblaydi.'],
  ],
  'queue-length': [
    ['How long does the line get when arrivals vary?', 'Какой будет средняя очередь, если люди приходят неравномерно?', '도착이 고르지 않을 때 평균 대기열은 얼마나 길까?', 'Kelishlar notekis bo‘lsa o‘rtacha navbat qancha?'],
    ['Queue length grows when the scanner is busier or when arrivals and service times vary more. The formula combines both effects.', 'Очередь растёт, если сканер сильнее загружен или если время прибытия и обслуживания сильнее меняется. Формула учитывает оба эффекта.', '스캐너가 더 바쁘거나 도착과 처리시간이 더 불규칙하면 줄이 길어져요. 공식은 두 효과를 함께 계산해요.', 'Skaner bandroq yoki kelish va xizmat vaqti o‘zgaruvchanroq bo‘lsa, navbat o‘sadi. Formula ikkala ta’sirni hisoblaydi.'],
  ],
};

window.BPM_FIRST_STEPS = {
  eoq: ['What do 12 months of demand add up to?', 'Сколько тюбиков продают за 12 месяцев?', '12개월 동안 몇 개를 판매할까요?', '12 oyda nechta tyubik sotiladi?'],
  rop: ['How many kits will be used during all eight weeks?', 'Сколько наборов уйдёт за все восемь недель?', '8주 동안 몇 개가 사용될까요?', 'Sakkiz haftada nechta to‘plam sarflanadi?'],
  news: ['How much is lost on one unsold TV with the new clearance value?', 'Какой убыток даёт один непроданный телевизор по новой цене остатка?', '바뀐 잔존가로 TV 한 대가 남으면 손실은 얼마인가요?', 'Yangi qoldiq narxida bitta sotilmagan televizor qancha zarar beradi?'],
  lean: ['How many parts are used in three hours?', 'Сколько деталей израсходуют за три часа?', '3시간 동안 부품을 몇 개 사용할까요?', 'Uch soatda nechta detal ishlatiladi?'],
  sma: ['Which three weeks are the most recent actual observations?', 'Какие три недели последние с известным фактом?', '실적이 있는 최근 3주는 어느 주인가요?', 'Qaysi uch hafta eng so‘nggi haqiqiy kuzatuvlar?'],
  wma: ['Which week gets the weight 0.5?', 'Какой неделе дать вес 0,5?', '어느 주에 가중치 0.5를 줄까요?', '0,5 vazni qaysi haftaga tegishli?'],
  es: ['If the actual gets half the weight, what share is left for the old forecast?', 'Если факту отдали половину веса, какая доля осталась старому прогнозу?', '실제값에 절반을 주면 이전 예측에는 얼마가 남나요?', 'Haqiqiy natijaga yarim vazn berilsa, eski prognoz ulushi qancha?'],
};
