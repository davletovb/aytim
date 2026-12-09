// Additional writing prompts from the Stage 2 editorial pass. Independent
// native-speaker sign-off is tracked under the plan's editorial release gate.
export const reviewedWritingPromptIds = new Set([
  'greetings-6', 'greetings-4', 'introductions-2', 'numbers-6', 'classroom-phrases-6', 'colors-3',
  'polite-requests-6', 'belongings-1', 'where-things-are-2',
  'family-1', 'routine-2', 'apartment-5', 'free-time-1', 'outdoors-1', 'home-chores-2', 'wellbeing-5',
  'telling-time-5',
  'cafe-2', 'market-6', 'meal-1', 'cooking-4', 'bakery-1', 'dietary-needs-2', 'hosting-meal-2',
  'takeaway-6',
  'directions-6', 'plans-5', 'appointment-4', 'phone-call-5', 'library-visit-1', 'city-services-1',
  'changing-plans-2', 'inside-a-building-3',
  'shopping-2', 'travel-1', 'hotel-2', 'post-office-4', 'coach-trip-1', 'airport-help-1',
  'travel-options-3', 'paying-for-things-5',
  'story-1', 'opinions-1', 'compare-5', 'describing-change-3', 'community-garden-1', 'memories-2',
  'news-reports-2', 'describing-people-2',
  'problems-1', 'reflection-1', 'instructions-3', 'delivery-problem-5', 'maintenance-1',
  'formal-requests-4', 'learning-strategies-2', 'apologising-1',
  'work-6', 'messages-6', 'decisions-1', 'feedback-1', 'meeting-summary-1', 'evaluating-evidence-4',
  'negotiating-priorities-1', 'short-update-5',
]);

// Natural alternatives for meaning-based word banks, keyed by phrase ID and
// target language. Each alternative uses the reference tiles and preserves the
// meaning, including the scope of negation and the relationships between clauses.
// Where the speaker's gender changes the wording (speaker-forms.mjs), each
// version uses the tiles for its own form.
export const alternativeOrders = {
  'greetings-3': { ru: ['Как дела у вас?', 'У вас как дела?'] },
  'greetings-4': {
    ar: ['شكرًا، أنا بخير.'],
    uz: ['Rahmat, yaxşiman.'],
    en: ['Thanks, I’m fine.'],
    ru: ['Спасибо, хорошо.'],
    tr: ['Teşekkür ederim, iyiyim.'],
    de: ['Danke, gut.']
  },
  'cafe-1': {
    ru: [
      'Я бы хотел чай.',
      'Я бы хотела чай.',
      'Чай я бы хотел.',
      'Чай я бы хотела.',
      'Чай я хотел бы.',
      'Чай я хотела бы.'
    ],
    de: ['Einen Tee hätte ich gern.', 'Gern hätte ich einen Tee.'],
    uz: ['Iltimos, çoy bersangiz.'],
    tr: ['Alabilir miyim çay?']
  },
  'cafe-5': { de: ['Bitte die Rechnung.'] },
  'numbers-6': {
    uz: ['Uni yozib qöying, iltimos.', 'Uni, iltimos, yozib qöying.'],
    ru: ['Пожалуйста, запишите его.', 'Запишите, пожалуйста, его.', 'Его запишите, пожалуйста.'],
    en: ['Write it down, please.'],
    ar: ['من فضلك، اكتبه.'],
    tr: ['Not edin, lütfen.'],
    de: ['Bitte schreiben Sie sie auf.', 'Schreiben Sie sie auf, bitte.']
  },
  'plans-1': {
    ar: ['هل لديك غدًا وقت؟', 'غدًا، هل لديك وقت؟'],
    ru: ['Завтра у вас есть время?'],
    tr: ['Vaktiniz var mı yarın?'],
    uz: ['Vaqtingiz bormi ertaga?'],
    en: ['Tomorrow, do you have time?']
  },
  'plans-3': {
    ru: [
      'У меня есть время после работы.',
      'У меня после работы есть время.',
      'Время у меня есть после работы.'
    ],
    de: [
      'Ich habe nach der Arbeit Zeit.',
      'Zeit habe ich nach der Arbeit.',
      'Ich habe Zeit nach der Arbeit.'
    ],
    en: ['After work I’m free.'],
    ar: ['بعد العمل لديّ وقت.']
  },
  'family-4': {
    ar: [
      'في عطلة نهاية الأسبوع نتناول الطعام معًا.',
      'نتناول الطعام في عطلة نهاية الأسبوع معًا.',
      'نتناول معًا الطعام في عطلة نهاية الأسبوع.',
      'معًا نتناول الطعام في عطلة نهاية الأسبوع.'
    ],
    ru: ['Мы едим вместе по выходным.'],
    en: ['On weekends we eat together.'],
    de: ['Wir essen am Wochenende zusammen.'],
    uz: ['Birga ovqatlanamiz dam oliş kunlari.', 'Dam oliş kunlari ovqatlanamiz birga.']
  },
  'family-6': {
    uz: ['Tez-tez ota-onamni körib turaman.'],
    en: ['I visit my parents often.'],
    ru: ['Я навещаю родителей часто.'],
    de: ['Ich besuche oft meine Eltern.'],
    tr: ['Sık sık anne babamı ziyaret ederim.', 'Anne babamı ziyaret ederim sık sık.']
  },
  'routine-1': {
    de: ['Meistens stehe ich um sieben auf.', 'Um sieben stehe ich meistens auf.'],
    ru: ['Обычно я встаю в семь.'],
    ar: ['أنهض عادةً في الساعة السابعة.'],
    tr: ['Saat yedide kalkarım genellikle.']
  },
  'routine-2': {
    en: ['At home, I have breakfast.'],
    ru: ['Дома я завтракаю.', 'Я дома завтракаю.'],
    ar: ['في البيت أتناول الفطور.', 'أتناول في البيت الفطور.'],
    de: ['Zu Hause frühstücke ich.'],
    uz: ['Nonuşta qilaman uyda.'],
    tr: ['Kahvaltı yaparım evde.']
  },
  'routine-3': {
    ru: ['Я пешком хожу на работу.'],
    de: ['Zu Fuß gehe ich zur Arbeit.'],
    ar: [
      'أذهب مشيًا على الأقدام إلى العمل.',
      'مشيًا على الأقدام أذهب إلى العمل.',
      'إلى العمل أذهب مشيًا على الأقدام.'
    ]
  },
  'routine-4': {
    ru: ['В полдень начинается мой обеденный перерыв.', 'Мой обеденный перерыв в полдень начинается.'],
    uz: ['Soat ön ikkida tuşlik tanaffusim boşlanadi.', 'Tuşlik tanaffusim boşlanadi soat ön ikkida.'],
    ar: ['استراحة الغداء تبدأ عند الظهر.'],
    tr: ['Saat on ikide öğle aram başlıyor.', 'Öğle aram başlıyor saat on ikide.'],
    de: ['Um zwölf beginnt meine Mittagspause.']
  },
  'routine-5': {
    en: ['In the evening I read a book.'],
    ru: ['Я читаю книгу вечером.', 'Я вечером читаю книгу.'],
    ar: ['في المساء أقرأ كتابًا.'],
    de: ['Ich lese abends ein Buch.']
  },
  'routine-6': {
    en: ['Today I’ll go to bed earlier.'],
    de: ['Ich gehe heute früher ins Bett.']
  },
  'market-1': {
    uz: ['Iltimos, bir kilo olma bering.', 'Bir kilo olma, iltimos, bering.'],
    tr: ['Lütfen bir kilo elma.'],
    ar: ['من فضلك، كيلوغرامًا من التفاح.'],
    ru: ['Пожалуйста, килограмм яблок.'],
    de: ['Bitte ein Kilo Äpfel.']
  },
  'market-3': {
    ru: [
      'Ещё я возьму две буханки хлеба.',
      'Я ещё возьму две буханки хлеба.',
      'Две буханки хлеба я ещё возьму.'
    ],
    ar: ['سآخذ أيضًا رغيفين من الخبز.'],
    de: ['Zwei Laibe Brot nehme ich auch.', 'Auch zwei Laibe Brot nehme ich.'],
    en: ['Also, I’ll take two loaves of bread.', 'I’ll take two loaves of bread also.']
  },
  'shopping-1': {
    ru: ['Есть у вас размер поменьше?', 'Размер поменьше у вас есть?', 'У вас размер поменьше есть?'],
    tr: ['Var mı daha küçük bedeni?']
  },
  'story-2': {
    de: [
      'Es fing an zu regnen, während ich wartete.',
      'Es fing, während ich wartete, an zu regnen.',
      'Es fing zu regnen an, während ich wartete.',
      'Während ich wartete, fing es zu regnen an.'
    ],
    uz: ['Yomğir kutib turganimda yoğa boşladi.'],
    en: ['It started to rain while I was waiting.'],
    ar: ['بدأ المطر يهطل بينما كنت أنتظر.']
  },
  'story-3': {
    ru: [
      'Я в конце концов взял такси.',
      'Я в конце концов взяла такси.',
      'Я взял такси в конце концов.',
      'Я взяла такси в конце концов.'
    ],
    en: ['I took a taxi in the end.'],
    ar: ['أخذت سيارة أجرة في النهاية.'],
    de: ['Ich nahm schließlich ein Taxi.']
  },
  'story-4': {
    en: ['The shop had closed by the time I arrived.'],
    ru: ['Магазин уже закрылся к моему приходу.'],
    de: ['Das Geschäft hatte schon geschlossen, als ich ankam.'],
    uz: ['Dökon yetib kelganimda yopilib bölgan edi.', 'Dökon yopilib bölgan edi yetib kelganimda.']
  },
  'story-5': {
    ar: [
      'لم أكن أعرف ماذا أفعل في البداية.',
      'لم أكن في البداية أعرف ماذا أفعل.',
      'لم أكن أعرف في البداية ماذا أفعل.'
    ],
    en: ['I didn’t know what to do at first.'],
    ru: ['Я сначала не знал, что делать.', 'Я сначала не знала, что делать.'],
    de: ['Ich wusste zuerst nicht, was ich tun sollte.']
  },
  'story-6': {
    tr: ['Neyse ki bana biri yardım etti.', 'Biri bana yardım etti, neyse ki.'],
    ru: ['К счастью, кто-то мне помог.'],
    de: ['Mir hat zum Glück jemand geholfen.']
  },
  'reflection-2': {
    en: ['When I speak, I’d like to feel more confident.'],
    ar: ['عندما أتكلّم، أودّ أن أشعر بثقة أكبر.'],
    ru: ['Я бы хотел говорить увереннее.', 'Я бы хотела говорить увереннее.'],
    de: ['Beim Sprechen würde ich mich gern sicherer fühlen.']
  },
  'reflection-6': {
    ru: [
      'Надеюсь, я однажды смогу использовать этот язык на работе.',
      'Надеюсь, я смогу однажды использовать этот язык на работе.',
      'Надеюсь, однажды я смогу на работе использовать этот язык.'
    ],
    de: [
      'Ich hoffe, dass ich irgendwann die Sprache bei der Arbeit einsetzen kann.',
      'Ich hoffe, dass ich die Sprache bei der Arbeit irgendwann einsetzen kann.',
      'Ich hoffe, dass ich bei der Arbeit irgendwann die Sprache einsetzen kann.',
      'Ich hoffe, dass ich irgendwann bei der Arbeit die Sprache einsetzen kann.'
    ],
    uz: [
      'Bu tilni bir kuni işda işlata olaman deb umid qilaman.',
      'Bir kuni işda bu tilni işlata olaman deb umid qilaman.',
      'Bu tilni işda bir kuni işlata olaman deb umid qilaman.'
    ],
    ar: ['آمل أن أتمكّن يومًا ما من استخدامها في العمل.', 'آمل أن أتمكّن من استخدامها يومًا ما في العمل.'],
    en: ['I hope I can use it someday at work.'],
    tr: ['Bir gün bu dili işte kullanabilirim umarım.']
  },
  'travel-3': {
    ru: [
      'Мне нужно в другом городе пересесть на другой поезд?',
      'В другом городе мне нужно пересесть на другой поезд?',
      'Мне в другом городе нужно пересесть на другой поезд?',
      'Мне нужно пересесть в другом городе на другой поезд?'
    ],
    uz: ['Poyezd almaştirişim kerakmi boşqa şaharda?'],
    en: ['In another city, do I have to change trains?'],
    ar: ['هل عليّ في مدينة أخرى تبديل القطار؟', 'في مدينة أخرى، هل عليّ تبديل القطار؟'],
    tr: ['Aktarma yapmam gerekiyor mu başka bir şehirde?']
  },
  'work-3': {
    ru: [
      'Не могли бы вы объяснить эту часть ещё раз?',
      'Вы не могли бы объяснить эту часть ещё раз?',
      'Вы не могли бы ещё раз объяснить эту часть?',
      'Не могли бы вы эту часть объяснить ещё раз?',
      'Вы не могли бы эту часть объяснить ещё раз?'
    ],
    uz: [
      'Yana bir bor şu qismini tuşuntirib bera olasizmi?',
      'Tuşuntirib bera olasizmi şu qismini yana bir bor?'
    ],
    tr: ['Bir daha bu kısmı açıklayabilir misiniz?'],
    ar: ['هل يمكنك مرة أخرى شرح هذا الجزء؟']
  },
  'messages-2': {
    ru: [
      'Не могли бы вы ещё раз отправить ссылку?',
      'Вы не могли бы отправить ссылку ещё раз?',
      'Вы не могли бы ещё раз отправить ссылку?',
      'Не могли бы вы ссылку отправить ещё раз?',
      'Вы не могли бы ссылку отправить ещё раз?'
    ]
  },
  'messages-3': {
    de: ['Konnten Sie die Datei, die ich geschickt habe, öffnen?'],
    ru: ['Удалось вам открыть файл, который я отправил?', 'Удалось вам открыть файл, который я отправила?']
  },
  'messages-5': {
    uz: ['Yana bir bor vaqtni tasdiqlab qöyaylik.', 'Vaqtni tasdiqlab qöyaylik yana bir bor.'],
    tr: ['Bir kez daha saati teyit edelim.'],
    ru: ['Давайте подтвердим время ещё раз.']
  },
  'numbers-5': {
    uz: ['Yana bir bor raqamni ayta olasizmi?', 'Raqamni ayta olasizmi yana bir bor?'],
    tr: ['Tekrar numarayı söyler misiniz?'],
    ru: [
      'Вы не могли бы повторить номер?',
      'Не могли бы вы номер повторить?',
      'Вы не могли бы номер повторить?'
    ]
  },
  'meal-5': {
    ru: [
      'Не могли бы вы нам принести две ложки?',
      'Вы не могли бы принести нам две ложки?',
      'Вы не могли бы нам принести две ложки?',
      'Не могли бы вы нам две ложки принести?',
      'Вы не могли бы нам две ложки принести?'
    ],
    uz: ['Ikkita qoşiq bizga olib kela olasizmi?'],
    tr: ['İki kaşık getirir misiniz bize?']
  },
  'meal-6': {
    de: [
      'Die Nachspeisen suchen wir uns später aus.',
      'Später suchen wir uns die Nachspeisen aus.',
      'Wir suchen uns später die Nachspeisen aus.'
    ],
    ru: ['Позже выберем десерты.'],
    ar: ['لاحقًا سنختار الحلوى.'],
    tr: ['Daha sonra tatlılarımızı seçeriz.']
  },
  'appointment-1': {
    en: [
      'On Tuesday at three I have an appointment.',
      'I have an appointment at three on Tuesday.',
      'At three on Tuesday, I have an appointment.',
      'On Tuesday I have an appointment at three.'
    ],
    de: [
      'Am Dienstag um drei habe ich einen Termin.',
      'Ich habe einen Termin am Dienstag um drei.',
      'Ich habe um drei am Dienstag einen Termin.',
      'Ich habe einen Termin um drei am Dienstag.',
      'Um drei am Dienstag habe ich einen Termin.',
      'Am Dienstag habe ich um drei einen Termin.',
      'Am Dienstag habe ich einen Termin um drei.',
      'Um drei habe ich am Dienstag einen Termin.'
    ],
    ar: [
      'يوم الثلاثاء في الساعة الثالثة لديّ موعد.',
      'في الساعة الثالثة يوم الثلاثاء لديّ موعد.',
      'لديّ موعد في الساعة الثالثة يوم الثلاثاء.',
      'يوم الثلاثاء لديّ موعد في الساعة الثالثة.',
      'لديّ يوم الثلاثاء موعد في الساعة الثالثة.'
    ],
    ru: ['Во вторник в три у меня встреча.'],
    tr: ['Saat üçte randevum var salı günü.']
  },
  'appointment-5': {
    uz: ['Menga çorşanba kuni soat töqqiz töğri keladi.', 'Çorşanba kuni menga soat töqqiz töğri keladi.'],
    ru: ['Среда в девять мне подходит.'],
    ar: ['يوم الأربعاء في الساعة التاسعة يناسبني.'],
    tr: ['Bana çarşamba saat dokuz uyar.'],
    de: ['Mir passt Mittwoch um neun.']
  },
  'hotel-1': {
    ru: [
      'У меня на две ночи забронирован номер.',
      'На две ночи у меня забронирован номер.',
      'У меня номер забронирован на две ночи.',
      'У меня забронирован на две ночи номер.'
    ],
    de: ['Für zwei Nächte habe ich reserviert.']
  },
  'hotel-6': {
    en: [
      'If one is available, could I have a quieter room?',
      'Could I, if one is available, have a quieter room?'
    ],
    de: ['Falls eines frei ist, könnte ich ein ruhigeres Zimmer bekommen?'],
    uz: ['Öşani olsam böladimi, tinçroq xona bölsa?'],
    tr: ['Daha sessiz bir oda alabilir miyim, varsa?'],
    ar: ['إن توفّرت، هل يمكنني الحصول على غرفة أهدأ؟', 'هل يمكنني، إن توفّرت، الحصول على غرفة أهدأ؟']
  },
  'compare-2': {
    de: [
      'Um den Stau zu vermeiden, würde ich lieber früher losfahren.',
      'Lieber würde ich früher losfahren, um den Stau zu vermeiden.'
    ],
    ru: ['Чтобы избежать пробок, я предпочёл бы выехать пораньше.', 'Чтобы избежать пробок, я предпочла бы выехать пораньше.'],
    uz: ['Ertaroq yölga çiqişni ma’qul köraman, tirbandlikka qolmaslik uçun.'],
    tr: ['Daha erken çıkmayı tercih ederim trafiğe kalmamak için.']
  },
  'compare-4': {
    en: ['If you had more time, which option would you choose?'],
    ru: [
      'Если бы у вас было больше времени, какой вариант вы бы выбрали?',
      'Какой вариант выбрали бы вы, если бы у вас было больше времени?',
      'Если бы у вас было больше времени, какой вариант выбрали бы вы?'
    ],
    ar: ['لو كان لديك وقت أطول، أيّ خيار كنت ستختار؟'],
    de: ['Wenn Sie mehr Zeit hätten, welche Möglichkeit würden Sie wählen?']
  },
  'instructions-1': {
    en: ['Use the entrance on the other side if the door is locked.'],
    de: [
      'Benutzen Sie den Eingang auf der anderen Seite, wenn die Tür abgeschlossen ist.',
      'Benutzen Sie, wenn die Tür abgeschlossen ist, den Eingang auf der anderen Seite.'
    ],
    uz: ['Narigi tomondagi kiriş eşigidan foydalaning, eşik qulflangan bölsa.'],
    ru: ['Воспользуйтесь входом с другой стороны, если дверь заперта.']
  },
  'decisions-4': {
    ar: [
      'إذا اتّفقنا على المسؤول عن كلّ خطوة، يمكنني دعم ذلك.',
      'يمكنني، إذا اتّفقنا على المسؤول عن كلّ خطوة، دعم ذلك.'
    ],
    en: ['If we agree on who is responsible for each step, I could support that.'],
    de: ['Wenn wir klären, wer für jeden Schritt verantwortlich ist, könnte ich das unterstützen.'],
    ru: ['Если мы договоримся, кто отвечает за каждый шаг, я готов поддержать это.', 'Если мы договоримся, кто отвечает за каждый шаг, я готова поддержать это.'],
    uz: ['Taklifni qöllab-quvvatlayman, har bir qadam uçun kim mas’ul ekanini kelişib olsak.']
  },
  'classroom-phrases-5': {
    uz: ['Sekinroq gapira olasizmi, iltimos?', 'Sekinroq, iltimos, gapira olasizmi?'],
    tr: ['Lütfen biraz daha yavaş konuşabilir misiniz?', 'Biraz daha yavaş, lütfen, konuşabilir misiniz?'],
    ar: [
      'من فضلك، هل يمكنك التحدّث ببطء أكثر؟',
      'هل يمكنك، من فضلك، التحدّث ببطء أكثر؟',
      'هل يمكنك التحدّث، من فضلك، ببطء أكثر؟'
    ],
    de: ['Könnten Sie langsamer sprechen, bitte?', 'Bitte, könnten Sie langsamer sprechen?'],
    en: ['Could you please speak more slowly?', 'Please, could you speak more slowly?'],
    ru: [
      'Вы не могли бы говорить помедленнее?',
      'Не могли бы вы помедленнее говорить?',
      'Вы не могли бы помедленнее говорить?'
    ]
  },
  'free-time-3': {
    ru: [
      'На гитаре играет моя старшая сестра.',
      'Моя старшая сестра на гитаре играет.',
      'На гитаре моя старшая сестра играет.'
    ],
    de: ['Gitarre spielt meine ältere Schwester.'],
    ar: ['تعزف أختي الكبرى على الغيتار.', 'على الغيتار تعزف أختي الكبرى.']
  },
  'phone-call-4': {
    ru: [
      'Не могли бы вы мне перезвонить после пяти?',
      'Вы не могли бы перезвонить мне после пяти?',
      'Вы не могли бы мне перезвонить после пяти?',
      'После пяти не могли бы вы перезвонить мне?',
      'Не могли бы вы после пяти мне перезвонить?',
      'Вы не могли бы после пяти мне перезвонить?'
    ],
    uz: [
      'Menga soat beşdan keyin qayta qönğiroq qila olasizmi?',
      'Menga qayta qönğiroq qila olasizmi soat beşdan keyin?'
    ],
    tr: [
      'Beni saat beşten sonra geri arayabilir misiniz?',
      'Beni geri arayabilir misiniz saat beşten sonra?'
    ],
    ar: ['بعد الساعة الخامسة، هل يمكنك معاودة الاتصال بي؟', 'هل يمكنك بعد الساعة الخامسة معاودة الاتصال بي؟']
  },
  'phone-call-5': {
    uz: ['Sizni endi yaxşi eşityapman.', 'Sizni yaxşi eşityapman endi.'],
    en: ['Now I can hear you clearly.', 'I can now hear you clearly.', 'I can clearly hear you now.'],
    ru: [
      'Я вас теперь хорошо слышу.',
      'Я теперь вас хорошо слышу.',
      'Я вас хорошо слышу теперь.',
      'Теперь я хорошо вас слышу.',
      'Я теперь хорошо вас слышу.',
      'Я хорошо вас слышу теперь.'
    ],
    ar: ['الآن أسمعك بوضوح.', 'أسمعك الآن بوضوح.'],
    tr: ['Sizi şimdi net duyabiliyorum.', 'Sizi net duyabiliyorum şimdi.'],
    de: ['Ich kann Sie jetzt gut hören.']
  },
  'post-office-1': {
    ru: [
      'Я бы хотел отправить эту посылку в Германию.',
      'Я бы хотела отправить эту посылку в Германию.',
      'Я бы хотел эту посылку отправить в Германию.',
      'Я бы хотела эту посылку отправить в Германию.',
      'Эту посылку я хотел бы отправить в Германию.',
      'Эту посылку я хотела бы отправить в Германию.',
      'Я хотел бы эту посылку отправить в Германию.',
      'Я хотела бы эту посылку отправить в Германию.'
    ],
    tr: ['Almanya’ya bu paketi göndermek istiyorum.'],
    en: ['This package, I’d like to send to Germany.']
  },
  'post-office-3': {
    ar: ['هل يصل الطرد في غضون أسبوع عادةً؟', 'هل يصل عادةً الطرد في غضون أسبوع؟'],
    uz: ['Bir hafta içida yetib boradimi odatda?'],
    ru: ['Обычно посылка доходит в течение недели?'],
    tr: [
      'Bir hafta içinde genellikle ulaşır mı?',
      'Bir hafta içinde ulaşır mı genellikle?',
      'Genellikle ulaşır mı bir hafta içinde?'
    ],
    de: ['Kommt das Paket innerhalb einer Woche normalerweise an?']
  },
  'describing-change-1': {
    ar: [
      'لم أكن أعرف أحدًا عندما انتقلت إلى هنا في البداية.',
      'عندما انتقلت في البداية إلى هنا، لم أكن أعرف أحدًا.'
    ],
    en: ['I didn’t know anyone when I first moved here.'],
    ru: ['Я никого не знал, когда я только переехал сюда.', 'Я никого не знала, когда я только переехала сюда.'],
    uz: [
      'Endi bu yerga köçib kelganimda heç kimni tanimasdim.',
      'Heç kimni tanimasdim bu yerga endi köçib kelganimda.'
    ],
    de: ['Ich kannte niemanden, als ich hierhergezogen bin.']
  },
  'describing-change-4': {
    ru: [
      'С тех пор я стал ездить на автобусе на работу.',
      'С тех пор я стала ездить на автобусе на работу.',
      'Я с тех пор стал ездить на работу на автобусе.',
      'Я с тех пор стала ездить на работу на автобусе.',
      'Я с тех пор стал ездить на автобусе на работу.',
      'Я с тех пор стала ездить на автобусе на работу.'
    ],
    tr: ['O zamandan beri otobüsle işe gitmeye başladım.'],
    en: ['I’ve started taking the bus to work since then.'],
    ar: ['بدأت أذهب إلى العمل بالحافلة منذ ذلك الحين.'],
    de: ['Ich fahre seitdem mit dem Bus zur Arbeit.']
  },
  'delivery-problem-6': {
    en: ['I can send a copy of the receipt if you need more details.'],
    ar: ['يمكنني إرسال نسخة من الإيصال إذا احتجت إلى مزيد من التفاصيل.'],
    de: ['Ich kann Ihnen eine Kopie der Quittung schicken, falls Sie weitere Angaben brauchen.'],
    uz: ['Çek nusxasini yuboraman, qöşimça ma’lumot kerak bölsa.'],
    ru: ['Я могу прислать копию чека, если нужны дополнительные сведения.'],
    tr: [
      'Fişin bir kopyasını gönderebilirim, daha fazla bilgi gerekirse.',
      'Daha fazla bilgi gerekirse gönderebilirim fişin bir kopyasını.'
    ]
  },
  'feedback-2': {
    ru: [
      'Мне стало трудно следить за мыслью, когда вы перешли ко второму примеру.',
      'Когда вы перешли ко второму примеру, следить за мыслью мне стало трудно.'
    ],
    ar: [
      'عندما عرضت المثال الثاني، وجدت صعوبة في متابعة الفكرة.',
      'وجدت، عندما عرضت المثال الثاني، صعوبة في متابعة الفكرة.'
    ],
    en: ['When you introduced the second example, I found it hard to follow.'],
    tr: ['Konuyu takip etmekte zorlandım ikinci örneğe geçtiğinizde.']
  },
  'feedback-4': {
    en: ['If we added a concrete example, this section would be easier to follow.'],
    de: [
      'Wenn wir ein konkretes Beispiel hinzufügen würden, wäre dieser Abschnitt leichter zu verstehen.',
      'Leichter zu verstehen wäre dieser Abschnitt, wenn wir ein konkretes Beispiel hinzufügen würden.'
    ],
    uz: ['Bu bölimni tuşuniş osonlaşardi, aniq misol qöşsak.'],
    ru: ['Если бы мы добавили конкретный пример, этот раздел было бы легче понять.'],
    ar: ['إذا أضفنا مثالًا محدّدًا، سيكون هذا القسم أسهل فهمًا.'],
    tr: [
      'Bu bölümü anlamak, somut bir örnek eklesek daha kolay olurdu.',
      'Bu bölümü anlamak daha kolay olurdu somut bir örnek eklesek.',
      'Somut bir örnek eklesek daha kolay olurdu bu bölümü anlamak.'
    ]
  },
  'colors-4': {
    tr: ['Lütfen beyaz çantayı alabilir miyim?', 'Beyaz çantayı, lütfen, alabilir miyim?'],
    ar: ['من فضلك، الحقيبة البيضاء.'],
    uz: ['Iltimos, oq sumkani bering.'],
    ru: ['Пожалуйста, белую сумку.'],
    de: ['Bitte die weiße Tasche.']
  },
  'outdoors-4': {
    en: ['Shall we sit for a while in the shade?', 'In the shade, shall we sit for a while?'],
    ar: ['هل نجلس في الظلّ قليلًا؟', 'هل في الظلّ نجلس قليلًا؟'],
    tr: ['Gölgede biraz oturalım mı?'],
    ru: ['Посидим в тени немного?'],
    de: ['Wollen wir uns in den Schatten eine Weile setzen?']
  },
  'outdoors-6': {
    ru: [
      'Мы вернёмся домой, если пойдёт дождь.',
      'Если дождь пойдёт, мы вернёмся домой.',
      'Мы вернёмся домой, если дождь пойдёт.',
      'Мы домой вернёмся, если пойдёт дождь.'
    ],
    en: ['We’ll go home if it rains.'],
    de: ['Wir gehen nach Hause, wenn es regnet.']
  },
  'bakery-2': {
    uz: [
      'Iltimos, menga ikkita kruassan bering.',
      'Ikkita kruassan menga bering, iltimos.',
      'Iltimos, ikkita kruassan menga bering.'
    ],
    ru: ['Пожалуйста, мне два круассана.'],
    ar: ['من فضلك، قطعتَي كرواسون.'],
    tr: ['Lütfen iki kruvasan.'],
    de: ['Bitte zwei Croissants.']
  },
  'bakery-6': {
    ru: [
      'Пожалуйста, положите всё в бумажный пакет.',
      'Положите, пожалуйста, всё в бумажный пакет.',
      'Положите всё, пожалуйста, в бумажный пакет.'
    ],
    ar: [
      'من فضلك، ضع كلّ شيء في كيس ورقيّ.',
      'ضع، من فضلك، كلّ شيء في كيس ورقيّ.',
      'ضع كلّ شيء، من فضلك، في كيس ورقيّ.'
    ],
    de: ['Bitte packen Sie alles in eine Papiertüte.'],
    en: ['Please put everything in a paper bag.', 'Put everything, please, in a paper bag.']
  },
  'library-visit-3': {
    ru: [
      'Можно взять на две недели эту книгу?',
      'Можно эту книгу взять на две недели?',
      'Эту книгу можно взять на две недели?',
      'На две недели можно взять эту книгу?',
      'Можно на две недели взять эту книгу?'
    ],
    tr: [
      'İki haftalığına bu kitabı ödünç alabilir miyim?',
      'Bu kitabı ödünç alabilir miyim iki haftalığına?'
    ],
    de: ['Kann ich für zwei Wochen dieses Buch ausleihen?']
  },
  'library-visit-6': {
    de: [
      'Wenn die Bibliothek geschlossen ist, wo kann ich Bücher zurückgeben?',
      'Wo kann ich, wenn die Bibliothek geschlossen ist, Bücher zurückgeben?'
    ],
    uz: ['Kitoblarni kutubxona yopilgandan keyin qayerga topşirsam böladi?'],
    ar: ['أين يمكنني بعد إغلاق المكتبة إعادة الكتب؟'],
    tr: ['Kitapları kütüphane kapandıktan sonra nereye iade edebilirim?']
  },
  'community-garden-2': {
    ru: [
      'Рассада медленно росла, потому что ей не хватало солнца.',
      'Рассада росла медленно, потому что солнца ей не хватало.',
      'Рассада медленно росла, потому что солнца ей не хватало.'
    ],
    tr: ['Yeterince güneş almadığı için fideler yavaş büyüdü.'],
    ar: [
      'الشتلات نمت ببطء لأنّها لم تحصل على ضوء شمس كافٍ.',
      'لأنّها لم تحصل على ضوء شمس كافٍ، نمت الشتلات ببطء.'
    ]
  },
  'community-garden-3': {
    de: [
      'Wir haben deshalb die Setzlinge an einen sonnigeren Platz umgesetzt.',
      'Wir haben die Setzlinge deshalb an einen sonnigeren Platz umgesetzt.',
      'Die Setzlinge haben wir deshalb an einen sonnigeren Platz umgesetzt.'
    ],
    uz: [
      'Şuning uçun quyoş köproq tuşadigan joyga köçatlarni köçirdik.',
      'Köçatlarni şuning uçun quyoş köproq tuşadigan joyga köçirdik.'
    ],
    tr: [
      'Fideleri bu yüzden daha güneşli bir yere taşıdık.',
      'Bu yüzden daha güneşli bir yere fideleri taşıdık.'
    ]
  },
  'community-garden-4': {
    en: [
      'We don’t need to water today if the soil is damp.',
      'Today we don’t need to water if the soil is damp.',
      'If the soil is damp, today we don’t need to water.'
    ],
    de: ['Wir müssen heute nicht gießen, wenn die Erde feucht ist.']
  },
  'polite-requests-1': {
    ru: ['Пожалуйста, помогите мне.', 'Помогите, пожалуйста, мне.'],
    tr: ['Bana yardım edin, lütfen.', 'Bana lütfen yardım edin.', 'Yardım edin bana, lütfen.'],
    ar: ['من فضلك، ساعدني.'],
    de: ['Helfen Sie mir bitte.']
  },
  'polite-requests-5': {
    de: ['Bitte sagen Sie es noch einmal.', 'Sagen Sie es noch einmal, bitte.'],
    uz: ['Iltimos, yana bir marta ayting.', 'Yana bir marta, iltimos, ayting.'],
    ar: ['من فضلك، قل ذلك مرّة أخرى.', 'قل ذلك، من فضلك، مرّة أخرى.', 'مرّة أخرى، قل ذلك من فضلك.'],
    en: ['Please say it again.']
  },
  'home-chores-1': {
    ru: [
      'Я каждый день мою посуду.',
      'Каждый день я мою посуду.',
      'Посуду я мою каждый день.',
      'Посуду я каждый день мою.',
      'Каждый день я посуду мою.'
    ],
    uz: [
      'Har kuni men idişlarni yuvaman.',
      'Men idişlarni har kuni yuvaman.',
      'Idişlarni men har kuni yuvaman.',
      'Har kuni idişlarni men yuvaman.'
    ],
    tr: ['Bulaşıkları her gün yıkarım.', 'Bulaşıkları yıkarım her gün.'],
    en: ['Every day I wash the dishes.'],
    ar: ['كلّ يوم أغسل الأطباق.'],
    de: ['Jeden Tag spüle ich das Geschirr.']
  },
  'wellbeing-1': {
    ru: [
      'Я сегодня хорошо себя чувствую.',
      'Сегодня я чувствую себя хорошо.',
      'Я сегодня чувствую себя хорошо.',
      'Я чувствую себя хорошо сегодня.',
      'Я хорошо себя чувствую сегодня.'
    ],
    de: ['Ich fühle mich heute gut.', 'Gut fühle ich mich heute.', 'Ich fühle mich gut heute.'],
    uz: ['Özimni bugun yaxşi his qilyapman.'],
    ar: ['اليوم أشعر أنّني بخير.'],
    tr: ['Kendimi bugün iyi hissediyorum.']
  },
  'dietary-needs-5': {
    uz: [
      'Iltimos, menga yarim porsiya bering.',
      'Yarim porsiya menga bering, iltimos.',
      'Menga, iltimos, yarim porsiya bering.'
    ],
    ru: ['Пожалуйста, мне полпорции.'],
    ar: ['من فضلك، نصف حصّة لي.'],
    tr: ['Lütfen bana yarım porsiyon.'],
    de: ['Bitte für mich eine halbe Portion.', 'Eine halbe Portion für mich bitte.']
  },
  'hosting-meal-1': {
    uz: ['Keçki ovqatga yakşanba kuni keling.', 'Keçki ovqatga keling yakşanba kuni.'],
    ar: [
      'تعالَ يوم الأحد لتناول العشاء.',
      'يوم الأحد تعالَ لتناول العشاء.',
      'لتناول العشاء تعالَ يوم الأحد.'
    ],
    ru: ['В воскресенье приходите на ужин.'],
    tr: ['Akşam yemeğine pazar günü gelin.'],
    de: ['Kommen Sie zum Abendessen am Sonntag.']
  },
  'hosting-meal-3': {
    ru: [
      'Поставьте ещё две тарелки на стол.',
      'На стол поставьте ещё две тарелки.',
      'Ещё две тарелки поставьте на стол.'
    ],
    uz: ['Yana ikkita likopça stolga qöying.'],
    tr: ['İki tabak daha masaya koyun.'],
    en: ['On the table, put two more plates.'],
    de: ['Stellen Sie auf den Tisch noch zwei Teller.', 'Auf den Tisch stellen Sie noch zwei Teller.']
  },
  'changing-plans-1': {
    en: ['Because the bus is delayed, I will be late.'],
    de: ['Weil der Bus Verspätung hat, komme ich später.'],
    tr: ['Geç kalacağım, otobüs geciktiği için.'],
    uz: ['Keç qolaman, avtobus keçikayotgani uçun.'],
    ru: ['Я опоздаю, потому что задерживается автобус.']
  },
  'airport-help-4': {
    en: ['Because the first flight was delayed, I missed my connection.'],
    ru: [
      'Из-за задержки первого рейса я опоздал на пересадку.',
      'Из-за задержки первого рейса я опоздала на пересадку.',
      'Я из-за задержки первого рейса опоздал на пересадку.',
      'Я из-за задержки первого рейса опоздала на пересадку.',
      'На пересадку я опоздал из-за задержки первого рейса.',
      'На пересадку я опоздала из-за задержки первого рейса.'
    ],
    de: [
      'Ich habe meinen Anschluss wegen der Verspätung des ersten Fluges verpasst.',
      'Meinen Anschluss habe ich wegen der Verspätung des ersten Fluges verpasst.',
      'Ich habe wegen der Verspätung des ersten Fluges meinen Anschluss verpasst.'
    ],
    ar: ['بسبب تأخّر الرحلة الأولى فاتتني رحلة الربط.', 'فاتتني بسبب تأخّر الرحلة الأولى رحلة الربط.'],
    tr: ['Aktarma uçuşunu kaçırdım, ilk uçuş geciktiği için.'],
    uz: [
      'Keyingi reysga birinçi reys keçikkani sababli ulgurmadim.',
      'Keyingi reysga ulgurmadim, birinçi reys keçikkani sababli.'
    ]
  },
  'travel-options-2': {
    ru: [
      'Можно ли выбрать другой рейс с этим билетом?',
      'Можно ли выбрать с этим билетом другой рейс?',
      'Можно ли другой рейс выбрать с этим билетом?',
      'С этим билетом можно ли выбрать другой рейс?'
    ],
    ar: ['هل يمكنني بهذه التذكرة تغيير الرحلة؟'],
    tr: ['Başka bir sefere bu biletle geçebilir miyim?'],
    de: [
      'Kann ich eine andere Verbindung mit dieser Fahrkarte nehmen?',
      'Kann ich eine andere Verbindung nehmen mit dieser Fahrkarte?'
    ]
  },
  'travel-options-5': {
    en: ['Who will meet us if we arrive in the evening?'],
    uz: ['Keçqurun yetib borsak, kim bizni kutib oladi?'],
    ru: ['Если мы приедем вечером, кто нас встретит?']
  },
  'memories-1': {
    en: [
      'We used to visit the village every summer when I was a child.',
      'Every summer when I was a child, we used to visit the village.',
      'When I was a child, every summer we used to visit the village.'
    ],
    ar: ['كنّا نزور القرية كلّ صيف عندما كنت طفلًا.', 'كنّا نزور القرية كلّ صيف عندما كنت طفلةً.'],
    de: [
      'Wir fuhren jeden Sommer ins Dorf, als ich ein Kind war.',
      'Jeden Sommer fuhren wir ins Dorf, als ich ein Kind war.',
      'Ins Dorf fuhren wir jeden Sommer, als ich ein Kind war.'
    ],
    uz: ['Har yoz bolaligimda qişloqqa borardik.'],
    ru: ['Мы в детстве каждое лето ездили в деревню.', 'Каждое лето в детстве мы ездили в деревню.'],
    tr: ['Her yaz çocukken köye giderdik.']
  },
  'memories-5': {
    ru: [
      'Мы часто общаемся, хотя теперь мы живём далеко друг от друга.',
      'Мы часто общаемся, хотя мы живём теперь далеко друг от друга.',
      'Хотя мы теперь живём далеко друг от друга, мы часто общаемся.'
    ],
    de: ['Wir sprechen oft miteinander, obwohl wir jetzt weit auseinander wohnen.'],
    ar: [
      'نتحدّث كثيرًا رغم أنّنا نسكن بعيدًا عن بعضنا الآن.',
      'نتحدّث كثيرًا رغم أنّنا الآن نسكن بعيدًا عن بعضنا.',
      'رغم أنّنا الآن نسكن بعيدًا عن بعضنا، نتحدّث كثيرًا.'
    ],
    uz: [
      'Tez-tez gaplaşib turamiz, hozir uzoqda yaşasak ham.',
      'Hozir uzoqda yaşasak ham, gaplaşib turamiz tez-tez.'
    ],
    en: ['We talk often, although we live far apart now.'],
    tr: [
      'Sık sık konuşuruz, şimdi birbirimizden uzakta yaşasak da.',
      'Birbirimizden şimdi uzakta yaşasak da sık sık konuşuruz.'
    ]
  },
  'news-reports-4': {
    en: [
      'The date has not been confirmed yet on the official website.',
      'On the official website, the date has not yet been confirmed.',
      'On the official website, the date has not been confirmed yet.',
      'The date has not been confirmed on the official website yet.'
    ],
    de: [
      'Der Termin ist auf der offiziellen Website noch nicht bestätigt.',
      'Der Termin ist noch nicht auf der offiziellen Website bestätigt.',
      'Noch ist der Termin auf der offiziellen Website nicht bestätigt.'
    ],
    uz: ['Sana rasmiy saytda hali tasdiqlanmagan.'],
    ru: ['Дата пока не подтверждена на официальном сайте.', 'Дата на официальном сайте пока не подтверждена.'],
    ar: ['الموقع الرسميّ لم يؤكّد الموعد بعد.'],
    tr: ['Tarih resmî sitede henüz doğrulanmadı.']
  },
  'formal-requests-5': {
    uz: ['Uç iş kuni içida yozma javob bering, iltimos.', 'Uç iş kuni içida, iltimos, yozma javob bering.'],
    tr: ['Üç iş günü içinde yazılı yanıt verin, lütfen.', 'Üç iş günü içinde lütfen yazılı yanıt verin.'],
    ru: ['Прошу в течение трёх рабочих дней ответить письменно.'],
    de: ['Bitte antworten Sie schriftlich innerhalb von drei Arbeitstagen.']
  },
  'learning-strategies-1': {
    de: [
      'Es fällt mir schwer, mich frei auszudrücken, obwohl ich den Text verstehe.',
      'Es fällt mir, obwohl ich den Text verstehe, schwer, mich frei auszudrücken.'
    ],
    ar: [
      'أجد صعوبة في التعبير بحرّيّة رغم أنّني أفهم النصّ.',
      'أجد، رغم أنّني أفهم النصّ، صعوبة في التعبير بحرّيّة.'
    ],
    uz: ['Fikrimni erkin aytişga qiynalaman, matnni tuşunsam ham.'],
    en: ['I struggle to express myself freely, although I understand the text.'],
    ru: ['Мне трудно свободно выражать мысли, хотя я понимаю текст.']
  },
  'learning-strategies-4': {
    en: ['It will be easier to stick to the plan if I set aside ten minutes a day.'],
    de: ['Ich kann den Plan leichter einhalten, wenn ich täglich zehn Minuten einplane.'],
    ru: ['Будет легче придерживаться плана, если выделять десять минут в день.'],
    tr: [
      'Plana uymam her gün on dakika ayırırsam daha kolay olur.',
      'Plana uymam daha kolay olur her gün on dakika ayırırsam.'
    ],
    uz: [
      'Rejaga rioya qilişim osonroq böladi, har kuni ön daqiqa ajratsam.',
      'Ön daqiqa har kuni ajratsam, rejaga rioya qilişim osonroq böladi.'
    ]
  },
  'negotiating-priorities-2': {
    de: [
      'Wir können die Qualität halten, wenn wir den Umfang der ersten Phase verringern.',
      'Die Qualität können wir halten, wenn wir den Umfang der ersten Phase verringern.'
    ],
    ar: [
      'يمكننا الحفاظ على الجودة إذا قلّلنا نطاق المرحلة الأولى.',
      'يمكننا، إذا قلّلنا نطاق المرحلة الأولى، الحفاظ على الجودة.'
    ],
    en: ['We can maintain quality if we reduce the scope of the first phase.'],
    ru: ['Мы сможем сохранить качество, если сократить объём первого этапа.']
  },
  'negotiating-priorities-6': {
    en: [
      'We will review the outcome on Friday and agree on the next phase together.',
      'We will on Friday review the outcome and agree on the next phase together.',
      'On Friday we will review the outcome and together agree on the next phase.',
      'We will review the outcome on Friday and together agree on the next phase.'
    ],
    uz: ['Juma kuni natijani körib, birgalikda keyingi bosqiçni belgilaymiz.'],
    ru: ['Мы в пятницу оценим результат и определим следующий этап вместе.'],
    ar: ['يوم الجمعة سنراجع النتيجة ونتّفق على المرحلة التالية معًا.'],
    tr: [
      'Sonucu cuma günü değerlendirip bir sonraki aşamayı birlikte belirleyeceğiz.',
      'Cuma günü sonucu değerlendirip birlikte bir sonraki aşamayı belirleyeceğiz.',
      'Sonucu cuma günü değerlendirip birlikte bir sonraki aşamayı belirleyeceğiz.'
    ],
    de: ['Wir prüfen am Freitag das Ergebnis und legen die nächste Phase gemeinsam fest.']
  },
  'directions-6': {
    uz: [
      'Iltimos, şu yerda töxtang.',
      'Şu yerda, iltimos, töxtang.',
      'Töxtang şu yerda, iltimos.',
      'Iltimos, töxtang şu yerda.'
    ],
    en: ['Please stop here.'],
    ru: [
      'Пожалуйста, остановитесь здесь.',
      'Здесь остановитесь, пожалуйста.',
      'Остановитесь, пожалуйста, здесь.',
      'Здесь, пожалуйста, остановитесь.',
      'Пожалуйста, здесь остановитесь.'
    ],
    ar: ['من فضلك، توقّف هنا.', 'هنا توقّف، من فضلك.', 'توقّف، من فضلك، هنا.'],
    tr: ['Lütfen burada durun.', 'Burada lütfen durun.', 'Durun burada, lütfen.', 'Lütfen durun burada.'],
    de: ['Bitte halten Sie hier an.', 'Halten Sie hier bitte an.', 'Halten Sie hier an, bitte.']
  },
  'plans-5': {
    uz: ['Sizga keyinroq qönğiroq qilaman.', 'Sizga qönğiroq qilaman keyinroq.'],
    en: ['Later, I’ll call you.'],
    ru: [
      'Я вам позвоню позже.',
      'Я вам позже позвоню.',
      'Позже я вам позвоню.',
      'Я позже вам позвоню.',
      'Позже я позвоню вам.',
      'Вам я позвоню позже.'
    ],
    ar: ['لاحقًا سأتّصل بك.', 'سأتّصل لاحقًا بك.'],
    tr: ['Daha sonra sizi arayacağım.', 'Sizi arayacağım daha sonra.'],
    de: ['Später rufe ich Sie an.']
  },
  'polite-requests-6': {
    uz: ['Iltimos, bir daqiqa kuting.', 'Bir daqiqa, iltimos, kuting.'],
    ru: ['Пожалуйста, одну минуту.'],
    tr: ['Lütfen bir dakika.'],
    en: ['Please, one moment.'],
    ar: ['من فضلك، لحظة.'],
    de: ['Bitte einen Moment.']
  },
  'family-3': {
    uz: ['Yaqin atrofda döstim yaşaydi.'],
    ru: ['Неподалёку живёт мой друг.'],
    ar: ['يسكن صديقي بالقرب من هنا.'],
    de: ['In der Nähe wohnt ein Freund von mir.']
  },
  'shopping-4': {
    uz: ['Bugun bu dökon oçiqmi?'],
    ru: ['Сегодня этот магазин открыт?'],
    tr: ['Bugün bu mağaza açık mı?'],
    ar: ['هل هذا المتجر اليوم مفتوح؟', 'هل اليوم هذا المتجر مفتوح؟']
  },
  'opinions-1': {
    uz: ['Bu, menimça, yaxşi fikr.', 'Bu yaxşi fikr, menimça.'],
    en: ['This is a good idea, in my opinion.'],
    tr: ['Bu bence iyi bir fikir.', 'Bu iyi bir fikir bence.'],
    ru: ['Это, по-моему, хорошая идея.', 'Это хорошая идея, по-моему.'],
    ar: ['هذه فكرة جيدة في رأيي.', 'هذه في رأيي فكرة جيدة.'],
    de: ['Das ist meiner Meinung nach eine gute Idee.', 'Eine gute Idee ist das meiner Meinung nach.']
  },
  'reflection-1': {
    uz: ['Bir yildan beri bu tilni örganyapman.', 'Bir yildan beri örganyapman bu tilni.'],
    ru: [
      'Я уже год учу этот язык.',
      'Этот язык я учу уже год.',
      'Уже год я учу этот язык.',
      'Я уже год этот язык учу.',
      'Я этот язык учу уже год.',
      'Этот язык я уже год учу.'
    ],
    ar: ['منذ سنة أتعلّم هذه اللغة.', 'أتعلّم منذ سنة هذه اللغة.'],
    tr: [
      'Bu dili bir yıldır öğreniyorum.',
      'Bir yıldır öğreniyorum bu dili.',
      'Bu dili öğreniyorum bir yıldır.'
    ],
    de: ['Seit einem Jahr lerne ich diese Sprache.', 'Ich lerne seit einem Jahr diese Sprache.', 'Diese Sprache lerne ich seit einem Jahr.'],
    en: ['For a year, I’ve been learning this language.']
  },
  'travel-2': {
    uz: ['Qaçon jönaydi keyingi poyezd?'],
    tr: ['Ne zaman kalkıyor bir sonraki tren?']
  },
  'work-1': {
    uz: ['Qaçongaça bu vazifani tugatiş kerak?'],
    ru: ['К какому сроку эту задачу нужно выполнить?'],
    tr: ['Ne zaman bu görevin teslim tarihi?']
  },
  'messages-1': {
    uz: ['Uzr, keç javob berganim uçun.'],
    tr: ['Kusura bakmayın, geç cevap verdiğim için.']
  },
  'numbers-2': {
    uz: ['Ön kişi bor bu yerda.'],
    tr: ['On kişi var burada.'],
    ru: ['Десять человек здесь.'],
    de: ['Zehn Leute sind hier.'],
    en: ['Here, there are ten people.']
  },
  'apartment-1': {
    uz: ['Kiçik xonadonda men yaşayman.'],
    ru: ['В небольшой квартире я живу.'],
    de: ['In einer kleinen Wohnung wohne ich.'],
    ar: ['في شقّة صغيرة أسكن.']
  },
  'instructions-2': {
    uz: ['Barça hujjatlar yoningizda ekanini boşlaşdan oldin tekşiring.'],
    ru: [
      'Убедитесь, что у вас есть все документы, прежде чем начать.',
      'Прежде чем начать, убедитесь, что все документы у вас есть.',
      'Убедитесь, прежде чем начать, что у вас есть все документы.'
    ],
    ar: ['تأكّد من أن جميع الوثائق معك قبل أن تبدأ.'],
    en: ['Make sure you have all the documents before you start.'],
    tr: [
      'Bütün belgelerin yanınızda olduğundan başlamadan önce emin olun.',
      'Bütün belgelerin yanınızda olduğundan emin olun başlamadan önce.'
    ]
  },
  'decisions-3': {
    uz: ['Kiçikroq variantdan boşlab, uni ikki haftadan keyin körib çiqsak-çi?'],
    ru: [
      'Что, если начнём с более скромного варианта и через две недели вернёмся к нему?',
      'Что, если начнём с более скромного варианта и вернёмся через две недели к нему?'
    ],
    de: [
      'Wie wäre es, wenn wir kleiner anfangen und in zwei Wochen das Ergebnis besprechen?',
      'Wie wäre es, wenn wir kleiner anfangen und das Ergebnis besprechen in zwei Wochen?'
    ],
    en: ['What if we start with a smaller version and in two weeks review it?'],
    tr: ['Nasıl olur, daha küçük bir sürümle başlayıp iki hafta sonra değerlendirsek?']
  },
  'classroom-phrases-6': {
    uz: ['Nimani anglatadi bu söz?'],
    tr: ['Ne anlama geliyor bu kelime?'],
    ru: ['Что это слово означает?', 'Это слово что означает?', 'Это слово означает что?'],
    ar: ['هذه الكلمة ماذا تعني؟'],
    de: ['Dieses Wort bedeutet was?']
  },
  'phone-call-2': {
    uz: ['Hozir u iş joyida emas.'],
    ru: ['Сейчас её нет на рабочем месте.'],
    en: ['Right now she’s away from her desk.', 'She’s right now away from her desk.'],
    de: ['Gerade ist sie nicht an ihrem Platz.', 'Nicht an ihrem Platz ist sie gerade.']
  },
  'delivery-problem-1': {
    uz: ['Jönatma keça yetkazilgani kuzatiş sahifasida yozilgan.'],
    tr: ['Paketin dün teslim edildiği takip sayfasında yazıyor.'],
    ar: ['صفحة التتبّع تشير إلى أنّ الطرد سُلّم أمس.'],
    de: ['Das Paket wurde laut Sendungsverfolgung gestern zugestellt.']
  },
  'colors-1': {
    uz: ['Qanday rangda bu piyola?'],
    en: ['This cup is what color?'],
    de: ['Diese Tasse hat welche Farbe?']
  },
  'coach-trip-3': {
    uz: ['Keyingi qatnovga çiptamni almaştirsam böladimi?'],
    de: ['Kann ich auf die nächste Fahrt mein Ticket umbuchen?']
  },
  'community-garden-6': {
    uz: ['Kelasi bahorda ham, menimça, şu usulni qöllaşimiz kerak.'],
    en: ['I think next spring we should use the same method.']
  },
  'maintenance-6': {
    uz: ['Ta’mir qança turişini işni boşlaşdan oldin ayta olasizmi?'],
    ru: ['Не могли бы вы до начала работ назвать стоимость ремонта?', 'Вы не могли бы назвать стоимость ремонта до начала работ?', 'Вы не могли бы до начала работ назвать стоимость ремонта?'],
    ar: ['هل يمكنكم قبل أن تبدؤوا العمل إخباري بتكلفة الإصلاح؟'],
    tr: ['Ne kadara mal olacağını onarıma başlamadan önce söyleyebilir misiniz?']
  },
  'meeting-summary-1': {
    uz: [
      'Bu taklifni jamoa muhokama qildi, lekin hali bir qarorga kelmadi.',
      'Jamoa bu taklifni muhokama qildi, lekin bir qarorga hali kelmadi.',
      'Bu taklifni jamoa muhokama qildi, lekin bir qarorga hali kelmadi.'
    ],
    en: ['The team discussed the proposal but hasn’t yet made a decision.'],
    ru: [
      'Команда обсудила предложение, но решения пока не приняла.',
      'Предложение команда обсудила, но пока не приняла решения.',
      'Команда предложение обсудила, но пока не приняла решения.'
    ],
    ar: [
      'الفريق ناقش المقترح، لكنّه لم يتّخذ قرارًا بعد.',
      'ناقش الفريق المقترح، لكنّه لم يتّخذ بعد قرارًا.',
      'الفريق ناقش المقترح، لكنّه لم يتّخذ بعد قرارًا.'
    ],
    tr: [
      'Öneriyi ekip tartıştı ama henüz bir karar vermedi.',
      'Ekip öneriyi tartıştı ama bir karar vermedi henüz.',
      'Öneriyi ekip tartıştı ama bir karar vermedi henüz.'
    ],
    de: ['Den Vorschlag hat das Team besprochen, aber noch keine Entscheidung getroffen.']
  },
  'belongings-1': {
    uz: ['Mening sumkam bu.'],
    tr: ['Benim çantam bu.'],
    ru: ['Это сумка моя.'],
    ar: ['حقيبتي هذه.'],
    de: ['Meine Tasche ist das.']
  },
  'home-chores-6': {
    uz: ['Işimiz tugadi, dam olamiz endi.'],
    de: ['Wir sind fertig; wir können uns jetzt ausruhen.'],
    en: ['We have finished; we can rest now.', 'We have finished. We can now rest.']
  },
  'wellbeing-4': {
    uz: ['Bir stakan suv kerak menga.'],
    ar: ['إلى كوب من الماء أحتاج.'],
    tr: ['İhtiyacım var bir bardak suya.']
  },
  'dietary-needs-1': {
    uz: ['Yonğoqqa allergiya bor menda.'],
    ru: ['На орехи у меня аллергия.', 'У меня на орехи аллергия.', 'Аллергия у меня на орехи.']
  },
  'changing-plans-2': {
    uz: ['Yetib boraman yigirma daqiqadan keyin.'],
    ru: ['Через двадцать минут я приеду.', 'Я через двадцать минут приеду.'],
    en: ['In twenty minutes, I will arrive.'],
    ar: ['بعد عشرين دقيقة سأصل.'],
    tr: ['Varacağım yirmi dakika sonra.'],
    de: ['In zwanzig Minuten bin ich da.', 'Ich bin da in zwanzig Minuten.']
  },
  'memories-2': {
    uz: [
      'Bu köçada ilgari maşinalar kamroq edi.',
      'Maşinalar ilgari bu köçada kamroq edi.',
      'Bu köçada maşinalar ilgari kamroq edi.'
    ],
    tr: ['Bu sokakta eskiden daha az araba vardı.', 'Bu sokakta daha az araba vardı eskiden.'],
    en: ['On this street, there used to be fewer cars.'],
    ru: [
      'На этой улице раньше было меньше машин.',
      'Раньше было меньше машин на этой улице.',
      'Машин на этой улице раньше было меньше.',
      'Раньше машин на этой улице было меньше.',
      'На этой улице меньше машин было раньше.'
    ],
    ar: [
      'في الماضي كانت السيّارات أقلّ في هذا الشارع.',
      'في هذا الشارع كانت السيّارات أقلّ في الماضي.',
      'كانت في الماضي السيّارات أقلّ في هذا الشارع.',
      'في هذا الشارع في الماضي كانت السيّارات أقلّ.'
    ],
    de: [
      'In dieser Straße gab es früher weniger Autos.',
      'Weniger Autos gab es früher in dieser Straße.',
      'Früher gab es weniger Autos in dieser Straße.'
    ]
  },
  'news-reports-2': {
    uz: ['Xabarga köra, kelasi oy quriliş tugaydi.', 'Quriliş kelasi oy tugaydi, xabarga köra.'],
    tr: [
      'Habere göre gelecek ay inşaat bitecek.',
      'İnşaat gelecek ay bitecek, habere göre.',
      'İnşaat habere göre gelecek ay bitecek.',
      'Gelecek ay, habere göre, inşaat bitecek.'
    ],
    en: [
      'Construction will finish next month, according to the report.',
      'Next month, according to the report, construction will finish.',
      'According to the report, next month construction will finish.'
    ],
    ru: [
      'По сообщению, в следующем месяце завершится строительство.',
      'По сообщению, в следующем месяце строительство завершится.',
      'Строительство, по сообщению, завершится в следующем месяце.'
    ],
    ar: [
      'بحسب الخبر، الشهر المقبل سينتهي البناء.',
      'سينتهي البناء الشهر المقبل، بحسب الخبر.',
      'الشهر المقبل سينتهي البناء، بحسب الخبر.'
    ],
    de: [
      'Laut dem Bericht enden nächsten Monat die Bauarbeiten.',
      'Nächsten Monat enden laut dem Bericht die Bauarbeiten.',
      'Die Bauarbeiten enden laut dem Bericht nächsten Monat.',
      'Die Bauarbeiten enden nächsten Monat laut dem Bericht.'
    ]
  },
  'formal-requests-1': {
    uz: ['Kelişilgan sanada buyurtmam yetib kelmagani yuzasidan yozyapman.'],
    de: [
      'Weil meine Bestellung nicht zum vereinbarten Termin eingetroffen ist, schreibe ich Ihnen.',
      'Ich schreibe Ihnen, weil meine Bestellung zum vereinbarten Termin nicht eingetroffen ist.',
      'Weil meine Bestellung zum vereinbarten Termin nicht eingetroffen ist, schreibe ich Ihnen.'
    ],
    ru: [
      'Пишу, поскольку в согласованный срок мой заказ не прибыл.',
      'Поскольку мой заказ не прибыл в согласованный срок, пишу.',
      'Пишу, поскольку мой заказ в согласованный срок не прибыл.'
    ],
    en: [
      'Because my order did not arrive on the agreed date, I am writing.',
      'I am writing because on the agreed date my order did not arrive.'
    ],
    ar: [
      'أكتب إليكم لأنّ طلبي في الموعد المتّفق عليه لم يصل.',
      'لأنّ طلبي لم يصل في الموعد المتّفق عليه، أكتب إليكم.'
    ]
  },
  'where-things-are-1': {
    uz: ['Daftar ustida ruçka.'],
    de: ['Auf dem Heft liegt der Stift.'],
    ru: ['На тетради лежит ручка.']
  },
  'telling-time-3': {
    uz: ['Soat beşda dars boşlanadi.'],
    en: ['At five the lesson starts.'],
    ar: ['في الساعة الخامسة يبدأ الدرس.', 'الدرس يبدأ في الساعة الخامسة.', 'في الساعة الخامسة الدرس يبدأ.'],
    ru: ['В пять начинается урок.', 'В пять урок начинается.', 'Урок в пять начинается.'],
    tr: ['Saat beşte ders başlıyor.'],
    de: ['Um fünf beginnt der Unterricht.']
  },
  'takeaway-5': {
    uz: ['Iltimos, menga qoşiq ham bering.'],
    ar: ['من فضلك، أعطني ملعقة أيضًا.'],
    tr: ['Lütfen, bana bir de kaşık verin.', 'Bir de kaşık verin bana, lütfen.'],
    de: ['Geben Sie mir auch einen Löffel, bitte.'],
    ru: [
      'Пожалуйста, дайте мне ещё и ложку.',
      'Дайте мне ещё и ложку, пожалуйста.',
      'Дайте, пожалуйста, мне ещё и ложку.'
    ]
  },
  'inside-a-building-1': {
    uz: ['Qaysi qavatda bu bölim?'],
    tr: ['Hangi katta bu bölüm?'],
    ru: ['Этот отдел на каком этаже?']
  },
  'paying-for-things-2': {
    uz: ['Bankomat bormi yaqin atrofda?'],
    tr: ['Bankamatik var mı yakınlarda?'],
    de: ['Gibt es einen Geldautomaten in der Nähe?'],
    ru: ['Есть поблизости банкомат?', 'Банкомат есть поблизости?']
  },
  'describing-people-2': {
    uz: ['Juda xotirjam odam u.'],
    tr: ['Çok sakin bir insan o.'],
    de: ['Ein sehr ruhiger Mensch ist er.'],
    ru: ['Он человек очень спокойный.', 'Очень спокойный он человек.']
  },
  'apologising-6': {
    uz: ['Oldindan xabar beraman bundan keyin.'],
    ar: ['سأخبرك مسبقًا من الآن فصاعدًا.'],
    tr: ['Önceden haber vereceğim bundan sonra.', 'Bundan sonra haber vereceğim önceden.'],
    de: ['Ich sage von jetzt an vorher Bescheid.'],
    en: ['I will let you know in advance from now on.', 'I will, from now on, let you know in advance.']
  },
  'market-6': {
    en: ['Thanks, I don’t need a bag.'],
    uz: ['Rahmat, paket kerak emas.'],
    ru: ['Спасибо, пакет не нужен.'],
    ar: ['شكرًا، لا أحتاج إلى كيس.'],
    tr: ['Teşekkürler, poşet istemiyorum.'],
    de: ['Danke, ich brauche keine Tüte.']
  },
  'apartment-4': {
    uz: ['Ikkita stul bor deraza yonida.', 'Ikkita stul deraza yonida bor.'],
    en: ['By the window there are two chairs.'],
    tr: ['İki sandalye var pencerenin yanında.', 'İki sandalye pencerenin yanında var.'],
    ru: ['Два стула стоят у окна.'],
    ar: ['بجانب النافذة هناك كرسيّان.'],
    de: ['Zwei Stühle stehen am Fenster.']
  },
  'instructions-3': {
    en: ['Send it to this address once you’ve filled out the form.'],
    de: [
      'Schicken Sie es an diese Adresse, wenn Sie das Formular ausgefüllt haben.',
      'Schicken Sie es, wenn Sie das Formular ausgefüllt haben, an diese Adresse.'
    ],
    uz: [
      'Uni şu manzilga yuboring, blankni töldirgaç.',
      'Blankni töldirgaç, şu manzilga uni yuboring.',
      'Şu manzilga uni yuboring, blankni töldirgaç.'
    ],
    ru: ['Отправьте его по этому адресу, заполнив бланк.', 'По этому адресу отправьте его, заполнив бланк.'],
    ar: ['أرسلها إلى هذا العنوان بعد ملء الاستمارة.', 'أرسلها بعد ملء الاستمارة إلى هذا العنوان.'],
    tr: [
      'Bu adrese gönderin formu doldurduktan sonra.',
      'Bu adrese formu doldurduktan sonra gönderin.',
      'Formu doldurduktan sonra gönderin bu adrese.'
    ]
  },
  'free-time-2': {
    en: ['On Sundays I go for a walk.'],
    ru: ['Я хожу гулять по воскресеньям.'],
    ar: ['أيّام الأحد أخرج للتنزّه.'],
    tr: ['Yürüyüşe pazar günleri çıkarım.', 'Yürüyüşe çıkarım pazar günleri.'],
    de: ['Ich gehe sonntags spazieren.']
  },
  'delivery-problem-3': {
    en: ['I’ve asked my neighbors already, but none of them received it.'],
    ru: [
      'Я соседей уже спросил, но никто из них не получал посылку.',
      'Я соседей уже спросила, но никто из них не получал посылку.',
      'Соседей я уже спросил, но никто из них не получал посылку.',
      'Соседей я уже спросила, но никто из них не получал посылку.',
      'Я уже спросил соседей, но никто из них посылку не получал.',
      'Я уже спросила соседей, но никто из них посылку не получал.',
      'Соседей я уже спросил, но никто из них посылку не получал.',
      'Соседей я уже спросила, но никто из них посылку не получал.'
    ],
    de: [
      'Bei meinen Nachbarn habe ich schon nachgefragt, aber keiner hat das Paket angenommen.',
      'Ich habe bei meinen Nachbarn schon nachgefragt, aber keiner hat das Paket angenommen.',
      'Ich habe schon bei meinen Nachbarn nachgefragt, aber das Paket hat keiner angenommen.',
      'Bei meinen Nachbarn habe ich schon nachgefragt, aber das Paket hat keiner angenommen.',
      'Ich habe bei meinen Nachbarn schon nachgefragt, aber das Paket hat keiner angenommen.'
    ]
  },
  'meeting-summary-2': { en: ['Until we’ve checked which rooms are available, we can’t confirm the date.'] },
  'changing-plans-6': {
    en: ['If anything changes, I will let you know.'],
    de: ['Falls sich etwas ändert, gebe ich Ihnen Bescheid.'],
    ru: ['Я сообщу, если что-то изменится.'],
    ar: ['إذا تغيّر شيء، سأخبرك.'],
    tr: ['Size bir değişiklik olursa haber vereceğim.', 'Size haber vereceğim bir değişiklik olursa.']
  },
  'memories-6': { en: ['I would like to see my old friends next time I visit.'] },
  'learning-strategies-5': { en: ['I will check my progress and adjust my method after a week.'] },
  'evaluating-evidence-6': { en: ['In light of the available evidence, we need to phrase our conclusion cautiously.'] },
  'short-update-6': {
    en: ['At the next meeting, I would like five minutes.'],
    ar: ['في الاجتماع المقبل أطلب خمس دقائق.'],
    tr: [
      'Beş dakika rica ediyorum bir sonraki toplantıda.',
      'Bir sonraki toplantıda rica ediyorum beş dakika.'
    ],
    de: [
      'In der nächsten Besprechung hätte ich gern fünf Minuten.',
      'Fünf Minuten hätte ich gern in der nächsten Besprechung.',
      'Ich hätte in der nächsten Besprechung gern fünf Minuten.',
      'Ich hätte gern in der nächsten Besprechung fünf Minuten.'
    ]
  },
  'cafe-2': {
    ru: ['Пожалуйста, без сахара.'],
    ar: ['من فضلك، بدون سكر.'],
    uz: ['Şakarsiz, iltimos.'],
    en: ['Please, without sugar.'],
    tr: ['Lütfen şekersiz.'],
    de: ['Bitte ohne Zucker.']
  },
  'opinions-2': {
    ru: ['Я с вами согласен в этом.', 'Я с вами согласна в этом.']
  },
  'problems-2': {
    ru: ['Номер с двумя кроватями я просил.', 'Номер с двумя кроватями я просила.'],
    de: ['Um ein Zimmer mit zwei Betten hatte ich gebeten.'],
    tr: ['İstemiştim iki yataklı bir oda.']
  },
  'travel-5': { ru: ['На встречу я немного опоздаю.'] },
  'numbers-4': { ru: ['У вас какой номер телефона?'] },
  'hotel-5': {
    ru: ['Есть балкон в номере, который я забронировал.', 'Есть балкон в номере, который я забронировала.'],
    de: ['Einen Balkon hat das Zimmer, das ich gebucht habe.'],
    uz: ['Balkoni bor men band qilgan xonaning.']
  },
  'decisions-5': { ru: ['Чтобы у всех была одна и та же информация, давайте запишем наше решение.'] },
  'classroom-phrases-1': { ru: ['Есть у меня вопрос.'] },
  'free-time-4': {
    ru: ['В свободное время чем вы занимаетесь?'],
    ar: ['في وقت فراغك ماذا تفعل؟'],
    tr: ['Ne yaparsınız boş zamanınızda?'],
    en: ['In your free time, what do you do?']
  },
  'cooking-1': {
    uz: ['Uçta pomidor kerak bizga.', 'Uçta pomidor bizga kerak.'],
    ru: ['Три помидора нам нужны.'],
    ar: ['إلى ثلاث حبّات من الطماطم نحتاج.']
  },
  'post-office-4': {
    ru: [
      'Не могли бы вы мне дать номер отслеживания?',
      'Вы не могли бы дать мне номер отслеживания?',
      'Вы не могли бы мне дать номер отслеживания?',
      'Номер отслеживания вы не могли бы мне дать?'
    ],
    tr: ['Verebilir misiniz takip numarasını?'],
    uz: ['Bera olasizmi jönatmani kuzatiş raqamini?']
  },
  'delivery-problem-4': {
    ru: ['Не могли бы вы отправить замену, если посылку не удастся найти?', 'Вы не могли бы отправить замену, если посылку не удастся найти?', 'Если посылку не удастся найти, вы не могли бы отправить замену?'],
    en: ['Could you send a replacement if you can’t locate the package?'],
    de: ['Könnten Sie Ersatz schicken, falls Sie das Paket nicht finden?']
  },
  'outdoors-5': { ru: ['Давайте ещё и зонт возьмём.'] },
  'library-visit-4': { ru: ['В какой день мне нужно вернуть её?'] },
  'coach-trip-1': {
    ru: [
      'По пути этот автобус делает остановки?',
      'Этот автобус по пути делает остановки?',
      'Делает этот автобус остановки по пути?',
      'Этот автобус остановки делает по пути?'
    ],
    ar: [
      'هل هذه الحافلة تتوقّف في الطريق؟',
      'هل في الطريق تتوقّف هذه الحافلة؟',
      'هل تتوقّف في الطريق هذه الحافلة؟',
      'هل هذه الحافلة في الطريق تتوقّف؟'
    ],
    tr: ['Yol üzerinde bu otobüs duruyor mu?', 'Bu otobüs duruyor mu yol üzerinde?'],
    uz: ['Yölda bu avtobus töxtaydimi?', 'Bu avtobus töxtaydimi yölda?'],
    en: ['On the way, does this bus make any stops?']
  },
  'community-garden-5': { ru: ['Мы собрали в этом году больше помидоров, чем раньше.'] },
  'belongings-6': {
    uz: ['Meniki emas bu daftar.'],
    ru: ['Не моя эта тетрадь.'],
    de: ['Mir gehört dieses Heft nicht.']
  },
  'home-chores-2': {
    ru: [
      'Я убираю свою комнату сегодня.',
      'Я сегодня убираю свою комнату.',
      'Свою комнату я убираю сегодня.',
      'Сегодня я свою комнату убираю.'
    ],
    uz: ['Xonamni bugun yiğiştiraman.', 'Xonamni yiğiştiraman bugun.'],
    en: ['Today I am tidying my room.'],
    ar: ['اليوم أرتّب غرفتي.', 'أرتّب اليوم غرفتي.'],
    tr: ['Odamı bugün topluyorum.', 'Odamı topluyorum bugün.'],
    de: ['Ich räume heute mein Zimmer auf.', 'Mein Zimmer räume ich heute auf.']
  },
  'wellbeing-6': {
    ru: ['Я бы хотел немного отдохнуть.', 'Я бы хотела немного отдохнуть.']
  },
  'dietary-needs-2': {
    ru: ['Мясо я не ем.', 'Я мясо не ем.'],
    en: ['Meat, I do not eat.'],
    de: ['Kein Fleisch esse ich.'],
    uz: ['Göşt men yemayman.'],
    ar: ['لا آكل أنا اللحم.']
  },
  'city-services-2': {
    uz: ['Soat neçada yopiladi bu yer?', 'Soat neçada bu yer yopiladi?'],
    ru: ['Здесь во сколько закрываются?'],
    ar: ['يغلق هذا المكان في أيّ ساعة؟', 'هذا المكان في أيّ ساعة يغلق؟'],
    tr: ['Saat kaçta kapanıyor burası?']
  },
  'airport-help-2': {
    ru: ['На багажной ленте не появился мой чемодан.'],
    de: ['Auf dem Gepäckband ist mein Koffer nicht angekommen.']
  },
  'travel-options-4': {
    ru: ['Одна пересадка нужна в более дешёвом варианте.'],
    de: ['Man muss bei der günstigeren Verbindung einmal umsteigen.'],
    ar: ['الخيار الأرخص يتطلّب تغيير وسيلة النقل مرّة واحدة.'],
    uz: ['Bir marta almaşib ötiş kerak arzonroq variantda.']
  },
  'memories-3': {
    ru: ['Район сильно изменился с тех пор, как я уехал.', 'Район сильно изменился с тех пор, как я уехала.']
  },
  'formal-requests-4': {
    ru: [
      'Прошу вернуть деньги, если товара нет в наличии.',
      'Прошу деньги вернуть, если товара нет в наличии.',
      'Если товара в наличии нет, прошу вернуть деньги.'
    ],
    uz: ['Pulimni qaytarişingizni sörayman, mahsulot mavjud bölmasa.'],
    en: ['I would like a refund if the product is unavailable.'],
    tr: ['Ücretin iadesini rica ediyorum ürün mevcut değilse.'],
    de: [
      'Ich bitte um eine Rückerstattung, falls das Produkt nicht verfügbar ist.',
      'Um eine Rückerstattung bitte ich, falls das Produkt nicht verfügbar ist.'
    ]
  },
  'learning-strategies-2': {
    ru: [
      'Новые слова я повторяю в предложениях, а не по отдельности.',
      'В предложениях, а не по отдельности, я повторяю новые слова.',
      'Я новые слова повторяю в предложениях, а не по отдельности.',
      'Я в предложениях, а не по отдельности, повторяю новые слова.'
    ],
    tr: [
      'Yeni kelimeleri cümle içinde tekrar ediyorum, tek başına değil.',
      'Cümle içinde yeni kelimeleri tekrar ediyorum, tek başına değil.',
      'Tek başına değil, cümle içinde yeni kelimeleri tekrar ediyorum.'
    ],
    uz: [
      'Yangi sözlarni gap içida takrorlayman, alohida emas.',
      'Gap içida yangi sözlarni takrorlayman, alohida emas.',
      'Alohida emas, gap içida yangi sözlarni takrorlayman.'
    ],
    en: [
      'In sentences I review new words rather than on their own.',
      'Rather than on their own, I review new words in sentences.'
    ],
    ar: [
      'في جمل أراجع الكلمات الجديدة بدلًا من مراجعتها منفردة.',
      'أراجع في جمل الكلمات الجديدة بدلًا من مراجعتها منفردة.'
    ],
    de: [
      'Neue Wörter wiederhole ich in Sätzen statt einzeln.',
      'Statt einzeln wiederhole ich neue Wörter in Sätzen.',
      'In Sätzen wiederhole ich neue Wörter statt einzeln.',
      'In Sätzen statt einzeln wiederhole ich neue Wörter.'
    ]
  },
  'where-things-are-4': {
    uz: ['Eşik oldida muşuk turibdi.', 'Muşuk turibdi eşik oldida.'],
    ru: ['Перед дверью стоит кот.'],
    ar: ['تقف القطّة أمام الباب.'],
    tr: ['Kapının önünde kedi duruyor.', 'Kedi duruyor kapının önünde.'],
    en: ['In front of the door, the cat is standing.', 'Standing in front of the door is the cat.']
  },
  'telling-time-5': {
    ru: ['Немного времени мне нужно.', 'Мне немного времени нужно.', 'Нужно мне немного времени.'],
    uz: ['Biroz vaqt menga kerak.', 'Biroz vaqt kerak menga.'],
    de: ['Etwas Zeit brauche ich.'],
    ar: ['إلى قليل من الوقت أحتاج.'],
    tr: ['İhtiyacım var biraz zamana.']
  },
  'takeaway-1': {
    ru: ['Я это возьму с собой.'],
    uz: ['Özim bilan buni olib ketaman.', 'Özim bilan olib ketaman buni.']
  },
  'paying-for-things-4': {
    ru: ['В цену включён налог?'],
    de: ['Ist im Preis die Steuer enthalten?'],
    en: ['In the price, is tax included?']
  },
  'apologising-4': { ru: ['Я сегодня же исправлю это.'] },
  'short-update-2': {
    uz: ['Ikki narsa ötgan haftadan beri özgardi.', 'Ikki narsa özgardi ötgan haftadan beri.'],
    en: ['Since last week, two things have changed.'],
    ru: ['Две вещи изменились с прошлой недели.'],
    ar: ['منذ الأسبوع الماضي تغيّر أمران.'],
    tr: ['İki şey geçen haftadan beri değişti.'],
    de: ['Zwei Dinge haben sich seit letzter Woche geändert.']
  },
  'introductions-3': { ar: ['أنت من أين؟'] },
  'plans-2': { ar: ['في الساعة السادسة لنلتقِ.'] },
  'family-2': {
    ar: ['تذهب أختي الصغرى إلى المدرسة.'],
    tr: ['Okula küçük kız kardeşim gidiyor.'],
    de: ['Zur Schule geht meine jüngere Schwester.'],
    ru: ['В школу ходит моя младшая сестра.', 'Моя младшая сестра в школу ходит.']
  },
  'problems-5': { ar: ['إذا لزم الأمر، يمكنني الانتظار.'] },
  'compare-5': {
    ar: ['إذا استقللنا سيارة أجرة واحدة، يمكننا توفير المال.'],
    uz: ['Pulni tejaymiz, bitta taksida borsak.', 'Bitta taksida borsak, tejaymiz pulni.'],
    en: ['By sharing a taxi, we can save money.'],
    ru: [
      'Сэкономим деньги, если поедем на одном такси.',
      'Если на одном такси поедем, сэкономим деньги.',
      'Сэкономим деньги, если на одном такси поедем.',
      'Если поедем на одном такси, деньги сэкономим.'
    ],
    tr: ['Tasarruf edebiliriz aynı taksiye binersek.'],
    de: [
      'Wenn wir uns ein Taxi teilen, können wir Geld sparen.',
      'Geld können wir sparen, wenn wir uns ein Taxi teilen.'
    ]
  },
  'changing-plans-5': { ar: ['لنلتقِ إذًا في الساعة العاشرة.'] },
  'directions-1': { tr: ['Nerede tren istasyonu?'] },
  'directions-5': {
    uz: ['Markazga qaysi avtobus boradi?', 'Qaysi avtobus boradi markazga?'],
    tr: ['Şehir merkezine hangi otobüs gider?', 'Hangi otobüs gider şehir merkezine?'],
    ru: ['В центр какой автобус идёт?', 'Какой автобус в центр идёт?']
  },
  'instructions-5': { tr: ['Ne olduğunu bana bildirin, bir sorunla karşılaşırsanız.'] },
  'phone-call-3': { tr: ['Bir mesaj bırakabilir miyim ona?'] },
  'home-chores-3': { tr: ['Çamaşır yıkarız cumartesi günleri.'] },
  'city-services-1': {
    tr: ['Nerede en yakın eczane?'],
    uz: ['Qayerda eng yaqin dorixona?'],
    ru: ['Ближайшая аптека где?', 'Где аптека ближайшая?']
  },
  'formal-requests-6': { tr: ['Şimdiden bu konuyu çözmekteki yardımınız için teşekkür ederim.'] },
  'evaluating-evidence-2': { tr: ['Genel bir sonuca tek bir örneğe dayanarak varmamalıyız.'] },
  'takeaway-2': {
    ar: ['من فضلك، ضعه في علبة منفصلة.', 'ضعه، من فضلك، في علبة منفصلة.'],
    tr: ['Ayrı bir kaba koyun, lütfen.'],
    de: ['Tun Sie es bitte in eine eigene Schachtel.', 'Tun Sie es in eine eigene Schachtel, bitte.'],
    uz: ['Alohida idişga soling, iltimos.'],
    en: ['Put it in a separate box, please.', 'Put it, please, in a separate box.'],
    ru: ['Пожалуйста, положите в отдельную коробку.', 'Положите в отдельную коробку, пожалуйста.']
  },
  'meal-3': { tr: ['Kuruyemiş var mı bu yemekte?', 'Kuruyemiş bu yemekte var mı?'] },
  'describing-people-1': {
    tr: ['Benden uzun küçük kız kardeşim.'],
    ru: ['Моя младшая сестра меня выше.'],
    de: ['Größer als ich ist meine jüngere Schwester.']
  },
  'apologising-1': {
    tr: ['Özür dilerim gecikme için.'],
    uz: ['Uzr sörayman keçikkanim uçun.'],
    en: ['For the delay, I apologize.'],
    ru: ['За задержку прошу прощения.', 'Прошу за задержку прощения.'],
    ar: ['عن التأخير أعتذر.'],
    de: ['Für die Verspätung entschuldige ich mich.']
  },
  'shopping-6': {
    de: ['Danke, ich schaue mich nur um.'],
    uz: ['Rahmat, şunçaki körib yuribman.'],
    en: ['Thanks, I’m just looking.'],
    ru: ['Спасибо, я просто смотрю.'],
    ar: ['شكرًا، ألقي نظرة فقط.'],
    tr: ['Teşekkürler, sadece bakıyorum.']
  },
  'belongings-3': {
    de: ['Auf dem Tisch liegt das Buch.'],
    ru: ['На столе книга.'],
    en: ['On the table is the book.']
  },
  'inside-a-building-5': {
    de: ['Am Ende des Flurs ist die Tür.'],
    en: ['At the end of the corridor is the door.'],
    ru: ['В конце коридора дверь.']
  },
  'problems-6': {
    de: ['Sobald Sie etwas erfahren, geben Sie mir Bescheid.'],
    en: ['As soon as you find out, let me know.'],
    ru: ['Как только выясните, дайте мне знать.'],
    ar: ['حالما تعرف، أخبرني.']
  },
  'travel-6': { de: ['Wenn ich angekommen bin, schreibe ich Ihnen.'] },
  'work-6': {
    de: [
      'Falls sich etwas ändert, sagen Sie mir Bescheid.',
      'Sagen Sie mir, falls sich etwas ändert, Bescheid.'
    ],
    uz: ['Menga ayting, biror özgariş bölsa.', 'Biror özgariş bölsa, ayting menga.'],
    en: ['If anything changes, let me know.'],
    ru: [
      'Если что-нибудь изменится, сообщите мне.',
      'Сообщите мне, если изменится что-нибудь.',
      'Если что-нибудь изменится, мне сообщите.'
    ],
    tr: ['Bana haber verin bir değişiklik olursa.', 'Bir değişiklik olursa haber verin bana.']
  },
  'appointment-2': {
    de: ['Etwas ist mir dazwischengekommen. Ich kann nicht kommen.'],
    ru: [
      'Срочное дело возникло, и я не смогу прийти.',
      'Возникло срочное дело, и прийти я не смогу.',
      'Срочное дело возникло, и прийти я не смогу.'
    ]
  },
  'apartment-2': {
    de: ['Neben dem Wohnzimmer ist die Küche.'],
    en: ['Next to the living room is the kitchen.']
  },
  'phone-call-1': { de: ['Könnte ich mit Mira sprechen, bitte?'] },
  'feedback-6': { de: ['Bevor wir sie abschicken, schauen wir uns die überarbeitete Fassung gemeinsam an.'] },
  'meeting-summary-6': {
    de: ['Setzen Sie ihn auf die Tagesordnung der nächsten Besprechung, falls ein Punkt noch offen ist.'],
    uz: [
      'Uni keyingi yiğiliş kun tartibiga qöşing, agar biror masala oçiq qolgan bölsa.',
      'Agar biror masala oçiq qolgan bölsa, keyingi yiğiliş kun tartibiga uni qöşing.'
    ],
    en: ['Put it on the agenda for the next meeting if any issue is still unresolved.']
  },
  'where-things-are-2': {
    de: ['Unter dem Tisch ist die Tasche.'],
    en: ['Under the table is the bag.'],
    ru: ['Под столом сумка.'],
    ar: ['تحت الطاولة الحقيبة.']
  },
  'telling-time-4': {
    de: ['Eine halbe Stunde haben wir gewartet.'],
    en: ['For half an hour, we waited.']
  },
  'introductions-4': { uz: ['Şu yerda men yaşayman.', 'Men yaşayman şu yerda.'] },
  'introductions-6': {
    ru: ['Я новый язык учу.', 'Новый язык я учу.'],
    de: ['Eine neue Sprache lerne ich.'],
    ar: ['أتعلّم أنا لغة جديدة.'],
    tr: ['Öğreniyorum yeni bir dil.']
  },
  'family-1': {
    uz: ['Mening akam bu.'],
    tr: ['Benim ağabeyim bu.'],
    ar: ['أخي الأكبر هذا.'],
    de: ['Mein älterer Bruder ist das.']
  },
  'story-1': {
    uz: ['Avtobusga keça yetolmadim.', 'Avtobusga yetolmadim keça.', 'Keça yetolmadim avtobusga.'],
    en: ['I missed the bus yesterday.'],
    ru: [
      'Я вчера опоздал на автобус.',
      'Я вчера опоздала на автобус.',
      'Я опоздал вчера на автобус.',
      'Я опоздала вчера на автобус.',
      'Я опоздал на автобус вчера.',
      'Я опоздала на автобус вчера.',
      'Я на автобус вчера опоздал.',
      'Я на автобус вчера опоздала.',
      'Вчера я на автобус опоздал.',
      'Вчера я на автобус опоздала.',
      'На автобус я опоздал вчера.',
      'На автобус я опоздала вчера.'
    ],
    ar: ['فاتتني الحافلة أمس.', 'فاتتني أمس الحافلة.'],
    tr: ['Otobüsü dün kaçırdım.', 'Otobüsü kaçırdım dün.'],
    de: [
      'Ich habe gestern den Bus verpasst.',
      'Den Bus habe ich gestern verpasst.',
      'Ich habe den Bus gestern verpasst.'
    ]
  },
  'opinions-5': {
    ru: ['Смысл в этом есть, но у меня есть вопрос.', 'В этом смысл есть, но у меня есть вопрос.'],
    de: ['Das ist ein guter Punkt, aber eine Frage habe ich.']
  },
  'problems-1': {
    uz: ['Xatolik bölgan, menimça.', 'Xatolik, menimça, bölgan.'],
    ru: ['Произошла ошибка, кажется.', 'Кажется, ошибка произошла.', 'Ошибка, кажется, произошла.'],
    tr: ['Bir hata olmuş sanırım.', 'Bir hata, sanırım, olmuş.'],
    de: ['Da ist ein Fehler passiert, glaube ich.', 'Da ist, glaube ich, ein Fehler passiert.'],
    en: ['There’s been a mistake, I think.']
  },
  'problems-3': {
    ru: [
      'Вы не могли бы проверить мою бронь?',
      'Не могли бы вы мою бронь проверить?',
      'Вы не могли бы мою бронь проверить?'
    ],
    uz: ['Tekşirib bera olasizmi band qilgan xonamni?']
  },
  'travel-1': {
    ru: ['Отменили мой поезд.', 'Поезд мой отменили.'],
    ar: ['قطاري أُلغي.'],
    de: ['Ausgefallen ist mein Zug.'],
    tr: ['İptal edildi trenim.'],
    uz: ['Bekor qilindi poyezdim.']
  },
  'messages-4': {
    ar: [
      'الآن لا أستطيع التحدّث، سأرسل لك رسالة لاحقًا.',
      'لا أستطيع الآن التحدّث، سأرسل لك رسالة لاحقًا.',
      'لا أستطيع التحدّث الآن، لاحقًا سأرسل لك رسالة.',
      'الآن لا أستطيع التحدّث، لاحقًا سأرسل لك رسالة.',
      'لا أستطيع الآن التحدّث، لاحقًا سأرسل لك رسالة.'
    ]
  },
  'apartment-6': {
    ru: ['Вы не могли бы закрыть дверь?', 'Не могли бы вы дверь закрыть?', 'Вы не могли бы дверь закрыть?']
  },
  'meal-1': {
    ru: ['Вы какое блюдо посоветуете?', 'Какое блюдо посоветуете вы?'],
    ar: ['تنصح بأيّ طبق؟']
  },
  'meal-4': {
    uz: ['Guruç ham şu taom bilan olsam böladimi?', 'Guruç ham olsam böladimi şu taom bilan?'],
    en: ['With that, could I have rice?'],
    ar: ['هل يمكنني مع هذا الطبق طلب الأرزّ؟', 'مع هذا الطبق، هل يمكنني طلب الأرزّ؟']
  },
  'appointment-6': { tr: ['Teşekkür ederim başka bir saat ayarladığınız için.'] },
  'hotel-3': {
    tr: ['En geç saat kaçta odadan çıkmam gerekiyor?', 'En geç saat kaçta çıkmam gerekiyor odadan?']
  },
  'decisions-1': {
    de: [
      'Wir sind uns beim Ziel einig, aber wir sehen unterschiedliche Wege dorthin.',
      'Beim Ziel sind wir uns einig, aber unterschiedliche Wege dorthin sehen wir.',
      'Wir sind uns beim Ziel einig, aber unterschiedliche Wege dorthin sehen wir.'
    ],
    ru: [
      'С целью мы согласны, но по-разному видим, как её достичь.',
      'Мы согласны с целью, но видим по-разному, как её достичь.',
      'С целью мы согласны, но видим по-разному, как её достичь.'
    ],
    ar: [
      'على الهدف نتّفق، لكنّنا نختلف حول طريقة الوصول إليه.',
      'نتّفق على الهدف، لكنّنا حول طريقة الوصول إليه نختلف.',
      'على الهدف نتّفق، لكنّنا حول طريقة الوصول إليه نختلف.'
    ],
    uz: ['Maqsadimiz bir, lekin turliça köramiz unga erişiş yöllarini.'],
    tr: ['Hedef konusunda hemfikiriz ama farklı düşünüyoruz ona nasıl ulaşacağımız konusunda.']
  },
  'free-time-1': {
    de: ['Musik höre ich gern.', 'Gern höre ich Musik.', 'Ich höre Musik gern.'],
    ru: ['Я люблю музыку слушать.', 'Слушать музыку я люблю.'],
    tr: ['Severim müzik dinlemeyi.'],
    uz: ['Yaxşi köraman musiqa tinglaşni.']
  },
  'cooking-2': {
    ru: ['Вы не могли бы помыть овощи?', 'Не могли бы вы овощи помыть?', 'Вы не могли бы овощи помыть?']
  },
  'post-office-2': {
    uz: [
      'Kuzatiş xizmati bilan jönatmani yuboriş qança turadi?',
      'Jönatmani yuboriş kuzatiş xizmati bilan qança turadi?'
    ]
  },
  'describing-change-2': {
    de: [
      'Bis ich mich an den neuen Alltag gewöhnt hatte, hat es ein paar Wochen gedauert.',
      'Ein paar Wochen hat es gedauert, bis ich mich an den neuen Alltag gewöhnt hatte.'
    ]
  },
  'describing-change-5': {
    tr: [
      'İnsanların ne kadar sıcak davrandığı beni en çok şaşırttı.',
      'Beni insanların ne kadar sıcak davrandığı en çok şaşırttı.'
    ]
  },
  'feedback-1': {
    ru: ['Главная мысль ясно выражена.', 'Ясно выражена главная мысль.'],
    ar: ['واضحة الفكرة الرئيسية.'],
    tr: ['Açıkça anlaşılıyor ana fikir.', 'Ana fikir anlaşılıyor açıkça.'],
    en: ['The main point clearly comes through.'],
    de: ['Klar kommt der Hauptgedanke rüber.']
  },
  'feedback-3': {
    uz: [
      'Boşiga mavzuga oid dastlabki ma’lumotlarni köçirsak böladimi?',
      'Köçirsak böladimi mavzuga oid dastlabki ma’lumotlarni boşiga?'
    ]
  },
  'colors-5': {
    ru: ['Чёрный карандаш у меня есть.', 'Есть у меня чёрный карандаш.', 'У меня чёрный карандаш есть.']
  },
  'colors-6': { uz: ['Sariq rangni men yaxşi köraman.', 'Men yaxşi köraman sariq rangni.'] },
  'outdoors-1': {
    uz: ['Havo bugun iliq.'],
    en: ['Today it’s warm.'],
    ru: ['Тепло сегодня.'],
    ar: ['اليوم الجوّ دافئ.', 'الجوّ اليوم دافئ.'],
    tr: ['Hava bugün ılık.'],
    de: ['Es ist heute warm.']
  },
  'outdoors-3': { tr: ['Ağaçların arasından patika geçiyor.', 'Patika geçiyor ağaçların arasından.'] },
  'bakery-1': {
    uz: ['Bugun bu non yopilganmi?', 'Bugun yopilganmi bu non?', 'Bu non yopilganmi bugun?'],
    ru: [
      'Сегодня испекли этот хлеб?',
      'Этот хлеб сегодня испекли?',
      'Сегодня этот хлеб испекли?',
      'Испекли этот хлеб сегодня?'
    ],
    tr: ['Bugün mü pişti bu ekmek?', 'Bugün mü bu ekmek pişti?'],
    de: ['Wurde heute dieses Brot gebacken?'],
    ar: [
      'هل خُبز اليوم هذا الرغيف؟',
      'هل هذا الرغيف خُبز اليوم؟',
      'هل هذا الرغيف اليوم خُبز؟',
      'هل اليوم خُبز هذا الرغيف؟'
    ],
    en: ['Today, was this bread baked?']
  },
  'library-visit-1': {
    uz: ['Qayerdan luğatlarni topsam böladi?', 'Qayerdan topsam böladi luğatlarni?'],
    ru: ['Словари где можно найти?', 'Где словари можно найти?', 'Где можно словари найти?'],
    tr: ['Nerede bulabilirim sözlükleri?', 'Nerede sözlükleri bulabilirim?']
  },
  'coach-trip-2': {
    ru: [
      'Первый автобус опоздал, и я на пересадку не успел.',
      'Первый автобус опоздал, и я на пересадку не успела.',
      'Опоздал первый автобус, и я не успел на пересадку.',
      'Опоздал первый автобус, и я не успела на пересадку.',
      'Первый автобус опоздал, и на пересадку я не успел.',
      'Первый автобус опоздал, и на пересадку я не успела.'
    ],
    uz: ['Avvalgi avtobus keçikdi, keyingisiga şuning uçun ulgurolmadim.'],
    tr: ['İlk otobüsüm gecikti, aktarma otobüsünü bu yüzden kaçırdım.'],
    de: [
      'Mein erster Bus hatte Verspätung, den Anschluss habe ich deshalb verpasst.',
      'Mein erster Bus hatte Verspätung, ich habe deshalb den Anschluss verpasst.'
    ]
  },
  'community-garden-1': {
    uz: ['Qöşnilar bilan bahorda uruğ ekdik.', 'Bahorda uruğ ekdik qöşnilar bilan.'],
    en: [
      'In the spring we planted seeds with our neighbors.',
      'We planted seeds in the spring with our neighbors.',
      'With our neighbors, we planted seeds in the spring.'
    ],
    ru: [
      'Мы весной посеяли семена вместе с соседями.',
      'Мы посеяли семена вместе с соседями весной.',
      'Весной мы вместе с соседями посеяли семена.',
      'Вместе с соседями мы весной посеяли семена.',
      'Мы вместе с соседями весной посеяли семена.',
      'Весной мы посеяли вместе с соседями семена.'
    ],
    ar: [
      'في الربيع زرعنا البذور مع جيراننا.',
      'زرعنا البذور في الربيع مع جيراننا.',
      'مع جيراننا زرعنا البذور في الربيع.',
      'في الربيع زرعنا مع جيراننا البذور.',
      'زرعنا مع جيراننا البذور في الربيع.'
    ],
    tr: [
      'Komşularımızla ilkbaharda tohum ektik.',
      'Komşularımızla tohum ektik ilkbaharda.',
      'İlkbaharda tohum ektik komşularımızla.'
    ],
    de: [
      'Wir haben im Frühling mit unseren Nachbarn Samen gesät.',
      'Mit unseren Nachbarn haben wir im Frühling Samen gesät.',
      'Wir haben mit unseren Nachbarn im Frühling Samen gesät.',
      'Samen haben wir im Frühling mit unseren Nachbarn gesät.'
    ]
  },
  'maintenance-1': {
    uz: [
      'Jömrak yopiq bölsa ham, suv undan tomçilayapti.',
      'Undan suv tomçilayapti, jömrak yopiq bölsa ham.',
      'Suv undan tomçilayapti, jömrak yopiq bölsa ham.'
    ],
    en: ['Even when it’s turned off, the faucet keeps dripping.'],
    ru: [
      'Даже когда кран закрыт, он капает.',
      'Даже когда он закрыт, кран капает.',
      'Кран, даже когда он закрыт, капает.'
    ],
    ar: [
      'الصنبور يستمرّ في التنقيط حتّى عندما يكون مغلقًا.',
      'حتّى عندما يكون مغلقًا، يستمرّ الصنبور في التنقيط.',
      'حتّى عندما يكون الصنبور مغلقًا، يستمرّ في التنقيط.'
    ],
    de: [
      'Auch dann, wenn der Wasserhahn zugedreht ist, tropft er.',
      'Auch dann tropft der Wasserhahn, wenn er zugedreht ist.',
      'Auch dann, wenn er zugedreht ist, tropft der Wasserhahn.'
    ],
    tr: ['Damlatıyor musluk kapalıyken bile.', 'Kapalıyken bile musluk damlatıyor.']
  },
  'maintenance-3': {
    ru: [
      'Я могу прислать фото, чтобы вы определили, какая деталь нужна?',
      'Могу я фото прислать, чтобы вы определили, какая деталь нужна?',
      'Могу я прислать фото, чтобы вы определили, какая нужна деталь?'
    ],
    uz: ['Surat yuborsam böladimi, qaysi detal kerakligini biliş uçun?'],
    tr: ['Bir fotoğraf gönderebilir miyim hangi parçanın gerektiğini anlamanız için?']
  },
  'meeting-summary-5': {
    ru: [
      'Запишите, кто за каждую задачу отвечает и к какому сроку её нужно выполнить.',
      'Запишите, кто отвечает за каждую задачу и к какому сроку нужно её выполнить.',
      'Запишите, кто за каждую задачу отвечает и к какому сроку нужно её выполнить.'
    ],
    tr: [
      'Her görevden kimin sorumlu olduğunu ve ne zamana kadar görevin bitmesi gerektiğini yazın.',
      'Görevin ne zamana kadar bitmesi gerektiğini ve her görevden kimin sorumlu olduğunu yazın.'
    ]
  },
  'belongings-4': {
    ar: ['هل لك هذا المفتاح؟'],
    tr: ['Sizin mi bu anahtar?']
  },
  'belongings-5': { ru: ['Телефон у меня есть.', 'У меня телефон есть.', 'Есть у меня телефон.'] },
  'hosting-meal-5': { tr: ['Teşekkür ederim, her şey çok lezzetli.'] },
  'city-services-5': {
    en: ['At the back of the building is the entrance.'],
    ru: ['С задней стороны здания находится вход.'],
    de: ['Auf der Rückseite des Gebäudes ist der Eingang.']
  },
  'airport-help-1': {
    uz: ['Qaysi eşikdan reysimizga çiqamiz?', 'Qaysi eşikdan çiqamiz reysimizga?'],
    ru: ['Наш рейс с какого выхода?'],
    tr: ['Hangi kapıdan kalkıyor uçuşumuz?', 'Hangi kapıdan uçuşumuz kalkıyor?'],
    en: ['From which gate does our flight leave?'],
    ar: ['رحلتنا من أيّ بوّابة تغادر؟', 'من أيّ بوّابة رحلتنا تغادر؟'],
    de: ['Unser Flug geht von welchem Gate?']
  },
  'news-reports-1': {
    uz: [
      'Yangi köprik oçilişi haqida mahalliy gazetada yozilgan.',
      'Mahalliy gazetada yozilgan yangi köprik oçilişi haqida.'
    ],
    ar: ['الصحيفة المحلّيّة ذكرت أنّ جسرًا جديدًا سيفتتح.'],
    tr: ['Yeni bir köprünün açılacağını yerel gazete yazıyor.']
  },
  'news-reports-6': {
    ru: [
      'Я новость проверю, прежде чем пересылать её другим.',
      'Я проверю новость, прежде чем другим её пересылать.',
      'Прежде чем пересылать её другим, я проверю новость.',
      'Я проверю новость, прежде чем её пересылать другим.'
    ]
  },
  'learning-strategies-6': {
    ru: [
      'Моя цель — выражать мысли ясно, а не говорить совсем без ошибок.',
      'Моя цель — мысли выражать ясно, а не говорить совсем без ошибок.'
    ]
  },
  'evaluating-evidence-1': {
    de: [
      'Die Umfrageergebnisse sind hilfreich, aber spiegeln möglicherweise nicht die Meinungen aller Einwohner wider.'
    ],
    tr: ['Anket sonuçları yararlı, ancak yansıtmayabilir tüm sakinlerin görüşlerini.']
  },
  'evaluating-evidence-4': {
    uz: [
      'Muqobil izohlarni ham qaror qilişdan oldin körib çiqaylik.',
      'Muqobil izohlarni ham körib çiqaylik qaror qilişdan oldin.'
    ],
    en: ['Before deciding, let us consider alternative explanations.'],
    ru: [
      'Рассмотрим и другие объяснения, прежде чем решать.',
      'Рассмотрим, прежде чем решать, и другие объяснения.'
    ],
    ar: ['قبل اتّخاذ القرار، لننظر في التفسيرات البديلة.', 'لننظر قبل اتّخاذ القرار في التفسيرات البديلة.'],
    tr: [
      'Alternatif açıklamaları da karar vermeden önce değerlendirelim.',
      'Alternatif açıklamaları da değerlendirelim karar vermeden önce.'
    ],
    de: ['Prüfen wir auch andere Erklärungen vor der Entscheidung.']
  },
  'delivery-problem-5': {
    uz: [
      'Iltimos, qayta yuborişdan oldin manzilni tasdiqlang.',
      'Qayta yuborişdan oldin, iltimos, manzilni tasdiqlang.',
      'Qayta yuborişdan oldin manzilni, iltimos, tasdiqlang.'
    ],
    en: [
      'Before sending it again, please confirm the address.',
      'Confirm the address before sending it again, please.',
      'Please, before sending it again, confirm the address.'
    ],
    ru: [
      'Пожалуйста, подтвердите адрес перед повторной отправкой.',
      'Перед повторной отправкой подтвердите адрес, пожалуйста.',
      'Подтвердите адрес перед повторной отправкой, пожалуйста.',
      'Перед повторной отправкой подтвердите, пожалуйста, адрес.',
      'Пожалуйста, перед повторной отправкой подтвердите адрес.'
    ],
    ar: [
      'من فضلك، أكّد العنوان قبل إعادة الإرسال.',
      'قبل إعادة الإرسال، أكّد العنوان من فضلك.',
      'أكّد العنوان، من فضلك، قبل إعادة الإرسال.'
    ],
    tr: [
      'Tekrar göndermeden önce lütfen adresi doğrulayın.',
      'Tekrar göndermeden önce adresi doğrulayın, lütfen.',
      'Tekrar göndermeden önce adresi, lütfen, doğrulayın.'
    ],
    de: [
      'Bitte bestätigen Sie vor dem erneuten Versand die Adresse.',
      'Bestätigen Sie die Adresse vor dem erneuten Versand, bitte.',
      'Bestätigen Sie bitte die Adresse vor dem erneuten Versand.',
      'Bestätigen Sie bitte vor dem erneuten Versand die Adresse.'
    ]
  },
  'negotiating-priorities-1': {
    de: [
      'Ich unterstütze Ihren Vorschlag, aber habe Bedenken wegen der Frist.',
      'Ihren Vorschlag unterstütze ich, habe aber Bedenken wegen der Frist.',
      'Ich unterstütze Ihren Vorschlag, habe aber wegen der Frist Bedenken.',
      'Ich unterstütze Ihren Vorschlag, habe wegen der Frist aber Bedenken.',
      'Ihren Vorschlag unterstütze ich, habe wegen der Frist aber Bedenken.'
    ],
    ru: [
      'Ваше предложение я поддерживаю, но меня беспокоят сроки.',
      'Я поддерживаю ваше предложение, но сроки меня беспокоят.',
      'Ваше предложение я поддерживаю, но сроки меня беспокоят.'
    ],
    ar: [
      'أؤيّد مقترحكم، لكن بشأن الموعد النهائيّ لديّ مخاوف.',
      'أؤيّد مقترحكم، لكن لديّ بشأن الموعد النهائيّ مخاوف.'
    ],
    tr: ['Önerinizi destekliyorum, ancak kaygılarım var son tarih konusunda.'],
    uz: ['Taklifingizni qöllab-quvvatlayman, ammo xavotirim bor muddat borasida.']
  },
  'negotiating-priorities-3': {
    uz: [
      'Bu vazifani qöşimça vaqt berilişi şarti bilan olaman.',
      'Bu vazifani olaman qöşimça vaqt berilişi şarti bilan.'
    ],
    ru: [
      'При условии, что мне дадут больше времени, я могу взять эту задачу.',
      'Я могу эту задачу взять при условии, что мне дадут больше времени.',
      'Я могу взять эту задачу при условии, что мне больше времени дадут.'
    ]
  },
  'telling-time-1': {
    uz: ['Soat hozir uç.'],
    ru: ['Три часа сейчас.'],
    ar: ['الآن الساعة الثالثة.', 'الساعة الثالثة الآن.'],
    tr: ['Şu an saat üç.', 'Saat üç şu an.']
  },
  'paying-for-things-1': {
    ru: ['Карты вы принимаете?'],
    tr: ['Kabul ediyor musunuz kart?']
  },
  'paying-for-things-3': {
    ru: [
      'Вы не могли бы разменять эту купюру?',
      'Не могли бы вы эту купюру разменять?',
      'Вы не могли бы эту купюру разменять?'
    ],
    uz: ['Maydalab bera olasizmi bu pulni?']
  },
  'describing-people-4': {
    uz: ['U boşqalarga har doim yordam beradi.', 'Har doim u boşqalarga yordam beradi.'],
    tr: ['O başkalarına her zaman yardım eder.', 'Her zaman o başkalarına yardım eder.']
  },
  'apologising-3': {
    ru: [
      'Я не хотел, чтобы вышло так.',
      'Я не хотела, чтобы вышло так.',
      'Не хотел я, чтобы так вышло.',
      'Не хотела я, чтобы так вышло.'
    ]
  },
  'short-update-1': {
    uz: ['Biz, qisqasi, rejadan orqada emasmiz.'],
    ru: [
      'Мы, коротко говоря, идём по плану.',
      'Мы идём по плану, коротко говоря.',
      'Коротко говоря, мы по плану идём.'
    ],
    ar: ['نحن ضمن الجدول الزمنيّ باختصار.'],
    tr: ['Planın gerisinde değiliz kısacası.'],
    de: ['Kurz gesagt liegen wir im Zeitplan.']
  },
  'short-update-3': {
    ar: ['الجزء الأوّل انتهى والثاني قيد العمل.'],
    en: [
      'The first is finished and the second part is underway.',
      'The second is underway and the first part is finished.'
    ]
  },
  'greetings-6': {
    tr: ['Görüşürüz yarın!'],
    ar: ['غدًا أراك!']
  },
  'introductions-2': {
    ru: ['Вас как зовут?', 'Как зовут вас?'],
    uz: ['Nima ismingiz?']
  },
  'colors-3': {
    uz: ['Meniki qizil kitob.'],
    en: ['Mine is the red book.'],
    ar: ['لي الكتاب الأحمر.'],
    de: ['Mir gehört das rote Buch.']
  },
  'apartment-5': {
    en: ['Upstairs is the bathroom.'],
    ru: ['На верхнем этаже ванная.'],
    ar: ['في الطابق العلويّ الحمّام.'],
    de: ['Oben ist das Badezimmer.']
  },
  'wellbeing-5': {
    ru: ['Голова у меня болит.', 'У меня голова болит.', 'Болит у меня голова.', 'Голова болит у меня.'],
    tr: ['Ağrıyor başım.'],
    de: ['Kopfschmerzen habe ich.'],
    uz: ['Oğriyapti boşim.']
  },
  'cooking-4': {
    ru: ['Немного соли добавьте.', 'Соли добавьте немного.', 'Добавьте соли немного.'],
    tr: ['Ekleyin biraz tuz.'],
    de: ['Geben Sie dazu etwas Salz.', 'Etwas Salz geben Sie dazu.', 'Dazu geben Sie etwas Salz.'],
    uz: ['Soling ozgina tuz.']
  },
  'hosting-meal-2': {
    ru: ['Сколько гостей придёт?'],
    uz: ['Mehmon neçta keladi?']
  },
  'takeaway-6': {
    uz: ['Şu yerda hisobni tölayman.', 'Hisobni tölayman şu yerda.', 'Şu yerda tölayman hisobni.'],
    en: ['Here I will pay.'],
    ru: ['Здесь я заплачу.', 'Я здесь заплачу.'],
    ar: ['هنا سأدفع.'],
    tr: ['Ödeyeceğim burada.'],
    de: ['Hier zahle ich.']
  },
  'appointment-4': {
    uz: [
      'Vaqtingiz bormi çorşanba kuni ertalab?',
      'Çorşanba kuni vaqtingiz bormi ertalab?',
      'Çorşanba kuni vaqtingiz ertalab bormi?'
    ],
    en: ['On Wednesday morning, are you free?'],
    ru: [
      'В среду утром вы свободны?',
      'Вы в среду утром свободны?',
      'Утром в среду вы свободны?',
      'Вы свободны утром в среду?'
    ],
    ar: ['صباح الأربعاء، هل لديك وقت؟', 'هل لديك صباح الأربعاء وقت؟', 'هل صباح الأربعاء لديك وقت؟'],
    tr: ['Müsait misiniz çarşamba sabahı?'],
    de: ['Haben Sie Zeit am Mittwochmorgen?']
  },
  'inside-a-building-3': {
    uz: ['Lift bormi bu yerda?'],
    ru: ['Есть здесь лифт?', 'Здесь лифт есть?', 'Лифт здесь есть?', 'Есть лифт здесь?'],
    ar: ['هل يوجد هنا مصعد؟', 'هل هنا يوجد مصعد؟', 'هنا، هل يوجد مصعد؟'],
    tr: ['Asansör var mı burada?'],
    de: ['Gibt es einen Aufzug hier?'],
    en: ['Here, is there an elevator?']
  },
  'shopping-2': {
    uz: ['Çek menga kerak.', 'Çek kerak menga.'],
    ru: ['Чек мне нужен.', 'Мне чек нужен.'],
    de: ['Einen Kassenbon brauche ich.'],
    tr: ['İhtiyacım var fişe.']
  },
  'hotel-2': {
    uz: ['Narxga nonuşta kiradimi?', 'Nonuşta kiradimi narxga?'],
    en: ['In the price, is breakfast included?'],
    ru: ['В стоимость входит завтрак?', 'Завтрак в стоимость входит?', 'Входит завтрак в стоимость?'],
    tr: ['Fiyata kahvaltı dâhil mi?', 'Kahvaltı dâhil mi fiyata?'],
    de: ['Ist im Preis das Frühstück enthalten?'],
    ar: ['هل الفطور في السعر مشمول؟', 'في السعر، هل الفطور مشمول؟']
  },
  'travel-options-3': {
    uz: ['Qöşimça haq bormi bagaj uçun?', 'Qöşimça haq bagaj uçun bormi?'],
    en: ['For luggage, is there an extra charge?'],
    ru: [
      'Нужно доплачивать за багаж?',
      'Доплачивать за багаж нужно?',
      'Нужно за багаж доплачивать?',
      'За багаж доплачивать нужно?'
    ],
    ar: ['هل توجد للأمتعة رسوم إضافيّة؟', 'للأمتعة، هل توجد رسوم إضافيّة؟'],
    tr: ['Ek ücret var mı bagaj için?', 'Ek ücret bagaj için var mı?'],
    de: ['Gepäck kostet extra?']
  },
  'paying-for-things-5': {
    uz: [
      'Iltimos, menga çekni bering.',
      'Çekni menga bering, iltimos.',
      'Iltimos, çekni menga bering.',
      'Menga, iltimos, çekni bering.'
    ],
    en: ['Please give me the receipt.', 'Give me, please, the receipt.'],
    ru: [
      'Пожалуйста, дайте мне чек.',
      'Дайте мне, пожалуйста, чек.',
      'Дайте, пожалуйста, мне чек.',
      'Чек мне дайте, пожалуйста.'
    ],
    ar: ['من فضلك، أعطني الإيصال.', 'أعطني، من فضلك، الإيصال.'],
    tr: ['Lütfen fişi verin.', 'Fişi, lütfen, verin.'],
    de: ['Bitte geben Sie mir den Beleg.', 'Geben Sie mir den Beleg, bitte.']
  },
  'describing-change-3': {
    uz: ['Hozir mahalla avvalgidan tinçroq.', 'Mahalla avvalgidan tinçroq hozir.'],
    ru: ['В районе сейчас тише, чем раньше.', 'В районе тише сейчас, чем раньше.'],
    ar: ['الحيّ أصبح أهدأ ممّا كان عليه.'],
    tr: ['Eskisine göre mahalle daha sakin.', 'Mahalle daha sakin eskisine göre.'],
    de: ['Ruhiger als früher ist die Nachbarschaft.']
  },
  'messages-6': {
    uz: ['Rahmat xabar berganingiz uçun.'],
    en: ['For letting me know, thanks.'],
    tr: ['Teşekkür ederim haber verdiğiniz için.']
  },
  'short-update-5': {
    uz: ['Yöq heç qanday tösiq.'],
    ru: ['Нас ничто не задерживает.', 'Ничто не задерживает нас.', 'Нас не задерживает ничто.'],
    tr: ['Yok bizi engelleyen bir şey.', 'Bir şey yok bizi engelleyen.'],
    de: ['Uns hält nichts auf.'],
    ar: ['لا يعيقنا شيء.']
  },
  'free-time-5': { uz: ['Birga ba’zan film tomoşa qilamiz.', 'Birga film tomoşa qilamiz ba’zan.'] },
  'outdoors-2': { uz: ['Sayr qilaylik daryo böyida.'] },
  'library-visit-2': { uz: ['Qanday röyxatdan ötsam böladi kutubxonadan foydalaniş uçun?'] },
  'inside-a-building-6': {
    uz: ['Sörasam böladimi meni kutib olişlarini?'],
    tr: ['Rica edebilir miyim beni karşılamalarını?']
  },
  'shopping-3': { uz: ['Qaytarib bersam böladimi buni?'] },
  'apologising-5': { uz: ['Qanday qoplasam böladi buning örnini?'] },
  'evaluating-evidence-3': {
    ru: ['То, что эти явления вместе наблюдаются, не доказывает, что одно вызвало другое.']
  },
  'dietary-needs-3': { ar: ['هل يمكنك بشكل منفصل تقديم الصلصة؟'] },
  'library-visit-5': {
    ar: ['هل يمكنني عبر الإنترنت تمديد مدّة الاستعارة؟', 'عبر الإنترنت، هل يمكنني تمديد مدّة الاستعارة؟']
  },
  'cooking-3': {
    tr: ['İnce dilimler halinde ekmeği kesin.', 'Ekmeği kesin ince dilimler halinde.'],
    de: ['In dünne Scheiben schneiden Sie das Brot.']
  },
  'bakery-5': { tr: ['Peynir hangi hamur işinin içinde var?', 'Hangi hamur işinin içinde var peynir?'] },
  'dietary-needs-4': { tr: ['Var mı acı olmayan bir yemek?'] },
  'city-services-4': { tr: ['Randevu almam gerekiyor mu önceden?'] },
  'airport-help-5': { tr: ['Ne zaman boş koltuğu olan bir sonraki uçuş?'] },
  'numbers-3': { de: ['Zwanzig Jahre alt bin ich.', 'Zwanzig Jahre bin ich alt.'] },
  'work-5': {
    de: [
      'Können wir auf nächste Woche das Treffen verschieben?',
      'Können wir das Treffen verschieben auf nächste Woche?'
    ]
  },
};

// These answers keep the intended meaning, but their word order is marked: it
// relies on context or emphasis (a fronted object or place, a stressed pronoun,
// a subject placed where it reads as new or contrasted), or it is a spoken style,
// such as Turkish and Uzbek sentences that continue after the verb. Moving only a
// courtesy word, or a tag such as "I think", is not marked. Give credit in
// meaning-based exercises and show the reference sentence as the natural
// standalone phrasing.
export const ordersWithSuggestion = {
  'greetings-6': {
    ar: ['غدًا أراك!'],
    tr: ['Görüşürüz yarın!']
  },
  'introductions-2': {
    uz: ['Nima ismingiz?'],
    ru: ['Как зовут вас?']
  },
  'introductions-4': { uz: ['Şu yerda men yaşayman.', 'Men yaşayman şu yerda.'] },
  'introductions-6': {
    ru: ['Новый язык я учу.'],
    ar: ['أتعلّم أنا لغة جديدة.'],
    tr: ['Öğreniyorum yeni bir dil.'],
    de: ['Eine neue Sprache lerne ich.']
  },
  'cafe-1': {
    ru: ['Чай я бы хотел.', 'Чай я бы хотела.', 'Чай я хотел бы.', 'Чай я хотела бы.'],
    tr: ['Alabilir miyim çay?']
  },
  'directions-5': {
    uz: ['Qaysi avtobus boradi markazga?'],
    tr: ['Hangi otobüs gider şehir merkezine?']
  },
  'directions-6': {
    uz: ['Töxtang şu yerda, iltimos.', 'Iltimos, töxtang şu yerda.'],
    tr: ['Durun burada, lütfen.', 'Lütfen durun burada.']
  },
  'plans-1': { tr: ['Vaktiniz var mı yarın?'] },
  'plans-3': {
    ru: ['Время у меня есть после работы.'],
    de: ['Zeit habe ich nach der Arbeit.']
  },
  'plans-5': {
    uz: ['Sizga qönğiroq qilaman keyinroq.'],
    ru: ['Вам я позвоню позже.'],
    ar: ['سأتّصل لاحقًا بك.'],
    tr: ['Sizi arayacağım daha sonra.']
  },
  'family-1': {
    uz: ['Mening akam bu.'],
    ar: ['أخي الأكبر هذا.'],
    tr: ['Benim ağabeyim bu.'],
    de: ['Mein älterer Bruder ist das.']
  },
  'family-2': { ru: ['В школу ходит моя младшая сестра.'] },
  'family-4': {
    uz: ['Birga ovqatlanamiz dam oliş kunlari.', 'Dam oliş kunlari ovqatlanamiz birga.'],
    ar: ['معًا نتناول الطعام في عطلة نهاية الأسبوع.']
  },
  'family-6': { tr: ['Anne babamı ziyaret ederim sık sık.'] },
  'routine-2': {
    uz: ['Nonuşta qilaman uyda.'],
    en: ['At home, I have breakfast.'],
    ru: ['Дома я завтракаю.'],
    ar: ['في البيت أتناول الفطور.'],
    tr: ['Kahvaltı yaparım evde.']
  },
  'routine-3': { ar: ['مشيًا على الأقدام أذهب إلى العمل.', 'إلى العمل أذهب مشيًا على الأقدام.'] },
  'routine-4': {
    uz: ['Soat ön ikkida tuşlik tanaffusim boşlanadi.', 'Tuşlik tanaffusim boşlanadi soat ön ikkida.'],
    ru: ['В полдень начинается мой обеденный перерыв.'],
    tr: ['Saat on ikide öğle aram başlıyor.', 'Öğle aram başlıyor saat on ikide.']
  },
  'market-3': { ru: ['Две буханки хлеба я ещё возьму.'] },
  'shopping-1': { tr: ['Var mı daha küçük bedeni?'] },
  'shopping-2': {
    uz: ['Çek menga kerak.', 'Çek kerak menga.'],
    ru: ['Чек мне нужен.'],
    tr: ['İhtiyacım var fişe.'],
    de: ['Einen Kassenbon brauche ich.']
  },
  'shopping-3': { uz: ['Qaytarib bersam böladimi buni?'] },
  'story-1': {
    uz: ['Avtobusga yetolmadim keça.', 'Keça yetolmadim avtobusga.'],
    ru: ['На автобус я опоздал вчера.', 'На автобус я опоздала вчера.'],
    tr: ['Otobüsü kaçırdım dün.']
  },
  'story-4': { uz: ['Dökon yopilib bölgan edi yetib kelganimda.'] },
  'opinions-1': { de: ['Eine gute Idee ist das meiner Meinung nach.'] },
  'opinions-5': { de: ['Das ist ein guter Punkt, aber eine Frage habe ich.'] },
  'problems-1': { ru: ['Кажется, ошибка произошла.', 'Ошибка, кажется, произошла.'] },
  'problems-2': {
    tr: ['İstemiştim iki yataklı bir oda.'],
    de: ['Um ein Zimmer mit zwei Betten hatte ich gebeten.']
  },
  'problems-3': { uz: ['Tekşirib bera olasizmi band qilgan xonamni?'] },
  'reflection-1': {
    uz: ['Bir yildan beri örganyapman bu tilni.'],
    en: ['For a year, I’ve been learning this language.'],
    tr: ['Bir yıldır öğreniyorum bu dili.', 'Bu dili öğreniyorum bir yıldır.']
  },
  'travel-1': {
    uz: ['Bekor qilindi poyezdim.'],
    ru: ['Поезд мой отменили.'],
    tr: ['İptal edildi trenim.'],
    de: ['Ausgefallen ist mein Zug.']
  },
  'travel-3': {
    uz: ['Poyezd almaştirişim kerakmi boşqa şaharda?'],
    en: ['In another city, do I have to change trains?'],
    ar: ['في مدينة أخرى، هل عليّ تبديل القطار؟'],
    tr: ['Aktarma yapmam gerekiyor mu başka bir şehirde?']
  },
  'work-1': { tr: ['Ne zaman bu görevin teslim tarihi?'] },
  'work-3': { uz: ['Tuşuntirib bera olasizmi şu qismini yana bir bor?'] },
  'work-5': { de: ['Können wir das Treffen verschieben auf nächste Woche?'] },
  'work-6': {
    uz: ['Menga ayting, biror özgariş bölsa.', 'Biror özgariş bölsa, ayting menga.'],
    ru: ['Если что-нибудь изменится, мне сообщите.'],
    tr: ['Bana haber verin bir değişiklik olursa.', 'Bir değişiklik olursa haber verin bana.']
  },
  'messages-1': { tr: ['Kusura bakmayın, geç cevap verdiğim için.'] },
  'messages-5': { uz: ['Vaqtni tasdiqlab qöyaylik yana bir bor.'] },
  'messages-6': {
    uz: ['Rahmat xabar berganingiz uçun.'],
    en: ['For letting me know, thanks.'],
    tr: ['Teşekkür ederim haber verdiğiniz için.']
  },
  'numbers-2': { tr: ['On kişi var burada.'] },
  'numbers-3': { de: ['Zwanzig Jahre alt bin ich.', 'Zwanzig Jahre bin ich alt.'] },
  'numbers-5': { uz: ['Raqamni ayta olasizmi yana bir bor?'] },
  'numbers-6': { ru: ['Запишите, пожалуйста, его.', 'Его запишите, пожалуйста.'] },
  'apartment-1': { ar: ['في شقّة صغيرة أسكن.'] },
  'apartment-2': { en: ['Next to the living room is the kitchen.'] },
  'apartment-4': {
    uz: ['Ikkita stul bor deraza yonida.', 'Ikkita stul deraza yonida bor.'],
    tr: ['İki sandalye var pencerenin yanında.', 'İki sandalye pencerenin yanında var.']
  },
  'apartment-5': {
    en: ['Upstairs is the bathroom.'],
    ru: ['На верхнем этаже ванная.'],
    ar: ['في الطابق العلويّ الحمّام.']
  },
  'meal-1': {
    ru: ['Какое блюдо посоветуете вы?'],
    ar: ['تنصح بأيّ طبق؟']
  },
  'meal-3': { tr: ['Kuruyemiş var mı bu yemekte?', 'Kuruyemiş bu yemekte var mı?'] },
  'meal-4': {
    uz: ['Guruç ham olsam böladimi şu taom bilan?'],
    en: ['With that, could I have rice?'],
    ar: ['مع هذا الطبق، هل يمكنني طلب الأرزّ؟']
  },
  'appointment-2': {
    ru: ['Срочное дело возникло, и я не смогу прийти.', 'Срочное дело возникло, и прийти я не смогу.']
  },
  'appointment-4': {
    uz: [
      'Vaqtingiz bormi çorşanba kuni ertalab?',
      'Çorşanba kuni vaqtingiz bormi ertalab?',
      'Çorşanba kuni vaqtingiz ertalab bormi?'
    ],
    tr: ['Müsait misiniz çarşamba sabahı?']
  },
  'appointment-6': { tr: ['Teşekkür ederim başka bir saat ayarladığınız için.'] },
  'hotel-1': { ru: ['У меня забронирован на две ночи номер.'] },
  'hotel-2': {
    uz: ['Nonuşta kiradimi narxga?'],
    en: ['In the price, is breakfast included?'],
    ar: ['هل الفطور في السعر مشمول؟', 'في السعر، هل الفطور مشمول؟'],
    tr: ['Kahvaltı dâhil mi fiyata?'],
    de: ['Ist im Preis das Frühstück enthalten?']
  },
  'hotel-3': { tr: ['En geç saat kaçta çıkmam gerekiyor odadan?'] },
  'hotel-5': { uz: ['Balkoni bor men band qilgan xonaning.'] },
  'compare-2': {
    uz: ['Ertaroq yölga çiqişni ma’qul köraman, tirbandlikka qolmaslik uçun.'],
    tr: ['Daha erken çıkmayı tercih ederim trafiğe kalmamak için.']
  },
  'compare-4': {
    ru: [
      'Какой вариант выбрали бы вы, если бы у вас было больше времени?',
      'Если бы у вас было больше времени, какой вариант выбрали бы вы?'
    ]
  },
  'compare-5': {
    uz: ['Pulni tejaymiz, bitta taksida borsak.', 'Bitta taksida borsak, tejaymiz pulni.'],
    tr: ['Tasarruf edebiliriz aynı taksiye binersek.'],
    de: ['Geld können wir sparen, wenn wir uns ein Taxi teilen.']
  },
  'instructions-1': { uz: ['Narigi tomondagi kiriş eşigidan foydalaning, eşik qulflangan bölsa.'] },
  'instructions-2': { tr: ['Bütün belgelerin yanınızda olduğundan emin olun başlamadan önce.'] },
  'instructions-3': {
    uz: ['Uni şu manzilga yuboring, blankni töldirgaç.', 'Şu manzilga uni yuboring, blankni töldirgaç.'],
    ru: ['По этому адресу отправьте его, заполнив бланк.'],
    tr: ['Bu adrese gönderin formu doldurduktan sonra.', 'Formu doldurduktan sonra gönderin bu adrese.']
  },
  'decisions-1': {
    uz: ['Maqsadimiz bir, lekin turliça köramiz unga erişiş yöllarini.'],
    tr: ['Hedef konusunda hemfikiriz ama farklı düşünüyoruz ona nasıl ulaşacağımız konusunda.'],
    de: [
      'Beim Ziel sind wir uns einig, aber unterschiedliche Wege dorthin sehen wir.',
      'Wir sind uns beim Ziel einig, aber unterschiedliche Wege dorthin sehen wir.'
    ]
  },
  'decisions-3': {
    en: ['What if we start with a smaller version and in two weeks review it?'],
    ru: ['Что, если начнём с более скромного варианта и вернёмся через две недели к нему?'],
    tr: ['Nasıl olur, daha küçük bir sürümle başlayıp iki hafta sonra değerlendirsek?'],
    de: ['Wie wäre es, wenn wir kleiner anfangen und das Ergebnis besprechen in zwei Wochen?']
  },
  'decisions-4': {
    uz: ['Taklifni qöllab-quvvatlayman, har bir qadam uçun kim mas’ul ekanini kelişib olsak.']
  },
  'classroom-phrases-6': {
    uz: ['Nimani anglatadi bu söz?'],
    ru: ['Это слово означает что?'],
    tr: ['Ne anlama geliyor bu kelime?'],
    de: ['Dieses Wort bedeutet was?']
  },
  'free-time-1': {
    uz: ['Yaxşi köraman musiqa tinglaşni.'],
    tr: ['Severim müzik dinlemeyi.']
  },
  'free-time-2': { tr: ['Yürüyüşe çıkarım pazar günleri.'] },
  'free-time-3': {
    ru: ['На гитаре играет моя старшая сестра.', 'На гитаре моя старшая сестра играет.'],
    ar: ['على الغيتار تعزف أختي الكبرى.']
  },
  'free-time-5': { uz: ['Birga film tomoşa qilamiz ba’zan.'] },
  'cooking-1': {
    uz: ['Uçta pomidor kerak bizga.', 'Uçta pomidor bizga kerak.'],
    ar: ['إلى ثلاث حبّات من الطماطم نحتاج.']
  },
  'cooking-3': {
    tr: ['Ekmeği kesin ince dilimler halinde.'],
    de: ['In dünne Scheiben schneiden Sie das Brot.']
  },
  'cooking-4': {
    uz: ['Soling ozgina tuz.'],
    ru: ['Немного соли добавьте.', 'Соли добавьте немного.', 'Добавьте соли немного.'],
    tr: ['Ekleyin biraz tuz.'],
    de: ['Etwas Salz geben Sie dazu.']
  },
  'phone-call-2': {
    en: ['She’s right now away from her desk.'],
    de: ['Nicht an ihrem Platz ist sie gerade.']
  },
  'phone-call-4': {
    uz: ['Menga qayta qönğiroq qila olasizmi soat beşdan keyin?'],
    tr: ['Beni geri arayabilir misiniz saat beşten sonra?']
  },
  'phone-call-5': {
    uz: ['Sizni yaxşi eşityapman endi.'],
    tr: ['Sizi net duyabiliyorum şimdi.']
  },
  'post-office-1': { en: ['This package, I’d like to send to Germany.'] },
  'post-office-3': {
    tr: ['Bir hafta içinde ulaşır mı genellikle?', 'Genellikle ulaşır mı bir hafta içinde?']
  },
  'post-office-4': {
    uz: ['Bera olasizmi jönatmani kuzatiş raqamini?'],
    tr: ['Verebilir misiniz takip numarasını?']
  },
  'describing-change-1': { uz: ['Heç kimni tanimasdim bu yerga endi köçib kelganimda.'] },
  'describing-change-2': {
    de: ['Ein paar Wochen hat es gedauert, bis ich mich an den neuen Alltag gewöhnt hatte.']
  },
  'describing-change-3': {
    uz: ['Mahalla avvalgidan tinçroq hozir.'],
    ru: ['В районе тише сейчас, чем раньше.'],
    tr: ['Mahalle daha sakin eskisine göre.'],
    de: ['Ruhiger als früher ist die Nachbarschaft.']
  },
  'delivery-problem-6': {
    uz: ['Çek nusxasini yuboraman, qöşimça ma’lumot kerak bölsa.'],
    tr: [
      'Fişin bir kopyasını gönderebilirim, daha fazla bilgi gerekirse.',
      'Daha fazla bilgi gerekirse gönderebilirim fişin bir kopyasını.'
    ]
  },
  'feedback-1': {
    ru: ['Ясно выражена главная мысль.'],
    ar: ['واضحة الفكرة الرئيسية.'],
    tr: ['Açıkça anlaşılıyor ana fikir.', 'Ana fikir anlaşılıyor açıkça.'],
    de: ['Klar kommt der Hauptgedanke rüber.']
  },
  'feedback-3': { uz: ['Köçirsak böladimi mavzuga oid dastlabki ma’lumotlarni boşiga?'] },
  'feedback-4': {
    tr: [
      'Bu bölümü anlamak daha kolay olurdu somut bir örnek eklesek.',
      'Somut bir örnek eklesek daha kolay olurdu bu bölümü anlamak.'
    ],
    de: ['Leichter zu verstehen wäre dieser Abschnitt, wenn wir ein konkretes Beispiel hinzufügen würden.']
  },
  'colors-1': {
    en: ['This cup is what color?'],
    de: ['Diese Tasse hat welche Farbe?']
  },
  'colors-3': {
    uz: ['Meniki qizil kitob.'],
    en: ['Mine is the red book.'],
    ar: ['لي الكتاب الأحمر.'],
    de: ['Mir gehört das rote Buch.']
  },
  'colors-5': {
    ru: ['Чёрный карандаш у меня есть.', 'Есть у меня чёрный карандаш.', 'У меня чёрный карандаш есть.']
  },
  'colors-6': { uz: ['Sariq rangni men yaxşi köraman.', 'Men yaxşi köraman sariq rangni.'] },
  'outdoors-2': { uz: ['Sayr qilaylik daryo böyida.'] },
  'outdoors-3': { tr: ['Ağaçların arasından patika geçiyor.', 'Patika geçiyor ağaçların arasından.'] },
  'outdoors-4': {
    en: ['In the shade, shall we sit for a while?'],
    ar: ['هل في الظلّ نجلس قليلًا؟'],
    de: ['Wollen wir uns in den Schatten eine Weile setzen?']
  },
  'bakery-1': {
    uz: ['Bugun yopilganmi bu non?', 'Bu non yopilganmi bugun?'],
    en: ['Today, was this bread baked?'],
    ar: ['هل هذا الرغيف اليوم خُبز؟'],
    tr: ['Bugün mü pişti bu ekmek?'],
    de: ['Wurde heute dieses Brot gebacken?']
  },
  'bakery-5': { tr: ['Hangi hamur işinin içinde var peynir?'] },
  'bakery-6': { en: ['Put everything, please, in a paper bag.'] },
  'library-visit-1': {
    uz: ['Qayerdan topsam böladi luğatlarni?'],
    tr: ['Nerede bulabilirim sözlükleri?']
  },
  'library-visit-2': { uz: ['Qanday röyxatdan ötsam böladi kutubxonadan foydalaniş uçun?'] },
  'library-visit-3': { tr: ['Bu kitabı ödünç alabilir miyim iki haftalığına?'] },
  'library-visit-5': { ar: ['عبر الإنترنت، هل يمكنني تمديد مدّة الاستعارة؟'] },
  'coach-trip-1': {
    uz: ['Bu avtobus töxtaydimi yölda?'],
    en: ['On the way, does this bus make any stops?'],
    ar: ['هل في الطريق تتوقّف هذه الحافلة؟', 'هل هذه الحافلة في الطريق تتوقّف؟'],
    tr: ['Bu otobüs duruyor mu yol üzerinde?']
  },
  'community-garden-1': {
    uz: ['Bahorda uruğ ekdik qöşnilar bilan.'],
    tr: ['Komşularımızla tohum ektik ilkbaharda.', 'İlkbaharda tohum ektik komşularımızla.'],
    de: ['Samen haben wir im Frühling mit unseren Nachbarn gesät.']
  },
  'maintenance-1': {
    uz: [
      'Undan suv tomçilayapti, jömrak yopiq bölsa ham.',
      'Suv undan tomçilayapti, jömrak yopiq bölsa ham.'
    ],
    tr: ['Damlatıyor musluk kapalıyken bile.']
  },
  'maintenance-3': {
    uz: ['Surat yuborsam böladimi, qaysi detal kerakligini biliş uçun?'],
    tr: ['Bir fotoğraf gönderebilir miyim hangi parçanın gerektiğini anlamanız için?']
  },
  'meeting-summary-1': {
    uz: [
      'Bu taklifni jamoa muhokama qildi, lekin hali bir qarorga kelmadi.',
      'Bu taklifni jamoa muhokama qildi, lekin bir qarorga hali kelmadi.'
    ],
    tr: [
      'Öneriyi ekip tartıştı ama henüz bir karar vermedi.',
      'Ekip öneriyi tartıştı ama bir karar vermedi henüz.',
      'Öneriyi ekip tartıştı ama bir karar vermedi henüz.'
    ]
  },
  'meeting-summary-6': {
    uz: ['Uni keyingi yiğiliş kun tartibiga qöşing, agar biror masala oçiq qolgan bölsa.'],
    en: ['Put it on the agenda for the next meeting if any issue is still unresolved.']
  },
  'polite-requests-1': {
    ru: ['Помогите, пожалуйста, мне.'],
    tr: ['Yardım edin bana, lütfen.']
  },
  'belongings-1': {
    uz: ['Mening sumkam bu.'],
    ru: ['Это сумка моя.'],
    ar: ['حقيبتي هذه.'],
    tr: ['Benim çantam bu.'],
    de: ['Meine Tasche ist das.']
  },
  'belongings-3': { en: ['On the table is the book.'] },
  'belongings-4': {
    ar: ['هل لك هذا المفتاح؟'],
    tr: ['Sizin mi bu anahtar?']
  },
  'belongings-5': { ru: ['Телефон у меня есть.', 'У меня телефон есть.', 'Есть у меня телефон.'] },
  'belongings-6': { uz: ['Meniki emas bu daftar.'] },
  'home-chores-1': {
    uz: ['Har kuni idişlarni men yuvaman.'],
    tr: ['Bulaşıkları yıkarım her gün.']
  },
  'home-chores-2': {
    uz: ['Xonamni yiğiştiraman bugun.'],
    tr: ['Odamı topluyorum bugün.']
  },
  'wellbeing-1': { de: ['Gut fühle ich mich heute.'] },
  'wellbeing-4': {
    ar: ['إلى كوب من الماء أحتاج.'],
    tr: ['İhtiyacım var bir bardak suya.']
  },
  'wellbeing-5': {
    uz: ['Oğriyapti boşim.'],
    ru: ['Голова болит у меня.'],
    tr: ['Ağrıyor başım.'],
    de: ['Kopfschmerzen habe ich.']
  },
  'dietary-needs-1': { ru: ['Аллергия у меня на орехи.'] },
  'dietary-needs-2': {
    uz: ['Göşt men yemayman.'],
    en: ['Meat, I do not eat.'],
    ar: ['لا آكل أنا اللحم.'],
    de: ['Kein Fleisch esse ich.']
  },
  'dietary-needs-4': { tr: ['Var mı acı olmayan bir yemek?'] },
  'hosting-meal-1': {
    uz: ['Keçki ovqatga keling yakşanba kuni.'],
    ar: ['لتناول العشاء تعالَ يوم الأحد.']
  },
  'hosting-meal-3': {
    en: ['On the table, put two more plates.'],
    ru: ['Ещё две тарелки поставьте на стол.'],
    de: ['Auf den Tisch stellen Sie noch zwei Teller.']
  },
  'city-services-1': {
    uz: ['Qayerda eng yaqin dorixona?'],
    ru: ['Ближайшая аптека где?', 'Где аптека ближайшая?'],
    tr: ['Nerede en yakın eczane?']
  },
  'city-services-2': {
    uz: ['Soat neçada yopiladi bu yer?'],
    ar: ['يغلق هذا المكان في أيّ ساعة؟']
  },
  'city-services-4': { tr: ['Randevu almam gerekiyor mu önceden?'] },
  'city-services-5': {
    en: ['At the back of the building is the entrance.'],
    ru: ['С задней стороны здания находится вход.']
  },
  'changing-plans-1': { uz: ['Keç qolaman, avtobus keçikayotgani uçun.'] },
  'changing-plans-2': {
    uz: ['Yetib boraman yigirma daqiqadan keyin.'],
    tr: ['Varacağım yirmi dakika sonra.']
  },
  'changing-plans-6': { tr: ['Size haber vereceğim bir değişiklik olursa.'] },
  'airport-help-1': {
    uz: ['Qaysi eşikdan çiqamiz reysimizga?'],
    ru: ['Наш рейс с какого выхода?'],
    tr: ['Hangi kapıdan kalkıyor uçuşumuz?'],
    de: ['Unser Flug geht von welchem Gate?']
  },
  'airport-help-4': {
    uz: ['Keyingi reysga ulgurmadim, birinçi reys keçikkani sababli.'],
    ar: ['فاتتني بسبب تأخّر الرحلة الأولى رحلة الربط.']
  },
  'airport-help-5': { tr: ['Ne zaman boş koltuğu olan bir sonraki uçuş?'] },
  'travel-options-2': { de: ['Kann ich eine andere Verbindung nehmen mit dieser Fahrkarte?'] },
  'travel-options-3': {
    uz: ['Qöşimça haq bormi bagaj uçun?', 'Qöşimça haq bagaj uçun bormi?'],
    en: ['For luggage, is there an extra charge?'],
    ar: ['للأمتعة، هل توجد رسوم إضافيّة؟'],
    tr: ['Ek ücret var mı bagaj için?', 'Ek ücret bagaj için var mı?'],
    de: ['Gepäck kostet extra?']
  },
  'travel-options-4': { uz: ['Bir marta almaşib ötiş kerak arzonroq variantda.'] },
  'memories-2': {
    ru: ['На этой улице меньше машин было раньше.'],
    tr: ['Bu sokakta daha az araba vardı eskiden.'],
    de: ['Weniger Autos gab es früher in dieser Straße.']
  },
  'memories-5': {
    uz: [
      'Tez-tez gaplaşib turamiz, hozir uzoqda yaşasak ham.',
      'Hozir uzoqda yaşasak ham, gaplaşib turamiz tez-tez.'
    ],
    tr: ['Sık sık konuşuruz, şimdi birbirimizden uzakta yaşasak da.']
  },
  'news-reports-1': {
    uz: [
      'Yangi köprik oçilişi haqida mahalliy gazetada yozilgan.',
      'Mahalliy gazetada yozilgan yangi köprik oçilişi haqida.'
    ],
    tr: ['Yeni bir köprünün açılacağını yerel gazete yazıyor.']
  },
  'news-reports-2': {
    uz: ['Quriliş kelasi oy tugaydi, xabarga köra.'],
    tr: ['İnşaat gelecek ay bitecek, habere göre.']
  },
  'news-reports-4': { de: ['Der Termin ist noch nicht auf der offiziellen Website bestätigt.'] },
  'formal-requests-1': {
    en: ['I am writing because on the agreed date my order did not arrive.'],
    ru: ['Поскольку мой заказ не прибыл в согласованный срок, пишу.'],
    ar: ['أكتب إليكم لأنّ طلبي في الموعد المتّفق عليه لم يصل.']
  },
  'formal-requests-4': {
    uz: ['Pulimni qaytarişingizni sörayman, mahsulot mavjud bölmasa.'],
    tr: ['Ücretin iadesini rica ediyorum ürün mevcut değilse.'],
    de: ['Um eine Rückerstattung bitte ich, falls das Produkt nicht verfügbar ist.']
  },
  'learning-strategies-2': {
    en: ['In sentences I review new words rather than on their own.'],
    de: ['Statt einzeln wiederhole ich neue Wörter in Sätzen.']
  },
  'learning-strategies-4': {
    uz: ['Rejaga rioya qilişim osonroq böladi, har kuni ön daqiqa ajratsam.'],
    tr: ['Plana uymam daha kolay olur her gün on dakika ayırırsam.']
  },
  'evaluating-evidence-1': {
    tr: ['Anket sonuçları yararlı, ancak yansıtmayabilir tüm sakinlerin görüşlerini.']
  },
  'evaluating-evidence-4': {
    uz: ['Muqobil izohlarni ham körib çiqaylik qaror qilişdan oldin.'],
    tr: ['Alternatif açıklamaları da değerlendirelim karar vermeden önce.']
  },
  'negotiating-priorities-1': {
    uz: ['Taklifingizni qöllab-quvvatlayman, ammo xavotirim bor muddat borasida.'],
    tr: ['Önerinizi destekliyorum, ancak kaygılarım var son tarih konusunda.']
  },
  'negotiating-priorities-3': { uz: ['Bu vazifani olaman qöşimça vaqt berilişi şarti bilan.'] },
  'negotiating-priorities-6': {
    en: ['We will on Friday review the outcome and agree on the next phase together.']
  },
  'where-things-are-1': { ru: ['На тетради лежит ручка.'] },
  'where-things-are-2': {
    en: ['Under the table is the bag.'],
    ru: ['Под столом сумка.'],
    ar: ['تحت الطاولة الحقيبة.']
  },
  'where-things-are-4': {
    uz: ['Eşik oldida muşuk turibdi.', 'Muşuk turibdi eşik oldida.'],
    en: ['In front of the door, the cat is standing.', 'Standing in front of the door is the cat.'],
    tr: ['Kapının önünde kedi duruyor.', 'Kedi duruyor kapının önünde.']
  },
  'telling-time-1': { tr: ['Saat üç şu an.'] },
  'telling-time-3': { ru: ['В пять начинается урок.'] },
  'telling-time-4': { en: ['For half an hour, we waited.'] },
  'telling-time-5': {
    uz: ['Biroz vaqt menga kerak.', 'Biroz vaqt kerak menga.'],
    ru: ['Немного времени мне нужно.', 'Нужно мне немного времени.'],
    ar: ['إلى قليل من الوقت أحتاج.'],
    tr: ['İhtiyacım var biraz zamana.'],
    de: ['Etwas Zeit brauche ich.']
  },
  'takeaway-1': { uz: ['Özim bilan olib ketaman buni.'] },
  'takeaway-2': { en: ['Put it, please, in a separate box.'] },
  'takeaway-5': { tr: ['Bir de kaşık verin bana, lütfen.'] },
  'takeaway-6': {
    uz: ['Hisobni tölayman şu yerda.', 'Şu yerda tölayman hisobni.'],
    en: ['Here I will pay.'],
    ru: ['Здесь я заплачу.'],
    ar: ['هنا سأدفع.'],
    tr: ['Ödeyeceğim burada.']
  },
  'inside-a-building-1': { ru: ['Этот отдел на каком этаже?'] },
  'inside-a-building-3': {
    uz: ['Lift bormi bu yerda?'],
    en: ['Here, is there an elevator?'],
    ar: ['هنا، هل يوجد مصعد؟'],
    tr: ['Asansör var mı burada?']
  },
  'inside-a-building-5': { en: ['At the end of the corridor is the door.'] },
  'inside-a-building-6': {
    uz: ['Sörasam böladimi meni kutib olişlarini?'],
    tr: ['Rica edebilir miyim beni karşılamalarını?']
  },
  'paying-for-things-1': { tr: ['Kabul ediyor musunuz kart?'] },
  'paying-for-things-3': { uz: ['Maydalab bera olasizmi bu pulni?'] },
  'paying-for-things-4': { en: ['In the price, is tax included?'] },
  'paying-for-things-5': { en: ['Give me, please, the receipt.'] },
  'describing-people-1': { de: ['Größer als ich ist meine jüngere Schwester.'] },
  'describing-people-2': {
    uz: ['Juda xotirjam odam u.'],
    ru: ['Очень спокойный он человек.'],
    tr: ['Çok sakin bir insan o.'],
    de: ['Ein sehr ruhiger Mensch ist er.']
  },
  'apologising-1': {
    uz: ['Uzr sörayman keçikkanim uçun.'],
    en: ['For the delay, I apologize.'],
    ru: ['Прошу за задержку прощения.'],
    ar: ['عن التأخير أعتذر.'],
    tr: ['Özür dilerim gecikme için.']
  },
  'apologising-3': { ru: ['Не хотел я, чтобы так вышло.', 'Не хотела я, чтобы так вышло.'] },
  'apologising-5': { uz: ['Qanday qoplasam böladi buning örnini?'] },
  'apologising-6': { tr: ['Önceden haber vereceğim bundan sonra.', 'Bundan sonra haber vereceğim önceden.'] },
  'short-update-2': { uz: ['Ikki narsa özgardi ötgan haftadan beri.'] },
  'short-update-3': {
    en: [
      'The first is finished and the second part is underway.',
      'The second is underway and the first part is finished.'
    ]
  },
  'short-update-5': {
    uz: ['Yöq heç qanday tösiq.'],
    ru: ['Нас не задерживает ничто.'],
    tr: ['Yok bizi engelleyen bir şey.', 'Bir şey yok bizi engelleyen.']
  },
  'short-update-6': {
    tr: [
      'Beş dakika rica ediyorum bir sonraki toplantıda.',
      'Bir sonraki toplantıda rica ediyorum beş dakika.'
    ],
    de: ['Fünf Minuten hätte ich gern in der nächsten Besprechung.']
  }
};
