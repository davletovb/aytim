import { phrase as p, question, reading, text as t } from '../../dist/catalog.mjs';

function q(kind, evidence, prompt, correct, firstDistractor, secondDistractor) {
  return { ...question(prompt, correct, firstDistractor, secondDistractor, kind), evidence };
}

function story(id, level, genre, title, description, lines, questions, telegramIndex = 2) {
  return {
    ...reading(id, level, title, description, lines, questions),
    genre, telegramQuestion: [telegramIndex, ...questions[telegramIndex].evidence]
  };
}

export const newReadings = [
  story('new-classmate', 1, 'intro-dialogue',
    t('Yangi sinfdoş', 'A new classmate', 'Новая одногруппница', 'زميلة جديدة', 'Yeni sınıf arkadaşı', 'Eine neue Mitschülerin'),
    t('Kamol Nargiza bilan tanişadi.', 'Kamol meets Nargiza in class.', 'Камол знакомится с Наргизой на занятии.', 'يتعرّف كمال إلى نرجس في الصفّ.', 'Kamol derste Nergis’le tanışıyor.', 'Kamol lernt Nargis im Unterricht kennen.'), [
      p('Kamol — Assalomu alaykum. Men Kamolman.', 'Kamol — Hello. I’m Kamol.', 'Камол — Здравствуйте. Меня зовут Камол.', 'كمال — السلام عليكم. أنا كمال.', 'Kamol — Merhaba. Ben Kamol.', 'Kamol — Guten Tag. Ich bin Kamol.', 'Kamāl — As-salāmu ʿalaykum. Anā Kamāl.'),
      p('Nargiza — Salom. Men Nargizaman. Men Özbekistondanman.', 'Nargiza — Hello. I’m Nargiza. I’m from Uzbekistan.', 'Наргиза — Здравствуйте. Я Наргиза. Я из Узбекистана.', 'نرجس — أهلًا. أنا نرجس. أنا من أوزبكستان.', 'Nergis — Merhaba. Ben Nergis. Özbekistan’danım.', 'Nargis — Guten Tag. Ich bin Nargis. Ich komme aus Usbekistan.', 'Narjis — Ahlan. Anā Narjis. Anā min Ūzbakistān.'),
      p('Kamol — Bu birinçi darsingizmi?', 'Kamol — Is this your first class?', 'Камол — Это ваше первое занятие?', 'كمال — هل هذا درسكِ الأوّل؟', 'Kamol — Bu ilk dersiniz mi?', 'Kamol — Ist das Ihre erste Unterrichtsstunde?', 'Kamāl — Hal hādhā darsuki al-awwal?'),
      p('Nargiza — Ha. Men arab tilini örganyapman.', 'Nargiza — Yes. I’m learning Arabic.', 'Наргиза — Да. Я учу арабский.', 'نرجس — نعم. أتعلّم العربية.', 'Nergis — Evet. Arapça öğreniyorum.', 'Nargis — Ja. Ich lerne Arabisch.', 'Narjis — Naʿam. Ataʿallamu al-ʿarabiyya.'),
      p('Kamol — Men ham. Tanişganimdan xursandman.', 'Kamol — So am I. Nice to meet you.', 'Камол — Я тоже. Приятно познакомиться.', 'كمال — وأنا أيضًا. تشرّفت بلقائكِ.', 'Kamol — Ben de. Tanıştığımıza memnun oldum.', 'Kamol — Ich auch. Freut mich, Sie kennenzulernen.', 'Kamāl — Wa-anā ayḍan. Tasharraftu biliqāʾiki.')
    ], [
      q('detail', [1],
        t('Nargiza qayerdan?', 'Where is Nargiza from?', 'Откуда Наргиза?', 'من أين نرجس؟', 'Nergis nereli?', 'Woher kommt Nargis?'),
        t('Özbekistondan', 'From Uzbekistan', 'Из Узбекистана', 'من أوزبكستان', 'Özbekistan’dan', 'Aus Usbekistan'),
        t('Turkiyadan', 'From Turkey', 'Из Турции', 'من تركيا', 'Türkiye’den', 'Aus der Türkei'),
        t('Germaniyadan', 'From Germany', 'Из Германии', 'من ألمانيا', 'Almanya’dan', 'Aus Deutschland')),
      q('detail', [2, 3],
        t('Bu Nargizaning neçançi darsi?', 'Which class is this for Nargiza?', 'Какое это занятие для Наргизы?', 'أيّ درس هذا لنرجس؟', 'Bu Nergis’in kaçıncı dersi?', 'Die wievielte Stunde ist es für Nargis?'),
        t('Birinçi darsi', 'Her first class', 'Первое занятие', 'درسها الأوّل', 'İlk dersi', 'Ihre erste Stunde'),
        t('Ikkinçi darsi', 'Her second class', 'Второе занятие', 'درسها الثاني', 'İkinci dersi', 'Ihre zweite Stunde'),
        t('Uçinçi darsi', 'Her third class', 'Третье занятие', 'درسها الثالث', 'Üçüncü dersi', 'Ihre dritte Stunde')),
      q('inference', [3, 4],
        t('Kamol va Nargiza birga qaysi tilni maşq qilişi mumkin?', 'Which language can Kamol and Nargiza practice together?', 'Какой язык Камол и Наргиза могут практиковать вместе?', 'أيّ لغة يمكن لكمال ونرجس أن يتدرّبا عليها معًا؟', 'Kamol ile Nergis hangi dili birlikte çalışabilir?', 'Welche Sprache können Kamol und Nargis zusammen üben?'),
        t('Arab tilini', 'Arabic', 'Арабский', 'العربية', 'Arapça', 'Arabisch'),
        t('Nemis tilini', 'German', 'Немецкий', 'الألمانية', 'Almanca', 'Deutsch'),
        t('Turk tilini', 'Turkish', 'Турецкий', 'التركية', 'Türkçe', 'Türkisch'))
    ]),

  story('morning-train-time', 3, 'timetable-notice',
    t('Ertalabki poyezdlar', 'Morning trains', 'Утренние поезда', 'قطارات الصباح', 'Sabah trenleri', 'Morgenzüge'),
    t('Markazga ketadigan poyezdlar jadvali.', 'A timetable for trains to the center.', 'Расписание поездов до центра.', 'جدول القطارات المتّجهة إلى وسط المدينة.', 'Merkeze giden trenlerin tarifesi.', 'Ein Fahrplan für Züge ins Zentrum.'), [
      p('Seşanba kuni markazga uçta poyezd qatnaydi.', 'Three trains go to the center on Tuesday.', 'Во вторник до центра ходят три поезда.', 'تتّجه ثلاثة قطارات إلى وسط المدينة يوم الثلاثاء.', 'Salı günü merkeze üç tren gider.', 'Am Dienstag fahren drei Züge ins Zentrum.', 'Tattajihu thalāthatu qiṭārātin ilā wasaṭi al-madīnati yawma ath-thulāthāʾ.'),
      p('Birinçi poyezd soat yettida jönaydi.', 'The first train leaves at seven.', 'Первый поезд отправляется в семь.', 'ينطلق القطار الأوّل عند السابعة.', 'İlk tren saat yedide kalkar.', 'Der erste Zug fährt um sieben Uhr ab.', 'Yanṭaliqu al-qiṭāru al-awwalu ʿinda as-sābiʿa.'),
      p('Ikkinçi poyezd soat sakkiz yarimda jönaydi.', 'The second train leaves at eight thirty.', 'Второй поезд отправляется в половине девятого.', 'ينطلق القطار الثاني عند الثامنة والنصف.', 'İkinci tren saat sekiz buçukta kalkar.', 'Der zweite Zug fährt um halb neun ab.', 'Yanṭaliqu al-qiṭāru ath-thānī ʿinda ath-thāminati wan-niṣf.'),
      p('Uçinçi poyezd soat önda jönaydi.', 'The third train leaves at ten.', 'Третий поезд отправляется в десять.', 'ينطلق القطار الثالث عند العاشرة.', 'Üçüncü tren saat onda kalkar.', 'Der dritte Zug fährt um zehn Uhr ab.', 'Yanṭaliqu al-qiṭāru ath-thālithu ʿinda al-ʿāshira.'),
      p('Çipta kassasi soat olti yarimda oçiladi.', 'The ticket office opens at six thirty.', 'Билетная касса открывается в половине седьмого.', 'يفتح شبّاك التذاكر عند السادسة والنصف.', 'Bilet gişesi saat altı buçukta açılır.', 'Der Fahrkartenschalter öffnet um halb sieben.', 'Yaftaḥu shubbāku at-tadhākiri ʿinda as-sādisati wan-niṣf.')
    ], [
      q('detail', [0],
        t('Jadval haftaning qaysi kuni uçun?', 'Which day does the timetable cover?', 'На какой день это расписание?', 'لأيّ يوم هذا الجدول؟', 'Bu tarife hangi gün için?', 'Für welchen Tag gilt der Fahrplan?'),
        t('Seşanba', 'Tuesday', 'Вторник', 'الثلاثاء', 'Salı', 'Dienstag'),
        t('Çorşanba', 'Wednesday', 'Среда', 'الأربعاء', 'Çarşamba', 'Mittwoch'),
        t('Payşanba', 'Thursday', 'Четверг', 'الخميس', 'Perşembe', 'Donnerstag')),
      q('detail', [4],
        t('Çipta kassasi qaçon oçiladi?', 'When does the ticket office open?', 'Когда открывается касса?', 'متى يفتح شبّاك التذاكر؟', 'Gişe ne zaman açılır?', 'Wann öffnet der Schalter?'),
        t('Soat olti yarimda', 'At six thirty', 'В половине седьмого', 'عند السادسة والنصف', 'Saat altı buçukta', 'Um halb sieben'),
        t('Soat sakkiz yarimda', 'At eight thirty', 'В половине девятого', 'عند الثامنة والنصف', 'Saat sekiz buçukta', 'Um halb neun'),
        t('Soat önda', 'At ten', 'В десять', 'عند العاشرة', 'Saat onda', 'Um zehn Uhr')),
      q('application', [1, 2, 3],
        t('Soat sakkizda kelsangiz, eng yaqin poyezd qaçon jönaydi?', 'If you arrive at eight, when is the next train?', 'Если вы придёте в восемь, когда будет ближайший поезд?', 'إذا وصلت عند الثامنة، فمتى ينطلق القطار التالي؟', 'Saat sekizde gelirsen sıradaki tren ne zaman kalkar?', 'Wann fährt der nächste Zug, wenn du um acht Uhr ankommst?'),
        t('Soat sakkiz yarimda', 'At eight thirty', 'В половине девятого', 'عند الثامنة والنصف', 'Saat sekiz buçukta', 'Um halb neun'),
        t('Soat olti yarimda', 'At six thirty', 'В половине седьмого', 'عند السادسة والنصف', 'Saat altı buçukta', 'Um halb sieben'),
        t('Soat önda', 'At ten', 'В десять', 'عند العاشرة', 'Saat onda', 'Um zehn Uhr'))
    ]),

  story('ticket-prices', 3, 'fare-table',
    t('Çipta narxlari', 'Ticket prices', 'Цены на билеты', 'أسعار التذاكر', 'Bilet fiyatları', 'Fahrpreise'),
    t('Mira ikki çiptaning narxini hisoblaydi.', 'Mira works out the cost of two tickets.', 'Мира считает, сколько стоят два билета.', 'تحسب ميرا ثمن تذكرتين.', 'Mira iki biletin fiyatını hesaplıyor.', 'Mira rechnet den Preis für zwei Fahrkarten aus.'), [
      p('Kattalar uçun çipta ön ikki yevro.', 'One adult ticket costs twelve euros.', 'Билет для взрослого стоит двенадцать евро.', 'تذكرة البالغ باثني عشر يورو.', 'Yetişkin bileti on iki avro.', 'Eine Fahrkarte für Erwachsene kostet zwölf Euro.', 'Tadhkiratu al-bālighi bithnay ʿashara yūrū.'),
      p('Bolalar uçun çipta beş yevro.', 'One child ticket costs five euros.', 'Детский билет стоит пять евро.', 'تذكرة الطفل بخمسة يورو.', 'Çocuk bileti beş avro.', 'Eine Kinderfahrkarte kostet fünf Euro.', 'Tadhkiratu aṭ-ṭifli bikhamsati yūrū.'),
      p('Guruh çiptasi yigirma beş yevro.', 'A group ticket costs twenty-five euros.', 'Групповой билет стоит двадцать пять евро.', 'تذكرة المجموعة بخمسة وعشرين يورو.', 'Grup bileti yirmi beş avro.', 'Eine Gruppenfahrkarte kostet fünfundzwanzig Euro.', 'Tadhkiratu al-majmūʿati bikhamsatin wa-ʿishrīna yūrū.'),
      p('Kassada karta bilan tölasa böladi.', 'You can pay by card at the ticket office.', 'В кассе можно заплатить картой.', 'يمكن الدفع بالبطاقة في شبّاك التذاكر.', 'Gişede kartla ödeme yapılabilir.', 'Am Schalter kann man mit Karte bezahlen.', 'Yumkinu ad-dafʿu bil-biṭāqati fī shubbāki at-tadhākir.'),
      p('Mira öziga va bolasiga bittadan çipta oladi.', 'Mira buys one ticket for herself and one for her child.', 'Мира покупает билет себе и билет ребёнку.', 'تشتري ميرا تذكرة لها وتذكرة لطفلها.', 'Mira kendisine ve çocuğuna birer bilet alıyor.', 'Mira kauft je eine Fahrkarte für sich und für ihr Kind.', 'Tashtarī Mīrā tadhkiratan lahā wa-tadhkiratan liṭiflihā.')
    ], [
      q('detail', [2],
        t('Guruh çiptasi qança turadi?', 'How much is a group ticket?', 'Сколько стоит групповой билет?', 'كم ثمن تذكرة المجموعة؟', 'Grup bileti ne kadar?', 'Was kostet eine Gruppenfahrkarte?'),
        t('Yigirma beş yevro', 'Twenty-five euros', 'Двадцать пять евро', 'خمسة وعشرون يورو', 'Yirmi beş avro', 'Fünfundzwanzig Euro'),
        t('Ön ikki yevro', 'Twelve euros', 'Двенадцать евро', 'اثنا عشر يورو', 'On iki avro', 'Zwölf Euro'),
        t('Ön yetti yevro', 'Seventeen euros', 'Семнадцать евро', 'سبعة عشر يورو', 'On yedi avro', 'Siebzehn Euro')),
      q('detail', [3],
        t('Qayerda karta bilan tölasa böladi?', 'Where can you pay by card?', 'Где можно заплатить картой?', 'أين يمكن الدفع بالبطاقة؟', 'Kartla nerede ödeme yapılabilir?', 'Wo kann man mit Karte bezahlen?'),
        t('Çipta kassasida', 'At the ticket office', 'В билетной кассе', 'في شبّاك التذاكر', 'Bilet gişesinde', 'Am Fahrkartenschalter'),
        t('Poyezd içida', 'On the train', 'В поезде', 'في القطار', 'Trenin içinde', 'Im Zug'),
        t('Kiriş eşigida', 'At the entrance', 'У входа', 'عند المدخل', 'Girişte', 'Am Eingang')),
      q('application', [0, 1, 4],
        t('Miraning ikki çiptasi jami qança turadi?', 'What’s the total for Mira’s two tickets?', 'Сколько Мира заплатит за два билета?', 'كم تدفع ميرا مقابل التذكرتين؟', 'Mira’nın iki bileti toplam ne kadar?', 'Was kosten Miras zwei Fahrkarten zusammen?'),
        t('Ön yetti yevro', 'Seventeen euros', 'Семнадцать евро', 'سبعة عشر يورو', 'On yedi avro', 'Siebzehn Euro'),
        t('Yigirma beş yevro', 'Twenty-five euros', 'Двадцать пять евро', 'خمسة وعشرون يورو', 'Yirmi beş avro', 'Fünfundzwanzig Euro'),
        t('Yigirma ikki yevro', 'Twenty-two euros', 'Двадцать два евро', 'اثنان وعشرون يورو', 'Yirmi iki avro', 'Zweiundzwanzig Euro'))
    ]),

  story('saturday-at-home', 4, 'casual-chat',
    t('Şanba kuni uyda', 'Saturday at home', 'Суббота дома', 'السبت في المنزل', 'Evde bir cumartesi', 'Samstag zu Hause'),
    t('Malika va Ali uy yumuşlarini bölişib oladi.', 'Malika and Ali split the chores.', 'Малика и Али делят домашние дела.', 'تتقاسم مليكة وعليّ أعمال المنزل.', 'Malika ile Ali ev işlerini paylaşır.', 'Malika und Ali teilen die Hausarbeit auf.'), [
      p('Malika — Ali, bugun uyda qolasanmi?', 'Malika — Ali, are you staying home today?', 'Малика — Али, ты сегодня остаёшься дома?', 'مليكة — يا عليّ، هل ستبقى في البيت اليوم؟', 'Malika — Ali, bugün evde kalacak mısın?', 'Malika — Ali, bleibst du heute zu Hause?', 'Malīka — Yā ʿAlī, hal satabqā fī al-bayti al-yawm?'),
      p('Ali — Ha. Men idişlarni yuvaman.', 'Ali — Yes. I’ll do the dishes.', 'Али — Да. Я помою посуду.', 'عليّ — نعم. سأغسل الأطباق.', 'Ali — Evet. Bulaşıkları ben yıkarım.', 'Ali — Ja. Ich spüle das Geschirr.', 'ʿAlī — Naʿam. Sa-aghsilu al-aṭbāq.'),
      p('Malika — Men polni yuvaman. Bolalar uyda, lekin hozir uxlayapti.', 'Malika — I’ll mop the floor. The children are home, but they’re sleeping now.', 'Малика — Я помою пол. Дети дома, но сейчас спят.', 'مليكة — سأمسح الأرض. الأولاد في البيت، لكنّهم نائمون الآن.', 'Malika — Ben yerleri silerim. Çocuklar evde ama şu an uyuyorlar.', 'Malika — Ich wische den Boden. Die Kinder sind zu Hause, aber sie schlafen gerade.', 'Malīka — Sa-amsaḥu al-arḍ. Al-awlādu fī al-bayti, lākinnahum nāʾimūna al-ān.'),
      p('Ali — Mayli, hozir çangyutgiçni işlatmayman.', 'Ali — All right, I won’t use the vacuum now.', 'Али — Ладно, сейчас не буду включать пылесос.', 'عليّ — حسنًا، لن أشغّل المكنسة الكهربائية الآن.', 'Ali — Tamam, şimdi elektrik süpürgesini çalıştırmam.', 'Ali — Gut, ich mache den Staubsauger jetzt nicht an.', 'ʿAlī — Ḥasanan, lan ushaghghila al-miknasata al-kahrabāʾiyyata al-ān.'),
      p('Malika — Ular uyğongandan keyin stolni birga tayyorlaymiz.', 'Malika — When they wake up, we’ll set the table together.', 'Малика — Когда они проснутся, вместе накроем на стол.', 'مليكة — عندما يستيقظون، سنجهّز المائدة معًا.', 'Malika — Uyanınca sofrayı birlikte kurarız.', 'Malika — Wenn sie aufwachen, decken wir zusammen den Tisch.', 'Malīka — ʿIndamā yastayqiẓūna, sanujahhizu al-māʾidata maʿan.')
    ], [
      q('detail', [1],
        t('Idişlarni kim yuvadi?', 'Who’ll do the dishes?', 'Кто помоет посуду?', 'من سيغسل الأطباق؟', 'Bulaşıkları kim yıkayacak?', 'Wer spült das Geschirr?'),
        t('Ali', 'Ali', 'Али', 'عليّ', 'Ali', 'Ali'),
        t('Malika', 'Malika', 'Малика', 'مليكة', 'Malika', 'Malika'),
        t('Bolalar', 'The children', 'Дети', 'الأولاد', 'Çocuklar', 'Die Kinder')),
      q('detail', [4],
        t('Bolalar uyğongandan keyin nima qilişadi?', 'What will they do when the children wake up?', 'Что они сделают, когда дети проснутся?', 'ماذا سيفعلون عندما يستيقظ الأولاد؟', 'Çocuklar uyanınca ne yapacaklar?', 'Was machen sie, wenn die Kinder aufwachen?'),
        t('Birga dasturxon yozişadi.', 'They’ll set the table together.', 'Вместе накроют на стол.', 'سيجهّزون المائدة معًا.', 'Birlikte sofrayı kuracaklar.', 'Sie decken zusammen den Tisch.'),
        t('Birga sayrga çiqişadi.', 'They’ll go for a walk together.', 'Вместе пойдут гулять.', 'سيخرجون للتمشّي معًا.', 'Birlikte yürüyüşe çıkacaklar.', 'Sie gehen zusammen spazieren.'),
        t('Birga bozorga borişadi.', 'They’ll go to the market together.', 'Вместе пойдут на рынок.', 'سيذهبون إلى السوق معًا.', 'Birlikte pazara gidecekler.', 'Sie gehen zusammen auf den Markt.')),
      q('cause-effect', [2, 3],
        t('Nega Ali hozir çangyutgiçni yoqmaydi?', 'Why won’t Ali turn on the vacuum now?', 'Почему Али сейчас не включает пылесос?', 'لماذا لن يشغّل عليّ المكنسة الآن؟', 'Ali süpürgeyi neden şimdi çalıştırmayacak?', 'Warum schaltet Ali jetzt den Staubsauger nicht ein?'),
        t('Bolalar hali uxlayapti.', 'The children are still asleep.', 'Дети ещё спят.', 'الأولاد ما زالوا نائمين.', 'Çocuklar hâlâ uyuyor.', 'Die Kinder schlafen noch.'),
        t('Bolalar hozir ovqatlanyapti.', 'The children are eating.', 'Дети сейчас едят.', 'الأولاد يأكلون الآن.', 'Çocuklar yemek yiyor.', 'Die Kinder essen gerade.'),
        t('Bolalar darsda ötirişibdi.', 'The children are in class.', 'Дети на занятии.', 'الأولاد في الصفّ.', 'Çocuklar derste.', 'Die Kinder sind im Unterricht.'))
    ]),

  story('missed-call-plan', 9, 'voicemail-and-texts',
    t('Ötkazib yuborilgan qönğiroq', 'A missed call and a new plan', 'Пропущенный звонок и новый план', 'مكالمة فائتة وخطّة جديدة', 'Kaçan arama ve yeni plan', 'Ein verpasster Anruf und ein neuer Plan'),
    t('Aziza ovozli xabardan keyin uçraşuv vaqtini özgartiradi.', 'Aziza changes the time after a voicemail.', 'Азиза меняет время встречи после голосового сообщения.', 'تغيّر عزيزة وقت اللقاء بعد رسالة صوتية.', 'Aziza sesli mesajdan sonra buluşma saatini değiştiriyor.', 'Aziza ändert nach einer Sprachnachricht die Uhrzeit für das Treffen.'), [
      p('Ovozli xabar — Salom, Aziza. Men Olimman.', 'Voicemail — Hi, Aziza. It’s Olim.', 'Голосовое сообщение — Привет, Азиза. Это Олим.', 'رسالة صوتية — أهلًا يا عزيزة. أنا عالم.', 'Sesli mesaj — Merhaba, Aziza. Ben Olim.', 'Sprachnachricht — Hallo Aziza, hier ist Olim.', 'Risāla ṣawtiyya — Ahlan yā ʿAzīza. Anā ʿĀlim.'),
      p('Qabulim çözilib ketdi, şuning uçun soat beşda yetib bora olmayman.', 'My appointment ran long, so I won’t make it at five.', 'Приём затянулся, поэтому я не успею к пяти.', 'طال موعدي، لذلك لن أصل عند الخامسة.', 'Randevum uzadı, bu yüzden saat beşe yetişemeyeceğim.', 'Mein Termin hat länger gedauert. Deshalb schaffe ich es nicht um fünf.', 'Ṭāla mawʿidī, lidhālika lan aṣila ʿinda al-khāmisa.'),
      p('Aziza — Soat oltida kutubxonada körişamizmi?', 'Aziza — Can we meet at the library at six?', 'Азиза — Встретимся в библиотеке в шесть?', 'عزيزة — هل نلتقي في المكتبة عند السادسة؟', 'Aziza — Saat altıda kütüphanede buluşalım mı?', 'Aziza — Treffen wir uns um sechs in der Bibliothek?', 'ʿAzīza — Hal naltaqī fī al-maktabati ʿinda as-sādisa?'),
      p('Olim — Ha, soat olti qulay. Yetib borganimda senga yozaman.', 'Olim — Yes, six works. I’ll text you when I get there.', 'Олим — Да, в шесть удобно. Напишу тебе, когда приду.', 'عالم — نعم، السادسة مناسبة. سأكتب إليكِ عندما أصل.', 'Olim — Evet, saat altı uygun. Varınca sana yazarım.', 'Olim — Ja, sechs passt. Ich schreibe dir, wenn ich da bin.', 'ʿĀlim — Naʿam, as-sādisatu munāsiba. Sa-aktubu ilayki ʿindamā aṣil.')
    ], [
      q('detail', [0],
        t('Ovozli xabarni kim qoldirdi?', 'Who left the voicemail?', 'Кто оставил голосовое сообщение?', 'من ترك الرسالة الصوتية؟', 'Sesli mesajı kim bıraktı?', 'Wer hat die Sprachnachricht hinterlassen?'),
        t('Olim', 'Olim', 'Олим', 'عالم', 'Olim', 'Olim'),
        t('Aziza', 'Aziza', 'Азиза', 'عزيزة', 'Aziza', 'Aziza'),
        t('Kutubxona xodimi', 'A library worker', 'Сотрудник библиотеки', 'موظّف المكتبة', 'Bir kütüphane çalışanı', 'Ein Bibliotheksmitarbeiter')),
      q('cause-effect', [1],
        p('Olim nega vaqtida kela olmaydi?', 'Why can’t Olim make the original time?', 'Почему Олим не успеет к назначенному времени?', 'لماذا لن يصل عالم في الموعد؟', 'Olim neden ilk saate yetişemiyor?', 'Warum schafft Olim die ursprünglich vereinbarte Uhrzeit nicht?', 'Limādhā lan yaṣila ʿĀlimun fī al-mawʿid?'),
        p('Qabuli uzoqroq davom etdi.', 'His appointment took longer.', 'Приём занял больше времени.', 'استغرق موعده وقتًا أطول.', 'Randevusu daha uzun sürdü.', 'Sein Termin hat länger gedauert.', 'Istaghraqa mawʿiduhu waqtan aṭwal.'),
        p('Manzilni topa olmadi.', 'He couldn’t find the address.', 'Он не нашёл адрес.', 'لم يجد العنوان.', 'Adresi bulamadı.', 'Er konnte die Adresse nicht finden.', 'Lam yajidi al-ʿunwān.'),
        p('Kutubxona barvaqt yopildi.', 'The library closed early.', 'Библиотека закрылась раньше.', 'أغلقت المكتبة مبكّرًا.', 'Kütüphane erken kapandı.', 'Die Bibliothek hat früh geschlossen.', 'Aghlaqati al-maktabatu mubakkiran.')),
      q('inference', [2, 3],
        p('Aziza endi Olimni qaçon va qayerda kutadi?', 'When and where should Aziza expect Olim now?', 'Во сколько и где теперь Азизе ждать Олима?', 'متى وأين تنتظر عزيزة عالمًا الآن؟', 'Aziza artık Olim’i nerede ve saat kaçta bekleyecek?', 'Wann und wo erwartet Aziza Olim jetzt?', 'Matā wa-ayna tantaẓiru ʿAzīzatu ʿĀliman al-ān?'),
        p('Soat oltida kutubxonada', 'At the library at six', 'В библиотеке в шесть', 'في المكتبة عند السادسة', 'Saat altıda kütüphanede', 'Um sechs in der Bibliothek', 'Fī al-maktabati ʿinda as-sādisa'),
        p('Soat beşda kutubxonada', 'At the library at five', 'В библиотеке в пять', 'في المكتبة عند الخامسة', 'Saat beşte kütüphanede', 'Um fünf in der Bibliothek', 'Fī al-maktabati ʿinda al-khāmisa'),
        p('Soat oltida dorixonada', 'At the pharmacy at six', 'В аптеке в шесть', 'في الصيدلية عند السادسة', 'Saat altıda eczanede', 'Um sechs in der Apotheke', 'Fī aṣ-ṣaydaliyyati ʿinda as-sādisa'))
    ]),

  story('clinic-checkup', 10, 'intake-dialogue',
    t('Qabuldan oldingi suhbat', 'Questions before the checkup', 'Вопросы перед осмотром', 'أسئلة قبل الفحص', 'Muayene öncesi sorular', 'Fragen vor der Untersuchung'),
    t('Zarina qabulxonada alomatlarini aytadi.', 'Zarina describes her symptoms at the clinic.', 'Зарина рассказывает о симптомах в поликлинике.', 'تصف زرينة أعراضها في العيادة.', 'Zarina klinikte belirtilerini anlatıyor.', 'Zarina beschreibt in der Praxis ihre Beschwerden.'), [
      p('Hamşira — Qayeringiz oğriyapti?', 'Nurse — Where does it hurt?', 'Медсестра — Где у вас болит?', 'الممرّضة — أين تشعرين بالألم؟', 'Hemşire — Nereniz ağrıyor?', 'Pflegerin — Wo tut es weh?', 'Al-mumarriḍa — Ayna tashʿurīna bil-alam?'),
      p('Zarina — Keçadan beri tomoğim oğriyapti. Yötal ham bor.', 'Zarina — My throat has hurt since yesterday. I also have a cough.', 'Зарина — Со вчерашнего дня болит горло. Ещё я кашляю.', 'زرينة — يؤلمني حلقي منذ أمس. عندي سعال أيضًا.', 'Zarina — Dünden beri boğazım ağrıyor. Öksürüğüm de var.', 'Zarina — Seit gestern tut mir der Hals weh. Ich habe auch Husten.', 'Zarīna — Yuʾlimunī ḥalqī mundhu ams. ʿIndī suʿālun ayḍan.'),
      p('Hamşira — Oğriq qaçon boşlanganini bu yerga yozing, iltimos.', 'Nurse — Please write down here when the pain started.', 'Медсестра — Укажите здесь, пожалуйста, когда появилась боль.', 'الممرّضة — اكتبي هنا متى بدأ الألم، من فضلكِ.', 'Hemşire — Lütfen ağrının ne zaman başladığını buraya yazın.', 'Pflegerin — Schreiben Sie bitte hier auf, wann die Schmerzen begonnen haben.', 'Al-mumarriḍa — Uktubī hunā matā badaʾa al-alamu, min faḍliki.'),
      p('Zarina — Endi qayerda kutişim kerak?', 'Zarina — Where should I wait now?', 'Зарина — Где мне теперь ждать?', 'زرينة — أين عليّ أن أنتظر الآن؟', 'Zarina — Şimdi nerede beklemeliyim?', 'Zarina — Wo soll ich jetzt warten?', 'Zarīna — Ayna ʿalayya an antaẓira al-ān?'),
      p('Hamşira — Uçinçi xona yonida ötirib turing. Şifokor sizni çaqiradi.', 'Nurse — Please take a seat by room three. The doctor will call you.', 'Медсестра — Присядьте у третьего кабинета. Врач вас вызовет.', 'الممرّضة — اجلسي بجانب الغرفة الثالثة. سيناديكِ الطبيب.', 'Hemşire — Üçüncü odanın yanında oturun. Doktor sizi çağıracak.', 'Pflegerin — Setzen Sie sich bitte neben Zimmer drei. Der Arzt ruft Sie auf.', 'Al-mumarriḍa — Ijlisī bijānibi al-ghurfati ath-thālitha. Sayunādīki aṭ-ṭabīb.')
    ], [
      q('detail', [1],
        t('Zarinaning qayeri oğriyapti?', 'Which part of Zarina’s body hurts?', 'Что болит у Зарины?', 'ما الذي يؤلم زرينة؟', 'Zarina’nın neresi ağrıyor?', 'Was tut Zarina weh?'),
        t('Tomoği', 'Her throat', 'Горло', 'حلقها', 'Boğazı', 'Ihr Hals'),
        t('Tizzasi', 'Her knee', 'Колено', 'ركبتها', 'Dizi', 'Ihr Knie'),
        t('Qöli', 'Her arm', 'Рука', 'ذراعها', 'Kolu', 'Ihr Arm')),
      q('detail', [1, 2],
        p('Zarina oğriq qaçon boşlangan deb yozadi?', 'When will Zarina say the pain began?', 'Когда, по словам Зарины, появилась боль?', 'متى بدأ الألم بحسب كلام زرينة؟', 'Zarina’ya göre ağrı ne zaman başladı?', 'Wann haben die Schmerzen laut Zarina begonnen?', 'Matā badaʾa al-alamu biḥasabi kalāmi Zarīna?'),
        p('Keça', 'Yesterday', 'Вчера', 'أمس', 'Dün', 'Gestern', 'Ams'),
        p('Bugun ertalab', 'This morning', 'Сегодня утром', 'هذا الصباح', 'Bu sabah', 'Heute Morgen', 'Hādhā aṣ-ṣabāḥ'),
        p('Ötgan hafta', 'Last week', 'На прошлой неделе', 'الأسبوع الماضي', 'Geçen hafta', 'Letzte Woche', 'Al-usbūʿa al-māḍī')),
      q('application', [3, 4],
        p('Zarina yozib bölgandan keyin nima qiladi?', 'What should Zarina do after writing that down?', 'Что Зарине делать после того, как она это запишет?', 'ماذا تفعل زرينة بعدما تكتب ذلك؟', 'Zarina bunu yazdıktan sonra ne yapmalı?', 'Was soll Zarina tun, nachdem sie das eingetragen hat?', 'Mādhā tafʿalu Zarīna baʿdamā taktubu dhālik?'),
        p('Uçinçi xona yonida kutadi.', 'Wait by room three.', 'Ждать у третьего кабинета.', 'تنتظر بجانب الغرفة الثالثة.', 'Üçüncü odanın yanında beklemeli.', 'Vor Zimmer drei warten.', 'Tantaẓiru bijānibi al-ghurfati ath-thālitha.'),
        p('Kutubxonada kutadi.', 'Wait at the library.', 'Ждать в библиотеке.', 'تنتظر في المكتبة.', 'Kütüphanede beklemeli.', 'In der Bibliothek warten.', 'Tantaẓiru fī al-maktaba.'),
        p('Dorixonaga boradi.', 'Go to the pharmacy.', 'Идти в аптеку.', 'تذهب إلى الصيدلية.', 'Eczaneye gitmeli.', 'Zur Apotheke gehen.', 'Tadhhabu ilā aṣ-ṣaydaliyya.'))
    ]),

  story('pharmacy-instructions', 10, 'dosage-leaflet',
    t('Dorixona yöriqnomasi', 'A pharmacy leaflet', 'Памятка из аптеки', 'نشرة من الصيدلية', 'Eczane bilgilendirme notu', 'Ein Merkblatt aus der Apotheke'),
    t('Qisqa yöriqnoma retsept va dori yorliğini eslatadi.', 'A short leaflet refers readers to their prescription and label.', 'Короткая памятка напоминает о рецепте и этикетке лекарства.', 'تذكّر نشرة قصيرة بالوصفة وملصق الدواء.', 'Kısa bir not reçeteyi ve ilaç etiketini hatırlatır.', 'Ein kurzes Merkblatt verweist auf das Rezept und das Etikett.'), [
      p('Dori yorliğini avval öqing.', 'Read the medicine label first.', 'Сначала прочитайте этикетку лекарства.', 'اقرأ ملصق الدواء أوّلًا.', 'Önce ilacın etiketini okuyun.', 'Lesen Sie zuerst das Etikett des Medikaments.', 'Iqraʾ mulṣaqa ad-dawāʾi awwalan.'),
      p('Qança dori qöllaş kerakligini retseptdan tekşiring.', 'Check your prescription for the prescribed dose.', 'Сверьте дозу с рецептом.', 'تحقّق من الجرعة المحدّدة في الوصفة.', 'Dozu reçetenizden kontrol edin.', 'Prüfen Sie die verordnete Dosis auf Ihrem Rezept.', 'Taḥaqqaq mina al-jurʿati al-muḥaddadati fī al-waṣfa.'),
      p('Körsatma tuşunarsiz bölsa, dorixona xodimidan sörang.', 'If a direction is unclear, ask the pharmacist.', 'Если указание непонятно, спросите фармацевта.', 'إذا لم تفهم أحد التعليمات، فاسأل الصيدليّ.', 'Bir talimatı anlamazsanız eczacıya sorun.', 'Wenn eine Anweisung unklar ist, fragen Sie in der Apotheke nach.', 'Idhā lam tafham aḥada at-taʿlīmāti, fasʾali aṣ-ṣaydaliyy.'),
      p('Dorini bolalar ololmaydigan joyda saqlang.', 'Keep the medicine out of children’s reach.', 'Храните лекарство в недоступном для детей месте.', 'احفظ الدواء بعيدًا عن متناول الأطفال.', 'İlacı çocukların erişemeyeceği bir yerde saklayın.', 'Bewahren Sie das Medikament für Kinder unerreichbar auf.', 'Iḥfaẓi ad-dawāʾa baʿīdan ʿan mutanāwali al-aṭfāl.')
    ], [
      q('detail', [0],
        t('Avval nimani öqiş kerak?', 'What should you read first?', 'Что нужно прочитать сначала?', 'ماذا تقرأ أوّلًا؟', 'Önce neyi okumak gerekir?', 'Was soll man zuerst lesen?'),
        t('Dori yorliğini', 'The medicine label', 'Этикетку лекарства', 'ملصق الدواء', 'İlacın etiketini', 'Das Arzneimitteletikett'),
        t('Dorixona çekini', 'The pharmacy receipt', 'Чек из аптеки', 'إيصال الصيدلية', 'Eczane fişini', 'Den Apothekenbeleg'),
        t('Şifokor manzilini', 'The doctor’s address', 'Адрес врача', 'عنوان الطبيب', 'Doktorun adresini', 'Die Adresse des Arztes')),
      q('detail', [1],
        p('Dori miqdorini qayerdan tekşirasiz?', 'Where do you check the prescribed dose?', 'Где проверить назначенную дозу?', 'أين تتحقّق من الجرعة المحدّدة؟', 'Verilen dozu nereden kontrol edersiniz?', 'Wo prüft man die verordnete Dosis?', 'Ayna tataḥaqqaqu mina al-jurʿati al-muḥaddada?'),
        p('Şifokor retseptida', 'On the prescription', 'В рецепте врача', 'في وصفة الطبيب', 'Doktorun reçetesinden', 'Auf dem ärztlichen Rezept', 'Fī waṣfati aṭ-ṭabīb'),
        p('Dorixona çekida', 'On the pharmacy receipt', 'В чеке из аптеки', 'في إيصال الصيدلية', 'Eczane fişinden', 'Auf dem Apothekenbeleg', 'Fī īṣāli aṣ-ṣaydaliyya'),
        p('Qabul vaqti yozilgan qoğozda', 'On the appointment slip', 'В талоне на приём', 'في ورقة الموعد', 'Randevu kâğıdından', 'Auf dem Terminzettel', 'Fī waraqati al-mawʿid')),
      q('application', [2],
        p('Körsatmani tuşunmasangiz, kimdan söraysiz?', 'Who can clarify a direction you don’t understand?', 'Кто поможет разобраться с непонятным указанием?', 'من يوضّح لك التعليمات التي لم تفهمها؟', 'Anlamadığınız bir talimatı kime sorarsınız?', 'Wer kann eine unklare Anweisung erklären?', 'Man yuwaḍḍiḥu laka at-taʿlīmāti allatī lam tafhamhā?'),
        p('Dorixona xodimidan', 'The pharmacist', 'Фармацевт', 'الصيدليّ', 'Eczacıya', 'Das Apothekenpersonal', 'Aṣ-ṣaydaliyy'),
        p('Taksi haydovçisidan', 'The taxi driver', 'Водитель такси', 'سائق سيارة الأجرة', 'Taksi şoförüne', 'Der Taxifahrer', 'Sāʾiqu sayyārati al-ujra'),
        p('Kutubxona xodimidan', 'The library staff', 'Сотрудник библиотеки', 'موظّف المكتبة', 'Kütüphane çalışanına', 'Das Bibliothekspersonal', 'Muwaẓẓafu al-maktaba'))
    ])
];
