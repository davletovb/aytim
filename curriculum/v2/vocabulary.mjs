import { phrase as w, text as t } from '../../dist/catalog.mjs';

function topic(lesson, id, title, words) {
  return { lesson, id, title, words };
}

export const newWordGroups = [
  topic('yes-no-questions', 'yes-no', t('Savollar va qisqa javoblar', 'Questions and short answers', 'Вопросы и короткие ответы', 'أسئلة وإجابات قصيرة', 'Sorular ve kısa yanıtlar', 'Fragen und kurze Antworten'), [
    w('ha', 'yes', 'да', 'نعم', 'evet', 'ja', 'naʿam'),
    w('yöq', 'no', 'нет', 'لا', 'hayır', 'nein', 'lā'),
    w('tayyor', 'ready', 'готовый', 'مستعدّ', 'hazır', 'bereit', 'mustaʿidd'),
    w('hali yöq', 'not yet', 'ещё нет', 'ليس بعد', 'henüz değil', 'noch nicht', 'laysa baʿd'),
    w('albatta', 'of course', 'конечно', 'بالطبع', 'elbette', 'natürlich', 'biṭ-ṭabʿ'),
    w('kim', 'who', 'кто', 'من', 'kim', 'wer', 'man'),
    w('nima', 'what', 'что', 'ماذا', 'ne', 'was', 'mādhā'),
    w('qayerda', 'where', 'где', 'أين', 'nerede', 'wo', 'ayna'),
    w('qaçon', 'when', 'когда', 'متى', 'ne zaman', 'wann', 'matā'),
    w('nega', 'why', 'почему', 'لماذا', 'neden', 'warum', 'limādhā'),
    w('qanday', 'how', 'как', 'كيف', 'nasıl', 'wie', 'kayfa'),
    w('qaysi', 'which', 'какой', 'أيّ', 'hangi', 'welcher', 'ayy'),
    w('qança / neçta', 'how much / how many', 'сколько', 'كم', 'ne kadar / kaç', 'wie viel / wie viele', 'kam')
  ]),
  topic('countries-and-languages', 'countries-and-languages', t('Mamlakat va til', 'Country and language', 'Страна и язык', 'البلد واللغة', 'Ülke ve dil', 'Land und Sprache'), [
    w('mamlakat', 'country', 'страна', 'بلد', 'ülke', 'das Land', 'balad'),
    w('til', 'language', 'язык', 'لغة', 'dil', 'die Sprache', 'lugha'),
    w('Misr', 'Egypt', 'Египет', 'مصر', 'Mısır', 'Ägypten', 'Miṣr'),
    w('Turkiya', 'Turkey', 'Турция', 'تركيا', 'Türkiye', 'die Türkei', 'Turkiyā'),
    w('Germaniya', 'Germany', 'Германия', 'ألمانيا', 'Almanya', 'Deutschland', 'Almāniyā'),
    w('arab tili', 'Arabic', 'арабский язык', 'اللغة العربية', 'Arapça', 'Arabisch', 'al-lughatu al-ʿarabiyya'),
    w('turk tili', 'Turkish', 'турецкий язык', 'اللغة التركية', 'Türkçe', 'Türkisch', 'al-lughatu at-turkiyya'),
    w('nemis tili', 'German', 'немецкий язык', 'اللغة الألمانية', 'Almanca', 'Deutsch', 'al-lughatu al-almāniyya'),
    w('özbek tili', 'Uzbek', 'узбекский язык', 'اللغة الأوزبكية', 'Özbekçe', 'Usbekisch', 'al-lughatu al-ūzbakiyya'),
    w('Özbekiston', 'Uzbekistan', 'Узбекистан', 'أوزبكستان', 'Özbekistan', 'Usbekistan', 'Ūzbakistān'),
    w('Rossiya', 'Russia', 'Россия', 'روسيا', 'Rusya', 'Russland', 'Rūsiyā'),
    w('ingliz tili', 'English', 'английский язык', 'اللغة الإنجليزية', 'İngilizce', 'Englisch', 'al-lughatu al-injilīziyya'),
    w('rus tili', 'Russian', 'русский язык', 'اللغة الروسيّة', 'Rusça', 'Russisch', 'al-lughatu ar-rūsiyya'),
    w('özbek', 'Uzbek (person)', 'узбек', 'أوزبكيّ', 'Özbek', 'der Usbeke', 'ūzbakiyy'),
    w('misrlik', 'Egyptian', 'египтянин', 'مصريّ', 'Mısırlı', 'der Ägypter', 'miṣriyy')
  ]),
  topic('everyday-actions', 'classroom-actions', t('Darsdagi harakatlar', 'Classroom actions', 'Действия на уроке', 'أفعال في الصفّ', 'Sınıftaki eylemler', 'Tätigkeiten im Unterricht'), [
    w('ovoz çiqarib öqimoq', 'to read aloud', 'читать вслух', 'قرأ بصوت مسموع', 'sesli okumak', 'laut vorlesen', 'qaraʾa bi-ṣawtin masmūʿ'),
    w('kitobni oçmoq', 'to open a book', 'открывать книгу', 'فتح الكتاب', 'kitabı açmak', 'das Buch aufschlagen', 'fataḥa al-kitāb'),
    w('betni varaqlamoq', 'to turn the page', 'переворачивать страницу', 'قلب الصفحة', 'sayfayı çevirmek', 'die Seite umblättern', 'qalaba aṣ-ṣafḥa'),
    w('sözning tagiga çizmoq', 'to underline a word', 'подчёркивать слово', 'وضع خطًّا تحت الكلمة', 'kelimenin altını çizmek', 'ein Wort unterstreichen', 'waḍaʿa khaṭṭan taḥta al-kalima'),
    w('javobni yozmoq', 'to write down an answer', 'записывать ответ', 'كتب الإجابة', 'yanıtı yazmak', 'eine Antwort aufschreiben', 'kataba al-ijāba'),
    w('bet', 'page', 'страница', 'صفحة', 'sayfa', 'die Seite', 'ṣafḥa'),
    w('körmoq', 'to see', 'видеть', 'رأى', 'görmek', 'sehen', 'raʾā'),
    w('bilmoq', 'to know', 'знать', 'عرف', 'bilmek', 'wissen', 'ʿarafa'),
    w('öylamoq', 'to think', 'думать', 'فكّر', 'düşünmek', 'denken', 'fakkara'),
    w('tuşunmoq', 'to understand', 'понимать', 'فهم', 'anlamak', 'verstehen', 'fahima'),
    w('örganmoq', 'to learn', 'учиться', 'تعلّم', 'öğrenmek', 'lernen', 'taʿallama'),
    w('topmoq', 'to find', 'находить', 'وجد', 'bulmak', 'finden', 'wajada'),
    w('yöqotmoq', 'to lose', 'терять', 'أضاع', 'kaybetmek', 'verlieren', 'aḍāʿa')
  ]),
  topic('counting-and-prices', 'counting-and-prices', t('Sonlar va narxlar', 'Numbers and prices', 'Числа и цены', 'الأعداد والأسعار', 'Sayılar ve fiyatlar', 'Zahlen und Preise'), [
    w('narx', 'price', 'цена', 'سعر', 'fiyat', 'der Preis', 'siʿr'),
    w('yevro', 'euro', 'евро', 'يورو', 'avro', 'der Euro', 'yūrū'),
    w('jami', 'in total', 'всего', 'في المجموع', 'toplamda', 'insgesamt', 'fī al-majmūʿ'),
    w('yigirma beş', 'twenty-five', 'двадцать пять', 'خمسة وعشرون', 'yirmi beş', 'fünfundzwanzig', 'khamsatun wa-ʿishrūn'),
    w('yuz', 'hundred', 'сто', 'مئة', 'yüz', 'hundert', 'miʾa'),
    w('ikki yuz ellik', 'two hundred fifty', 'двести пятьдесят', 'مئتان وخمسون', 'iki yüz elli', 'zweihundertfünfzig', 'miʾatāni wa-khamsūn'),
    w('ming', 'thousand', 'тысяча', 'ألف', 'bin', 'tausend', 'alf'),
    w('yarim', 'half', 'половина', 'نصف', 'yarım', 'die Hälfte', 'niṣf'),
    w('çorak', 'quarter', 'четверть', 'ربع', 'çeyrek', 'ein Viertel', 'rubʿ'),
    w('dollar', 'dollar', 'доллар', 'دولار', 'dolar', 'der Dollar', 'dūlār'),
    w('söm', 'Uzbek sum', 'узбекский сум', 'سوم أوزبكيّ', 'Özbek somu', 'der usbekische Sum', 'sūm ūzbakiyy'),
    w('sotib olmoq', 'to buy', 'покупать', 'اشترى', 'satın almak', 'kaufen', 'ishtarā'),
    w('tölamoq', 'to pay', 'платить', 'دفع', 'ödemek', 'bezahlen', 'dafaʿa')
  ]),
  topic('talking-with-friends', 'casual-conversation', t('Döstona suhbat', 'Casual conversation', 'Дружеский разговор', 'حديث ودّي', 'Samimi sohbet', 'Unter Freunden'), [
    w('ertaga körişamiz', 'see you tomorrow', 'до завтра', 'أراك غدًا', 'yarın görüşürüz', 'bis morgen', 'arāka ghadan'),
    w('birga sayr qilmoq', 'to go for a walk together', 'гулять вместе', 'تمشّى معًا', 'birlikte yürüyüşe çıkmak', 'zusammen spazieren gehen', 'tamashshā maʿan'),
    w('uyda qolmoq', 'to stay home', 'оставаться дома', 'بقي في البيت', 'evde kalmak', 'zu Hause bleiben', 'baqiya fī al-bayt'),
    w('vaqti bölmoq', 'to have time', 'иметь время', 'كان لديه وقت', 'vakti olmak', 'Zeit haben', 'kāna ladayhi waqt'),
    w('menda vaqt yöq', 'I have no time', 'у меня нет времени', 'ليس لديّ وقت', 'vaktim yok', 'ich habe keine Zeit', 'laysa ladayya waqt'),
    w('işlamoq', 'to work', 'работать', 'عمل', 'çalışmak', 'arbeiten', 'ʿamila'),
    w('uçraşmoq', 'to meet', 'встречаться', 'التقى', 'buluşmak', 'sich treffen', 'iltaqā')
  ]),
  topic('helping-at-home', 'helping-with-chores', t('Uy yumuşlari', 'Sharing chores', 'Домашние дела вместе', 'تقاسم أعمال المنزل', 'Ev işleri paylaşımı', 'Gemeinsame Hausarbeit'), [
    w('dasturxon yozmoq', 'to set the table', 'накрывать на стол', 'جهّز المائدة', 'sofrayı kurmak', 'den Tisch decken', 'jahhaza al-māʾida'),
    w('idişlarni yuvmoq', 'to wash the dishes', 'мыть посуду', 'غسل الأطباق', 'bulaşıkları yıkamak', 'das Geschirr spülen', 'ghasala al-aṭbāq'),
    w('piyolalarni quritmoq', 'to dry the cups', 'вытирать чашки', 'جفّف الأكواب', 'bardakları kurulamak', 'die Tassen abtrocknen', 'jaffafa al-akwāb'),
    w('polni yuvmoq', 'to mop the floor', 'мыть пол', 'مسح الأرض', 'yerleri silmek', 'den Boden wischen', 'masaḥa al-arḍ'),
    w('stullarni olib kelmoq', 'to bring the chairs', 'приносить стулья', 'أحضر الكراسي', 'sandalyeleri getirmek', 'die Stühle bringen', 'aḥḍara al-karāsī'),
    w('yordam bermoq', 'to help', 'помогать', 'ساعد', 'yardım etmek', 'helfen', 'sāʿada')
  ]),
  topic('meals-of-the-day', 'daily-meals', t('Ovqatlaniş', 'Daily meals', 'Еда в течение дня', 'الوجبات اليومية', 'Günlük öğünler', 'Tägliche Mahlzeiten'), [
    w('nonuşta qilmoq', 'to have breakfast', 'завтракать', 'أفطر في الصباح', 'kahvaltı etmek', 'frühstücken', 'afṭara fī aṣ-ṣabāḥ'),
    w('tuşlik qilmoq', 'to have lunch', 'обедать', 'تغدّى', 'öğle yemeği yemek', 'zu Mittag essen', 'taghaddā'),
    w('keçki ovqat yemoq', 'to have dinner', 'ужинать', 'تعشّى', 'akşam yemeği yemek', 'zu Abend essen', 'taʿashshā'),
    w('yengil tamaddi', 'snack', 'перекус', 'وجبة خفيفة', 'atıştırmalık', 'der Snack', 'wajba khafīfa'),
    w('ovqatdan keyin', 'after a meal', 'после еды', 'بعد الأكل', 'yemekten sonra', 'nach dem Essen', 'baʿda al-akl'),
    w('nonuşta', 'breakfast', 'завтрак', 'فطور', 'kahvaltı', 'das Frühstück', 'fuṭūr'),
    w('tuşlik', 'lunch', 'обед', 'غداء', 'öğle yemeği', 'das Mittagessen', 'ghadāʾ'),
    w('keçki ovqat', 'dinner', 'ужин', 'عشاء', 'akşam yemeği', 'das Abendessen', 'ʿashāʾ'),
    w('yemoq', 'to eat', 'есть', 'أكل', 'yemek yemek', 'essen', 'akala'),
    w('içmoq', 'to drink', 'пить', 'شرب', 'içmek', 'trinken', 'shariba')
  ]),
  topic('fruits-and-vegetables', 'produce', t('Bozor mahsulotlari', 'Market produce', 'Овощи и фрукты на рынке', 'خضار وفواكه السوق', 'Pazar ürünleri', 'Obst und Gemüse vom Markt'), [
    w('nok', 'pear', 'груша', 'إجّاص', 'armut', 'die Birne', 'ijjāṣ'),
    w('uzum', 'grapes', 'виноград', 'عنب', 'üzüm', 'die Trauben', 'ʿinab'),
    w('sabzi', 'carrot', 'морковь', 'جزر', 'havuç', 'die Karotte', 'jazar'),
    w('bodring', 'cucumber', 'огурец', 'خيار', 'salatalık', 'die Gurke', 'khiyār'),
    w('kartoşka', 'potato', 'картофель', 'بطاطا', 'patates', 'die Kartoffel', 'baṭāṭā'),
    w('yarim kilo', 'half a kilo', 'полкило', 'نصف كيلو', 'yarım kilo', 'ein halbes Kilo', 'niṣfu kīlū'),
    w('tortib körmoq', 'to weigh', 'взвешивать', 'وَزَنَ', 'tartmak', 'wiegen', 'wazana'),
    w('meva', 'fruit', 'фрукты', 'فاكهة', 'meyve', 'das Obst', 'fākiha'),
    w('pomidor', 'tomato', 'помидор', 'طماطم', 'domates', 'die Tomate', 'ṭamāṭim'),
    w('banan', 'banana', 'банан', 'موز', 'muz', 'die Banane', 'mawz'),
    w('limon', 'lemon', 'лимон', 'ليمون', 'limon', 'die Zitrone', 'laymūn')
  ]),
  topic('restaurant-problems', 'restaurant-service', t('Buyurtmadagi xatolar', 'Order mix-ups', 'Ошибки в заказе', 'أخطاء الطلب', 'Sipariş hataları', 'Fehler bei Bestellungen'), [
    w('taomni isitmoq', 'to warm up a dish', 'разогревать блюдо', 'سخّن الطبق', 'yemeği ısıtmak', 'ein Gericht aufwärmen', 'sakhkhana aṭ-ṭabaq'),
    w('buyurtmani tekşirmoq', 'to check an order', 'проверять заказ', 'راجع الطلب', 'siparişi kontrol etmek', 'eine Bestellung prüfen', 'rājaʿa aṭ-ṭalab'),
    w('taomni almaştirmoq', 'to replace a dish', 'заменять блюдо', 'استبدل الطبق', 'yemeği değiştirmek', 'ein Gericht austauschen', 'istabdala aṭ-ṭabaq'),
    w('piyozsiz tayyorlamoq', 'to make it without onions', 'готовить без лука', 'أعدّه من دون بصل', 'soğansız hazırlamak', 'es ohne Zwiebeln zubereiten', 'aʿaddahu min dūni baṣal'),
    w('taomni qaytarib olmoq', 'to take a dish back', 'уносить блюдо обратно', 'أعاد الطبق إلى المطبخ', 'yemeği geri götürmek', 'ein Gericht zurückbringen', 'aʿāda aṭ-ṭabaqa ilā al-maṭbakh')
  ]),
  topic('city-transport', 'urban-transport', t('Jamoat transporti', 'Public transit', 'Общественный транспорт', 'النقل العامّ', 'Toplu taşıma', 'Öffentlicher Nahverkehr'), [
    w('tramvay', 'tram', 'трамвай', 'ترام', 'tramvay', 'die Straßenbahn', 'trām'),
    w('metro', 'subway', 'метро', 'مترو', 'metro', 'die U-Bahn', 'mitrū'),
    w('metroga kiriş', 'subway entrance', 'вход в метро', 'مدخل المترو', 'metro girişi', 'der U-Bahn-Eingang', 'madkhalu al-mitrū'),
    w('bekatda tuşmoq', 'to get off at a stop', 'выходить на остановке', 'نزل في المحطّة', 'durakta inmek', 'an der Haltestelle aussteigen', 'nazala fī al-maḥaṭṭa'),
    w('boşqa transportga ötmoq', 'to change vehicles', 'пересаживаться на другой транспорт', 'انتقل إلى وسيلة نقل أخرى', 'başka bir araca aktarma yapmak', 'in ein anderes Fahrzeug umsteigen', 'intaqala ilā wasīlati naqlin ukhrā')
  ]),
  topic('city-transport', 'street-transport', t('Şahar qatnovi', 'Getting around town', 'Передвижение по городу', 'التنقّل في المدينة', 'Şehir içi ulaşım', 'Unterwegs in der Stadt'), [
    w('maşina', 'car', 'машина', 'سيّارة', 'araba', 'das Auto', 'sayyāra'),
    w('taksi', 'taxi', 'такси', 'سيّارة أجرة', 'taksi', 'das Taxi', 'sayyāratu ujra'),
    w('velosiped', 'bicycle', 'велосипед', 'درّاجة هوائيّة', 'bisiklet', 'das Fahrrad', 'darrājatun hawāʾiyya'),
    w('haydovçi', 'driver', 'водитель', 'سائق', 'sürücü', 'der Fahrer', 'sāʾiq'),
    w('yöl harakati', 'traffic', 'дорожное движение', 'حركة المرور', 'trafik', 'der Straßenverkehr', 'ḥarakatu al-murūr'),
    w('piyodalar ötiş joyi', 'crosswalk', 'пешеходный переход', 'ممرّ المشاة', 'yaya geçidi', 'der Fußgängerüberweg', 'mamarru al-mushāh'),
    w('avtoturargoh', 'parking', 'парковка', 'موقف السيّارات', 'otopark', 'der Parkplatz', 'mawqifu as-sayyārāt')
  ]),
  topic('plans', 'making-plans', t('Reja tuziş', 'Making plans', 'Планирование', 'وضع الخطط', 'Plan yapma', 'Pläne machen'), [
    w('reja tuzmoq', 'to make a plan', 'составлять план', 'وضع خطّة', 'plan yapmak', 'einen Plan machen', 'waḍaʿa khuṭṭa'),
    w('vaqt belgilaşmoq', 'to set a time', 'назначать время', 'حدّد وقتًا', 'saat belirlemek', 'eine Uhrzeit festlegen', 'ḥaddada waqtan'),
    w('vaqt topmoq', 'to find time', 'находить время', 'وجد وقتًا', 'vakit bulmak', 'Zeit finden', 'wajada waqtan'),
    w('joy tanlamoq', 'to choose a place', 'выбирать место', 'اختار مكانًا', 'yer seçmek', 'einen Ort aussuchen', 'ikhtāra makānan'),
    w('oldindan aytmoq', 'to let someone know ahead of time', 'сообщать заранее', 'أخبر مسبقًا', 'önceden haber vermek', 'vorher Bescheid sagen', 'akhbara musbaqan')
  ]),
  topic('invitations-and-replies', 'invitations', t('Takliflar', 'Invitations', 'Приглашения', 'الدعوات', 'Davetler', 'Einladungen'), [
    w('mehmonga taklif qilmoq', 'to invite someone over', 'приглашать в гости', 'دعا إلى زيارته', 'evine davet etmek', 'zu sich einladen', 'daʿā ilā ziyāratih'),
    w('taklifni qabul qilmoq', 'to accept an invitation', 'принимать приглашение', 'قبل الدعوة', 'daveti kabul etmek', 'eine Einladung annehmen', 'qabila ad-daʿwa'),
    w('taklifni rad etmoq', 'to decline an invitation', 'отклонять приглашение', 'اعتذر عن الدعوة', 'daveti geri çevirmek', 'eine Einladung ablehnen', 'iʿtadhara ʿani ad-daʿwa'),
    w('vaqtni aytmoq', 'to tell someone the time', 'сообщать, во сколько', 'أخبره بالوقت', 'saati söylemek', 'jemandem die Uhrzeit sagen', 'akhbarahu bil-waqt'),
    w('bir piyola çoyga kelmoq', 'to come over for tea', 'приходить на чай', 'جاء لشرب الشاي', 'çaya gelmek', 'zum Tee kommen', 'jāʾa lishurbi ash-shāy')
  ]),
  topic('symptoms-and-pain', 'symptoms', t('Alomatlar', 'Symptoms', 'Симптомы', 'الأعراض', 'Belirtiler', 'Beschwerden'), [
    w('tomoq oğriği', 'sore throat', 'боль в горле', 'ألم الحلق', 'boğaz ağrısı', 'die Halsschmerzen', 'alamu al-ḥalq'),
    w('yötal', 'cough', 'кашель', 'سعال', 'öksürük', 'der Husten', 'suʿāl'),
    w('isitma', 'fever', 'повышенная температура', 'حمّى', 'yüksek ateş', 'das Fieber', 'ḥummā'),
    w('tizza oğriği', 'knee pain', 'боль в колене', 'ألم الركبة', 'diz ağrısı', 'die Knieschmerzen', 'alamu ar-rukba'),
    w('nafas qisilişi', 'shortness of breath', 'одышка', 'ضيق التنفّس', 'nefes darlığı', 'die Atemnot', 'ḍīqu at-tanaffus'),
    w('oğriq', 'pain', 'боль', 'ألم', 'ağrı', 'der Schmerz', 'alam'),
    w('oşqozon', 'stomach', 'желудок', 'معدة', 'mide', 'der Magen', 'miʿda'),
    w('köz', 'eye', 'глаз', 'عين', 'göz', 'das Auge', 'ʿayn'),
    w('quloq', 'ear', 'ухо', 'أذن', 'kulak', 'das Ohr', 'udhun'),
    w('orqa', 'back (body)', 'спина', 'ظهر', 'sırt', 'der Rücken', 'ẓahr')
  ]),
  topic('doctor-visit', 'medical-visit', t('Şifokor qabuli', 'Medical appointments', 'Приём у врача', 'المواعيد الطبّية', 'Doktor randevusu', 'Arzttermine'), [
    w('şifokor', 'doctor', 'врач', 'طبيب', 'doktor', 'der Arzt', 'ṭabīb'),
    w('tibbiy körik', 'checkup', 'медосмотр', 'فحص طبّي', 'sağlık kontrolü', 'die Vorsorgeuntersuchung', 'faḥṣun ṭibbiyy'),
    w('tahlil natijasi', 'test result', 'результат анализа', 'نتيجة التحليل', 'tahlil sonucu', 'das Laborergebnis', 'natījatu at-taḥlīl'),
    w('takroriy qabul', 'follow-up visit', 'повторный приём', 'زيارة متابعة', 'kontrol muayenesi', 'der Kontrolltermin', 'ziyāratu mutābaʿa'),
    w('kasallik tarixi', 'medical history', 'анамнез', 'التاريخ المرضيّ', 'hastalık geçmişi', 'die Krankengeschichte', 'at-tārīkhu al-maraḍiyy'),
    w('tiş şifokori', 'dentist', 'стоматолог', 'طبيب الأسنان', 'diş hekimi', 'der Zahnarzt', 'ṭabību al-asnān'),
    w('suğurta', 'insurance', 'страховка', 'تأمين', 'sigorta', 'die Versicherung', 'taʾmīn')
  ]),
  topic('at-the-pharmacy', 'pharmacy-instructions', t('Retsept va körsatmalar', 'Prescriptions and directions', 'Рецепты и указания', 'الوصفات والتعليمات', 'Reçeteler ve talimatlar', 'Rezepte und Hinweise'), [
    w('retsept', 'prescription', 'рецепт на лекарство', 'وصفة طبّية', 'reçete', 'das Rezept', 'waṣfa ṭibbiyya'),
    w('dorixona xodimi', 'pharmacist', 'фармацевт', 'صيدليّ', 'eczacı', 'der Apotheker', 'ṣaydaliyy'),
    w('qöllaş yöriqnomasi', 'directions for use', 'указания по применению', 'تعليمات الاستعمال', 'kullanım talimatları', 'die Anwendungshinweise', 'taʿlīmātu al-istiʿmāl'),
    w('dori yorliği', 'medicine label', 'этикетка лекарства', 'ملصق الدواء', 'ilaç etiketi', 'das Arzneimitteletikett', 'mulṣaqu ad-dawāʾ'),
    w('dori miqdori', 'dose', 'доза', 'جرعة', 'doz', 'die Dosis', 'jurʿa'),
    w('dori', 'medicine', 'лекарство', 'دواء', 'ilaç', 'das Medikament', 'dawāʾ')
  ]),
  topic('emergencies-and-help', 'urgent-help', t('Şoşilinç holatlar', 'Urgent situations', 'Срочные ситуации', 'الحالات العاجلة', 'Acil durumlar', 'Dringende Situationen'), [
    w('tez yordam maşinasi', 'ambulance', 'машина скорой помощи', 'سيّارة إسعاف', 'ambulans', 'der Krankenwagen', 'sayyāratu isʿāf'),
    w('favqulodda holat', 'emergency', 'чрезвычайная ситуация', 'حالة طارئة', 'acil durum', 'der Notfall', 'ḥāla ṭāriʾa'),
    w('şoşilinç xizmat operatori', 'emergency call operator', 'оператор экстренной службы', 'موظّف تلقّي مكالمات الطوارئ', 'acil çağrı operatörü', 'der Mitarbeiter in der Notrufzentrale', 'muwaẓẓafu talaqqī mukālamāti aṭ-ṭawāriʾ'),
    w('aniq joy', 'exact location', 'точное местоположение', 'الموقع الدقيق', 'tam konum', 'der genaue Standort', 'al-mawqiʿu ad-daqīq'),
    w('aloqada qolmoq', 'to stay on the line', 'оставаться на линии', 'بقي على الخطّ', 'hatta kalmak', 'am Apparat bleiben', 'baqiya ʿalā al-khaṭṭ')
  ]),
  topic('healthy-habits', 'healthy-routines', t('Soğlom kun tartibi', 'Healthy routines', 'Привычки для здоровья', 'عادات العناية بالصحّة', 'Sağlıklı rutinler', 'Gesunde Routinen'), [
    w('uyqu tartibi', 'sleep schedule', 'режим сна', 'نظام النوم', 'uyku düzeni', 'der Schlafrhythmus', 'niẓāmu an-nawm'),
    w('ozgina badantarbiya qilmoq', 'to stretch a little', 'немного разминаться', 'تمدّد قليلًا', 'biraz esnemek', 'sich etwas dehnen', 'tamaddada qalīlan'),
    w('qisqa tanaffus qilmoq', 'to take a short break', 'делать небольшой перерыв', 'أخذ استراحة قصيرة', 'kısa bir mola vermek', 'eine kurze Pause machen', 'akhadha istirāḥatan qaṣīra'),
    w('harakatda bölmoq', 'to stay active', 'сохранять активность', 'حافظ على نشاطه', 'hareketli kalmak', 'in Bewegung bleiben', 'ḥāfaẓa ʿalā nashāṭih'),
    w('vaqtida uxlagani yotmoq', 'to go to bed on time', 'ложиться спать вовремя', 'ذهب إلى النوم في الوقت المحدّد', 'zamanında yatmak', 'rechtzeitig schlafen gehen', 'dhahaba ilā an-nawmi fī al-waqti al-muḥaddad')
  ])
];

export const legacyGroupAdditions = {
  actions: [
    w('bormoq', 'to go', 'идти', 'ذهب', 'gitmek', 'gehen', 'dhahaba'),
    w('kelmoq', 'to come', 'приходить', 'جاء', 'gelmek', 'kommen', 'jāʾa'),
    w('bermoq', 'to give', 'давать', 'أعطى', 'vermek', 'geben', 'aʿṭā'),
    w('olmoq', 'to take', 'брать', 'أخذ', 'almak', 'nehmen', 'akhadha'),
    w('xohlamoq', 'to want', 'хотеть', 'أراد', 'istemek', 'wollen', 'arāda'),
    w('ehtiyoj sezmoq', 'to need', 'нуждаться', 'احتاج', 'ihtiyaç duymak', 'brauchen', 'iḥtāja'),
    w('yaşamoq', 'to live', 'жить', 'عاش', 'yaşamak', 'leben', 'ʿāsha')
  ],
  people: [
    w('kasb', 'profession', 'профессия', 'مهنة', 'meslek', 'der Beruf', 'mihna')
  ],
  'basic-positions': [
    w('bu yerda', 'here', 'здесь', 'هنا', 'burada', 'hier', 'hunā'),
    w('u yerda', 'there', 'там', 'هناك', 'orada', 'dort', 'hunāka')
  ],
  'basic-adjectives': [
    w('juda', 'very', 'очень', 'جدًّا', 'çok', 'sehr', 'jiddan'),
    w('köproq', 'more', 'больше', 'أكثر', 'daha fazla', 'mehr', 'akthar'),
    w('kamroq', 'less', 'меньше', 'أقلّ', 'daha az', 'weniger', 'aqall')
  ],
  numbers: [
    w('ön bir', 'eleven', 'одиннадцать', 'أحد عشر', 'on bir', 'elf', 'aḥada ʿashar'),
    w('ön ikki', 'twelve', 'двенадцать', 'اثنا عشر', 'on iki', 'zwölf', 'ithnā ʿashar'),
    w('ön uç', 'thirteen', 'тринадцать', 'ثلاثة عشر', 'on üç', 'dreizehn', 'thalāthata ʿashar'),
    w('ön tört', 'fourteen', 'четырнадцать', 'أربعة عشر', 'on dört', 'vierzehn', 'arbaʿata ʿashar'),
    w('ön olti', 'sixteen', 'шестнадцать', 'ستّة عشر', 'on altı', 'sechzehn', 'sittata ʿashar'),
    w('ön yetti', 'seventeen', 'семнадцать', 'سبعة عشر', 'on yedi', 'siebzehn', 'sabʿata ʿashar'),
    w('ön sakkiz', 'eighteen', 'восемнадцать', 'ثمانية عشر', 'on sekiz', 'achtzehn', 'thamāniyata ʿashar'),
    w('ön töqqiz', 'nineteen', 'девятнадцать', 'تسعة عشر', 'on dokuz', 'neunzehn', 'tisʿata ʿashar'),
    w('qirq', 'forty', 'сорок', 'أربعون', 'kırk', 'vierzig', 'arbaʿūn'),
    w('ellik', 'fifty', 'пятьдесят', 'خمسون', 'elli', 'fünfzig', 'khamsūn'),
    w('oltmiş', 'sixty', 'шестьдесят', 'ستّون', 'altmış', 'sechzig', 'sittūn'),
    w('yetmiş', 'seventy', 'семьдесят', 'سبعون', 'yetmiş', 'siebzig', 'sabʿūn'),
    w('sakson', 'eighty', 'восемьдесят', 'ثمانون', 'seksen', 'achtzig', 'thamānūn'),
    w('töqson', 'ninety', 'девяносто', 'تسعون', 'doksan', 'neunzig', 'tisʿūn')
  ],
  'plans-and-frequency': [
    w('yana', 'again', 'снова', 'مجدّدًا', 'yeniden', 'noch einmal', 'mujaddadan'),
    w('faqat', 'only', 'только', 'فقط', 'sadece', 'nur', 'faqaṭ'),
    w('balki', 'maybe', 'может быть', 'ربّما', 'belki', 'vielleicht', 'rubbamā'),
    w('hali', 'still / yet', 'всё ещё / ещё', 'ما زال / بعد', 'hâlâ / henüz', 'immer noch / noch', 'mā zāla / baʿd')
  ],
  'body-and-rest': [
    w('uxlamoq', 'to sleep', 'спать', 'نام', 'uyumak', 'schlafen', 'nāma')
  ],
  menu: [
    w('şarbat', 'juice', 'сок', 'عصير', 'meyve suyu', 'der Saft', 'ʿaṣīr'),
    w('mol göşti', 'beef', 'говядина', 'لحم البقر', 'sığır eti', 'das Rindfleisch', 'laḥmu al-baqar'),
    w('qözi göşti', 'lamb', 'ягнятина', 'لحم الحمل', 'kuzu eti', 'das Lammfleisch', 'laḥmu al-ḥamal')
  ],
  city: [
    w('şahar', 'city', 'город', 'مدينة', 'şehir', 'die Stadt', 'madīna'),
    w('qişloq', 'village', 'деревня', 'قرية', 'köy', 'das Dorf', 'qarya')
  ],
  'phone-words': [
    w('yubormoq', 'to send', 'отправлять', 'أرسل', 'göndermek', 'schicken', 'arsala')
  ]
};

export const comparisonAdditions = [
  w('köp vaqt oladigan', 'time-consuming', 'трудоёмкий', 'يستغرق وقتًا طويلًا', 'zaman alan', 'zeitaufwendig', 'yastaghriqu waqtan ṭawīlan'),
  w('xizmat körsatiş oson', 'easy to maintain', 'удобный в обслуживании', 'سهل الصيانة', 'bakımı kolay', 'wartungsfreundlich', 'sahlu aṣ-ṣiyāna'),
  w('uzoq xizmat qiladigan', 'durable', 'долговечный', 'متين', 'dayanıklı', 'langlebig', 'matīn')
].map((entry, index) => ({ ...entry, id: 'word-comparison-' + (index + 9) }));
