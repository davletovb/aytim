import { alternativeOrders, reviewedWritingPromptIds } from '../../dist/word-orders.mjs';

// Additional meaning-based writing prompts and natural alternatives using the
// same tiles. Exact audio dictation continues to use the recorded sequence.
const reviewed = [
  'yes-no-questions-5', 'countries-and-languages-4', 'everyday-actions-3',
  'counting-and-prices-6', 'days-and-dates-4', 'days-and-dates-5', 'seasons-and-weather-2', 'seasons-and-weather-3',
  'talking-with-friends-2', 'talking-with-friends-4', 'helping-at-home-3', 'helping-at-home-5', 'meals-of-the-day-3',
  'fruits-and-vegetables-4', 'restaurant-problems-3', 'restaurant-problems-5', 'city-transport-5',
  'invitations-and-replies-6', 'symptoms-and-pain-2', 'doctor-visit-4', 'doctor-visit-5',
  'at-the-pharmacy-3', 'at-the-pharmacy-5', 'emergencies-and-help-2', 'healthy-habits-2', 'healthy-habits-3'
];

export const v2ReviewedWritingPrompts = new Set([...reviewedWritingPromptIds, ...reviewed]);
export const v2WordOrders = {
  ...alternativeOrders,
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
    ru: ['Я салат без лука просил.'],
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
    ]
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
  }
};
