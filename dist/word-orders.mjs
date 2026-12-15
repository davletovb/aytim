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
  // Stage 4 (Levels 1–10)
  'yes-no-questions-5', 'countries-and-languages-4', 'everyday-actions-3',
  'counting-and-prices-6', 'days-and-dates-4', 'days-and-dates-5', 'seasons-and-weather-2', 'seasons-and-weather-3',
  'talking-with-friends-2', 'talking-with-friends-4', 'helping-at-home-3', 'helping-at-home-5', 'meals-of-the-day-3',
  'fruits-and-vegetables-4', 'restaurant-problems-3', 'restaurant-problems-5', 'city-transport-5',
  'invitations-and-replies-6', 'symptoms-and-pain-2', 'doctor-visit-4', 'doctor-visit-5',
  'at-the-pharmacy-3', 'at-the-pharmacy-5', 'emergencies-and-help-2', 'healthy-habits-2', 'healthy-habits-3',
  // Stage 5 (Levels 11–20)
  'returns-and-exchanges-1', 'returns-and-exchanges-2',
  'internet-and-devices-1', 'internet-and-devices-2',
  'personal-milestones-3', 'personal-milestones-4',
  'renting-an-apartment-1', 'renting-an-apartment-2',
  'banking-and-bills-4', 'banking-and-bills-6',
  'neighborhood-life-2', 'neighborhood-life-4',
  'cultural-traditions-1', 'cultural-traditions-2',
  'weighing-pros-and-cons-4', 'weighing-pros-and-cons-5',
  'interviews-and-experience-2', 'interviews-and-experience-6',
  'technical-troubleshooting-3', 'technical-troubleshooting-6',
  'trends-and-data-1', 'trends-and-data-4',
  'assessing-risk-1', 'assessing-risk-6',
  'policy-and-community-debate-4', 'policy-and-community-debate-6',
  'register-switching-1', 'register-switching-4',
  'diplomatic-disagreement-2', 'diplomatic-disagreement-5',
  'idiomatic-expressions-4', 'idiomatic-expressions-5',
  'synthesizing-viewpoints-2', 'synthesizing-viewpoints-4',
  'making-a-case-1', 'making-a-case-4'
]);

// Audited Level 8+ conversational replies eligible for guided prompt-response
// writing (task: 'respond'), paired with reviewed word-order alternatives in
// alternativeOrders (pending Gate 1 native-speaker sign-off).
export const reviewedRespondReplyIds = new Set([
  'dialogue-directions-1', 'city-transport-2', 'city-transport-4', 'inside-a-building-2',
  'dialogue-inside-a-building-2', 'dialogue-city-services-1', 'dialogue-library-visit-1',
  'plans-3', 'phone-call-2', 'phone-call-3', 'appointment-5', 'changing-plans-5',
  'invitations-and-replies-2', 'invitations-and-replies-4',
  'dialogue-symptoms-and-pain-1', 'doctor-visit-2', 'doctor-visit-6', 'at-the-pharmacy-3',
  'emergencies-and-help-6', 'dialogue-healthy-habits-1',
  'dialogue-shopping-1', 'dialogue-paying-for-things-1', 'returns-and-exchanges-2',
  'returns-and-exchanges-4', 'dialogue-post-office-1', 'internet-and-devices-2',
  'dialogue-internet-and-devices-2',
  'travel-options-6', 'dialogue-coach-trip-1', 'dialogue-hotel-1', 'dialogue-airport-help-1',
  'dialogue-travel-1',
  'dialogue-story-1', 'dialogue-memories-1', 'dialogue-describing-change-1',
  'dialogue-describing-people-1', 'dialogue-personal-milestones-1',
  'renting-an-apartment-2', 'renting-an-apartment-4', 'dialogue-maintenance-1',
  'dialogue-delivery-problem-1', 'banking-and-bills-3', 'neighborhood-life-4',
  'dialogue-community-garden-1', 'news-reports-4', 'dialogue-cultural-traditions-1',
  'dialogue-reflection-1', 'dialogue-learning-strategies-1',
  'opinions-2', 'dialogue-compare-1', 'weighing-pros-and-cons-5', 'dialogue-instructions-1',
  'dialogue-problems-1',
  'dialogue-work-1', 'messages-6', 'dialogue-short-update-1', 'dialogue-apologising-1',
  'dialogue-formal-requests-1',
  'meeting-summary-3', 'dialogue-feedback-1', 'decisions-3', 'decisions-4',
  'interviews-and-experience-2', 'technical-troubleshooting-2',
  'evaluating-evidence-4', 'trends-and-data-2', 'negotiating-priorities-2', 'assessing-risk-2',
  'policy-and-community-debate-2',
  'register-switching-5', 'diplomatic-disagreement-4', 'idiomatic-expressions-3',
  'synthesizing-viewpoints-4', 'making-a-case-4'
]);

// Natural alternatives for meaning-based word banks, keyed by phrase ID and
// target language. Each alternative uses the reference tiles and preserves the
// meaning, including the scope of negation and the relationships between clauses.
// Where the speaker's gender changes the wording (speaker-forms.mjs), each
// version uses the tiles for its own form.
// Only orders that sound natural on their own are listed; any other order is marked
// wrong. That leaves out echo questions ("This cup is what color?"), orders that need
// emphasis or a contrast to sound right ("Meat, I do not eat."), orders that turn
// "the" into "a" (Russian "Под столом сумка."), and Turkish and Uzbek orders that
// continue after the verb, apart from a courtesy word or a tag such as "I think".
// English may still start with where a room or an entrance is, as in a description
// of a building ("Next to the living room is the kitchen."), but not with where an
// object is ("Under the table is the bag.").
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
    ru: ['Я бы хотел чай.', 'Я бы хотела чай.'],
    de: ['Einen Tee hätte ich gern.', 'Gern hätte ich einen Tee.'],
    uz: ['Iltimos, çoy bersangiz.']
  },
  'cafe-5': { de: ['Bitte die Rechnung.'] },
  'numbers-6': {
    uz: ['Uni yozib qöying, iltimos.', 'Uni, iltimos, yozib qöying.'],
    ru: ['Пожалуйста, запишите его.'],
    en: ['Write it down, please.'],
    ar: ['من فضلك، اكتبه.'],
    tr: ['Not edin, lütfen.'],
    de: ['Bitte schreiben Sie sie auf.', 'Schreiben Sie sie auf, bitte.']
  },
  'plans-1': {
    ar: ['هل لديك غدًا وقت؟', 'غدًا، هل لديك وقت؟'],
    ru: ['Завтра у вас есть время?'],
    en: ['Tomorrow, do you have time?']
  },
  'plans-3': {
    ru: ['У меня есть время после работы.', 'У меня после работы есть время.'],
    de: ['Ich habe nach der Arbeit Zeit.', 'Ich habe Zeit nach der Arbeit.'],
    en: ['After work I’m free.'],
    ar: ['بعد العمل لديّ وقت.']
  },
  'family-4': {
    ar: [
      'في عطلة نهاية الأسبوع نتناول الطعام معًا.',
      'نتناول الطعام في عطلة نهاية الأسبوع معًا.',
      'نتناول معًا الطعام في عطلة نهاية الأسبوع.'
    ],
    ru: ['Мы едим вместе по выходным.'],
    en: ['On weekends we eat together.'],
    de: ['Wir essen am Wochenende zusammen.']
  },
  'family-6': {
    uz: ['Tez-tez ota-onamni körib turaman.'],
    en: ['I visit my parents often.'],
    ru: ['Я навещаю родителей часто.'],
    de: ['Ich besuche oft meine Eltern.'],
    tr: ['Sık sık anne babamı ziyaret ederim.']
  },
  'routine-1': {
    de: ['Meistens stehe ich um sieben auf.', 'Um sieben stehe ich meistens auf.'],
    ru: ['Обычно я встаю в семь.'],
    ar: ['أنهض عادةً في الساعة السابعة.']
  },
  'routine-2': {
    ru: ['Я дома завтракаю.'],
    ar: ['أتناول في البيت الفطور.'],
    de: ['Zu Hause frühstücke ich.']
  },
  'routine-3': {
    ru: ['Я пешком хожу на работу.'],
    de: ['Zu Fuß gehe ich zur Arbeit.'],
    ar: ['أذهب مشيًا على الأقدام إلى العمل.']
  },
  'routine-4': {
    ru: ['В полдень начинается мой обеденный перерыв.', 'Мой обеденный перерыв в полдень начинается.'],
    uz: ['Soat ön ikkida tuşlik tanaffusim boşlanadi.'],
    ar: ['استراحة الغداء تبدأ عند الظهر.'],
    tr: ['Saat on ikide öğle aram başlıyor.'],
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
    ru: ['Ещё я возьму две буханки хлеба.', 'Я ещё возьму две буханки хлеба.'],
    ar: ['سآخذ أيضًا رغيفين من الخبز.'],
    de: ['Zwei Laibe Brot nehme ich auch.', 'Auch zwei Laibe Brot nehme ich.'],
    en: ['Also, I’ll take two loaves of bread.', 'I’ll take two loaves of bread also.']
  },
  'shopping-1': {
    ru: ['Есть у вас размер поменьше?', 'Размер поменьше у вас есть?', 'У вас размер поменьше есть?']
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
    uz: ['Dökon yetib kelganimda yopilib bölgan edi.']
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
    ar: ['هل عليّ في مدينة أخرى تبديل القطار؟']
  },
  'work-3': {
    ru: [
      'Не могли бы вы объяснить эту часть ещё раз?',
      'Вы не могли бы объяснить эту часть ещё раз?',
      'Вы не могли бы ещё раз объяснить эту часть?',
      'Не могли бы вы эту часть объяснить ещё раз?',
      'Вы не могли бы эту часть объяснить ещё раз?'
    ],
    uz: ['Yana bir bor şu qismini tuşuntirib bera olasizmi?'],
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
    uz: ['Yana bir bor vaqtni tasdiqlab qöyaylik.'],
    tr: ['Bir kez daha saati teyit edelim.'],
    ru: ['Давайте подтвердим время ещё раз.']
  },
  'numbers-5': {
    uz: ['Yana bir bor raqamni ayta olasizmi?'],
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
    uz: ['Ikkita qoşiq bizga olib kela olasizmi?']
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
    ru: ['Во вторник в три у меня встреча.']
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
      'У меня номер забронирован на две ночи.'
    ],
    de: ['Für zwei Nächte habe ich reserviert.']
  },
  'hotel-6': {
    en: [
      'If one is available, could I have a quieter room?',
      'Could I, if one is available, have a quieter room?'
    ],
    de: ['Falls eines frei ist, könnte ich ein ruhigeres Zimmer bekommen?'],
    tr: ['Daha sessiz bir oda varsa alabilir miyim?'],
    ar: ['هل يمكنني، إن توفّرت، الحصول على غرفة أهدأ؟']
  },
  'compare-2': {
    de: [
      'Um den Stau zu vermeiden, würde ich lieber früher losfahren.',
      'Lieber würde ich früher losfahren, um den Stau zu vermeiden.'
    ],
    ru: ['Чтобы избежать пробок, я предпочёл бы выехать пораньше.', 'Чтобы избежать пробок, я предпочла бы выехать пораньше.']
  },
  'compare-4': {
    en: ['If you had more time, which option would you choose?'],
    ru: ['Если бы у вас было больше времени, какой вариант вы бы выбрали?'],
    ar: ['لو كان لديك وقت أطول، أيّ خيار كنت ستختار؟'],
    de: ['Wenn Sie mehr Zeit hätten, welche Möglichkeit würden Sie wählen?']
  },
  'instructions-1': {
    en: ['Use the entrance on the other side if the door is locked.'],
    de: [
      'Benutzen Sie den Eingang auf der anderen Seite, wenn die Tür abgeschlossen ist.',
      'Benutzen Sie, wenn die Tür abgeschlossen ist, den Eingang auf der anderen Seite.'
    ],
    ru: ['Воспользуйтесь входом с другой стороны, если дверь заперта.']
  },
  'decisions-4': {
    ar: [
      'إذا اتّفقنا على المسؤول عن كلّ خطوة، يمكنني دعم ذلك.',
      'يمكنني، إذا اتّفقنا على المسؤول عن كلّ خطوة، دعم ذلك.'
    ],
    en: ['If we agree on who is responsible for each step, I could support that.'],
    de: ['Wenn wir klären, wer für jeden Schritt verantwortlich ist, könnte ich das unterstützen.'],
    ru: ['Если мы договоримся, кто отвечает за каждый шаг, я готов поддержать это.', 'Если мы договоримся, кто отвечает за каждый шаг, я готова поддержать это.']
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
    ru: ['Моя старшая сестра на гитаре играет.'],
    ar: ['تعزف أختي الكبرى على الغيتار.']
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
    uz: ['Menga soat beşdan keyin qayta qönğiroq qila olasizmi?'],
    tr: ['Beni saat beşten sonra geri arayabilir misiniz?'],
    ar: ['بعد الساعة الخامسة، هل يمكنك معاودة الاتصال بي؟', 'هل يمكنك بعد الساعة الخامسة معاودة الاتصال بي؟']
  },
  'phone-call-5': {
    uz: ['Sizni endi yaxşi eşityapman.'],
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
    tr: ['Sizi şimdi net duyabiliyorum.'],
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
    tr: ['Almanya’ya bu paketi göndermek istiyorum.']
  },
  'post-office-3': {
    ar: ['هل يصل الطرد في غضون أسبوع عادةً؟', 'هل يصل عادةً الطرد في غضون أسبوع؟'],
    ru: ['Обычно посылка доходит в течение недели?'],
    tr: ['Bir hafta içinde genellikle ulaşır mı?'],
    de: ['Kommt das Paket innerhalb einer Woche normalerweise an?']
  },
  'describing-change-1': {
    ar: [
      'لم أكن أعرف أحدًا عندما انتقلت إلى هنا في البداية.',
      'عندما انتقلت في البداية إلى هنا، لم أكن أعرف أحدًا.'
    ],
    en: ['I didn’t know anyone when I first moved here.'],
    ru: ['Я никого не знал, когда я только переехал сюда.', 'Я никого не знала, когда я только переехала сюда.'],
    uz: ['Endi bu yerga köçib kelganimda heç kimni tanimasdim.'],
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
    ru: ['Я могу прислать копию чека, если нужны дополнительные сведения.']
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
    en: ['When you introduced the second example, I found it hard to follow.']
  },
  'feedback-4': {
    en: ['If we added a concrete example, this section would be easier to follow.'],
    de: ['Wenn wir ein konkretes Beispiel hinzufügen würden, wäre dieser Abschnitt leichter zu verstehen.'],
    ru: ['Если бы мы добавили конкретный пример, этот раздел было бы легче понять.'],
    tr: ['Bu bölümü anlamak, somut bir örnek eklesek daha kolay olurdu.']
  },
  'colors-4': {
    tr: ['Lütfen beyaz çantayı alabilir miyim?', 'Beyaz çantayı, lütfen, alabilir miyim?'],
    ar: ['من فضلك، الحقيبة البيضاء.'],
    uz: ['Iltimos, oq sumkani bering.'],
    ru: ['Пожалуйста, белую сумку.'],
    de: ['Bitte die weiße Tasche.']
  },
  'outdoors-4': {
    en: ['Shall we sit for a while in the shade?'],
    ar: ['هل نجلس في الظلّ قليلًا؟'],
    tr: ['Gölgede biraz oturalım mı?'],
    ru: ['Посидим в тени немного?']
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
    en: ['Please put everything in a paper bag.']
  },
  'library-visit-3': {
    ru: [
      'Можно взять на две недели эту книгу?',
      'Можно эту книгу взять на две недели?',
      'Эту книгу можно взять на две недели?',
      'На две недели можно взять эту книгу?',
      'Можно на две недели взять эту книгу?'
    ],
    tr: ['İki haftalığına bu kitabı ödünç alabilir miyim?'],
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
    ru: ['Пожалуйста, помогите мне.'],
    tr: ['Bana yardım edin, lütfen.', 'Bana lütfen yardım edin.'],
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
      'Idişlarni men har kuni yuvaman.'
    ],
    tr: ['Bulaşıkları her gün yıkarım.'],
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
    de: ['Ich fühle mich heute gut.'],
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
    uz: ['Keçki ovqatga yakşanba kuni keling.'],
    ar: ['تعالَ يوم الأحد لتناول العشاء.', 'يوم الأحد تعالَ لتناول العشاء.'],
    ru: ['В воскресенье приходите на ужин.'],
    tr: ['Akşam yemeğine pazar günü gelin.'],
    de: ['Kommen Sie zum Abendessen am Sonntag.']
  },
  'hosting-meal-3': {
    ru: ['Поставьте ещё две тарелки на стол.', 'На стол поставьте ещё две тарелки.'],
    uz: ['Yana ikkita likopça stolga qöying.'],
    tr: ['İki tabak daha masaya koyun.'],
    de: ['Stellen Sie auf den Tisch noch zwei Teller.']
  },
  'changing-plans-1': {
    en: ['Because the bus is delayed, I will be late.'],
    de: ['Weil der Bus Verspätung hat, komme ich später.'],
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
    ar: ['بسبب تأخّر الرحلة الأولى فاتتني رحلة الربط.'],
    uz: ['Keyingi reysga birinçi reys keçikkani sababli ulgurmadim.']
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
    de: ['Kann ich eine andere Verbindung mit dieser Fahrkarte nehmen?']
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
    en: ['We talk often, although we live far apart now.'],
    tr: ['Birbirimizden şimdi uzakta yaşasak da sık sık konuşuruz.']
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
    en: ['I struggle to express myself freely, although I understand the text.'],
    ru: ['Мне трудно свободно выражать мысли, хотя я понимаю текст.']
  },
  'learning-strategies-4': {
    en: ['It will be easier to stick to the plan if I set aside ten minutes a day.'],
    de: ['Ich kann den Plan leichter einhalten, wenn ich täglich zehn Minuten einplane.'],
    ru: ['Будет легче придерживаться плана, если выделять десять минут в день.'],
    tr: ['Plana uymam her gün on dakika ayırırsam daha kolay olur.'],
    uz: ['Ön daqiqa har kuni ajratsam, rejaga rioya qilişim osonroq böladi.']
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
    uz: ['Iltimos, şu yerda töxtang.', 'Şu yerda, iltimos, töxtang.'],
    en: ['Please stop here.'],
    ru: [
      'Пожалуйста, остановитесь здесь.',
      'Здесь остановитесь, пожалуйста.',
      'Остановитесь, пожалуйста, здесь.',
      'Здесь, пожалуйста, остановитесь.',
      'Пожалуйста, здесь остановитесь.'
    ],
    ar: ['من فضلك، توقّف هنا.', 'هنا توقّف، من فضلك.', 'توقّف، من فضلك، هنا.'],
    tr: ['Lütfen burada durun.', 'Burada lütfen durun.'],
    de: ['Bitte halten Sie hier an.', 'Halten Sie hier bitte an.', 'Halten Sie hier an, bitte.']
  },
  'plans-5': {
    uz: ['Sizga keyinroq qönğiroq qilaman.'],
    en: ['Later, I’ll call you.'],
    ru: [
      'Я вам позвоню позже.',
      'Я вам позже позвоню.',
      'Позже я вам позвоню.',
      'Я позже вам позвоню.',
      'Позже я позвоню вам.'
    ],
    ar: ['لاحقًا سأتّصل بك.'],
    tr: ['Daha sonra sizi arayacağım.'],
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
    de: ['Das ist meiner Meinung nach eine gute Idee.']
  },
  'reflection-1': {
    uz: ['Bir yildan beri bu tilni örganyapman.'],
    ru: [
      'Я уже год учу этот язык.',
      'Этот язык я учу уже год.',
      'Уже год я учу этот язык.',
      'Я уже год этот язык учу.',
      'Я этот язык учу уже год.',
      'Этот язык я уже год учу.'
    ],
    ar: ['منذ سنة أتعلّم هذه اللغة.', 'أتعلّم منذ سنة هذه اللغة.'],
    tr: ['Bu dili bir yıldır öğreniyorum.'],
    de: ['Seit einem Jahr lerne ich diese Sprache.', 'Ich lerne seit einem Jahr diese Sprache.', 'Diese Sprache lerne ich seit einem Jahr.']
  },
  'work-1': {
    uz: ['Qaçongaça bu vazifani tugatiş kerak?'],
    ru: ['К какому сроку эту задачу нужно выполнить?']
  },
  'numbers-2': {
    de: ['Zehn Leute sind hier.'],
    en: ['Here, there are ten people.']
  },
  'apartment-1': {
    de: ['In einer kleinen Wohnung wohne ich.']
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
    tr: ['Bütün belgelerin yanınızda olduğundan başlamadan önce emin olun.']
  },
  'decisions-3': {
    uz: ['Kiçikroq variantdan boşlab, uni ikki haftadan keyin körib çiqsak-çi?'],
    ru: ['Что, если начнём с более скромного варианта и через две недели вернёмся к нему?'],
    de: ['Wie wäre es, wenn wir kleiner anfangen und in zwei Wochen das Ergebnis besprechen?']
  },
  'classroom-phrases-6': {
    ru: ['Что это слово означает?', 'Это слово что означает?'],
    ar: ['هذه الكلمة ماذا تعني؟']
  },
  'phone-call-2': {
    uz: ['Hozir u iş joyida emas.'],
    ru: ['Сейчас её нет на рабочем месте.'],
    en: ['Right now she’s away from her desk.'],
    ar: ['الآن ليست عند مكتبها.'],
    de: ['Gerade ist sie nicht an ihrem Platz.']
  },
  'delivery-problem-1': {
    uz: ['Jönatma keça yetkazilgani kuzatiş sahifasida yozilgan.'],
    tr: ['Paketin dün teslim edildiği takip sayfasında yazıyor.'],
    ar: ['صفحة التتبّع تشير إلى أنّ الطرد سُلّم أمس.'],
    de: ['Das Paket wurde laut Sendungsverfolgung gestern zugestellt.']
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
    uz: ['Jamoa bu taklifni muhokama qildi, lekin bir qarorga hali kelmadi.'],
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
    de: ['Den Vorschlag hat das Team besprochen, aber noch keine Entscheidung getroffen.']
  },
  'home-chores-6': {
    de: ['Wir sind fertig; wir können uns jetzt ausruhen.'],
    en: ['We have finished; we can rest now.', 'We have finished. We can now rest.']
  },
  'dietary-needs-1': {
    ru: ['На орехи у меня аллергия.', 'У меня на орехи аллергия.']
  },
  'changing-plans-2': {
    ru: ['Через двадцать минут я приеду.', 'Я через двадцать минут приеду.'],
    en: ['In twenty minutes, I will arrive.'],
    ar: ['بعد عشرين دقيقة سأصل.'],
    de: ['In zwanzig Minuten bin ich da.', 'Ich bin da in zwanzig Minuten.']
  },
  'memories-2': {
    uz: [
      'Bu köçada ilgari maşinalar kamroq edi.',
      'Maşinalar ilgari bu köçada kamroq edi.',
      'Bu köçada maşinalar ilgari kamroq edi.'
    ],
    tr: ['Bu sokakta eskiden daha az araba vardı.'],
    en: ['On this street, there used to be fewer cars.'],
    ru: [
      'На этой улице раньше было меньше машин.',
      'Раньше было меньше машин на этой улице.',
      'Машин на этой улице раньше было меньше.',
      'Раньше машин на этой улице было меньше.'
    ],
    ar: [
      'في الماضي كانت السيّارات أقلّ في هذا الشارع.',
      'في هذا الشارع كانت السيّارات أقلّ في الماضي.',
      'كانت في الماضي السيّارات أقلّ في هذا الشارع.',
      'في هذا الشارع في الماضي كانت السيّارات أقلّ.'
    ],
    de: ['In dieser Straße gab es früher weniger Autos.', 'Früher gab es weniger Autos in dieser Straße.']
  },
  'news-reports-2': {
    uz: ['Xabarga köra, kelasi oy quriliş tugaydi.', 'Quriliş, xabarga köra, kelasi oy tugaydi.'],
    tr: [
      'Habere göre gelecek ay inşaat bitecek.',
      'İnşaat habere göre gelecek ay bitecek.',
      'Gelecek ay, habere göre, inşaat bitecek.'
    ],
    en: [
      'Construction will finish next month, according to the report.',
      'Next month, according to the report, construction will finish.',
      'According to the report, next month construction will finish.'
    ],
    ru: [
      'Согласно сообщению, в следующем месяце завершится строительство.',
      'Согласно сообщению, в следующем месяце строительство завершится.',
      'Строительство, согласно сообщению, завершится в следующем месяце.'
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
      'Пишу, поскольку мой заказ в согласованный срок не прибыл.'
    ],
    en: ['Because my order did not arrive on the agreed date, I am writing.'],
    ar: ['لأنّ طلبي لم يصل في الموعد المتّفق عليه، أكتب إليكم.']
  },
  'where-things-are-1': {
    de: ['Auf dem Heft liegt der Stift.']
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
    tr: ['Lütfen, bana bir de kaşık verin.'],
    de: ['Geben Sie mir auch einen Löffel, bitte.'],
    ru: [
      'Пожалуйста, дайте мне ещё и ложку.',
      'Дайте мне ещё и ложку, пожалуйста.',
      'Дайте, пожалуйста, мне ещё и ложку.'
    ]
  },
  'paying-for-things-2': {
    de: ['Gibt es einen Geldautomaten in der Nähe?'],
    ru: ['Есть поблизости банкомат?', 'Банкомат есть поблизости?']
  },
  'describing-people-2': {
    ru: ['Он человек очень спокойный.']
  },
  'apologising-6': {
    ar: ['سأخبرك مسبقًا من الآن فصاعدًا.'],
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
    en: ['By the window there are two chairs.'],
    ar: ['بجانب النافذة هناك كرسيّان.'],
    de: ['Zwei Stühle stehen am Fenster.']
  },
  'instructions-3': {
    en: ['Send it to this address once you’ve filled out the form.'],
    de: [
      'Schicken Sie es an diese Adresse, wenn Sie das Formular ausgefüllt haben.',
      'Schicken Sie es, wenn Sie das Formular ausgefüllt haben, an diese Adresse.'
    ],
    uz: ['Blankni töldirgaç, şu manzilga uni yuboring.'],
    ru: ['Отправьте его по этому адресу, заполнив бланк.'],
    ar: ['أرسلها إلى هذا العنوان بعد ملء الاستمارة.', 'أرسلها بعد ملء الاستمارة إلى هذا العنوان.'],
    tr: ['Bu adrese formu doldurduktan sonra gönderin.']
  },
  'free-time-2': {
    en: ['On Sundays I go for a walk.'],
    ru: ['Я хожу гулять по воскресеньям.'],
    ar: ['أيّام الأحد أخرج للتنزّه.'],
    tr: ['Yürüyüşe pazar günleri çıkarım.'],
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
    tr: ['Size bir değişiklik olursa haber vereceğim.']
  },
  'memories-6': { en: ['I would like to see my old friends next time I visit.'] },
  'learning-strategies-5': { en: ['I will check my progress and adjust my method after a week.'] },
  'evaluating-evidence-6': { en: ['In light of the available evidence, we need to phrase our conclusion cautiously.'] },
  'short-update-6': {
    en: ['At the next meeting, I would like five minutes.'],
    ar: ['في الاجتماع المقبل أطلب خمس دقائق.'],
    de: [
      'In der nächsten Besprechung hätte ich gern fünf Minuten.',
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
    uz: ['Fikringizga bu masalada qöşilaman.'],
    en: ['On this, I agree with you.'],
    ru: [
      'Я с вами согласен в этом.',
      'Я в этом с вами согласен.',
      'В этом я согласен с вами.',
      'Я с вами согласна в этом.',
      'Я в этом с вами согласна.',
      'В этом я согласна с вами.'
    ],
    ar: ['في هذا الأمر أوافقك الرأي.'],
    tr: ['Size bu konuda katılıyorum.'],
    de: ['Ich stimme Ihnen da zu.']
  },
  'travel-5': { ru: ['На встречу я немного опоздаю.'] },
  'numbers-4': { ru: ['У вас какой номер телефона?'] },
  'decisions-5': { ru: ['Чтобы у всех была одна и та же информация, давайте запишем наше решение.'] },
  'free-time-4': {
    ru: ['В свободное время чем вы занимаетесь?'],
    ar: ['في وقت فراغك ماذا تفعل؟'],
    en: ['In your free time, what do you do?']
  },
  'post-office-4': {
    ru: [
      'Не могли бы вы мне дать номер отслеживания?',
      'Вы не могли бы дать мне номер отслеживания?',
      'Вы не могли бы мне дать номер отслеживания?',
      'Номер отслеживания вы не могли бы мне дать?'
    ]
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
    ar: ['هل هذه الحافلة تتوقّف في الطريق؟', 'هل تتوقّف في الطريق هذه الحافلة؟'],
    tr: ['Yol üzerinde bu otobüs duruyor mu?'],
    uz: ['Yölda bu avtobus töxtaydimi?']
  },
  'community-garden-5': { ru: ['Мы собрали в этом году больше помидоров, чем раньше.'] },
  'belongings-6': {
    de: ['Mir gehört dieses Heft nicht.']
  },
  'home-chores-2': {
    ru: [
      'Я убираю свою комнату сегодня.',
      'Я сегодня убираю свою комнату.',
      'Свою комнату я убираю сегодня.',
      'Сегодня я свою комнату убираю.'
    ],
    uz: ['Xonamni bugun yiğiştiraman.'],
    en: ['Today I am tidying my room.'],
    ar: ['اليوم أرتّب غرفتي.', 'أرتّب اليوم غرفتي.'],
    tr: ['Odamı bugün topluyorum.'],
    de: ['Ich räume heute mein Zimmer auf.', 'Mein Zimmer räume ich heute auf.']
  },
  'wellbeing-6': {
    ru: ['Я бы хотел немного отдохнуть.', 'Я бы хотела немного отдохнуть.']
  },
  'dietary-needs-2': {
    ru: ['Мясо я не ем.', 'Я мясо не ем.']
  },
  'city-services-2': {
    uz: ['Soat neçada bu yer yopiladi?'],
    ar: ['هذا المكان في أيّ ساعة يغلق؟']
  },
  'airport-help-2': {
    ru: ['На багажной ленте не появился мой чемодан.'],
    de: ['Auf dem Gepäckband ist mein Koffer nicht angekommen.']
  },
  'travel-options-4': {
    de: ['Man muss bei der günstigeren Verbindung einmal umsteigen.'],
    ar: ['الخيار الأرخص يتطلّب تغيير وسيلة النقل مرّة واحدة.']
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
    en: ['I would like a refund if the product is unavailable.'],
    de: ['Ich bitte um eine Rückerstattung, falls das Produkt nicht verfügbar ist.']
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
    en: ['Rather than on their own, I review new words in sentences.'],
    ar: [
      'في جمل أراجع الكلمات الجديدة بدلًا من مراجعتها منفردة.',
      'أراجع في جمل الكلمات الجديدة بدلًا من مراجعتها منفردة.'
    ],
    de: [
      'Neue Wörter wiederhole ich in Sätzen statt einzeln.',
      'In Sätzen wiederhole ich neue Wörter statt einzeln.',
      'In Sätzen statt einzeln wiederhole ich neue Wörter.'
    ]
  },
  'where-things-are-4': {
    ar: ['تقف القطّة أمام الباب.']
  },
  'telling-time-5': {
    ru: ['Мне немного времени нужно.']
  },
  'takeaway-1': {
    ru: ['Я это возьму с собой.'],
    uz: ['Özim bilan buni olib ketaman.']
  },
  'paying-for-things-4': {
    ru: ['В цену включён налог?'],
    de: ['Ist im Preis die Steuer enthalten?']
  },
  'apologising-4': { ru: ['Я сегодня же исправлю это.'] },
  'short-update-2': {
    uz: ['Ikki narsa ötgan haftadan beri özgardi.'],
    en: ['Since last week, two things have changed.'],
    ru: ['Две вещи изменились с прошлой недели.'],
    ar: ['منذ الأسبوع الماضي تغيّر أمران.'],
    tr: ['İki şey geçen haftadan beri değişti.'],
    de: ['Zwei Dinge haben sich seit letzter Woche geändert.']
  },
  'plans-2': { ar: ['في الساعة السادسة لنلتقِ.'] },
  'family-2': {
    ar: ['تذهب أختي الصغرى إلى المدرسة.'],
    ru: ['Моя младшая сестра в школу ходит.']
  },
  'problems-5': { ar: ['إذا لزم الأمر، يمكنني الانتظار.'] },
  'compare-5': {
    ar: ['إذا استقللنا سيارة أجرة واحدة، يمكننا توفير المال.'],
    en: ['By sharing a taxi, we can save money.'],
    ru: [
      'Сэкономим деньги, если поедем на одном такси.',
      'Если на одном такси поедем, сэкономим деньги.',
      'Сэкономим деньги, если на одном такси поедем.',
      'Если поедем на одном такси, деньги сэкономим.'
    ],
    de: ['Wenn wir uns ein Taxi teilen, können wir Geld sparen.']
  },
  'changing-plans-5': {
    en: ['Let us meet at ten then.'],
    ru: ['Тогда в десять встретимся.'],
    ar: ['لنلتقِ إذًا في الساعة العاشرة.'],
    de: [
      'Wir treffen uns dann um zehn.',
      'Treffen wir uns dann um zehn.'
    ]
  },
  'directions-5': {
    uz: ['Markazga qaysi avtobus boradi?'],
    tr: ['Şehir merkezine hangi otobüs gider?'],
    ru: ['В центр какой автобус идёт?', 'Какой автобус в центр идёт?']
  },
  'formal-requests-6': { tr: ['Şimdiden bu konuyu çözmekteki yardımınız için teşekkür ederim.'] },
  'evaluating-evidence-2': { tr: ['Genel bir sonuca tek bir örneğe dayanarak varmamalıyız.'] },
  'takeaway-2': {
    ar: ['من فضلك، ضعه في علبة منفصلة.', 'ضعه، من فضلك، في علبة منفصلة.'],
    tr: ['Ayrı bir kaba koyun, lütfen.'],
    de: ['Tun Sie es bitte in eine eigene Schachtel.', 'Tun Sie es in eine eigene Schachtel, bitte.'],
    uz: ['Alohida idişga soling, iltimos.'],
    en: ['Put it in a separate box, please.'],
    ru: ['Пожалуйста, положите в отдельную коробку.', 'Положите в отдельную коробку, пожалуйста.']
  },
  'describing-people-1': {
    ru: ['Моя младшая сестра меня выше.']
  },
  'apologising-1': {
    ru: ['За задержку прошу прощения.'],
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
    de: ['Auf dem Tisch liegt das Buch.']
  },
  'inside-a-building-5': {
    de: ['Am Ende des Flurs ist die Tür.'],
    en: ['At the end of the corridor is the door.']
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
    en: ['If anything changes, let me know.'],
    ru: ['Если что-нибудь изменится, сообщите мне.', 'Сообщите мне, если изменится что-нибудь.']
  },
  'appointment-2': {
    de: ['Etwas ist mir dazwischengekommen. Ich kann nicht kommen.'],
    ru: ['Возникло срочное дело, и прийти я не смогу.']
  },
  'apartment-2': {
    de: ['Neben dem Wohnzimmer ist die Küche.'],
    en: ['Next to the living room is the kitchen.']
  },
  'phone-call-1': { de: ['Könnte ich mit Mira sprechen, bitte?'] },
  'feedback-6': { de: ['Bevor wir sie abschicken, schauen wir uns die überarbeitete Fassung gemeinsam an.'] },
  'meeting-summary-6': {
    de: ['Setzen Sie ihn auf die Tagesordnung der nächsten Besprechung, falls ein Punkt noch offen ist.'],
    uz: ['Agar biror masala oçiq qolgan bölsa, keyingi yiğiliş kun tartibiga uni qöşing.']
  },
  'where-things-are-2': {
    de: ['Unter dem Tisch ist die Tasche.']
  },
  'telling-time-4': {
    de: ['Eine halbe Stunde haben wir gewartet.']
  },
  'introductions-6': {
    ru: ['Я новый язык учу.']
  },
  'story-1': {
    uz: ['Avtobusga keça yetolmadim.'],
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
      'Вчера я на автобус опоздала.'
    ],
    ar: ['فاتتني الحافلة أمس.', 'فاتتني أمس الحافلة.'],
    tr: ['Otobüsü dün kaçırdım.'],
    de: [
      'Ich habe gestern den Bus verpasst.',
      'Den Bus habe ich gestern verpasst.',
      'Ich habe den Bus gestern verpasst.'
    ]
  },
  'opinions-5': {
    ru: ['Смысл в этом есть, но у меня есть вопрос.', 'В этом смысл есть, но у меня есть вопрос.']
  },
  'problems-1': {
    uz: ['Xatolik bölgan, menimça.', 'Xatolik, menimça, bölgan.'],
    ru: ['Произошла ошибка, кажется.'],
    tr: ['Bir hata olmuş sanırım.', 'Bir hata, sanırım, olmuş.'],
    de: ['Da ist ein Fehler passiert, glaube ich.', 'Da ist, glaube ich, ein Fehler passiert.'],
    en: ['There’s been a mistake, I think.']
  },
  'problems-3': {
    ru: [
      'Вы не могли бы проверить мою бронь?',
      'Не могли бы вы мою бронь проверить?',
      'Вы не могли бы мою бронь проверить?'
    ]
  },
  'travel-1': {
    ru: ['Отменили мой поезд.'],
    ar: ['قطاري أُلغي.']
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
    ru: ['Вы какое блюдо посоветуете?']
  },
  'meal-4': {
    uz: ['Guruç ham şu taom bilan olsam böladimi?'],
    ar: ['هل يمكنني مع هذا الطبق طلب الأرزّ؟']
  },
  'hotel-3': {
    tr: ['En geç saat kaçta odadan çıkmam gerekiyor?']
  },
  'decisions-1': {
    de: ['Wir sind uns beim Ziel einig, aber wir sehen unterschiedliche Wege dorthin.'],
    ru: [
      'С целью мы согласны, но по-разному видим, как её достичь.',
      'Мы согласны с целью, но видим по-разному, как её достичь.',
      'С целью мы согласны, но видим по-разному, как её достичь.'
    ],
    ar: [
      'على الهدف نتّفق، لكنّنا نختلف حول طريقة الوصول إليه.',
      'نتّفق على الهدف، لكنّنا حول طريقة الوصول إليه نختلف.',
      'على الهدف نتّفق، لكنّنا حول طريقة الوصول إليه نختلف.'
    ]
  },
  'free-time-1': {
    de: ['Musik höre ich gern.', 'Gern höre ich Musik.', 'Ich höre Musik gern.'],
    ru: ['Я люблю музыку слушать.', 'Слушать музыку я люблю.']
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
    ru: ['Главная мысль ясно выражена.'],
    en: ['The main point clearly comes through.']
  },
  'feedback-3': {
    uz: ['Boşiga mavzuga oid dastlabki ma’lumotlarni köçirsak böladimi?']
  },
  'outdoors-1': {
    uz: ['Havo bugun iliq.'],
    en: ['Today it’s warm.'],
    ru: ['Тепло сегодня.'],
    ar: ['اليوم الجوّ دافئ.', 'الجوّ اليوم دافئ.'],
    tr: ['Hava bugün ılık.'],
    de: ['Es ist heute warm.']
  },
  'bakery-1': {
    uz: ['Bugun bu non yopilganmi?'],
    ru: [
      'Сегодня испекли этот хлеб?',
      'Этот хлеб сегодня испекли?',
      'Сегодня этот хлеб испекли?',
      'Испекли этот хлеб сегодня?'
    ],
    tr: ['Bugün mü bu ekmek pişti?'],
    ar: ['هل خُبز اليوم هذا الرغيف؟', 'هل هذا الرغيف خُبز اليوم؟', 'هل اليوم خُبز هذا الرغيف؟']
  },
  'library-visit-1': {
    uz: ['Qayerdan luğatlarni topsam böladi?'],
    ru: ['Словари где можно найти?', 'Где словари можно найти?', 'Где можно словари найти?'],
    tr: ['Nerede sözlükleri bulabilirim?']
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
    uz: ['Qöşnilar bilan bahorda uruğ ekdik.'],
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
    tr: ['Komşularımızla ilkbaharda tohum ektik.'],
    de: [
      'Wir haben im Frühling mit unseren Nachbarn Samen gesät.',
      'Mit unseren Nachbarn haben wir im Frühling Samen gesät.',
      'Wir haben mit unseren Nachbarn im Frühling Samen gesät.'
    ]
  },
  'maintenance-1': {
    uz: ['Jömrak yopiq bölsa ham, suv undan tomçilayapti.'],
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
    tr: ['Kapalıyken bile musluk damlatıyor.']
  },
  'maintenance-3': {
    ru: [
      'Я могу прислать фото, чтобы вы определили, какая деталь нужна?',
      'Могу я фото прислать, чтобы вы определили, какая деталь нужна?',
      'Могу я прислать фото, чтобы вы определили, какая нужна деталь?'
    ]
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
  'hosting-meal-5': { tr: ['Teşekkür ederim, her şey çok lezzetli.'] },
  'city-services-5': {
    en: ['At the back of the building is the entrance.'],
    de: ['Auf der Rückseite des Gebäudes ist der Eingang.']
  },
  'airport-help-1': {
    uz: ['Qaysi eşikdan reysimizga çiqamiz?'],
    tr: ['Hangi kapıdan uçuşumuz kalkıyor?'],
    en: ['From which gate does our flight leave?'],
    ar: ['رحلتنا من أيّ بوّابة تغادر؟', 'من أيّ بوّابة رحلتنا تغادر؟']
  },
  'news-reports-1': {
    ar: ['الصحيفة المحلّيّة ذكرت أنّ جسرًا جديدًا سيفتتح.']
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
    ]
  },
  'evaluating-evidence-4': {
    uz: ['Muqobil izohlarni ham qaror qilişdan oldin körib çiqaylik.'],
    en: ['Before deciding, let us consider alternative explanations.'],
    ru: [
      'Рассмотрим и другие объяснения, прежде чем решать.',
      'Рассмотрим, прежде чем решать, и другие объяснения.'
    ],
    ar: ['قبل اتّخاذ القرار، لننظر في التفسيرات البديلة.', 'لننظر قبل اتّخاذ القرار في التفسيرات البديلة.'],
    tr: ['Alternatif açıklamaları da karar vermeden önce değerlendirelim.'],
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
    ]
  },
  'negotiating-priorities-3': {
    uz: ['Bu vazifani qöşimça vaqt berilişi şarti bilan olaman.'],
    ru: [
      'При условии, что мне дадут больше времени, я могу взять эту задачу.',
      'Я могу эту задачу взять при условии, что мне дадут больше времени.',
      'Я могу взять эту задачу при условии, что мне больше времени дадут.'
    ]
  },
  'telling-time-1': {
    uz: ['Soat hozir uç.'],
    ar: ['الآن الساعة الثالثة.', 'الساعة الثالثة الآن.'],
    tr: ['Şu an saat üç.']
  },
  'paying-for-things-1': {
    ru: ['Карты вы принимаете?']
  },
  'paying-for-things-3': {
    ru: [
      'Вы не могли бы разменять эту купюру?',
      'Не могли бы вы эту купюру разменять?',
      'Вы не могли бы эту купюру разменять?'
    ]
  },
  'describing-people-4': {
    uz: ['U boşqalarga har doim yordam beradi.', 'Har doim u boşqalarga yordam beradi.'],
    tr: ['O başkalarına her zaman yardım eder.', 'Her zaman o başkalarına yardım eder.']
  },
  'apologising-3': {
    ru: ['Я не хотел, чтобы вышло так.', 'Я не хотела, чтобы вышло так.']
  },
  'short-update-1': {
    uz: ['Biz, qisqasi, rejadan orqada emasmiz.'],
    ru: [
      'Мы, коротко говоря, идём по плану.',
      'Мы идём по плану, коротко говоря.',
      'Коротко говоря, мы по плану идём.'
    ],
    de: ['Kurz gesagt liegen wir im Zeitplan.']
  },
  'short-update-3': {
    ar: ['الجزء الأوّل انتهى والثاني قيد العمل.']
  },
  'introductions-2': {
    ru: ['Вас как зовут?']
  },
  'colors-3': {
    de: ['Mir gehört das rote Buch.']
  },
  'apartment-5': {
    en: ['Upstairs is the bathroom.'],
    de: ['Oben ist das Badezimmer.']
  },
  'wellbeing-5': {
    ru: ['Голова у меня болит.', 'У меня голова болит.', 'Болит у меня голова.']
  },
  'cooking-4': {
    de: ['Geben Sie dazu etwas Salz.', 'Dazu geben Sie etwas Salz.']
  },
  'hosting-meal-2': {
    ru: ['Сколько гостей придёт?'],
    uz: ['Mehmon neçta keladi?']
  },
  'takeaway-6': {
    uz: ['Şu yerda hisobni tölayman.'],
    ru: ['Я здесь заплачу.'],
    de: ['Hier zahle ich.']
  },
  'appointment-4': {
    en: ['On Wednesday morning, are you free?'],
    ru: [
      'В среду утром вы свободны?',
      'Вы в среду утром свободны?',
      'Утром в среду вы свободны?',
      'Вы свободны утром в среду?'
    ],
    ar: ['صباح الأربعاء، هل لديك وقت؟', 'هل لديك صباح الأربعاء وقت؟', 'هل صباح الأربعاء لديك وقت؟'],
    de: ['Haben Sie Zeit am Mittwochmorgen?']
  },
  'inside-a-building-3': {
    ru: ['Есть здесь лифт?', 'Здесь лифт есть?', 'Лифт здесь есть?', 'Есть лифт здесь?'],
    ar: ['هل يوجد هنا مصعد؟', 'هل هنا يوجد مصعد؟'],
    de: ['Gibt es einen Aufzug hier?']
  },
  'shopping-2': {
    ru: ['Мне чек нужен.']
  },
  'hotel-2': {
    uz: ['Narxga nonuşta kiradimi?'],
    ru: ['В стоимость входит завтрак?', 'Завтрак в стоимость входит?', 'Входит завтрак в стоимость?'],
    tr: ['Fiyata kahvaltı dâhil mi?'],
    de: ['Ist im Preis das Frühstück enthalten?']
  },
  'travel-options-3': {
    ru: [
      'Нужно доплачивать за багаж?',
      'Доплачивать за багаж нужно?',
      'Нужно за багаж доплачивать?',
      'За багаж доплачивать нужно?'
    ],
    ar: ['هل توجد للأمتعة رسوم إضافيّة؟']
  },
  'paying-for-things-5': {
    uz: [
      'Iltimos, menga çekni bering.',
      'Çekni menga bering, iltimos.',
      'Iltimos, çekni menga bering.',
      'Menga, iltimos, çekni bering.'
    ],
    en: ['Please give me the receipt.'],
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
    uz: ['Hozir mahalla avvalgidan tinçroq.'],
    ru: ['В районе сейчас тише, чем раньше.'],
    ar: ['الحيّ أصبح أهدأ ممّا كان عليه.'],
    tr: ['Eskisine göre mahalle daha sakin.']
  },
  'short-update-5': {
    ru: ['Нас ничто не задерживает.', 'Ничто не задерживает нас.'],
    de: ['Uns hält nichts auf.'],
    ar: ['لا يعيقنا شيء.']
  },
  'free-time-5': { uz: ['Birga ba’zan film tomoşa qilamiz.'] },
  'evaluating-evidence-3': {
    ru: ['То, что эти явления вместе наблюдаются, не доказывает, что одно вызвало другое.']
  },
  'dietary-needs-3': { ar: ['هل يمكنك بشكل منفصل تقديم الصلصة؟'] },
  'library-visit-5': {
    ar: ['هل يمكنني عبر الإنترنت تمديد مدّة الاستعارة؟']
  },
  'cooking-3': {
    tr: ['İnce dilimler halinde ekmeği kesin.']
  },
  'bakery-5': { tr: ['Peynir hangi hamur işinin içinde var?'] },
  'work-5': {
    de: ['Können wir auf nächste Woche das Treffen verschieben?']
  },
  // Stage 4 (Levels 1–10)
  'yes-no-questions-1': {
    de: ['Sind Sie für den Unterricht bereit?']
  },
  'yes-no-questions-5': {
    uz: ['Hozir dars boşlanadimi?'],
    ru: [
      'Сейчас начинается занятие?',
      'Занятие сейчас начинается?'
    ],
    ar: ['هل يبدأ الآن الدرس؟'],
    tr: ['Şimdi ders başlıyor mu?'],
    de: ['Fängt jetzt der Unterricht an?']
  },
  'countries-and-languages-3': {
    en: ['At home, which language do you speak?'],
    ru: [
      'На каком языке вы дома говорите?',
      'Дома на каком языке вы говорите?'
    ],
    ar: ['في البيت، بأيّ لغة تتكلّم؟']
  },
  'countries-and-languages-4': {
    en: ['I speak Uzbek at home.'],
    ru: [
      'Я дома говорю по-узбекски.',
      'Я говорю дома по-узбекски.',
      'Я говорю по-узбекски дома.'
    ],
    ar: [
      'في البيت أتكلّم الأوزبكية.',
      'أتكلّم في البيت الأوزبكية.'
    ],
    de: ['Ich spreche zu Hause Usbekisch.']
  },
  'everyday-actions-1': {
    ru: ['Книгу откройте на второй странице.'],
    de: ['Schlagen Sie auf Seite zwei Ihr Buch auf.']
  },
  'everyday-actions-3': {
    uz: ['Daftarga ismingizni yozing.'],
    en: ['In the notebook, write your name.'],
    ru: [
      'Напишите в тетради своё имя.',
      'В тетради напишите своё имя.'
    ],
    ar: [
      'اكتب في الدفتر اسمك.',
      'في الدفتر، اكتب اسمك.'
    ],
    tr: ['Deftere adınızı yazın.']
  },
  'everyday-actions-4': {
    uz: ['Ovoz çiqarib bu qatorni öqing.']
  },
  'everyday-actions-5': {
    tr: ['Kitabın yanına kurşun kalemi koyun.']
  },
  'counting-and-prices-1': {
    ru: ['Эта тетрадь двадцать пять евро стоит?']
  },
  'counting-and-prices-6': {
    de: [
      'Zusammen macht das hundertzwanzig Euro.',
      'Das macht hundertzwanzig Euro zusammen.'
    ]
  },
  'days-and-dates-3': {
    en: ['On what day is the class?']
  },
  'days-and-dates-4': {
    uz: ['Çorşanba kuni dars böladi.'],
    ru: ['В среду будет занятие.'],
    de: ['Am Mittwoch findet der Unterricht statt.']
  },
  'days-and-dates-5': {
    uz: ['Men juma kuni böşman.'],
    en: ['On Friday I’m free.'],
    ru: [
      'У меня в пятницу есть время.',
      'У меня есть время в пятницу.'
    ],
    ar: [
      'يوم الجمعة عندي وقت.',
      'عندي يوم الجمعة وقت.'
    ],
    de: [
      'Ich habe am Freitag Zeit.',
      'Ich habe Zeit am Freitag.'
    ]
  },
  'days-and-dates-6': {
    tr: ['Kasımdan sonra aralık gelir.']
  },
  'seasons-and-weather-1': {
    en: ['In spring the days get longer.'],
    ru: [
      'Дни становятся длиннее весной.',
      'Дни весной становятся длиннее.'
    ],
    de: ['Die Tage werden im Frühling länger.']
  },
  'seasons-and-weather-2': {
    uz: [
      'Bu yerda yozda havo issiq böladi.',
      'Bu yerda havo yozda issiq böladi.'
    ],
    en: ['In summer it’s hot here.'],
    ru: [
      'Здесь летом жарко.',
      'Здесь жарко летом.'
    ],
    ar: [
      'في الصيف الجوّ حارّ هنا.',
      'في الصيف الجوّ هنا حارّ.',
      'هنا الجوّ حارّ في الصيف.',
      'الجوّ هنا حارّ في الصيف.'
    ],
    tr: ['Burası yazın sıcak olur.'],
    de: [
      'Hier ist es im Sommer heiß.',
      'Es ist hier im Sommer heiß.',
      'Es ist im Sommer hier heiß.'
    ]
  },
  'seasons-and-weather-3': {
    uz: ['Kuzda yomğir tez-tez yoğadi.'],
    en: ['In autumn it often rains.'],
    ru: ['Осенью дождь идёт часто.'],
    ar: [
      'في الخريف تمطر كثيرًا.',
      'تمطر في الخريف كثيرًا.'
    ],
    tr: [
      'Sonbaharda yağmur sık sık yağar.',
      'Yağmur sonbaharda sık sık yağar.'
    ],
    de: [
      'Es regnet im Herbst oft.',
      'Es regnet oft im Herbst.'
    ]
  },
  'talking-with-friends-1': {
    ru: [
      'Карим, что ты сейчас делаешь?',
      'Что ты делаешь сейчас, Карим?',
      'Карим, что ты делаешь сейчас?'
    ],
    tr: ['Kerim, şu an ne yapıyorsun?']
  },
  'talking-with-friends-2': {
    uz: ['Uyda hozir kitob öqiyapman.'],
    en: [
      'Right now I’m reading a book at home.',
      'I’m reading a book right now at home.'
    ],
    ru: [
      'Сейчас я читаю книгу дома.',
      'Сейчас я дома читаю книгу.',
      'Я сейчас читаю книгу дома.'
    ],
    ar: [
      'الآن أقرأ كتابًا في البيت.',
      'أقرأ الآن كتابًا في البيت.',
      'أقرأ كتابًا الآن في البيت.'
    ],
    tr: ['Evde şu an kitap okuyorum.'],
    de: [
      'Gerade lese ich zu Hause ein Buch.',
      'Zu Hause lese ich gerade ein Buch.',
      'Ich lese zu Hause gerade ein Buch.'
    ]
  },
  'talking-with-friends-3': {
    ar: [
      'يا لينا، هل أنتِ متفرّغة اليوم؟',
      'هل أنتِ اليوم متفرّغة يا لينا؟',
      'يا لينا، هل أنتِ اليوم متفرّغة؟'
    ]
  },
  'talking-with-friends-4': {
    uz: ['Vaqtim bugun yöq.'],
    en: ['Today I don’t have time.'],
    ru: [
      'У меня сегодня нет времени.',
      'У меня нет времени сегодня.',
      'У меня нет сегодня времени.'
    ],
    ar: [
      'اليوم ليس لديّ وقت.',
      'ليس لديّ اليوم وقت.'
    ],
    tr: ['Vaktim bugün yok.'],
    de: [
      'Ich habe heute keine Zeit.',
      'Ich habe keine Zeit heute.'
    ]
  },
  'talking-with-friends-5': {
    uz: ['Men bilan ertaga sayr qilasanmi?'],
    en: [
      'Tomorrow, do you want to go for a walk with me?',
      'Do you want to go for a walk tomorrow with me?'
    ]
  },
  'helping-at-home-3': {
    uz: ['Piyolalarni sen quritib qöy.'],
    ru: ['А ты чашки вытри.'],
    ar: ['جفّف أنت الأكواب.'],
    tr: ['Sen bardakları da kurula.']
  },
  'helping-at-home-5': {
    uz: ['Oşxonaga stullarni olib kel.'],
    ru: [
      'Принеси на кухню стулья.',
      'Стулья принеси на кухню.',
      'На кухню принеси стулья.'
    ],
    tr: ['Mutfağa sandalyeleri getir.']
  },
  'helping-at-home-6': {
    ru: [
      'Я сегодня не буду мыть пол.',
      'Я не буду сегодня мыть пол.',
      'Я не буду мыть пол сегодня.'
    ]
  },
  'meals-of-the-day-3': {
    uz: ['Köpinça keçki ovqatda şörva içaman.'],
    en: ['For dinner I often have soup.'],
    ru: [
      'Я часто ем суп на ужин.',
      'Я на ужин часто ем суп.',
      'Я часто на ужин ем суп.'
    ],
    ar: [
      'في العشاء أتناول الحساء كثيرًا.',
      'أتناول الحساء في العشاء كثيرًا.'
    ],
    tr: ['Sık sık akşam yemeğinde çorba içerim.'],
    de: [
      'Ich esse zum Abendessen oft Suppe.',
      'Ich esse oft Suppe zum Abendessen.',
      'Oft esse ich zum Abendessen Suppe.',
      'Oft esse ich Suppe zum Abendessen.'
    ]
  },
  'meals-of-the-day-5': {
    en: ['Because we have some at home, I’m not buying bread.'],
    ru: [
      'Я не покупаю хлеб, потому что он есть дома.',
      'Я хлеб не покупаю, потому что дома он есть.',
      'Я хлеб не покупаю, потому что он есть дома.'
    ],
    ar: ['لا أشتري الخبز لأنّ لدينا في البيت خبزًا.'],
    de: ['Ich kaufe kein Brot, weil wir noch welches zu Hause haben.']
  },
  'fruits-and-vegetables-1': {
    uz: ['Iltimos, menga yarim kilo nok bering.'],
    ar: [
      'من فضلك، أعطني نصف كيلو من الإجّاص.',
      'أعطني، من فضلك، نصف كيلو من الإجّاص.'
    ]
  },
  'fruits-and-vegetables-4': {
    de: ['Zwei Gurken brauche ich.']
  },
  'fruits-and-vegetables-6': {
    en: ['Put the fruit in a separate bag, please.'],
    ru: [
      'Пожалуйста, положите фрукты в отдельный пакет.',
      'Положите, пожалуйста, фрукты в отдельный пакет.',
      'Положите фрукты, пожалуйста, в отдельный пакет.',
      'Фрукты положите в отдельный пакет, пожалуйста.'
    ],
    tr: [
      'Meyveleri ayrı bir poşete koyun, lütfen.',
      'Meyveleri lütfen ayrı bir poşete koyun.'
    ],
    de: [
      'Bitte packen Sie das Obst in eine separate Tüte.',
      'Packen Sie bitte das Obst in eine separate Tüte.',
      'Packen Sie das Obst in eine separate Tüte, bitte.'
    ]
  },
  'restaurant-problems-3': {
    en: ['Could you warm the dish up?'],
    ru: ['Не могли бы вы блюдо разогреть?']
  },
  'restaurant-problems-4': {
    en: ['I’ll warm it up now, of course.']
  },
  'restaurant-problems-5': {
    ru: ['Я салат без лука просил.', 'Я салат без лука просила.'],
    de: [
      'Den Salat hatte ich ohne Zwiebeln bestellt.',
      'Ohne Zwiebeln hatte ich den Salat bestellt.'
    ]
  },
  'city-transport-1': {
    uz: ['Markazga bu tramvay boradimi?'],
    ru: [
      'В центр идёт этот трамвай?',
      'Этот трамвай в центр идёт?',
      'В центр этот трамвай идёт?'
    ],
    tr: ['Merkeze bu tramvay gider mi?']
  },
  'city-transport-5': {
    uz: ['Keyingi bekatda men tuşaman.'],
    en: ['At the next stop, I’m getting off.'],
    ru: [
      'На следующей остановке я выхожу.',
      'Я на следующей остановке выхожу.'
    ],
    ar: ['في المحطّة التالية سأنزل.'],
    de: ['An der nächsten Haltestelle steige ich aus.']
  },
  'city-transport-6': {
    en: ['Show me the stop on the map, please.'],
    de: [
      'Bitte zeigen Sie mir die Haltestelle auf dem Stadtplan.',
      'Zeigen Sie mir die Haltestelle bitte auf dem Stadtplan.',
      'Zeigen Sie mir die Haltestelle auf dem Stadtplan, bitte.',
      'Zeigen Sie mir bitte auf dem Stadtplan die Haltestelle.',
      'Bitte zeigen Sie mir auf dem Stadtplan die Haltestelle.',
      'Zeigen Sie mir auf dem Stadtplan die Haltestelle, bitte.'
    ]
  },
  'invitations-and-replies-3': {
    ru: [
      'Хотели бы вы в субботу прийти к нам в гости?',
      'Вы хотели бы прийти к нам в гости в субботу?',
      'Вы хотели бы в субботу прийти к нам в гости?',
      'В субботу вы хотели бы прийти к нам в гости?'
    ]
  },
  'invitations-and-replies-4': {
    en: ['Thank you for inviting me, but on Saturday I work.'],
    ru: ['Спасибо за приглашение, но я работаю в субботу.'],
    ar: ['شكرًا على الدعوة، لكنّني يوم السبت أعمل.'],
    de: ['Danke für die Einladung, aber am Samstag arbeite ich.']
  },
  'invitations-and-replies-6': {
    uz: [
      'Keyinroq men sizga xabar yozaman.',
      'Men sizga keyinroq xabar yozaman.'
    ],
    en: ['Later I’ll send you a message.'],
    ru: [
      'Позже я напишу вам.',
      'Я вам напишу позже.',
      'Я вам позже напишу.',
      'Я позже вам напишу.',
      'Позже я вам напишу.'
    ],
    ar: [
      'لاحقًا سأرسل إليك رسالة.',
      'سأرسل رسالة إليك لاحقًا.',
      'سأرسل إليك لاحقًا رسالة.',
      'لاحقًا سأرسل رسالة إليك.'
    ],
    tr: ['Daha sonra size mesaj yazacağım.'],
    de: ['Später schreibe ich Ihnen eine Nachricht.']
  },
  'symptoms-and-pain-1': {
    ru: [
      'Со вчерашнего дня у меня болит горло.',
      'У меня болит горло со вчерашнего дня.',
      'Горло у меня болит со вчерашнего дня.',
      'У меня горло болит со вчерашнего дня.'
    ],
    de: [
      'Mir tut seit gestern der Hals weh.',
      'Mir tut der Hals seit gestern weh.',
      'Der Hals tut mir seit gestern weh.'
    ]
  },
  'symptoms-and-pain-2': {
    en: ['For two days I’ve been coughing.'],
    ru: [
      'Уже два дня я кашляю.',
      'Я уже два дня кашляю.'
    ],
    ar: ['منذ يومين أسعل.'],
    de: ['Seit zwei Tagen huste ich.']
  },
  'symptoms-and-pain-3': {
    uz: ['Tez çarçayapman va isitmam bor.'],
    en: [
      'I have a fever and quickly get tired.',
      'I get tired quickly and have a fever.'
    ],
    tr: ['Çabuk yoruluyorum ve ateşim var.']
  },
  'symptoms-and-pain-6': {
    ar: [
      'الآن أجد صعوبة في التنفّس.',
      'أجد الآن صعوبة في التنفّس.',
      'أجد صعوبة الآن في التنفّس.'
    ]
  },
  'doctor-visit-2': {
    uz: ['Özimni uç kundan beri yomon his qilyapman.'],
    ru: [
      'Я уже три дня плохо себя чувствую.',
      'Уже три дня я плохо себя чувствую.',
      'Я уже три дня себя плохо чувствую.',
      'Я себя плохо чувствую уже три дня.'
    ],
    ar: ['منذ ثلاثة أيّام أشعر بالتوعّك.'],
    tr: ['Kendimi üç gündür iyi hissetmiyorum.'],
    de: ['Seit drei Tagen fühle ich mich unwohl.']
  },
  'doctor-visit-3': {
    ar: [
      'من فضلك، أخبر الطبيب بالأدوية التي تتناولها.',
      'أخبر الطبيب، من فضلك، بالأدوية التي تتناولها.'
    ],
    tr: [
      'Lütfen doktora hangi ilaçları kullandığınızı söyleyin.',
      'Hangi ilaçları kullandığınızı lütfen doktora söyleyin.',
      'Hangi ilaçları kullandığınızı doktora söyleyin, lütfen.',
      'Doktora hangi ilaçları kullandığınızı söyleyin, lütfen.',
      'Doktora lütfen hangi ilaçları kullandığınızı söyleyin.'
    ],
    de: [
      'Bitte sagen Sie dem Arzt, welche Medikamente Sie einnehmen.',
      'Sagen Sie bitte dem Arzt, welche Medikamente Sie einnehmen.'
    ]
  },
  'doctor-visit-4': {
    en: ['When you get your test results, make an appointment.'],
    ru: ['Когда получите результат, запишитесь на приём.'],
    ar: ['عندما تحصل على النتيجة، احجز موعدًا.'],
    de: ['Wenn das Ergebnis da ist, vereinbaren Sie einen Termin.']
  },
  'doctor-visit-5': {
    uz: ['Yana qaçon kelişim kerak?'],
    ru: ['Когда мне снова прийти?'],
    tr: ['Tekrar ne zaman gelmeliyim?']
  },
  'at-the-pharmacy-1': {
    ru: ['У меня рецепт от врача есть.']
  },
  'at-the-pharmacy-5': {
    uz: [
      'Buni yana bir marta tuşuntirib bering, iltimos.',
      'Iltimos, yana bir marta buni tuşuntirib bering.'
    ],
    en: ['Explain it one more time, please.'],
    ru: [
      'Объясните это, пожалуйста, ещё раз.',
      'Объясните это ещё раз, пожалуйста.',
      'Объясните, пожалуйста, это ещё раз.'
    ],
    ar: [
      'من فضلك، اشرح ذلك مرّة أخرى.',
      'اشرح، من فضلك، ذلك مرّة أخرى.',
      'اشرح ذلك، من فضلك، مرّة أخرى.'
    ],
    tr: [
      'Bunu bir kez daha açıklayın, lütfen.',
      'Bunu lütfen bir kez daha açıklayın.',
      'Lütfen bir kez daha bunu açıklayın.'
    ],
    de: [
      'Bitte erklären Sie mir das noch einmal.',
      'Erklären Sie mir das noch einmal, bitte.'
    ]
  },
  'emergencies-and-help-1': {
    uz: ['Bu yerda yordam şoşilinç kerak.'],
    ru: ['Здесь срочная помощь нужна.'],
    ar: [
      'هنا نحتاج إلى مساعدة عاجلة.',
      'نحتاج هنا إلى مساعدة عاجلة.'
    ],
    de: ['Hier brauchen wir dringend Hilfe.']
  },
  'emergencies-and-help-2': {
    uz: ['Iltimos, tez yordam çaqiring.'],
    en: ['Call an ambulance, please.'],
    ru: [
      'Пожалуйста, вызовите скорую помощь.',
      'Вызовите, пожалуйста, скорую помощь.',
      'Скорую помощь вызовите, пожалуйста.'
    ],
    ar: [
      'من فضلك، اتّصل بالإسعاف.',
      'اتّصل، من فضلك، بالإسعاف.'
    ],
    tr: ['Ambulans çağırın, lütfen.'],
    de: [
      'Bitte rufen Sie einen Krankenwagen.',
      'Rufen Sie einen Krankenwagen, bitte.'
    ]
  },
  'healthy-habits-1': {
    ar: [
      'عادةً أذهب إلى النوم في الوقت المحدّد.',
      'أذهب عادةً إلى النوم في الوقت المحدّد.',
      'أذهب إلى النوم في الوقت المحدّد عادةً.'
    ]
  },
  'healthy-habits-2': {
    en: ['With meals, I drink water.'],
    ru: [
      'Я пью воду во время еды.',
      'Я во время еды пью воду.'
    ],
    ar: ['مع الوجبات أشرب الماء.'],
    de: [
      'Ich trinke Wasser zu den Mahlzeiten.',
      'Ich trinke zu den Mahlzeiten Wasser.'
    ]
  },
  'healthy-habits-3': {
    uz: ['Tuşlikdan keyin piyoda ön daqiqa yuraman.'],
    en: [
      'After lunch I walk for ten minutes.',
      'I walk after lunch for ten minutes.'
    ],
    ru: [
      'Я хожу пешком десять минут после обеда.',
      'Я после обеда хожу пешком десять минут.',
      'После обеда я десять минут хожу пешком.',
      'Я десять минут хожу пешком после обеда.'
    ],
    ar: [
      'بعد الغداء أمشي عشر دقائق.',
      'أمشي بعد الغداء عشر دقائق.'
    ],
    de: ['Ich gehe nach dem Mittagessen zehn Minuten zu Fuß.']
  },
  'healthy-habits-4': {
    en: ['I take a break if I sit for a long time.']
  },
  // Stage 5 (Levels 11–20)
  'returns-and-exchanges-1': {
    ru: ['Эту рубашку можно обменять на размер поменьше?']
  },
  'returns-and-exchanges-2': {
    uz: ['Albatta, iltimos, avval çekni körsating.'],
    en: ['Sure, show me the receipt first, please.'],
    ru: [
      'Конечно, пожалуйста, покажите сначала чек.',
      'Конечно, покажите, пожалуйста, сначала чек.',
      'Конечно, сначала покажите чек, пожалуйста.',
      'Конечно, покажите чек сначала, пожалуйста.'
    ],
    ar: [
      'بالطبع، من فضلك أرني الإيصال أوّلًا.',
      'بالطبع، أرني أوّلًا الإيصال من فضلك.'
    ],
    tr: [
      'Elbette, lütfen önce fişi gösterin.',
      'Elbette, önce lütfen fişi gösterin.'
    ],
    de: [
      'Gern, zeigen Sie mir zuerst bitte den Kassenbon.',
      'Gern, zeigen Sie mir zuerst den Kassenbon, bitte.'
    ]
  },
  'returns-and-exchanges-3': {
    en: ['Can I get my money back if this device doesn’t work properly?'],
    ru: ['Можно вернуть деньги, если это устройство не работает как следует?'],
    de: ['Wenn dieses Gerät nicht richtig funktioniert, bekomme ich mein Geld zurück?']
  },
  'returns-and-exchanges-4': {
    uz: [
      'Tovarni ön tört kun içida öz qutisida qaytarişingiz mumkin.',
      'Ön tört kun içida tovarni öz qutisida qaytarişingiz mumkin.'
    ],
    en: [
      'You may return the item in its original box within fourteen days.',
      'Within fourteen days, you may return the item in its original box.'
    ],
    ru: [
      'Вы можете вернуть товар в течение четырнадцати дней в родной коробке.',
      'В течение четырнадцати дней вы можете вернуть товар в родной коробке.',
      'Вы можете в течение четырнадцати дней вернуть товар в родной коробке.'
    ],
    ar: [
      'يمكنك إرجاع السلعة خلال أربعة عشر يومًا في علبتها الأصلية.',
      'خلال أربعة عشر يومًا يمكنك إرجاع السلعة في علبتها الأصلية.'
    ],
    tr: [
      'Ürünü on dört gün içinde kendi kutusunda iade edebilirsiniz.',
      'On dört gün içinde ürünü kendi kutusunda iade edebilirsiniz.'
    ],
    de: [
      'Sie können den Artikel in der Originalverpackung innerhalb von vierzehn Tagen zurückgeben.',
      'Innerhalb von vierzehn Tagen können Sie den Artikel in der Originalverpackung zurückgeben.',
      'In der Originalverpackung können Sie den Artikel innerhalb von vierzehn Tagen zurückgeben.'
    ]
  },
  'internet-and-devices-1': {
    ru: ['Какой пароль от вай-фая здесь?'],
    de: ['Wie lautet das WLAN-Passwort hier?']
  },
  'internet-and-devices-2': {
    uz: ['Routerning orqasida parol yozilgan.'],
    ru: ['На обратной стороне роутера написан пароль.'],
    tr: ['Yönlendiricinin arka yüzünde şifre yazılı.'],
    de: ['Auf der Rückseite des Routers steht das Passwort.']
  },
  'internet-and-devices-4': {
    uz: ['Veb-saytni oçişim uçun elektron poçtamga manzilni yubora olasizmi?'],
    ru: [
      'Можете на электронную почту прислать веб-адрес, чтобы я открыл сайт?',
      'Можете на электронную почту прислать веб-адрес, чтобы я открыла сайт?',
      'Чтобы я открыл сайт, можете прислать веб-адрес на электронную почту?',
      'Чтобы я открыла сайт, можете прислать веб-адрес на электронную почту?'
    ],
    tr: ['Web adresini siteyi açabilmem için e-postama gönderebilir misiniz?'],
    de: ['Können Sie mir per E-Mail die Webadresse schicken, damit ich die Website öffnen kann?']
  },
  'personal-milestones-1': {
    uz: ['Universitetda öqib yurganimda, yarim kun kitob dökonida işlardim.'],
    en: [
      'I used to work part-time in a bookstore while I was studying at university.',
      'While I was studying at university, I used to work in a bookstore part-time.',
      'I used to work in a bookstore part-time while I was studying at university.'
    ],
    ru: [
      'Я подрабатывал в книжном магазине, пока я учился в университете.',
      'Я подрабатывала в книжном магазине, пока я училась в университете.'
    ],
    ar: [
      'اعتدت العمل بدوام جزئيّ في مكتبة بينما كنت أدرس في الجامعة.',
      'بينما كنت أدرس في الجامعة، اعتدت العمل في مكتبة بدوام جزئيّ.',
      'اعتدت العمل في مكتبة بدوام جزئيّ بينما كنت أدرس في الجامعة.'
    ],
    de: ['Ich arbeitete nebenbei in einer Buchhandlung, während ich an der Universität studierte.']
  },
  'personal-milestones-2': {
    uz: [
      'Öqişni bitirganimdan keyin yangi şaharga birinçi işim uçun köçdim.',
      'Birinçi işim uçun öqişni bitirganimdan keyin yangi şaharga köçdim.'
    ],
    en: [
      'I moved to a new city for my first job after I graduated.',
      'For my first job, I moved to a new city after I graduated.'
    ],
    ru: [
      'Я переехал в новый город ради первой работы после окончания учёбы.',
      'Я переехала в новый город ради первой работы после окончания учёбы.',
      'После окончания учёбы я ради первой работы переехал в новый город.',
      'После окончания учёбы я ради первой работы переехала в новый город.',
      'Ради первой работы я переехал в новый город после окончания учёбы.',
      'Ради первой работы я переехала в новый город после окончания учёбы.'
    ],
    ar: [
      'انتقلت إلى مدينة جديدة من أجل أوّل عمل لي بعد تخرّجي.',
      'بعد تخرّجي، انتقلت من أجل أوّل عمل لي إلى مدينة جديدة.'
    ],
    tr: [
      'İlk işim için mezun olduktan sonra yeni bir şehre taşındım.',
      'Mezun olduktan sonra yeni bir şehre ilk işim için taşındım.'
    ],
    de: [
      'Für meine erste Stelle zog ich nach meinem Abschluss in eine neue Stadt.',
      'Ich zog nach meinem Abschluss für meine erste Stelle in eine neue Stadt.'
    ]
  },
  'personal-milestones-3': {
    uz: ['Marosim biz zalga yetib borganimizda allaqaçon boşlangan edi.'],
    en: ['The ceremony had already begun by the time we arrived at the hall.'],
    ru: ['Церемония уже началась к тому времени, как мы добрались до зала.'],
    ar: ['كانت المراسم قد بدأت بالفعل عندما وصلنا إلى القاعة.'],
    tr: ['Tören salona vardığımızda çoktan başlamıştı.'],
    de: ['Die Feier hatte bereits begonnen, als wir den Saal erreichten.']
  },
  'personal-milestones-4': {
    ru: ['В моей жизни переезд за границу стал важным поворотным моментом.'],
    tr: ['Hayatımda yurt dışına taşınmak büyük bir dönüm noktası oldu.'],
    de: ['In meinem Leben war der Umzug ins Ausland ein großer Wendepunkt.']
  },
  'personal-milestones-6': {
    ru: ['Оглядываясь назад, я горжусь тем, сколь многому за тот год удалось научиться.'],
    de: ['Ich bin im Rückblick stolz darauf, wie viel ich in jenem Jahr gelernt habe.']
  },
  'renting-an-apartment-1': {
    uz: [
      'Isitiş va suv har oylik ijara haqiga kiritilganmi?',
      'Har oylik ijara haqiga suv va isitiş kiritilganmi?'
    ],
    en: ['Are heating and water included in the monthly rent?'],
    ru: [
      'В ежемесячную арендную плату включены вода и отопление?',
      'Отопление и вода включены в ежемесячную арендную плату?',
      'В ежемесячную арендную плату включены отопление и вода?'
    ],
    tr: [
      'Isıtma ve su aylık kiraya dâhil mi?',
      'Aylık kiraya su ve ısıtma dâhil mi?'
    ],
    de: [
      'Sind in der monatlichen Miete Wasser und Heizung enthalten?',
      'Sind Heizung und Wasser in der monatlichen Miete enthalten?',
      'Sind in der monatlichen Miete Heizung und Wasser enthalten?'
    ]
  },
  'renting-an-apartment-5': {
    en: ['Does the rent stay the same if the lease is extended for another year?'],
    ru: ['Плата остаётся прежней, если договор аренды продлевается ещё на год?'],
    de: ['Wenn der Mietvertrag um ein weiteres Jahr verlängert wird, bleibt die Miete gleich?']
  },
  'renting-an-apartment-6': {
    uz: ['Iltimos, şartlarni körib çiqişim uçun ijara şartnomasining nusxasini yuboring.'],
    en: ['Send a copy of the rental contract so I can review the terms, please.'],
    ru: [
      'Пришлите, пожалуйста, копию договора аренды, чтобы можно было изучить условия.',
      'Пришлите копию договора аренды, пожалуйста, чтобы можно было изучить условия.'
    ],
    ar: [
      'من فضلك أرسل نسخة من عقد الإيجار كي أراجع الشروط.',
      'أرسل من فضلك نسخة من عقد الإيجار كي أراجع الشروط.'
    ],
    tr: ['Lütfen koşulları inceleyebilmem için kira sözleşmesinin bir kopyasını gönderin.'],
    de: ['Schicken Sie mir bitte eine Kopie des Mietvertrags, damit ich die Bedingungen prüfen kann.']
  },
  'banking-and-bills-2': {
    ru: [
      'Вы не могли бы сказать, когда был оплачен счёт за коммунальные услуги?',
      'Не могли бы вы сказать, когда счёт за коммунальные услуги был оплачен?',
      'Вы не могли бы сказать, когда счёт за коммунальные услуги был оплачен?'
    ]
  },
  'banking-and-bills-3': {
    uz: ['Keça ötkazma amalga oşirildi, şuning uçun qoldiq allaqaçon yangilangan.'],
    en: ['Yesterday, the transfer was processed, so the account total has already been updated.'],
    ru: ['Вчера перевод был проведён, поэтому остаток уже обновился.'],
    ar: ['أمس تمّ التحويل، ولذلك جرى تحديث الرصيد بالفعل.'],
    tr: ['Dün havale işlendi, bu yüzden bakiye çoktan güncellendi.'],
    de: ['Gestern wurde die Überweisung verbucht, sodass der Kontostand bereits aktualisiert ist.']
  },
  'banking-and-bills-4': {
    en: ['Could you waive the late fee if the payment is delayed?'],
    ru: ['Можно ли отменить пеню за просрочку, если платёж задержится?'],
    de: ['Falls sich die Zahlung verzögert, könnten Sie die Mahngebühr erlassen?']
  },
  'banking-and-bills-5': {
    uz: ['Hisob raqamini ötkazmani tasdiqlaşdan oldin yana bir bor tekşiring.'],
    en: [
      'Before confirming the transfer, please double-check the account number.',
      'Double-check the account number before confirming the transfer, please.'
    ],
    ru: [
      'Пожалуйста, проверьте ещё раз номер счёта перед подтверждением перевода.',
      'Проверьте, пожалуйста, ещё раз номер счёта перед подтверждением перевода.',
      'Перед подтверждением перевода проверьте, пожалуйста, номер счёта ещё раз.',
      'Пожалуйста, перед подтверждением перевода ещё раз проверьте номер счёта.'
    ],
    ar: [
      'من فضلك، تحقّق من رقم الحساب مرّة أخرى قبل تأكيد التحويل.',
      'تحقّق من فضلك من رقم الحساب مرّة أخرى قبل تأكيد التحويل.',
      'قبل تأكيد التحويل، تحقّق من رقم الحساب مرّة أخرى، من فضلك.',
      'من فضلك، قبل تأكيد التحويل تحقّق من رقم الحساب مرّة أخرى.'
    ],
    tr: [
      'Lütfen havaleyi onaylamadan önce hesap numarasını bir kez daha kontrol edin.',
      'Havaleyi onaylamadan önce lütfen hesap numarasını bir kez daha kontrol edin.',
      'Hesap numarasını havaleyi onaylamadan önce bir kez daha kontrol edin lütfen.',
      'Lütfen hesap numarasını havaleyi onaylamadan önce bir kez daha kontrol edin.'
    ],
    de: [
      'Prüfen Sie bitte die Kontonummer noch einmal, bevor Sie die Überweisung bestätigen.',
      'Prüfen Sie die Kontonummer bitte noch einmal, bevor Sie die Überweisung bestätigen.',
      'Bevor Sie die Überweisung bestätigen, prüfen Sie bitte die Kontonummer noch einmal.',
      'Bevor Sie die Überweisung bestätigen, prüfen Sie die Kontonummer bitte noch einmal.'
    ]
  },
  'banking-and-bills-6': {
    uz: ['Har oyda ijara uçun avtomatik tölov örnatsam böladimi?'],
    ru: [
      'Можно на каждый месяц настроить автоматический платёж за аренду?',
      'Можно настроить на каждый месяц автоматический платёж за аренду?'
    ],
    tr: ['Her ay kira için otomatik ödeme talimatı verebilir miyim?'],
    de: ['Kann ich jeden Monat für die Miete eine automatische Zahlung einrichten?']
  },
  'neighborhood-life-2': {
    uz: [
      'Bugun ertalab börondan keyin hovli tozalandi.',
      'Hovli börondan keyin bugun ertalab tozalandi.',
      'Hovli bugun ertalab börondan keyin tozalandi.'
    ],
    en: [
      'After the storm, the courtyard was cleaned this morning.',
      'This morning after the storm, the courtyard was cleaned.',
      'After the storm this morning, the courtyard was cleaned.'
    ],
    ru: [
      'После бури сегодня утром двор убрали.',
      'Двор убрали сегодня утром после бури.',
      'Двор убрали после бури сегодня утром.',
      'Сегодня утром двор убрали после бури.'
    ],
    ar: [
      'بعد العاصفة نُظّف الفناء هذا الصباح.',
      'نُظّف الفناء بعد العاصفة هذا الصباح.',
      'هذا الصباح بعد العاصفة نُظّف الفناء.'
    ],
    tr: [
      'Bu sabah fırtınadan sonra avlu temizlendi.',
      'Avlu fırtınadan sonra bu sabah temizlendi.',
      'Avlu bu sabah fırtınadan sonra temizlendi.'
    ],
    de: [
      'Heute Morgen wurde nach dem Sturm der Innenhof gereinigt.',
      'Der Innenhof wurde heute Morgen nach dem Sturm gereinigt.',
      'Der Innenhof wurde nach dem Sturm heute Morgen gereinigt.'
    ]
  },
  'neighborhood-life-3': {
    uz: ['Zina eşigini yölak issiq qolişi uçun yopib yura olasizmi?'],
    ru: [
      'Вы не могли бы закрывать дверь на лестничную клетку, чтобы в коридоре было тепло?',
      'Чтобы в коридоре было тепло, не могли бы вы закрывать дверь на лестничную клетку?'
    ],
    tr: ['Merdiven kapısını koridorun sıcak kalması için kapalı tutabilir misiniz?']
  },
  'cultural-traditions-1': {
    uz: ['Mehmonlar kelişi bilanoq mahalliy odatga köra ularga çoy uzatiladi.'],
    en: [
      'Guests are offered tea as soon as they arrive, according to local custom.',
      'As soon as they arrive, guests are offered tea, according to local custom.'
    ],
    ru: [
      'Гостям по местному обычаю предлагают чай, как только они приходят.',
      'Гостям предлагают чай по местному обычаю, как только они приходят.',
      'Как только они приходят, гостям по местному обычаю предлагают чай.'
    ],
    ar: [
      'يُقدّم الشاي للضيوف فور وصولهم بحسب العادة المحلّية.',
      'بحسب العادة المحلّية، يُقدّم للضيوف الشاي فور وصولهم.'
    ],
    tr: [
      'Misafirlere yerel geleneğe göre gelir gelmez çay ikram edilir.',
      'Misafirlere gelir gelmez yerel geleneğe göre çay ikram edilir.'
    ],
    de: [
      'Gästen wird nach örtlichem Brauch sofort bei ihrer Ankunft Tee angeboten.',
      'Gästen wird sofort bei ihrer Ankunft nach örtlichem Brauch Tee angeboten.',
      'Sofort bei ihrer Ankunft wird Gästen nach örtlichem Brauch Tee angeboten.'
    ]
  },
  'cultural-traditions-2': {
    uz: ['Oilalar, bayram atigi ikki kun davom etsa ham, haftalab tayyorlanadi.'],
    en: ['Families prepare for weeks, although the festival lasts only two days.'],
    ru: ['Семьи готовятся неделями, хотя праздник длится всего два дня.'],
    ar: ['تستعدّ العائلات لأسابيع رغم أنّ المهرجان يستمرّ يومين فقط.'],
    tr: ['Aileler bayram yalnızca iki gün sürse de haftalarca hazırlanır.'],
    de: ['Die Familien bereiten sich wochenlang vor, obwohl das Fest nur zwei Tage dauert.']
  },
  'cultural-traditions-3': {
    ar: ['كلّما تعرّفت على التقاليد المحلّية أكثر، صار من الأسهل أن تشعر بالترحيب.']
  },
  'cultural-traditions-5': {
    uz: ['Bayram taomi, retsept biroz özgargan bölsa-da, hamon hammani birlaştiradi.'],
    en: ['The holiday meal still brings everyone together, even though the recipe has changed slightly.'],
    ru: ['Праздничное блюдо всё ещё собирает всех вместе, несмотря на то что рецепт немного изменился.'],
    ar: ['ما زالت وجبة العيد تجمع الجميع معًا مع أنّ الوصفة تغيّرت قليلًا.'],
    tr: ['Bayram yemeği, tarif biraz değişmiş olsa da hâlâ herkesi bir araya getiriyor.'],
    de: ['Das Festessen bringt noch immer alle zusammen, auch wenn sich das Rezept leicht verändert hat.']
  },
  'weighing-pros-and-cons-1': {
    uz: ['Kiçikroq modelni olib yuriş amaliy jihatdan qaraganda osonroq.'],
    en: ['The smaller model is easier to carry from a practical point of view.'],
    ru: ['Меньшую модель удобнее носить с собой с практической точки зрения.'],
    ar: ['يسهل حمل الطراز الأصغر من الناحية العملية.'],
    tr: ['Daha küçük modeli taşımak pratik açıdan bakıldığında daha kolay.'],
    de: ['Das kleinere Modell lässt sich aus praktischer Sicht leichter mitnehmen.']
  },
  'weighing-pros-and-cons-2': {
    en: ['If the monthly cost were slightly lower, I’d choose the flexible plan.'],
    ru: [
      'Если бы ежемесячная плата была чуть ниже, я бы предпочёл гибкий тариф.',
      'Если бы ежемесячная плата была чуть ниже, я бы предпочла гибкий тариф.'
    ],
    ar: ['لو كانت التكلفة الشهرية أقلّ قليلًا، كنت سأختار الخطّة المرنة.'],
    de: ['Wenn die monatlichen Kosten etwas niedriger wären, würde ich den flexiblen Tarif wählen.']
  },
  'weighing-pros-and-cons-4': {
    uz: ['Arzonroq yönaliş yöl vaqtini hisobga olgaç avvalgi jozibasini yöqotadi.'],
    en: ['The cheaper route loses its appeal once you factor in travel time.'],
    ru: ['Более дешёвый маршрут теряет привлекательность, как только учитываешь время в пути.'],
    tr: ['Daha ucuz güzergâh yol süresini hesaba katınca cazibesini yitiriyor.'],
    de: ['Die günstigere Strecke verliert ihren Reiz, sobald man die Fahrzeit einrechnet.']
  },
  'weighing-pros-and-cons-5': {
    uz: ['Işonçlilik uzoq muddatda kiçik tejamkorlikdan ustun turadi.'],
    en: ['Reliability outweighs a small upfront savings in the long run.'],
    ru: ['Надёжность в долгосрочной перспективе перевешивает небольшую экономию вначале.'],
    ar: ['تتفوّق الموثوقية على توفير بسيط في البداية على المدى الطويل.'],
    tr: ['Güvenilirlik uzun vadede baştaki küçük bir tasarruftan ağır basar.'],
    de: ['Zuverlässigkeit wiegt langfristig schwerer als eine kleine Ersparnis am Anfang.']
  },
  'weighing-pros-and-cons-6': {
    uz: ['Agar ikkala variant ham bir xil narxda bölsa, nimasi siz uçun muhimroq bölardi?'],
    en: ['If both options cost the same, what would matter most to you?'],
    ru: [
      'Если бы оба варианта стоили одинаково, что было бы для вас важнее всего?',
      'Что для вас было бы важнее всего, если бы оба варианта стоили одинаково?',
      'Если бы оба варианта стоили одинаково, что для вас было бы важнее всего?'
    ],
    ar: ['لو كان الخياران بالسعر نفسه، ما الذي سيكون الأهمّ بالنسبة إليك؟'],
    de: ['Wenn beide Optionen gleich viel kosten würden, was wäre Ihnen am wichtigsten?']
  },
  'interviews-and-experience-2': {
    uz: ['Uçta kiçik jamoaning jadvalini oldingi lavozimimda muvofiqlaştirardim.'],
    en: ['I coordinated schedules across three small teams in my previous role.'],
    ru: [
      'Я координировал графики трёх небольших команд на прежней должности.',
      'Я координировала графики трёх небольших команд на прежней должности.',
      'Я на прежней должности координировал графики трёх небольших команд.',
      'Я на прежней должности координировала графики трёх небольших команд.'
    ],
    ar: ['كنت أنسّق الجداول بين ثلاث فرق صغيرة في وظيفتي السابقة.'],
    tr: ['Üç küçük ekibin programlarını önceki görevimde koordine ediyordum.'],
    de: [
      'Ich koordinierte in meiner früheren Stelle die Zeitpläne dreier kleiner Teams.',
      'Ich koordinierte die Zeitpläne dreier kleiner Teams in meiner früheren Stelle.'
    ]
  },
  'interviews-and-experience-4': {
    uz: ['Birgalikda bu lavozim uçun asosiy talablarni körib çiqsak qanday böladi?'],
    ru: ['Что если мы пройдёмся вместе по основным требованиям к этой должности?'],
    ar: ['ما رأيك أن نراجع المؤهّلات الأساسية لهذه الوظيفة معًا؟'],
    de: ['Wie wäre es, wenn wir gemeinsam die wichtigsten Anforderungen der Stelle durchgehen?']
  },
  'interviews-and-experience-5': {
    uz: ['Muddat özgarganda, hammani jamoa moslaşişi uçun oldindan ogohlantirardim.'],
    ru: [
      'Я заранее предупреждал команду всякий раз, когда срок сдвигался, чтобы все успели перестроиться.',
      'Я заранее предупреждала команду всякий раз, когда срок сдвигался, чтобы все успели перестроиться.',
      'Всякий раз, когда срок сдвигался, я предупреждал команду заранее, чтобы все успели перестроиться.',
      'Всякий раз, когда срок сдвигался, я предупреждала команду заранее, чтобы все успели перестроиться.'
    ],
    tr: ['Herkesin uyum sağlaması için bir teslim tarihi her değiştiğinde ekibe erkenden haber verirdim.'],
    de: ['Immer wenn sich eine Frist verschob, informierte ich frühzeitig das Team, damit sich alle umstellen konnten.']
  },
  'technical-troubleshooting-1': {
    uz: ['Har safar umumiy faylni oçganimda, ekranda xatolik xabari çiqadi.'],
    en: ['An error message appears on the screen whenever I open the shared file.'],
    ru: [
      'На экране появляется сообщение об ошибке всякий раз, когда я открываю общий файл.',
      'Сообщение об ошибке появляется на экране всякий раз, когда я открываю общий файл.',
      'Всякий раз, когда я открываю общий файл, сообщение об ошибке появляется на экране.'
    ],
    ar: [
      'تظهر رسالة خطأ على الشاشة كلّما فتحت الملفّ المشترك.',
      'كلّما فتحت الملفّ المشترك، تظهر على الشاشة رسالة خطأ.'
    ],
    de: [
      'Eine Fehlermeldung erscheint auf dem Bildschirm, immer wenn ich die gemeinsame Datei öffne.',
      'Auf dem Bildschirm erscheint eine Fehlermeldung, immer wenn ich die gemeinsame Datei öffne.',
      'Immer wenn ich die gemeinsame Datei öffne, erscheint auf dem Bildschirm eine Fehlermeldung.'
    ]
  },
  'technical-troubleshooting-3': {
    uz: ['Faqat sönggi dastur yangilanişi örnatilgandan keyin muammo yuzaga kelyapti.'],
    ru: ['Только после установки последнего обновления программы возникает проблема.'],
    tr: ['Yalnızca son yazılım güncellemesi yüklendikten sonra sorun ortaya çıkıyor.'],
    de: ['Erst nachdem das neueste Software-Update installiert wurde, tritt das Problem auf.']
  },
  'technical-troubleshooting-4': {
    en: ['If you sent a screenshot of the error, it would be easier to find the cause.'],
    ru: [
      'Если бы вы прислали снимок экрана с ошибкой, было бы проще найти причину.',
      'Найти причину было бы проще, если бы вы прислали снимок экрана с ошибкой.'
    ],
    ar: ['لو أرسلت لقطة شاشة للخطأ، سيكون العثور على السبب أسهل.'],
    de: ['Wenn Sie einen Screenshot der Meldung schicken würden, ließe sich die Ursache leichter finden.']
  },
  'technical-troubleshooting-5': {
    uz: ['Har doim tizim sozlamalarini özgartirişdan oldin zaxira nusxa saqlang.'],
    en: ['Before changing the system settings, always save a backup copy.'],
    ru: ['Перед изменением системных настроек всегда сохраняйте резервную копию.'],
    ar: [
      'احفظ نسخة احتياطية دائمًا قبل تغيير إعدادات النظام.',
      'قبل تغيير إعدادات النظام، احفظ دائمًا نسخة احتياطية.'
    ],
    tr: ['Her zaman sistem ayarlarını değiştirmeden önce bir yedek kopya kaydedin.'],
    de: ['Bevor Sie die Systemeinstellungen ändern, speichern Sie immer eine Sicherheitskopie.']
  },
  'technical-troubleshooting-6': {
    uz: ['Nosozlik brauzer keşini tozalaganingizdan keyin yöqoldimi?'],
    en: ['Once you cleared the browser cache, did the issue disappear?'],
    ru: ['После того как вы очистили кэш браузера, сбой исчез?'],
    ar: ['بعد أن مسحت ذاكرة المتصفّح المؤقّتة، هل اختفت المشكلة؟'],
    tr: ['Sorun tarayıcı önbelleğini temizledikten sonra ortadan kalktı mı?'],
    de: ['Nachdem Sie den Browser-Cache geleert haben, ist der Fehler verschwunden?']
  },
  'trends-and-data-1': {
    uz: ['Qatnaşuv ötgan çorakda ön beş foizga oşdi.'],
    en: ['Over the past quarter, attendance rose by fifteen percent.'],
    ru: [
      'За прошлый квартал посещаемость выросла на пятнадцать процентов.',
      'Посещаемость за прошлый квартал выросла на пятнадцать процентов.'
    ],
    ar: [
      'خلال الربع الماضي ارتفع الحضور بنسبة خمسة عشر في المئة.',
      'ارتفع الحضور خلال الربع الماضي بنسبة خمسة عشر في المئة.'
    ],
    tr: ['Geçen çeyrekte katılım yüzde on beş arttı.'],
    de: ['Im vergangenen Quartal ist die Teilnahme um fünfzehn Prozent gestiegen.']
  },
  'trends-and-data-3': {
    uz: ['Iş kunlarida jadval barqaror ösişni, dam oliş kunlarida esa turğunlikni körsatadi.'],
    en: ['While weekend numbers stayed flat, the chart shows a steady increase on weekdays.'],
    ru: ['По будням график показывает устойчивый рост, тогда как показатели в выходные не изменились.'],
    ar: ['بينما بقيت أرقام عطلة نهاية الأسبوع ثابتة، يُظهر الرسم البيانيّ ارتفاعًا ثابتًا في أيّام العمل.'],
    tr: ['Hafta içi grafik istikrarlı bir artış gösterirken hafta sonu rakamları sabit kaldı.'],
    de: [
      'Werktags zeigt das Diagramm einen stetigen Anstieg, während die Zahlen am Wochenende gleich blieben.',
      'Während die Zahlen am Wochenende gleich blieben, zeigt das Diagramm werktags einen stetigen Anstieg.'
    ]
  },
  'assessing-risk-2': {
    uz: ['Şu haftada zaxira reja tayyor bölgan taqdirda oldinga yura olamiz.'],
    en: [
      'Provided that a fallback plan is ready, we can move ahead this week.',
      'This week we can move ahead provided that a fallback plan is ready.'
    ],
    ru: [
      'На этой неделе мы можем двигаться дальше при условии, что готов запасной план.',
      'При условии, что готов запасной план, мы можем двигаться дальше на этой неделе.',
      'Мы можем на этой неделе двигаться дальше при условии, что готов запасной план.',
      'Мы можем двигаться дальше на этой неделе при условии, что запасной план готов.',
      'На этой неделе мы можем двигаться дальше при условии, что запасной план готов.'
    ],
    ar: [
      'هذا الأسبوع يمكننا المضيّ قدمًا بشرط أن تكون هناك خطّة بديلة جاهزة.',
      'بشرط أن تكون هناك خطّة بديلة جاهزة، يمكننا المضيّ قدمًا هذا الأسبوع.'
    ],
    tr: ['Bu hafta yedek bir plan hazır olduğu sürece ilerleyebiliriz.'],
    de: [
      'Diese Woche können wir weitermachen, sofern ein Ausweichplan bereitliegt.',
      'Sofern ein Ausweichplan bereitliegt, können wir diese Woche weitermachen.'
    ]
  },
  'assessing-risk-3': {
    uz: ['Hozir bu qisqa yöl vaqt tejasa ham, keyinroq qimmatga tuşadigan xatolarga olib kelişi mumkin.'],
    ru: [
      'Этот короткий путь может сейчас сэкономить время, но позже привести к дорогостоящим ошибкам.',
      'Сейчас этот короткий путь может сэкономить время, но позже привести к дорогостоящим ошибкам.'
    ],
    tr: ['Şimdi bu kestirme zaman kazandırabilir ama sonradan maliyetli hatalara yol açabilir.'],
    de: [
      'Diese Abkürzung spart jetzt vielleicht Zeit, könnte aber später kostspielige Fehler verursachen.',
      'Diese Abkürzung spart vielleicht jetzt Zeit, könnte aber später kostspielige Fehler verursachen.',
      'Diese Abkürzung spart jetzt vielleicht Zeit, könnte später aber kostspielige Fehler verursachen.',
      'Jetzt spart diese Abkürzung vielleicht Zeit, könnte später aber kostspielige Fehler verursachen.',
      'Jetzt spart diese Abkürzung vielleicht Zeit, könnte aber später kostspielige Fehler verursachen.'
    ]
  },
  'assessing-risk-6': {
    en: ['If the supplier falls behind, which precaution would limit the damage?'],
    ru: ['Если поставщик не уложится в срок, какая мера предосторожности ограничила бы ущерб?'],
    de: ['Falls der Lieferant in Verzug gerät, welche Vorsichtsmaßnahme würde den Schaden begrenzen?']
  },
  'policy-and-community-debate-2': {
    uz: [
      'Bu yil çeklangan byudjet ham köça ta’mirini, ham boğ yangilanişini qoplamasligi mumkin.',
      'Çeklangan byudjet bu yil ham boğ yangilanişini, ham köça ta’mirini qoplamasligi mumkin.'
    ],
    en: [
      'This year, limited public funding may not cover both street repairs and park renovations.',
      'Limited public funding may not cover both park renovations and street repairs this year.',
      'This year, limited public funding may not cover both park renovations and street repairs.'
    ],
    ru: [
      'В этом году ограниченного бюджета может не хватить сразу на ремонт улиц и обновление парка.',
      'Ограниченного бюджета может не хватить в этом году сразу на ремонт улиц и обновление парка.',
      'Ограниченного бюджета в этом году может не хватить сразу на обновление парка и ремонт улиц.',
      'В этом году ограниченного бюджета может не хватить сразу на обновление парка и ремонт улиц.'
    ],
    ar: [
      'هذا العام قد لا يغطّي التمويل العامّ المحدود إصلاح الشوارع وتجديد الحديقة معًا.',
      'قد لا يغطّي التمويل العامّ المحدود هذا العام إصلاح الشوارع وتجديد الحديقة معًا.'
    ],
    tr: [
      'Bu yıl sınırlı kamu bütçesi hem sokak onarımlarını hem park yenilemesini karşılamayabilir.',
      'Sınırlı kamu bütçesi bu yıl hem park yenilemesini hem sokak onarımlarını karşılamayabilir.',
      'Bu yıl sınırlı kamu bütçesi hem park yenilemesini hem sokak onarımlarını karşılamayabilir.'
    ],
    de: [
      'Dieses Jahr reichen die begrenzten öffentlichen Mittel möglicherweise nicht für Straßenreparaturen und Parksanierung zugleich.',
      'Die begrenzten öffentlichen Mittel reichen möglicherweise dieses Jahr nicht für Straßenreparaturen und Parksanierung zugleich.',
      'Die begrenzten öffentlichen Mittel reichen dieses Jahr möglicherweise nicht für Parksanierung und Straßenreparaturen zugleich.',
      'Dieses Jahr reichen die begrenzten öffentlichen Mittel möglicherweise nicht für Parksanierung und Straßenreparaturen zugleich.'
    ]
  },
  'policy-and-community-debate-6': {
    uz: ['Saqlaş xarajatlari qanday taqsimlanişi taklifda tuşuntirilganmi?'],
    ru: ['Объясняется ли в предложении, как расходы на содержание будут распределяться?']
  },
  'register-switching-2': {
    uz: ['Salom Maya, juma örniga duşanba qisqa uçraşuvimiz uçun qulay bölarmidi?'],
    en: ['Hi Maya, would Monday work for our check-in instead of Friday?'],
    ru: [
      'Привет, Майя, подойдёт ли для нашей короткой встречи понедельник вместо пятницы?',
      'Привет, Майя, для нашей короткой встречи подойдёт ли понедельник вместо пятницы?'
    ],
    ar: ['مرحبًا مايا، هل يناسبكِ للقائنا السريع يوم الاثنين بدل الجمعة؟'],
    tr: ['Merhaba Maya, cuma yerine pazartesi kısa görüşmemiz için uygun olur mu?'],
    de: ['Hallo Maya, würde Montag statt Freitag für unseren kurzen Austausch passen?']
  },
  'register-switching-4': {
    uz: ['Taşqi hamkor uçun bu ifoda biroz keskin eşitiladi.'],
    en: ['For an external partner, that wording sounds a bit abrupt.'],
    ru: [
      'Для внешнего партнёра эта формулировка звучит немного резко.',
      'Эта формулировка для внешнего партнёра звучит немного резко.'
    ],
    ar: ['لشريك خارجيّ، تبدو هذه الصياغة حادّة قليلًا.'],
    tr: ['Dış bir iş ortağı için bu ifade biraz sert geliyor.'],
    de: ['Für einen externen Partner klingt diese Formulierung etwas schroff.']
  },
  'diplomatic-disagreement-1': {
    uz: ['Nega bu yondaşuv jozibali ekanini tuşunaman, biroq muddat borasida bitta xavotirim bor.'],
    tr: ['Neden bu yaklaşımın cazip olduğunu anlıyorum ancak zamanlama konusunda bir çekincem var.'],
    de: [
      'Ich verstehe, warum dieser Ansatz reizvoll ist, habe beim Zeitplan aber einen Vorbehalt.',
      'Ich verstehe, warum dieser Ansatz reizvoll ist, habe aber einen Vorbehalt beim Zeitplan.'
    ]
  },
  'diplomatic-disagreement-2': {
    uz: ['Maqsadimiz raqamlarni biroz boşqaça talqin qilsak ham bir xil.'],
    en: ['Even if we read the numbers slightly differently, we share the same goal.'],
    ru: [
      'Даже если мы немного по-разному трактуем цифры, у нас общая цель.',
      'У нас общая цель, даже если мы трактуем цифры немного по-разному.',
      'Даже если мы трактуем цифры немного по-разному, у нас общая цель.'
    ],
    ar: ['حتّى لو قرأنا الأرقام بصورة مختلفة قليلًا، نحن نتشارك الهدف نفسه.'],
    de: ['Auch wenn wir die Zahlen etwas anders lesen, verfolgen wir dasselbe Ziel.']
  },
  'diplomatic-disagreement-3': {
    de: [
      'Das ist ein berechtigter Punkt; jedoch werden dabei die Kosten für die Umschulung übersehen.',
      'Das ist ein berechtigter Punkt; die Kosten für die Umschulung werden dabei jedoch übersehen.'
    ]
  },
  'diplomatic-disagreement-4': {
    en: [
      'Rather than ruling out the idea, could we test it on a smaller scale first?',
      'Rather than ruling the idea out, could we first test it on a smaller scale?',
      'Rather than ruling out the idea, could we first test it on a smaller scale?'
    ],
    ru: [
      'Вместо того чтобы полностью отвергать идею, не могли бы мы проверить её сначала в малом масштабе?',
      'Вместо того чтобы полностью отвергать идею, мы не могли бы сначала проверить её в малом масштабе?'
    ],
    ar: ['بدل استبعاد الفكرة تمامًا، هل يمكننا أوّلًا تجربتها على نطاق أصغر؟'],
    de: ['Könnten wir zunächst die Idee im kleineren Rahmen testen, statt sie ganz auszuschließen?']
  },
  'diplomatic-disagreement-5': {
    uz: ['Bu muddatni texnik tekşiruv yakunlanmaguniça zimmamga olişga şoşilmas edim.'],
    en: ['Before the technical review is complete, I’d hesitate to commit to that deadline.'],
    ru: [
      'До завершения технической проверки я бы не спешил брать обязательства по этому сроку.',
      'До завершения технической проверки я бы не спешила брать обязательства по этому сроку.'
    ],
    ar: ['قبل اكتمال المراجعة التقنية، أتردّد في الالتزام بهذا الموعد النهائيّ.'],
    tr: ['O son tarihe teknik inceleme tamamlanmadan söz vermekte tereddüt ederim.'],
    de: ['Bevor die technische Prüfung abgeschlossen ist, würde ich zögern, diese Frist zuzusagen.']
  },
  'idiomatic-expressions-2': {
    uz: ['Sinovni hozir ötkazib yuborsak, kelasi hafta yana boşlanğiç nuqtaga qaytib qolişimiz mumkin.'],
    en: ['We may end up back at square one next week if we skip testing now.'],
    ru: [
      'На следующей неделе можно снова оказаться у разбитого корыта, если сейчас пропустить проверку.',
      'Если пропустить проверку сейчас, на следующей неделе можно снова оказаться у разбитого корыта.',
      'Если сейчас пропустить проверку, можно на следующей неделе снова оказаться у разбитого корыта.'
    ],
    ar: ['إذا تخطّينا الاختبار الآن، فقد نعود الأسبوع المقبل إلى نقطة الصفر.'],
    tr: [
      'Testi şimdi atlarsak gelecek hafta kendimizi yine en başa dönmüş bulabiliriz.',
      'Şimdi testi atlarsak kendimizi gelecek hafta yine en başa dönmüş bulabiliriz.',
      'Testi şimdi atlarsak kendimizi gelecek hafta yine en başa dönmüş bulabiliriz.'
    ],
    de: [
      'Wir stehen nächste Woche womöglich wieder bei null, wenn wir die Tests jetzt überspringen.',
      'Wenn wir jetzt die Tests überspringen, stehen wir nächste Woche womöglich wieder bei null.',
      'Wenn wir die Tests jetzt überspringen, stehen wir womöglich nächste Woche wieder bei null.'
    ]
  },
  'idiomatic-expressions-4': {
    de: ['Der Zeitplan muss unterm Strich realistisch bleiben.']
  },
  'idiomatic-expressions-5': {
    uz: [
      'Uzoq muddatda sifatdan tejab qoliş odatda qimmatroqqa tuşadi.',
      'Sifatdan tejab qoliş odatda uzoq muddatda qimmatroqqa tuşadi.',
      'Uzoq muddatda odatda sifatdan tejab qoliş qimmatroqqa tuşadi.'
    ],
    en: ['In the long run, cutting corners on quality usually costs more.'],
    ru: [
      'В долгосрочной перспективе экономия на качестве обычно обходится дороже.',
      'Экономия на качестве обычно обходится дороже в долгосрочной перспективе.'
    ],
    ar: [
      'على المدى البعيد، الاستسهال على حساب الجودة يكلّف عادةً أكثر.',
      'الاستسهال على حساب الجودة يكلّف أكثر عادةً على المدى البعيد.'
    ],
    tr: [
      'Uzun vadede kaliteden ödün vermek genellikle daha pahalıya mal olur.',
      'Kaliteden ödün vermek genellikle uzun vadede daha pahalıya mal olur.'
    ],
    de: ['Auf lange Sicht kommt bei der Qualität Abkürzungen zu nehmen meistens teurer zu stehen.']
  },
  'idiomatic-expressions-6': {
    en: ['Before we announce the plan, let’s make sure everyone is on the same page.'],
    ru: ['Прежде чем объявлять план, давайте убедимся, что все мы на одной волне.'],
    ar: ['قبل أن نعلن الخطّة، لنتأكّد من أنّ الجميع على توافق تامّ.'],
    de: ['Bevor wir den Plan bekannt geben, stellen wir sicher, dass alle auf demselben Stand sind.']
  },
  'synthesizing-viewpoints-2': {
    uz: ['Birgalikda suhbatlar va sörovnoma natijalari öqitişdagi böşliqqa işora qiladi.'],
    en: [
      'The interviews and survey data point to a training gap, taken together.',
      'The interviews and survey data, taken together, point to a training gap.'
    ],
    ru: ['Интервью и данные опроса в совокупности указывают на пробел в обучении.'],
    ar: ['المقابلات وبيانات الاستطلاع مجتمعةً تشير إلى فجوة في التدريب.'],
    tr: ['Birlikte ele alındığında görüşmeler ve anket verileri bir eğitim açığına işaret ediyor.'],
    de: [
      'Interviews und Umfragedaten deuten zusammengenommen auf eine Schulungslücke hin.',
      'Umfragedaten und Interviews deuten zusammengenommen auf eine Schulungslücke hin.',
      'Zusammengenommen deuten Umfragedaten und Interviews auf eine Schulungslücke hin.'
    ]
  },
  'synthesizing-viewpoints-3': {
    en: ['The operations team warns about burnout, while the finance memo stresses short-term savings.'],
    ru: ['Операционная команда предупреждает о выгорании, в то время как финансовая записка делает упор на краткосрочную экономию.'],
    ar: ['يحذّر فريق التشغيل من الإرهاق، بينما تشدّد المذكّرة المالية على التوفير قصير المدى.'],
    de: ['Das Betriebsteam warnt vor Überlastung, während das Finanzmemo kurzfristige Einsparungen betont.']
  },
  'synthesizing-viewpoints-6': {
    de: ['Der Konsens spricht sich kurz gesagt für eine schrittweise Einführung statt eines abrupten Wechsels aus.']
  },
  'making-a-case-1': {
    uz: ['Sinov natijalariga tayangan holda haftada ikki marta keçki soatlarni uzaytirişni tavsiya qilaman.'],
    en: ['I recommend expanding evening hours twice a week, based on the pilot results.'],
    ru: ['Я рекомендую продлить вечерние часы дважды в неделю, опираясь на результаты пилотного проекта.'],
    ar: ['أوصي بتمديد الساعات المسائية مرّتين في الأسبوع استنادًا إلى نتائج التجربة.'],
    tr: ['Akşam saatlerinin haftada iki kez uzatılmasını pilot sonuçlarına dayanarak öneriyorum.'],
    de: ['Ich empfehle auf Grundlage der Pilotergebnisse, die Abendöffnungszeiten zweimal pro Woche zu verlängern.']
  },
  'making-a-case-2': {
    uz: ['Bu variantning eng kuçli dalili şuki, u qatnovçilarga xodim xarajatini oşirmasdan xizmat qiladi.'],
    tr: ['Bu seçeneğin en güçlü gerekçesi, işe gidip gelenlere personel maliyetini artırmadan hizmet vermesidir.']
  },
  'making-a-case-4': {
    uz: ['Foyda hatto ehtiyotkor hisob-kitobda ham qöşimça xarajatdan ustun çiqadi.'],
    en: ['The benefit outweighs the added cost, even under conservative assumptions.'],
    ru: [
      'Выгода перевешивает дополнительные затраты даже при осторожных расчётах.',
      'Выгода даже при осторожных расчётах перевешивает дополнительные затраты.'
    ],
    ar: ['تفوق الفائدة التكلفة الإضافية حتّى في ظلّ افتراضات حذرة.'],
    tr: ['Fayda temkinli varsayımlarda bile ek maliyetten ağır basıyor.'],
    de: ['Der Nutzen überwiegt selbst bei vorsichtigen Annahmen die zusätzlichen Kosten.']
  },
  // Stage 6.2: Reviewed alternative orders for Level 8+ guided prompt-response replies (task: 'respond').
  'dialogue-directions-1': {
    ru: ['Нет, примерно пять минут пешком.'],
    de: [
      'Nein, es sind zu Fuß ungefähr fünf Minuten.',
      'Nein, es sind ungefähr fünf Minuten zu Fuß.'
    ]
  },
  'doctor-visit-6': {
    uz: ['Iltimos, kelasi hafta yana keling.'],
    en: ['Come back next week, please.'],
    ru: [
      'Пожалуйста, приходите снова на следующей неделе.',
      'Приходите, пожалуйста, снова на следующей неделе.',
      'На следующей неделе приходите снова, пожалуйста.'
    ],
    ar: ['من فضلك، عُد في الأسبوع المقبل.'],
    tr: ['Gelecek hafta tekrar gelin lütfen.'],
    de: ['Kommen Sie nächste Woche bitte wieder.']
  },
  'dialogue-healthy-habits-1': {
    ru: [
      'Давайте пройдёмся вместе завтра.',
      'Давайте вместе пройдёмся завтра.'
    ],
    ar: ['لنتمشَّ غدًا معًا.']
  },
  'dialogue-shopping-1': {
    uz: ['Ombordan siz uçun tekşirib köray.'],
    en: ['Let me check for you in the back.'],
    ru: [
      'Сейчас для вас проверю на складе.',
      'Сейчас проверю на складе для вас.'
    ],
    tr: ['Depoya sizin için bakayım.'],
    de: ['Ich schaue für Sie gern im Lager nach.']
  },
  'dialogue-internet-and-devices-2': {
    uz: [
      'Albatta, hoziroq veb-manzilni elektron poçtangizga yuboraman.',
      'Albatta, hoziroq elektron poçtangizga veb-manzilni yuboraman.',
      'Albatta, elektron poçtangizga veb-manzilni hoziroq yuboraman.',
      'Albatta, veb-manzilni elektron poçtangizga hoziroq yuboraman.'
    ],
    en: ['I’ll email you the web address right away, of course.'],
    ru: [
      'Конечно, сейчас отправлю вам на почту адрес сайта.',
      'Конечно, сейчас вам на почту отправлю адрес сайта.'
    ],
    ar: ['بالطبع، سأرسل لك حالًا عنوان الموقع عبر البريد الإلكترونيّ.'],
    tr: [
      'Elbette, hemen web adresini e-postanıza gönderiyorum.',
      'Elbette, hemen e-postanıza web adresini gönderiyorum.',
      'Elbette, web adresini e-postanıza hemen gönderiyorum.'
    ],
    de: ['Gern, ich schicke Ihnen sofort die Webadresse per E-Mail.']
  },
  'travel-options-6': {
    uz: ['Vaqtni tejaş uçun men töğridan-töğri qatnovni tanlayman.'],
    en: ['To save time, I will choose the direct service.'],
    ru: ['Чтобы сэкономить время, я выберу прямой рейс.'],
    ar: ['لتوفير الوقت، سأختار الرحلة المباشرة.'],
    tr: ['Doğrudan seferi zamandan tasarruf etmek için seçeceğim.'],
    de: ['Um Zeit zu sparen, wähle ich die Direktverbindung.']
  },
  'dialogue-story-1': {
    ru: ['Ой, как вы добрались в итоге?'],
    tr: ['Eyvah, oraya sonunda nasıl ulaştınız?']
  },
  'dialogue-describing-people-1': {
    en: ['Yes, but once you get to know him, he opens up.'],
    ru: ['Да, но он раскрывается, когда вы узнаете его получше.'],
    de: ['Ja, aber sobald Sie ihn besser kennen, taut er auf.']
  },
  'dialogue-community-garden-1': {
    ru: [
      'Верно. Давайте завтра ещё раз проверим.',
      'Верно. Давайте завтра проверим ещё раз.'
    ],
    ar: ['هذا صحيح. لنتحقّق غدًا مجددًا.']
  },
  'dialogue-learning-strategies-1': {
    uz: ['Har bir xatboşini ovoz çiqarib öz sözlaringiz bilan qisqaça aytib köring.'],
    en: ['Try summarizing each paragraph in your own words aloud.'],
    ru: [
      'Попробуйте пересказать каждый абзац вслух своими словами.',
      'Попробуйте пересказать каждый абзац своими словами вслух.'
    ],
    ar: ['جرّب أن تلخّص كلّ فقرة بكلماتك الخاصّة بصوت عالٍ.'],
    tr: ['Her paragrafı sesli olarak kendi sözlerinizle özetlemeyi deneyin.'],
    de: ['Versuchen Sie, jeden Absatz in eigenen Worten laut zusammenzufassen.']
  },
  'dialogue-instructions-1': {
    uz: ['Albatta, sizga buni bosqiçma-bosqiç körsatib beraman.'],
    ru: [
      'Конечно, я всё покажу вам шаг за шагом.',
      'Конечно, я всё вам покажу шаг за шагом.'
    ],
    ar: ['بالتأكيد، سأشرح ذلك لك خطوةً بخطوة.'],
    tr: ['Tabii, adım adım size göstereyim.'],
    de: ['Gern, ich gehe es mit Ihnen Schritt für Schritt durch.']
  },
  'dialogue-formal-requests-1': {
    uz: ['Hozir mahsulot omborda yöq.'],
    en: ['Currently, the item is out of stock.'],
    ru: ['Товара сейчас нет на складе.'],
    ar: ['حاليًا، المنتج غير متوفّر.'],
    tr: ['Şu anda ürün stokta yok.'],
    de: ['Derzeit ist der Artikel nicht auf Lager.']
  },
  'meeting-summary-3': {
    uz: ['Tekşirib bölganimdan keyin hammaga yangilangan röyxatni yuboraman.'],
    en: ['I’ll send everyone the updated list once I’ve checked.'],
    ru: ['Разошлю всем обновлённый список, как только проверю.'],
    ar: ['سأرسل القائمة المحدّثة إلى الجميع بعد أن أتحقّق.'],
    tr: ['Kontrol ettikten sonra herkese güncellenmiş listeyi göndereceğim.'],
    de: ['Ich schicke allen die aktualisierte Liste, sobald ich das geprüft habe.']
  },
  'idiomatic-expressions-3': {
    en: ['Before deciding, let’s take a step back and look at the bigger picture.'],
    ru: ['Прежде чем решать, давайте сделаем шаг назад и посмотрим на картину целиком.'],
    ar: ['قبل أن نقرّر، لنبتعد خطوة إلى الوراء وننظر إلى الصورة الكاملة.'],
    de: ['Bevor wir entscheiden, treten wir einen Schritt zurück und betrachten das große Ganze.']
  },
  'city-transport-2': {
    ru: ['Да, на третьей остановке выходите.']
  },
  'dialogue-city-services-1': {
    ru: [
      'Нет, вы можете у стойки встать в очередь.',
      'Нет, у стойки вы можете встать в очередь.'
    ],
    de: ['Nein, am Schalter können Sie anstehen.']
  },
  'dialogue-library-visit-1': {
    ru: ['Да, через две недели можете вернуть.'],
    ar: ['نعم، بعد أسبوعين يمكنك إعادته.'],
    de: ['Ja, in zwei Wochen können Sie es zurückgeben.']
  },
  'phone-call-3': {
    ru: ['Можно ей оставить сообщение?'],
    ar: ['هل يمكنني أن أترك رسالة لها؟']
  },
  'invitations-and-replies-2': {
    ru: ['Конечно, приду завтра.'],
    ar: ['سأجيء غدًا بكلّ سرور.'],
    de: ['Gern, morgen komme ich.']
  },
  'dialogue-symptoms-and-pain-1': {
    ru: ['Я запишу, когда симптом появился.']
  },
  'dialogue-paying-for-things-1': {
    ru: ['Да, картой можете оплатить.'],
    de: ['Ja, mit Karte können Sie bezahlen.']
  },
  'dialogue-coach-trip-1': {
    ru: ['Нет, не нужно доплачивать.']
  },
  'dialogue-hotel-1': {
    ru: ['Да, с семи до десяти его подают.'],
    de: ['Ja, von sieben bis zehn wird es serviert.']
  },
  'dialogue-airport-help-1': {
    uz: ['Ertaga ertalab böş örinlari bor keyingi reys uçadi.'],
    ru: [
      'Завтра утром вылетает ближайший рейс со свободными местами.',
      'Ближайший рейс со свободными местами завтра утром вылетает.'
    ],
    ar: [
      'تقلع الرحلة التالية المتاحة صباح الغد.',
      'صباح الغد تقلع الرحلة التالية المتاحة.'
    ],
    tr: ['Yarın sabah yer olan ilk uçuş kalkıyor.'],
    de: ['Morgen früh startet der nächste Flug mit freien Plätzen.']
  },
  'dialogue-travel-1': {
    de: ['Das tut mir leid. Um neun fährt der nächste Zug.']
  },
  'dialogue-memories-1': {
    ru: ['Что больше всего изменилось?']
  },
  'dialogue-describing-change-1': {
    ru: ['Приятно звучит.'],
    ar: ['هذا يبدو جميلًا.']
  },
  'dialogue-personal-milestones-1': {
    ru: [
      'Сколько времени у вас ушло на то, чтобы освоиться там?',
      'Сколько времени ушло у вас на то, чтобы там освоиться?',
      'Сколько времени ушло у вас на то, чтобы освоиться там?'
    ]
  },
  'renting-an-apartment-2': {
    ru: [
      'Вода включена, но отдельно оплачивается электричество.',
      'Вода включена, но электричество отдельно оплачивается.'
    ]
  },
  'renting-an-apartment-4': {
    ru: ['Залог равен месячной аренде и при выезде возвращается.']
  },
  'neighborhood-life-4': {
    ru: ['Конечно, мы проследим, чтобы она закрывалась плотно.']
  },
  'dialogue-cultural-traditions-1': {
    uz: ['Qanday iliq odat ekan, qaysi çoy odatda damlanadi?'],
    ru: ['Какой тёплый обычай, а какой чай подают обычно?'],
    tr: ['Ne sıcak bir gelenek, hangi çay genelde ikram edilir?']
  },
  'dialogue-reflection-1': {
    uz: ['Har kuni oz-ozdan maşq qiliş çindan ham bunga yordam beradi.'],
    ru: [
      'Ежедневная небольшая практика в этом действительно помогает.',
      'Ежедневная небольшая практика действительно в этом помогает.',
      'Небольшая ежедневная практика действительно помогает в этом.',
      'Небольшая ежедневная практика в этом действительно помогает.'
    ],
    ar: [
      'التدرّب كلّ يوم قليلًا يساعد فعلًا في ذلك.',
      'التدرّب قليلًا كلّ يوم يساعد في ذلك فعلًا.'
    ],
    tr: ['Her gün biraz pratik yapmak gerçekten buna yardımcı olur.'],
    de: ['Jeden Tag ein wenig zu üben hilft wirklich dabei.']
  },
  'dialogue-work-1': {
    ru: [
      'Нужно сдать к пятнице.',
      'К пятнице нужно сдать.'
    ],
    de: ['Am Freitag endet die Frist.']
  },
  'dialogue-short-update-1': {
    uz: ['Albatta, kun tartibiga xabaringizni qöşib qöyaman.'],
    ru: [
      'Конечно, я внесу в повестку дня ваше сообщение.',
      'Конечно, ваше сообщение я внесу в повестку дня.'
    ]
  },
  'dialogue-feedback-1': {
    ar: ['نعم، ذلك سيجعل البنية أكثر وضوحًا بكثير.'],
    de: ['Ja, der Aufbau wird dadurch viel klarer.']
  },
  'technical-troubleshooting-2': {
    ru: ['Что если перезагрузить роутер и проверить соединение снова?']
  },
  'trends-and-data-2': {
    ru: ['Снижение за один месяц не доказывает, что падает общий спрос.'],
    ar: ['تراجع شهر واحد لا يثبت أنّ الطلب العامّ في انخفاض.']
  },
  'register-switching-5': {
    ru: [
      'Просьбу будет гораздо проще воспринять, если смягчить первую фразу.',
      'Если смягчить первую фразу, будет гораздо проще воспринять просьбу.'
    ]
  }
};
