import { text as names, phrase as word, vocabulary } from './catalog.mjs';
import { moreWordGroups } from './more-words.mjs';
import { lessonWordGroups, lessonTopics } from './lesson-words.mjs';
import { lessonLevels } from './v2-levels.mjs';
import {
  wordsMovedTo, revisedGlosses, newWordGroups, legacyGroupAdditions, comparisonAdditions
} from './v2-words.mjs';

function group(id, level, tone, title, words) {
  return { ...vocabulary(id, level, title, words), tone };
}

const baseWordGroups = [
  group('people', 1, 'lilac', names('Odamlar', 'People', 'Люди', 'الناس', 'İnsanlar', 'Menschen'), [
    word('oila', 'family', 'семья', 'عائلة', 'aile', 'die Familie', 'ʿāʾila'),
    word('ota', 'father', 'отец', 'أب', 'baba', 'der Vater', 'ab'),
    word('ona', 'mother', 'мать', 'أمّ', 'anne', 'die Mutter', 'umm'),
    word('bola', 'child', 'ребёнок', 'طفل', 'çocuk', 'das Kind', 'ṭifl'),
    word('döst', 'friend', 'друг', 'صديق', 'arkadaş', 'der Freund', 'ṣadīq'),
    word('qöşni', 'neighbor', 'сосед', 'جار', 'komşu', 'der Nachbar', 'jār'),
    word('mehmon', 'guest', 'гость', 'ضيف', 'misafir', 'der Gast', 'ḍayf'),
    word('hamkasb', 'colleague', 'коллега', 'زميل', 'iş arkadaşı', 'der Kollege', 'zamīl')
  ]),
  // Words used from the first classroom and belongings lessons.
  group('classroom', 1, 'sky', names('Darsda', 'In class', 'На занятии', 'في الصفّ', 'Derste', 'Im Unterricht'), [
    word('dars', 'lesson', 'урок', 'درس', 'ders', 'die Unterrichtsstunde', 'dars'),
    word('daftar', 'notebook', 'тетрадь', 'دفتر', 'defter', 'das Heft', 'daftar'),
    word('qalam', 'pencil', 'карандаш', 'قلم رصاص', 'kurşun kalem', 'der Bleistift', 'qalam raṣāṣ'),
    word('kitob', 'book', 'книга', 'كتاب', 'kitap', 'das Buch', 'kitāb'),
    word('doska', 'board', 'доска', 'سبّورة', 'tahta', 'die Tafel', 'sabbūra'),
    word('öqituvçi', 'teacher', 'учитель', 'معلّم', 'öğretmen', 'der Lehrer', 'muʿallim'),
    word('talaba', 'student', 'студент', 'طالب', 'öğrenci', 'der Student', 'ṭālib'),
    word('savol', 'question', 'вопрос', 'سؤال', 'soru', 'die Frage', 'suʾāl')
  ]),
  group('home', 2, 'peach', names('Uy', 'Home', 'Дом', 'البيت', 'Ev', 'Zuhause'), [
    word('xona', 'room', 'комната', 'غرفة', 'oda', 'das Zimmer', 'ghurfa'),
    word('oşxona', 'kitchen', 'кухня', 'مطبخ', 'mutfak', 'die Küche', 'maṭbakh'),
    word('deraza', 'window', 'окно', 'نافذة', 'pencere', 'das Fenster', 'nāfidha'),
    word('eşik', 'door', 'дверь', 'باب', 'kapı', 'die Tür', 'bāb'),
    word('kalit', 'key', 'ключ', 'مفتاح', 'anahtar', 'der Schlüssel', 'miftāḥ'),
    word('stol', 'table', 'стол', 'طاولة', 'masa', 'der Tisch', 'ṭāwila'),
    word('stul', 'chair', 'стул', 'كرسيّ', 'sandalye', 'der Stuhl', 'kursī'),
    word('çiroq', 'lamp', 'лампа', 'مصباح', 'lamba', 'die Lampe', 'miṣbāḥ')
  ]),
  group('food', 3, 'mint', names('Oziq-ovqat', 'Food and drink', 'Еда и напитки', 'الطعام والشراب', 'Yiyecek ve içecek', 'Essen und Trinken'), [
    word('suv', 'water', 'вода', 'ماء', 'su', 'das Wasser', 'māʾ'),
    word('sut', 'milk', 'молоко', 'حليب', 'süt', 'die Milch', 'ḥalīb'),
    word('non', 'bread', 'хлеб', 'خبز', 'ekmek', 'das Brot', 'khubz'),
    word('olma', 'apple', 'яблоко', 'تفّاحة', 'elma', 'der Apfel', 'tuffāḥa'),
    word('tuxum', 'egg', 'яйцо', 'بيضة', 'yumurta', 'das Ei', 'bayḍa'),
    word('guruç', 'rice', 'рис', 'أرزّ', 'pirinç', 'der Reis', 'aruzz'),
    word('pişloq', 'cheese', 'сыр', 'جبن', 'peynir', 'der Käse', 'jubn'),
    word('şörva', 'soup', 'суп', 'حساء', 'çorba', 'die Suppe', 'ḥasāʾ')
  ]),
  group('city', 4, 'sky', names('Şahar', 'Around town', 'В городе', 'في المدينة', 'Şehirde', 'In der Stadt'), [
    word('köça', 'street', 'улица', 'شارع', 'sokak', 'die Straße', 'shāriʿ'),
    word('maktab', 'school', 'школа', 'مدرسة', 'okul', 'die Schule', 'madrasa'),
    word('kutubxona', 'library', 'библиотека', 'مكتبة', 'kütüphane', 'die Bibliothek', 'maktaba'),
    word('bozor', 'market', 'рынок', 'سوق', 'pazar yeri', 'der Markt', 'sūq'),
    word('dorixona', 'pharmacy', 'аптека', 'صيدلية', 'eczane', 'die Apotheke', 'ṣaydaliyya'),
    word('boğ', 'park', 'парк', 'حديقة عامّة', 'park', 'der Park', 'ḥadīqa ʿāmma'),
    word('köprik', 'bridge', 'мост', 'جسر', 'köprü', 'die Brücke', 'jisr'),
    word('avtobus bekati', 'bus stop', 'автобусная остановка', 'موقف الحافلات', 'otobüs durağı', 'die Bushaltestelle', 'mawqif al-ḥāfilāt'),
    word('manzil', 'address', 'адрес', 'عنوان', 'adres', 'die Adresse', 'ʿunwān')
  ]),
  group('travel', 5, 'sand', names('Safar', 'Travel', 'Поездки', 'السفر', 'Seyahat', 'Reisen'), [
    word('poyezd', 'train', 'поезд', 'قطار', 'tren', 'der Zug', 'qiṭār'),
    word('avtobus', 'bus', 'автобус', 'حافلة', 'otobüs', 'der Bus', 'ḥāfila'),
    word('samolyot', 'plane', 'самолёт', 'طائرة', 'uçak', 'das Flugzeug', 'ṭāʾira'),
    word('çipta', 'ticket', 'билет', 'تذكرة', 'bilet', 'das Ticket', 'tadhkira'),
    word('çamadon', 'suitcase', 'чемодан', 'حقيبة سفر', 'valiz', 'der Koffer', 'ḥaqībat safar'),
    word('pasport', 'passport', 'паспорт', 'جواز سفر', 'pasaport', 'der Reisepass', 'jawāz safar'),
    word('mehmonxona', 'hotel', 'гостиница', 'فندق', 'otel', 'das Hotel', 'funduq'),
    word('xarita', 'map', 'карта', 'خريطة', 'harita', 'die Karte', 'kharīṭa')
  ]),
  group('work', 8, 'lilac', names('Işdagi vazifalar', 'Tasks at work', 'Рабочие задачи', 'مهامّ العمل', 'İş görevleri', 'Aufgaben bei der Arbeit'), [
    word('vazifa', 'task', 'задание', 'مهمّة', 'görev', 'die Aufgabe', 'muhimma'),
    word('loyiha', 'project', 'проект', 'مشروع', 'proje', 'das Projekt', 'mashrūʿ'),
    word('jamoa', 'team', 'команда', 'فريق', 'ekip', 'das Team', 'farīq'),
    word('hisobot', 'report', 'отчёт', 'تقرير', 'rapor', 'der Bericht', 'taqrīr'),
    word('qoralama', 'draft', 'черновик', 'مسوّدة', 'taslak', 'der Entwurf', 'musawwada'),
    word('iş yuki', 'workload', 'рабочая нагрузка', 'عبء العمل', 'iş yükü', 'die Arbeitsbelastung', 'ʿibʾ al-ʿamal'),
    word('rahbar', 'manager', 'руководитель', 'مدير', 'yönetici', 'die Führungskraft', 'mudīr'),
    word('muhokama', 'discussion', 'обсуждение', 'نقاش', 'tartışma', 'die Diskussion', 'niqāsh')
  ]),
  group('time', 2, 'rose', names('Vaqt', 'Time', 'Время', 'الوقت', 'Zaman', 'Zeit'), [
    word('bugun', 'today', 'сегодня', 'اليوم', 'bugün', 'heute', 'al-yawm'),
    word('ertaga', 'tomorrow', 'завтра', 'غدًا', 'yarın', 'morgen', 'ghadan'),
    word('keça', 'yesterday', 'вчера', 'أمس', 'dün', 'gestern', 'amsi'),
    word('hozir', 'now', 'сейчас', 'الآن', 'şimdi', 'jetzt', 'al-ān'),
    word('keyinroq', 'later', 'позже', 'لاحقًا', 'daha sonra', 'später', 'lāḥiqan'),
    word('ertalab', 'in the morning', 'утром', 'في الصباح', 'sabahleyin', 'am Morgen', 'fī aṣ-ṣabāḥ'),
    word('hafta', 'week', 'неделя', 'أسبوع', 'hafta', 'die Woche', 'usbūʿ'),
    word('oy', 'month', 'месяц', 'شهر', 'ay', 'der Monat', 'shahr')
  ]),
  // Basic feelings support the Level 2 "How do you feel?" lesson.
  group('mood', 2, 'rose', names('Kayfiyat va holat', 'Mood and wellbeing', 'Настроение и самочувствие', 'المزاج والحالة', 'Ruh hâli ve sağlık', 'Stimmung und Befinden'), [
    word('xursand', 'happy', 'радостный', 'سعيد', 'mutlu', 'glücklich', 'saʿīd'),
    word('xafa', 'sad', 'грустный', 'حزين', 'üzgün', 'traurig', 'ḥazīn'),
    word('çarçagan', 'tired', 'уставший', 'متعب', 'yorgun', 'müde', 'mutʿab'),
    word('oç', 'hungry', 'голодный', 'جائع', 'aç', 'hungrig', 'jāʾiʿ'),
    word('çanqagan', 'thirsty', 'хочется пить', 'عطشان', 'susamış', 'durstig', 'ʿaṭshān'),
    word('kasal', 'ill', 'больной', 'مريض', 'hasta', 'krank', 'marīḍ')
  ]),
  // Everyday linking words appear in lessons from Level 3.
  group('linking-basics', 2, 'sand', names('Oddiy boğlovçilar', 'Basic linking words', 'Простые связующие слова', 'أدوات ربط بسيطة', 'Temel bağlaçlar', 'Einfache Bindewörter'), [
    word('va', 'and', 'и', 'و', 've', 'und', 'wa'),
    word('yoki', 'or', 'или', 'أو', 'veya', 'oder', 'aw'),
    word('lekin', 'but', 'но', 'لكن', 'ama', 'aber', 'lākin'),
    word('çunki', 'because', 'потому что', 'لأنّ', 'çünkü', 'weil', 'li-anna'),
    word('şuningdek', 'also', 'также', 'أيضًا', 'ayrıca', 'auch', 'ayḍan')
  ]),
  group('weather', 2, 'sky', names('Ob-havo', 'Weather', 'Погода', 'الطقس', 'Hava durumu', 'Wetter'), [
    word('quyoş', 'sun', 'солнце', 'شمس', 'güneş', 'die Sonne', 'shams'),
    word('bulut', 'cloud', 'облако', 'سحابة', 'bulut', 'die Wolke', 'saḥāba'),
    word('yomğir', 'rain', 'дождь', 'مطر', 'yağmur', 'der Regen', 'maṭar'),
    word('qor', 'snow', 'снег', 'ثلج', 'kar', 'der Schnee', 'thalj'),
    word('şamol', 'wind', 'ветер', 'ريح', 'rüzgâr', 'der Wind', 'rīḥ'),
    word('tuman', 'fog', 'туман', 'ضباب', 'sis', 'der Nebel', 'ḍabāb'),
    word('issiq', 'hot', 'жаркий', 'حارّ', 'sıcak', 'heiß', 'ḥārr'),
    word('sovuq', 'cold', 'холодный', 'بارد', 'soğuk', 'kalt', 'bārid')
  ]),
  group('clothes', 5, 'peach', names('Kiyimlar', 'Clothes', 'Одежда', 'الملابس', 'Giysiler', 'Kleidung'), [
    word('erkaklar köylagi', 'shirt', 'рубашка', 'قميص', 'gömlek', 'das Hemd', 'qamīṣ'),
    word('şim', 'pants', 'брюки', 'بنطال', 'pantolon', 'die Hose', 'binṭāl'),
    word('yubka', 'skirt', 'юбка', 'تنّورة', 'etek', 'der Rock', 'tannūra'),
    word('palto', 'coat', 'пальто', 'معطف', 'palto', 'der Mantel', 'miʿṭaf'),
    word('paypoq', 'sock', 'носок', 'جورب', 'çorap', 'die Socke', 'jawrab'),
    word('şarf', 'scarf', 'шарф', 'وشاح', 'atkı', 'der Schal', 'wishāḥ'),
    word('qölqop', 'glove', 'перчатка', 'قفّاز', 'eldiven', 'der Handschuh', 'quffāz'),
    word('kamar', 'belt', 'ремень', 'حزام', 'kemer', 'der Gürtel', 'ḥizām')
  ]),
  group('feelings', 6, 'rose', names('His-tuyğular', 'Feelings', 'Чувства', 'المشاعر', 'Duygular', 'Gefühle'), [
    word('xotirjam', 'calm', 'спокойный', 'هادئ', 'sakin', 'ruhig', 'hādiʾ'),
    word('xavotirlangan', 'worried', 'встревоженный', 'قلق', 'endişeli', 'besorgt', 'qaliq'),
    word('hayron qolgan', 'surprised', 'удивлённый', 'متفاجئ', 'şaşırmış', 'überrascht', 'mutafājiʾ'),
    word('minnatdor', 'grateful', 'благодарный', 'ممتنّ', 'minnettar', 'dankbar', 'mumtann'),
    word('hafsalasi pir bölgan', 'disappointed', 'разочарованный', 'خائب الأمل', 'hayal kırıklığına uğramış', 'enttäuscht', 'khāʾib al-amal'),
    word('faxrlangan', 'proud', 'гордый', 'فخور', 'gururlu', 'stolz', 'fakhūr'),
    word('sabrsiz', 'impatient', 'нетерпеливый', 'نافد الصبر', 'sabırsız', 'ungeduldig', 'nāfid aṣ-ṣabr'),
    word('uyalgan', 'embarrassed', 'смущённый', 'محرج', 'mahcup', 'verlegen', 'muḥraj')
  ]),
  group('actions', 1, 'mint', names('Harakatlar', 'Everyday actions', 'Повседневные действия', 'أفعال يومية', 'Günlük eylemler', 'Alltägliche Tätigkeiten'), [
    word('öqimoq', 'to read', 'читать', 'قرأ', 'okumak', 'lesen', 'qaraʾa'),
    word('yozmoq', 'to write', 'писать', 'كتب', 'yazmak', 'schreiben', 'kataba'),
    word('tinglamoq', 'to listen', 'слушать', 'استمع', 'dinlemek', 'zuhören', 'istamaʿa'),
    word('gapirmoq', 'to speak', 'говорить', 'تكلّم', 'konuşmak', 'sprechen', 'takallama'),
    word('söramoq', 'to ask', 'спрашивать', 'سأل', 'sormak', 'fragen', 'saʾala'),
    word('kutmoq', 'to wait', 'ждать', 'انتظر', 'beklemek', 'warten', 'intaẓara'),
    word('oçmoq', 'to open', 'открывать', 'فتح', 'açmak', 'öffnen', 'fataḥa'),
    word('yopmoq', 'to close', 'закрывать', 'أغلق', 'kapatmak', 'schließen', 'aghlaqa')
  ]),
  group('connectors', 7, 'sand', names('Boğlovçi iboralar', 'Linking words', 'Связующие слова', 'أدوات الربط', 'Bağlayıcı ifadeler', 'Verbindungswörter'), [
    word('şuning uçun', 'therefore', 'поэтому', 'لذلك', 'bu yüzden', 'deshalb', 'lidhālika'),
    word('masalan', 'for example', 'например', 'مثلًا', 'örneğin', 'zum Beispiel', 'mathalan'),
    word('şunga qaramay', 'nevertheless', 'тем не менее', 'مع ذلك', 'yine de', 'trotzdem', 'maʿa dhālika'),
    word('bundan taşqari', 'moreover', 'кроме того', 'علاوة على ذلك', 'bunun yanı sıra', 'außerdem', 'ʿilāwatan ʿalā dhālik'),
    word('aksinça', 'on the contrary', 'наоборот', 'على العكس', 'aksine', 'im Gegenteil', 'ʿalā al-ʿaks'),
    word('garçi', 'although', 'хотя', 'مع أنّ', 'her ne kadar', 'obwohl', 'maʿa anna'),
    word('natijada', 'as a result', 'в результате', 'نتيجةً لذلك', 'sonuç olarak', 'infolgedessen', 'natījatan li-dhālik'),
    word('aks holda', 'otherwise', 'иначе', 'وإلّا', 'aksi hâlde', 'sonst', 'wa-illā')
  ]),
  group('numbers', 1, 'mint', names('Sonlar', 'Numbers', 'Числа', 'الأعداد', 'Sayılar', 'Zahlen'), [
    word('bir', 'one', 'один', 'واحد', 'bir', 'eins', 'wāḥid'),
    word('ikki', 'two', 'два', 'اثنان', 'iki', 'zwei', 'ithnān'),
    word('uç', 'three', 'три', 'ثلاثة', 'üç', 'drei', 'thalātha'),
    word('tört', 'four', 'четыре', 'أربعة', 'dört', 'vier', 'arbaʿa'),
    word('beş', 'five', 'пять', 'خمسة', 'beş', 'fünf', 'khamsa'),
    word('olti', 'six', 'шесть', 'ستّة', 'altı', 'sechs', 'sitta'),
    word('yetti', 'seven', 'семь', 'سبعة', 'yedi', 'sieben', 'sabʿa'),
    word('sakkiz', 'eight', 'восемь', 'ثمانية', 'sekiz', 'acht', 'thamāniya'),
    word('töqqiz', 'nine', 'девять', 'تسعة', 'dokuz', 'neun', 'tisʿa'),
    word('ön', 'ten', 'десять', 'عشرة', 'on', 'zehn', 'ʿashara'),
    word('yigirma', 'twenty', 'двадцать', 'عشرون', 'yirmi', 'zwanzig', 'ʿishrūn'),
    word('nol', 'zero', 'ноль', 'صفر', 'sıfır', 'null', 'ṣifr'),
    word('ön beş', 'fifteen', 'пятнадцать', 'خمسة عشر', 'on beş', 'fünfzehn', 'khamsata ʿashar'),
    word('öttiz', 'thirty', 'тридцать', 'ثلاثون', 'otuz', 'dreißig', 'thalāthūn')
  ]),
  group('apartment', 2, 'peach', names('Xonalar va uy jihozlari', 'Rooms and furnishings', 'Комнаты и обстановка', 'الغرف والأثاث', 'Odalar ve ev eşyaları', 'Räume und Einrichtung'), [
    word('xonadon', 'apartment', 'квартира', 'شقّة', 'daire', 'die Wohnung', 'shaqqa'),
    word('zal', 'living room', 'гостиная', 'غرفة الجلوس', 'oturma odası', 'das Wohnzimmer', 'ghurfat al-julūs'),
    word('yotoqxona', 'bedroom', 'спальня', 'غرفة النوم', 'yatak odası', 'das Schlafzimmer', 'ghurfat an-nawm'),
    word('hammom', 'bathroom', 'ванная комната', 'حمّام', 'banyo', 'das Badezimmer', 'ḥammām'),
    word('qavat', 'floor of a building', 'этаж', 'طابق', 'kat', 'das Stockwerk', 'ṭābiq'),
    word('zina', 'stairs', 'лестница', 'درج', 'merdiven', 'die Treppe', 'daraj'),
    word('devor', 'wall', 'стена', 'جدار', 'duvar', 'die Wand', 'jidār'),
    word('javon', 'shelf', 'полка', 'رفّ', 'raf', 'das Regalbrett', 'raff')
  ]),
  group('menu', 3, 'sand', names('Menyu', 'On the menu', 'В меню', 'قائمة الطعام', 'Menüde', 'Auf der Speisekarte'), [
    word('çoy', 'tea', 'чай', 'شاي', 'çay', 'der Tee', 'shāy'),
    word('qahva', 'coffee', 'кофе', 'قهوة', 'kahve', 'der Kaffee', 'qahwa'),
    word('salat', 'salad', 'салат', 'سلطة', 'salata', 'der Salat', 'salaṭa'),
    word('tovuq göşti', 'chicken', 'курица', 'لحم الدجاج', 'tavuk eti', 'das Hähnchenfleisch', 'laḥm ad-dajāj'),
    word('baliq', 'fish', 'рыба', 'سمك', 'balık', 'der Fisch', 'samak'),
    word('şirinlik', 'dessert', 'десерт', 'حلوى', 'tatlı', 'die Nachspeise', 'ḥalwā'),
    word('şakar', 'sugar', 'сахар', 'سكّر', 'şeker', 'der Zucker', 'sukkar'),
    word('hisob', 'restaurant bill', 'счёт в ресторане', 'الحساب في المطعم', 'restoran hesabı', 'die Rechnung im Restaurant', 'al-ḥisāb fī al-maṭʿam')
  ]),
  group('days', 2, 'sky', names('Hafta kunlari', 'Days of the week', 'Дни недели', 'أيّام الأسبوع', 'Haftanın günleri', 'Wochentage'), [
    word('duşanba', 'Monday', 'понедельник', 'الاثنين', 'pazartesi', 'der Montag', 'al-ithnayn'),
    word('seşanba', 'Tuesday', 'вторник', 'الثلاثاء', 'salı', 'der Dienstag', 'ath-thulāthāʾ'),
    word('çorşanba', 'Wednesday', 'среда', 'الأربعاء', 'çarşamba', 'der Mittwoch', 'al-arbiʿāʾ'),
    word('payşanba', 'Thursday', 'четверг', 'الخميس', 'perşembe', 'der Donnerstag', 'al-khamīs'),
    word('juma', 'Friday', 'пятница', 'الجمعة', 'cuma', 'der Freitag', 'al-jumʿa'),
    word('şanba', 'Saturday', 'суббота', 'السبت', 'cumartesi', 'der Samstag', 'as-sabt'),
    word('yakşanba', 'Sunday', 'воскресенье', 'الأحد', 'pazar', 'der Sonntag', 'al-aḥad'),
    word('dam oliş kunlari', 'the weekend', 'выходные', 'عطلة نهاية الأسبوع', 'hafta sonu', 'das Wochenende', 'ʿuṭlat nihāyat al-usbūʿ')
  ]),
  group('hotel', 5, 'lilac', names('Mehmonxona jihozlari va xizmatlari', 'Hotel facilities', 'Гостиница и удобства', 'مرافق الفندق', 'Otel olanakları', 'Im Hotel'), [
    word('bron', 'reservation', 'бронь', 'حجز', 'rezervasyon', 'die Reservierung', 'ḥajz'),
    word('qabul bölimi', 'reception desk', 'стойка регистрации', 'مكتب الاستقبال', 'resepsiyon', 'die Rezeption', 'maktab al-istiqbāl'),
    word('lift', 'elevator', 'лифт', 'مصعد', 'asansör', 'der Aufzug', 'miṣʿad'),
    word('xona kaliti', 'room key', 'ключ от номера', 'مفتاح الغرفة', 'oda anahtarı', 'der Zimmerschlüssel', 'miftāḥ al-ghurfa'),
    word('balkon', 'balcony', 'балкон', 'شرفة', 'balkon', 'der Balkon', 'shurfa'),
    word('soçiq', 'towel', 'полотенце', 'منشفة', 'havlu', 'das Handtuch', 'minshafa'),
    word('yostiq', 'pillow', 'подушка', 'وسادة', 'yastık', 'das Kissen', 'wisāda'),
    word('xonani böşatiş vaqti', 'checkout time', 'время выезда', 'وقت تسجيل المغادرة', 'çıkış saati', 'die Check-out-Zeit', 'waqt tasjīl al-mughādara')
  ]),
  group('comparison', 6, 'rose', names('Taqqoslaş', 'Comparisons', 'Сравнения', 'المقارنات', 'Karşılaştırmalar', 'Vergleiche'), [
    word('arzon', 'cheap', 'дешёвый', 'رخيص', 'ucuz', 'günstig', 'rakhīṣ'),
    word('qimmat', 'expensive', 'дорогой', 'غالٍ', 'pahalı', 'teuer', 'ghālin'),
    word('tez', 'fast', 'быстрый', 'سريع', 'hızlı', 'schnell', 'sarīʿ'),
    word('sekin', 'slow', 'медленный', 'بطيء', 'yavaş', 'langsam', 'baṭīʾ'),
    word('qulay', 'convenient', 'удобный', 'مناسب', 'uygun', 'praktisch', 'munāsib'),
    word('işonçli', 'reliable', 'надёжный', 'موثوق', 'güvenilir', 'zuverlässig', 'mawthūq'),
    word('yaqin', 'near', 'близкий', 'قريب', 'yakın', 'nah', 'qarīb'),
    word('uzoq', 'far', 'далёкий', 'بعيد', 'uzak', 'weit entfernt', 'baʿīd')
  ]),
  group('instructions', 7, 'mint', names('Yöriqnoma va hujjatlar', 'Instructions and documents', 'Инструкции и документы', 'التعليمات والوثائق', 'Talimatlar ve belgeler', 'Anleitungen und Unterlagen'), [
    word('blank', 'form', 'бланк', 'استمارة', 'form', 'das Formular', 'istimāra'),
    word('imzo', 'signature', 'подпись', 'توقيع', 'imza', 'die Unterschrift', 'tawqīʿ'),
    word('muhr', 'stamp', 'печать', 'ختم', 'mühür', 'der Stempel', 'khatm'),
    word('körsatma', 'instruction', 'указание', 'تعليمات', 'talimat', 'die Anweisung', 'taʿlīmāt'),
    word('misol', 'example', 'пример', 'مثال', 'örnek', 'das Beispiel', 'mithāl'),
    word('qadam', 'step', 'шаг', 'خطوة', 'adım', 'der Schritt', 'khuṭwa'),
    word('hujjat', 'document', 'документ', 'وثيقة', 'belge', 'das Dokument', 'wathīqa'),
    word('nusxa', 'copy', 'копия', 'نسخة', 'kopya', 'die Kopie', 'nuskha')
  ]),
  group('decisions', 8, 'lilac', names('Qarorlar va rejalar', 'Decisions and plans', 'Решения и планы', 'القرارات والخطط', 'Kararlar ve planlar', 'Entscheidungen und Pläne'), [
    word('maqsad', 'goal', 'цель', 'هدف', 'hedef', 'das Ziel', 'hadaf'),
    word('ustuvor vazifa', 'priority', 'приоритет', 'أولويّة', 'öncelik', 'die Priorität', 'awlawiyya'),
    word('reja', 'plan', 'план', 'خطّة', 'plan', 'der Plan', 'khuṭṭa'),
    word('mas’uliyat', 'responsibility', 'ответственность', 'مسؤوليّة', 'sorumluluk', 'die Verantwortung', 'masʾūliyya'),
    word('qaror', 'decision', 'решение', 'قرار', 'karar', 'die Entscheidung', 'qarār'),
    word('xavf', 'risk', 'риск', 'مخاطرة', 'risk', 'das Risiko', 'mukhāṭara'),
    word('natija', 'result', 'результат', 'نتيجة', 'netice', 'das Ergebnis', 'natīja'),
    word('kelişuv', 'agreement', 'договорённость', 'اتّفاق', 'anlaşma', 'die Vereinbarung', 'ittifāq')
  ]),
  group('colors', 1, 'mint', names('Ranglar', 'Colors', 'Цвета', 'الألوان', 'Renkler', 'Farben'), [
    word('qizil', 'red', 'красный', 'أحمر', 'kırmızı', 'rot', 'aḥmar'),
    word('kök', 'blue', 'синий', 'أزرق', 'mavi', 'blau', 'azraq'),
    word('yaşil', 'green', 'зелёный', 'أخضر', 'yeşil', 'grün', 'akhḍar'),
    word('sariq', 'yellow', 'жёлтый', 'أصفر', 'sarı', 'gelb', 'aṣfar'),
    word('oq', 'white', 'белый', 'أبيض', 'beyaz', 'weiß', 'abyaḍ'),
    word('qora', 'black', 'чёрный', 'أسود', 'siyah', 'schwarz', 'aswad')
  ]),
  group('outdoors', 2, 'sky', names('Sayr va tabiat', 'Walks and nature', 'Прогулки и природа', 'التنزّه والطبيعة', 'Yürüyüş ve doğa', 'Spaziergänge und Natur'), [
    word('daryo', 'river', 'река', 'نهر', 'nehir', 'der Fluss', 'nahr'),
    word('yölak', 'path', 'тропинка', 'ممرّ', 'patika', 'der Weg', 'mamarr'),
    word('daraxt', 'tree', 'дерево', 'شجرة', 'ağaç', 'der Baum', 'shajara'),
    word('soya', 'shade', 'тень', 'ظلّ', 'gölge', 'der Schatten', 'ẓill'),
    word('skameyka', 'bench', 'скамейка', 'مقعد', 'bank', 'die Parkbank', 'maqʿad'),
    word('soyabon', 'umbrella', 'зонт', 'مظلّة', 'şemsiye', 'der Regenschirm', 'miẓalla')
  ]),
  group('bakery', 3, 'peach', names('Non va pişiriqlar', 'Bread and pastries', 'Хлеб и выпечка', 'الخبز والمعجّنات', 'Ekmek ve hamur işleri', 'Brot und Gebäck'), [
    word('baget', 'baguette', 'багет', 'باغيت', 'baget ekmek', 'das Baguette', 'bāghīt'),
    word('buloçka', 'bread roll', 'булочка', 'خبزة صغيرة', 'küçük ekmek', 'das Brötchen', 'khubza ṣaghīra'),
    word('kruassan', 'croissant', 'круассан', 'كرواسون', 'kruvasan', 'das Croissant', 'krūwāsūn'),
    word('butun donli non', 'whole-grain bread', 'цельнозерновой хлеб', 'خبز الحبوب الكاملة', 'tam tahıllı ekmek', 'das Vollkornbrot', 'khubzu al-ḥubūbi al-kāmila'),
    word('nonvoyxona', 'bakery', 'пекарня', 'مخبز', 'fırın', 'die Bäckerei', 'makhbaz'),
    word('qoğoz paket', 'paper bag', 'бумажный пакет', 'كيس ورقيّ', 'kâğıt poşet', 'die Papiertüte', 'kīs waraqī')
  ]),
  group('library', 4, 'sky', names('Kitob oliş va qaytariş', 'Borrowing books', 'Как брать и возвращать книги', 'استعارة الكتب وإعادتها', 'Kitap ödünç alma', 'Bücher ausleihen'), [
    word('kutubxona guvohnomasi', 'library card', 'читательский билет', 'بطاقة المكتبة', 'kütüphane kartı', 'der Bibliotheksausweis', 'biṭāqatu al-maktaba'),
    word('qaytariş sanasi', 'due date', 'срок возврата', 'موعد الإعادة', 'son iade tarihi', 'der Rückgabetermin', 'mawʿidu al-iʿāda'),
    word('kitob qaytariş qutisi', 'book return box', 'ящик для возврата книг', 'صندوق إعادة الكتب', 'kitap iade kutusu', 'die Bücherrückgabebox', 'ṣundūqu iʿādati al-kutub'),
    word('luğat', 'dictionary', 'словарь', 'قاموس', 'sözlük', 'das Wörterbuch', 'qāmūs'),
    word('olib turmoq', 'to borrow', 'брать на время', 'استعار', 'ödünç almak', 'ausleihen', 'istaʿāra'),
    word('olib turiş muddatini uzaytirmoq', 'to renew a loan', 'продлевать срок пользования книгой', 'مدّد مدّة الاستعارة', 'ödünç alma süresini uzatmak', 'die Ausleihe verlängern', 'maddada muddata al-istiʿāra')
  ]),
  group('coach', 5, 'sand', names('Avtovokzalda', 'At the bus station', 'На автовокзале', 'في محطّة الحافلات', 'Otogarda', 'Am Busbahnhof'), [
    word('avtovokzal', 'bus station', 'автовокзал', 'محطّة الحافلات', 'otogar', 'der Busbahnhof', 'maḥaṭṭatu al-ḥāfilāt'),
    word('tezkor qatnov', 'express service', 'экспресс-рейс', 'رحلة سريعة', 'ekspres sefer', 'die Expressverbindung', 'riḥla sarīʿa'),
    word('jönaş vaqti', 'departure time', 'время отправления', 'موعد الانطلاق', 'kalkış saati', 'die Abfahrtszeit', 'mawʿidu al-inṭilāq'),
    word('yetib keliş vaqti', 'arrival time', 'время прибытия', 'موعد الوصول', 'varış saati', 'die Ankunftszeit', 'mawʿidu al-wuṣūl'),
    word('qöşimça haq', 'extra fee', 'доплата', 'رسوم إضافيّة', 'ek ücret', 'die Zusatzgebühr', 'rusūm iḍāfiyya'),
    word('yuk bölmasi', 'luggage compartment', 'багажное отделение', 'حجرة الأمتعة', 'bagaj bölmesi', 'der Gepäckraum', 'ḥujratu al-amtiʿa')
  ]),
  group('garden', 6, 'mint', names('Boğdorçilik', 'Gardening', 'Садоводство', 'البستنة', 'Bahçecilik', 'Gärtnern'), [
    word('uruğ', 'seed', 'семя', 'بذرة', 'tohum', 'der Samen', 'badhra'),
    word('köçat', 'seedling', 'сеянец', 'شتلة', 'fide', 'der Setzling', 'shatla'),
    word('tuproq', 'soil', 'почва', 'تربة', 'toprak', 'die Erde', 'turba'),
    word('namlik', 'moisture', 'влажность', 'رطوبة', 'nem', 'die Feuchtigkeit', 'ruṭūba'),
    word('hosil', 'harvest', 'урожай', 'محصول', 'hasat', 'die Ernte', 'maḥṣūl'),
    word('suğormoq', 'to water', 'поливать', 'سقى', 'sulamak', 'gießen', 'saqā')
  ]),
  group('repairs', 7, 'sky', names('Nosozliklar va ta’mir', 'Faults and repairs', 'Неисправности и ремонт', 'الأعطال والإصلاحات', 'Arızalar ve onarımlar', 'Defekte und Reparaturen'), [
    word('jömrak', 'faucet', 'кран', 'صنبور', 'musluk', 'der Wasserhahn', 'ṣunbūr'),
    word('suv sizişi', 'water leak', 'утечка воды', 'تسرّب ماء', 'su sızıntısı', 'das Wasserleck', 'tasarrubu māʾ'),
    word('ehtiyot qism', 'spare part', 'запчасть', 'قطعة غيار', 'yedek parça', 'das Ersatzteil', 'qiṭʿatu ghiyār'),
    word('xarajatlar smetasi', 'cost estimate', 'предварительная оценка стоимости', 'تقدير التكلفة', 'tahmini maliyet', 'der Kostenvoranschlag', 'taqdīru at-taklifa'),
    word('ta’mirlaş', 'repair', 'ремонт', 'إصلاح', 'onarım', 'die Reparatur', 'iṣlāḥ'),
    word('nosozlik haqida xabar bermoq', 'to report a fault', 'сообщать о неисправности', 'أبلغ عن عطل', 'arıza bildirmek', 'einen Defekt melden', 'ablagha ʿan ʿuṭl')
  ]),
  group('meetings', 8, 'lilac', names('Kun tartibi va keyingi qadamlar', 'Agendas and next steps', 'Повестка и следующие шаги', 'جدول الأعمال والخطوات التالية', 'Gündem ve sonraki adımlar', 'Tagesordnung und nächste Schritte'), [
    word('kun tartibi', 'agenda', 'повестка дня', 'جدول الأعمال', 'gündem', 'die Tagesordnung', 'jadwalu al-aʿmāl'),
    word('yiğiliş bayonnomasi', 'meeting minutes', 'протокол совещания', 'محضر الاجتماع', 'toplantı tutanağı', 'das Sitzungsprotokoll', 'maḥḍaru al-ijtimāʿ'),
    word('taklif', 'proposal', 'предложение', 'مقترح', 'öneri', 'der Vorschlag', 'muqtaraḥ'),
    word('oçiq masala', 'unresolved issue', 'открытый вопрос', 'مسألة عالقة', 'çözüme kavuşmamış konu', 'die offene Frage', 'masʾala ʿāliqa'),
    word('oxirgi muddat', 'deadline', 'крайний срок', 'موعد نهائيّ', 'son tarih', 'die Frist', 'mawʿid nihāʾī'),
    word('keyingi qadam', 'next step', 'следующий шаг', 'الخطوة التالية', 'sonraki adım', 'der nächste Schritt', 'al-khuṭwatu at-tāliya')
  ])
];

const legacyWordGroups = [...baseWordGroups, ...moreWordGroups, ...lessonWordGroups];
const groupOwners = new Map(Object.entries(lessonTopics).flatMap(([lessonId, groups]) =>
  groups.map(id => [id, lessonId])));
const vocabularyLists = new Map([...groupOwners.keys()].map(id => [id, []]));

for (const legacy of legacyWordGroups) {
  for (const item of legacy.words) {
    const destination = wordsMovedTo[item.id] ?? legacy.id;
    const text = revisedGlosses[item.id] ? { ...item.text, ...revisedGlosses[item.id] } : item.text;
    vocabularyLists.get(destination).push({ ...item, text, v1Level: legacy.level });
  }
}
vocabularyLists.get('comparison').push(...comparisonAdditions);
for (const [id, additions] of Object.entries(legacyGroupAdditions)) {
  vocabularyLists.get(id).push(...additions);
}

export const wordGroups = legacyWordGroups.map(legacy => {
  const level = lessonLevels.get(groupOwners.get(legacy.id));
  return {
    ...legacy,
    ...vocabulary(legacy.id, level, legacy.title, vocabularyLists.get(legacy.id)),
    tone: legacy.tone,
    v1Level: legacy.level
  };
}).concat(newWordGroups.map(item =>
  vocabulary(item.id, lessonLevels.get(item.lesson), item.title,
    [...vocabularyLists.get(item.id), ...item.words])));

export const words = wordGroups.flatMap(item => item.words);
