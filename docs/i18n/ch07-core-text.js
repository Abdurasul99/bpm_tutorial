/* Chapter 7 core lessons: cycle service, order point and the normal newsvendor model. */
(() => {
  const U = ['ламп','개','lampa'];
  const inventory = {
    'c7-measures': [
      [['Страховой запас и два показателя обслуживания','Страховой запас лежит сверх среднего спроса. Если его не хватает, часть продаж теряется или покупатели ждут. Уровень обслуживания за цикл считает циклы без дефицита. Доля удовлетворённого спроса считает выданные единицы.'],
       ['안전재고와 두 가지 서비스 지표','안전재고는 평균 수요를 넘겨 보유하는 수량입니다. 부족하면 판매가 사라지거나 고객이 기다립니다. 주기 서비스 수준은 품절 없는 주기, 수량 충족률은 즉시 공급한 수량을 셉니다.'],
       ['Xavfsizlik zaxirasi va xizmatning ikki ko‘rsatkichi','Xavfsizlik zaxirasi o‘rtacha talabdan ortiqcha saqlanadi. Yetmasa savdo yo‘qoladi yoki mijoz kutadi. Sikl darajasi zaxira tugamagan sikllarni, qondirish ulushi berilgan donalarni sanaydi.']],
      [['Пример 7.2: считаем циклы','В 20 из 100 циклов запас хотя бы раз иссяк. В остальных 80 дефицита не было, значит SL = 80 ÷ 100 = 80%. Размер нехватки здесь не влияет.'],
       ['예제 7.2: 주기 세기','100주기 중 20주기에 품절이 있었습니다. 나머지 80주기는 품절이 없어 SL = 80 ÷ 100 = 80%입니다. 부족 수량의 크기는 세지 않습니다.'],
       ['7.2-misol: sikllarni sanash','100 siklning 20 tasida zaxira tugadi. Qolgan 80 tasida yo‘q, SL = 80 ÷ 100 = 80%. Yetishmagan son bunda ahamiyatli emas.']],
      [['Доля удовлетворённого спроса','Из 15 000 затребованных единиц 1 500 не выдали. Доля = (15 000 − 1 500) ÷ 15 000 = 90%. По той же истории 80% циклов прошли без дефицита.'],
       ['수량 충족률','요청 15,000개 중 1,500개를 공급하지 못했습니다. 충족률 = (15,000 − 1,500) ÷ 15,000 = 90%입니다. 같은 자료에서 품절 없는 주기는 80%입니다.'],
       ['Talabni qondirish ulushi','15 000 dona talabdan 1 500 berilmadi. Ulush = (15 000 − 1 500) ÷ 15 000 = 90%. Shu tarixda 80% siklda zaxira tugamagan.']],
      [['Как выбрать показатель','Доля удовлетворённого спроса требует знать истинный спрос, включая тех, кто ушёл без покупки. Для уровня обслуживания за цикл достаточно знать, был ли дефицит. В книге SL обычно означает показатель за цикл.'],
       ['지표 선택','수량 충족률에는 빈 선반을 보고 떠난 고객까지 포함한 실제 수요가 필요합니다. 주기 서비스 수준에는 품절 여부만 필요합니다. 교재에서 SL은 보통 주기 서비스 수준입니다.'],
       ['Ko‘rsatkichni tanlash','Qondirish ulushi xarid qilmay ketganlarni ham o‘z ichiga olgan haqiqiy talabni talab qiladi. Sikl darajasi uchun zaxira tugagan-tugamaganini bilish kifoya. Kitobda SL odatda sikl ko‘rsatkichi.']],
      [['Задача: доля удовлетворённого спроса','Из 50 циклов в 5 был дефицит. Запросили 10 000 единиц, 300 не выдали. Найди долю удовлетворённого спроса в процентах.'],
       ['문제: 수량 충족률','50주기 중 5주기에 품절이 있었습니다. 요청 10,000개 중 300개를 공급하지 못했습니다. 수량 충족률은 몇 %인가요?'],
       ['Masala: qondirish ulushi','50 sikldan 5 tasida zaxira tugadi. 10 000 dona talabdan 300 berilmadi. Qondirish ulushini foizda toping.']],
      [['Решение','Доля удовлетворённого спроса = 1 − 300 ÷ 10 000 = 97%. Уровень за цикл измеряет другое: 45 ÷ 50 = 90%.'],
       ['풀이','수량 충족률 = 1 − 300 ÷ 10,000 = 97%입니다. 주기 서비스 수준은 45 ÷ 50 = 90%입니다.'],
       ['Yechim','Qondirish ulushi = 1 − 300 ÷ 10 000 = 97%. Sikl darajasi = 45 ÷ 50 = 90%.']],
    ],
    'c7-target': [
      [['Как перейти от уровня обслуживания к запасу','По выбранному SL найди z из Φ(z) = SL. Страховой запас = z × σLTD. Точка заказа ROP = средний спрос за срок поставки + страховой запас.'],
       ['서비스 수준으로 안전재고를 정하기','목표 SL에서 Φ(z) = SL을 만족하는 z를 구합니다. 안전재고 = z × σLTD. 재주문점 ROP = 평균 조달기간 수요 + 안전재고입니다.'],
       ['Xizmat darajasidan zaxiraga o‘tish','SL bo‘yicha Φ(z) = SL ni qanoatlantiradigan z ni toping. Xavfsizlik zaxirasi = z × σLTD. ROP = yetkazish davridagi o‘rtacha talab + xavfsizlik zaxirasi.']],
      [['Пример 7.4: цель GE — 85%','Для 85% нормальная таблица даёт z ≈ 1,04. Страховой запас ≈ 1,04 × 5 000 = 5 200 ламп. ROP ≈ 20 000 + 5 200 = 25 200.'],
       ['예제 7.4: GE의 목표 85%','85%에 대한 z는 약 1.04입니다. 안전재고 ≈ 1.04 × 5,000 = 5,200개, ROP ≈ 20,000 + 5,200 = 25,200개입니다.'],
       ['7.4-misol: GE maqsadi 85%','85% uchun jadvalda z ≈ 1,04. Xavfsizlik zaxirasi ≈ 1,04 × 5 000 = 5 200. ROP ≈ 20 000 + 5 200 = 25 200.']],
      [['Страховой запас = z × σLTD','Один зелёный слой равен σLTD = 5 000. Для 85%, 90%, 95% и 99% в сцене показано около 5 200, 6 406, 8 246 и 11 686 ламп. Точные значения зависят от округления z. Красная подпись показывает циклы с дефицитом из ста.'],
       ['안전재고 = z × σLTD','녹색 한 층은 σLTD = 5,000개입니다. 85%, 90%, 95%, 99%에서 장면은 약 5,200, 6,406, 8,246, 11,686개를 나타냅니다. 수치는 z의 반올림에 따라 달라집니다. 빨간 표시는 100주기 중 품절 수입니다.'],
       ['Xavfsizlik zaxirasi = z × σLTD','Bitta yashil qatlam σLTD = 5 000. 85%, 90%, 95% va 99% uchun taxminan 5 200, 6 406, 8 246 va 11 686 dona. Raqamlar z yaxlitlanishiga bog‘liq. Qizil yozuv 100 sikldagi yetishmovchilikni ko‘rsatadi.']],
      [['Высокий уровень обходится дороже','На графике нормального распределения одинаковый прирост вероятности требует всё большего запаса по мере приближения к 100%. В этом примере переход с 95% на 99% добавляет примерно 3 440 ламп.'],
       ['높은 서비스 목표의 비용','정규분포에서 100%에 가까워질수록 같은 확률 증가에도 더 많은 재고가 필요합니다. 이 사례에서 95%에서 99%로 올리면 약 3,440개가 추가됩니다.'],
       ['Yuqori daraja qimmatlashadi','Normal taqsimotda 100% ga yaqinlashganda bir xil ehtimol o‘sishi uchun ko‘proq zaxira kerak. 95% dan 99% ga o‘tish taxminan 3 440 dona qo‘shadi.']],
      [['Задача: обслуживание 97,5%','GE Paris выбирает z = 1,96. Средний спрос за срок поставки 20 000 ламп, стандартное отклонение 5 000. Найди точку заказа.'],
       ['문제: 서비스 수준 97.5%','GE Paris의 z = 1.96입니다. 평균 조달기간 수요 20,000개, 표준편차 5,000개입니다. 재주문점을 구하세요.'],
       ['Masala: 97,5% xizmat','GE Paris z = 1,96 ni tanlaydi. Yetkazish davri talabi o‘rtacha 20 000, standart og‘ish 5 000. ROP ni toping.']],
      [['Решение','Страховой запас = 1,96 × 5 000 = 9 800. ROP = 20 000 + 9 800 = 29 800 ламп.'],
       ['풀이','안전재고 = 1.96 × 5,000 = 9,800개입니다. ROP = 20,000 + 9,800 = 29,800개입니다.'],
       ['Yechim','Xavfsizlik zaxirasi = 1,96 × 5 000 = 9 800. ROP = 20 000 + 9 800 = 29 800 lampa.']],
    ],
    'c7-news-normal': [
      [['Приближение нормальным распределением','Когда спрос примерно нормальный, рассчитай критическую долю SL* = MB ÷ (MB + MC). Найди z из Φ(z) = SL*. Тогда Q* = R + z × σR.'],
       ['정규분포로 근사하기','수요가 거의 정규분포라면 임계비율 SL* = MB ÷ (MB + MC)를 구합니다. Φ(z) = SL*에서 z를 찾아 Q* = R + z × σR를 구합니다.'],
       ['Normal taqsimotga yaqinlashish','Talab taxminan normal bo‘lsa, kritik ulush SL* = MB ÷ (MB + MC). Φ(z) = SL* dan z ni topib, Q* = R + z × σR ni hisoblang.']],
      [['Пример 7.7: телевизоры Big George','Средний спрос 151,6, дисперсия 503,44, σR ≈ 22,44. Для SL* = 0,875 получаем z ≈ 1,15. Q* ≈ 177,41 телевизора. По дискретной таблице получилось 180.'],
       ['예제 7.7: Big George TV','평균 수요 151.6, 분산 503.44, σR ≈ 22.44입니다. SL* = 0.875에 z ≈ 1.15이므로 Q* ≈ 177.41대입니다. 이산 표에서는 180대입니다.'],
       ['7.7-misol: Big George televizorlari','Talab o‘rtacha 151,6, dispersiya 503,44, σR ≈ 22,44. SL* = 0,875 da z ≈ 1,15. Q* ≈ 177,41 ta. Diskret jadvalda 180 ta chiqqan.']],
      [['Q* = R + z × σR','Синяя часть — средний спрос 151,6. Зелёная часть — поправка 1,15 × 22,44 ≈ 25,8. При положительном z больший разброс спроса увеличивает оптимальную партию.'],
       ['Q* = R + z × σR','파란 재고는 평균 151.6대, 녹색은 1.15 × 22.44 ≈ 25.8대의 추가분입니다. z가 양수일 때 수요 변동이 커지면 최적 주문량도 늘어납니다.'],
       ['Q* = R + z × σR','Ko‘k qism o‘rtacha 151,6. Yashil qism 1,15 × 22,44 ≈ 25,8. z musbat bo‘lsa, talab tarqalishi kattalashganda optimal partiya ham o‘sadi.']],
      [['Когда оптимальная партия меньше среднего спроса','При MB = $200 и MC = $800 критическая доля 0,2. Тогда z ≈ −0,84 и Q* ≈ 132,7. Дорогой остаток делает заказ ниже среднего разумным в этой модели.'],
       ['최적 주문이 평균 수요보다 적을 때','MB = $200, MC = $800이면 임계비율은 0.2입니다. z ≈ −0.84이고 Q* ≈ 132.7입니다. 남는 재고가 비싸면 평균보다 적게 주문하는 것이 합리적입니다.'],
       ['Optimal partiya o‘rtachadan kichik bo‘lganda','MB = $200, MC = $800 da kritik ulush 0,2. z ≈ −0,84 va Q* ≈ 132,7. Qoldiq qimmat bo‘lgani uchun o‘rtachadan kam buyurtma beriladi.']],
      [['Задача: стоимость остатка $1 500','Средний спрос 151,6, σR = 22,44. При критической доле 0,70 используй z = 0,52. Найди Q* с одним десятичным знаком.'],
       ['문제: 처분가 $1,500','평균 수요 151.6, σR = 22.44입니다. 임계비율 0.70의 z = 0.52를 써서 Q*를 소수 첫째 자리까지 구하세요.'],
       ['Masala: qoldiq qiymati $1 500','O‘rtacha 151,6, σR = 22,44. Kritik ulush 0,70 uchun z = 0,52. Q* ni bir kasrgacha toping.']],
      [['Решение','MC = 1 800 − 1 500 = 300. SL* = 700 ÷ (700 + 300) = 0,70. Q* = 151,6 + 0,52 × 22,44 ≈ 163,3 телевизора.'],
       ['풀이','MC = 1,800 − 1,500 = 300입니다. SL* = 700 ÷ (700 + 300) = 0.70, Q* = 151.6 + 0.52 × 22.44 ≈ 163.3대입니다.'],
       ['Yechim','MC = 1 800 − 1 500 = 300. SL* = 700 ÷ (700 + 300) = 0,70. Q* = 151,6 + 0,52 × 22,44 ≈ 163,3 ta.']],
    ],
  };
  const units={'c7-measures':['%','%','%'],'c7-target':U,'c7-news-normal':['телевизоров','대','televizor']};
  const titles = { 'c7-measures': ['Уровень обслуживания и доля спроса','주기 서비스 수준과 수량 충족률','Sikl xizmat darajasi va qondirish ulushi'] };
  for(const [slot,lang] of ['ru','ko','uz'].entries()) for(const [id,steps] of Object.entries(inventory)){
    const lesson = window.PL_I18N[lang].lessons[id] ??= {};
    lesson.title ??= titles[id]?.[slot];
    const localized = lesson.steps ??= [];
    steps.forEach((row,i)=>{
      const [label,...body] = row[slot];
      localized[i] = {...localized[i],label,body};
      if(i===4)localized[i].unit=units[id][slot];
    });
  }
})();
