import { phrase, text } from './catalog.mjs';
import { shuffled } from './engine.mjs';

const turn = (sceneId, index, voice, speaker, uz, en, ru, ar, tr, de, romanization) => ({
  id: sceneId + '-t' + index,
  voice,
  speaker,
  ...phrase(uz, en, ru, ar, tr, de, romanization)
});

const question = (kind, prompt, ...choices) => ({ kind, prompt, choices });

const role = {
  teacher: text('Öqituvçi', 'Teacher', 'Преподаватель', 'المعلّمة', 'Öğretmen', 'Lehrerin'),
  student: text('Talaba', 'Student', 'Студент', 'الطالب', 'Öğrenci', 'Student'),
  studentFemale: text('Talaba', 'Student', 'Студентка', 'الطالبة', 'Öğrenci', 'Studentin'),
  classmate: text('Sinfdoş', 'Classmate', 'Одногруппник', 'الزميل', 'Sınıf arkadaşı', 'Mitschüler'),
  announcer: text('E’lonçi', 'Announcer', 'Диктор', 'المذيع', 'Anons', 'Ansage'),
  announcerFemale: text('E’lonçi', 'Announcer', 'Диктор', 'المذيعة', 'Anons', 'Ansage'),
  coordinator: text('Koordinator', 'Coordinator', 'Координатор', 'المنسّق', 'Koordinatör', 'Koordinator'),
  voicemail: text('Ovozli poçta', 'Voicemail', 'Автоответчик', 'البريد الصوتيّ', 'Sesli mesaj', 'Anrufbeantworter'),
  sister: text('Opa', 'Older sister', 'Старшая сестра', 'الأخت الكبرى', 'Abla', 'Ältere Schwester'),
  friendA: text('Döst A', 'Friend A', 'Подруга', 'الصديقة', 'Arkadaş A', 'Freundin'),
  friendB: text('Döst B', 'Friend B', 'Друг', 'الصديق', 'Arkadaş B', 'Freund'),
  customer: text('Xaridor', 'Customer', 'Покупатель', 'الزبون', 'Müşteri', 'Kunde'),
  customerFemale: text('Xaridor', 'Customer', 'Покупательница', 'الزبونة', 'Müşteri', 'Kundin'),
  baker: text('Nonvoy', 'Baker', 'Пекарь', 'الخبّازة', 'Fırıncı', 'Bäckerin'),
  guest: text('Mehmon', 'Guest', 'Гостья', 'الضيفة', 'Misafir', 'Gast'),
  waiter: text('Ofitsiant', 'Waiter', 'Официант', 'النادل', 'Garson', 'Kellner'),
  patient: text('Bemor', 'Patient', 'Пациент', 'المريض', 'Hasta', 'Patient'),
  pharmacist: text('Dorixonaçi', 'Pharmacist', 'Фармацевт', 'الصيدلانية', 'Eczacı', 'Apothekerin'),
  clerk: text('Sotuvçi', 'Store clerk', 'Продавец', 'البائع', 'Satıcı', 'Verkäufer'),
  gateAgent: text('Darvoza xodimi', 'Gate agent', 'Сотрудник выхода', 'موظّفة البوّابة', 'Kapı görevlisi', 'Gate-Mitarbeiterin'),
  technician: text('Usta', 'Technician', 'Мастер', 'الفنّيّ', 'Teknisyen', 'Techniker'),
  neighbor: text('Qöşni', 'Neighbor', 'Соседка', 'الجارة', 'Komşu', 'Nachbarin'),
  gardener: text('Boğbon', 'Gardener', 'Садовник', 'البستانيّ', 'Bahçıvan', 'Gärtner'),
  colleagueA: text('Hamkasb A', 'Colleague A', 'Коллега А', 'الزميل أ', 'İş arkadaşı A', 'Kollege A'),
  colleagueB: text('Hamkasb B', 'Colleague B', 'Коллега Б', 'الزميلة ب', 'İş arkadaşı B', 'Kollegin B'),
  lead: text('Loyiha rahbari', 'Project lead', 'Руководитель проекта', 'قائد المشروع', 'Proje lideri', 'Projektleiter'),
  analyst: text('Tahlilçi', 'Analyst', 'Аналитик', 'المحلّلة', 'Analist', 'Analystin'),
  support: text('Texnik yordam', 'Tech support', 'Техподдержка', 'الدعم الفنّيّ', 'Teknik destek', 'Support'),
  researcher: text('Tadqiqotçi', 'Researcher', 'Исследователь', 'الباحث', 'Araştırmacı', 'Forscher'),
  manager: text('Menejer', 'Manager', 'Менеджер', 'المديرة', 'Yönetici', 'Managerin'),
  operations: text('Amaliyot rahbari', 'Operations lead', 'Глава операций', 'مديرة التشغيل', 'Operasyon lideri', 'Betriebsleiterin'),
  finance: text('Moliya rahbari', 'Finance lead', 'Глава финансов', 'مدير المالية', 'Finans lideri', 'Finanzleiter')
};

// Stage 6.3: 20 multi-turn listening comprehension scenes (Levels 1-20).
// Excluded from src/speech.mjs and hidden in UI until multi-voice SSML audio support ships.
export const listeningScenes = Object.freeze([
  {
    id: 'scene-first-class',
    level: 1,
    kind: 'dialogue',
    title: text('Birinçi dars', 'First class', 'Первый урок', 'الدرس الأول', 'İlk ders', 'Erster Unterricht'),
    description: text(
      'Yangi talaba dars boşlanişidan oldin öqituvçi bilan tanişadi.',
      'A new student meets the teacher before class starts.',
      'Новый студент знакомится с преподавателем перед началом урока.',
      'يتعرّف طالب جديد على المعلّمة قبل بدء الدرس.',
      'Yeni bir öğrenci dersten önce öğretmenle tanışır.',
      'Ein neuer Student lernt vor dem Unterricht die Lehrerin kennen.'
    ),
    turns: [
      turn('scene-first-class', 1, 'f', role.teacher,
        'Xayrli tong! Bu nemis tili darsi. Darsga tayyormisiz?',
        'Good morning! This is the German class. Are you ready for class?',
        'Доброе утро! Это урок немецкого языка. Вы готовы к уроку?',
        'صباح الخير! هذا درس اللغة الألمانية. هل أنت مستعدّ للدرس؟',
        'Günaydın! Bu Almanca dersi. Derse hazır mısınız?',
        'Guten Morgen! Das ist der Deutschkurs. Sind Sie bereit für den Unterricht?',
        'Ṣabāḥa al-khayr! Hādhā darsu al-lughati al-almāniyya. Hal anta mustaʿiddun lid-dars?'
      ),
      turn('scene-first-class', 2, 'm', role.student,
        'Ha, tayyorman. Ismim Nuri, Misrdanman. Uyda arabça gapiraman.',
        'Yes, I’m ready. My name is Nuri, and I’m from Egypt. I speak Arabic at home.',
        'Да, готов. Меня зовут Нури, я из Египта. Дома я говорю по-арабски.',
        'نعم، أنا مستعدّ. اسمي نوري، وأنا من مصر. أتحدّث العربية في البيت.',
        'Evet, hazırım. Adım Nuri, Mısır’danım. Evde Arapça konuşuyorum.',
        'Ja, ich bin bereit. Mein Name ist Nuri, und ich komme aus Ägypten. Zu Hause spreche ich Arabisch.',
        'Naʿam, anā mustaʿidd. Ismī Nūrī, wa-anā min Miṣr. Ataḥaddathu al-ʿarabiyyata fī al-bayt.'
      ),
      turn('scene-first-class', 3, 'f', role.teacher,
        'Tanişganimdan xursandman, Nuri. Dars hozir boşlanadi.',
        'Nice to meet you, Nuri. The class starts now.',
        'Приятно познакомиться, Нури. Урок начинается сейчас.',
        'تشرّفت بمعرفتك يا نوري. الدرس يبدأ الآن.',
        'Tanıştığımıza memnun oldum Nuri. Ders şimdi başlıyor.',
        'Schön, Sie kennenzulernen, Nuri. Der Unterricht beginnt jetzt.',
        'Tasharraftu bi-maʿrifatika yā Nūrī. Ad-darsu yabdaʾu al-ān.'
      )
    ],
    questions: [
      question('detail',
        phrase('Nuri qayerdan?', 'Where is Nuri from?', 'Откуда Нури?', 'من أين نوري؟', 'Nuri nereli?', 'Woher kommt Nuri?', 'Min ayna Nūrī?'),
        phrase('Misrdan', 'From Egypt', 'Из Египта', 'من مصر', 'Mısır’dan', 'Aus Ägypten', 'Min Miṣr'),
        phrase('Turkiyadan', 'From Turkey', 'Из Турции', 'من تركيا', 'Türkiye’den', 'Aus der Türkei', 'Min Turkiyā'),
        phrase('Germaniyadan', 'From Germany', 'Из Германии', 'من ألمانيا', 'Almanya’dan', 'Aus Deutschland', 'Min Almāniyā')
      ),
      question('inference',
        phrase('Nuri qaysi tilni örganişga kelgan?', 'Which language did Nuri come to learn?', 'Какой язык пришёл изучать Нури?', 'أيّ لغة جاء نوري ليتعلّمها؟', 'Nuri hangi dili öğrenmeye gelmiş?', 'Welche Sprache möchte Nuri hier lernen?', 'Ayya lughatin jāʾa Nūrī li-yataʿallamahā?'),
        phrase('Nemis tilini', 'German', 'Немецкий язык', 'الألمانية', 'Almanca', 'Deutsch', 'Al-almāniyya'),
        phrase('Arab tilini', 'Arabic', 'Арабский язык', 'العربية', 'Arapça', 'Arabisch', 'Al-ʿarabiyya'),
        phrase('Ingliz tilini', 'English', 'Английский язык', 'الإنجليزية', 'İngilizce', 'Englisch', 'Al-injilīziyya')
      )
    ]
  },
  {
    id: 'scene-lost-notebook',
    level: 2,
    kind: 'dialogue',
    title: text('Yöqolgan daftar', 'The missing notebook', 'Пропавшая тетрадь', 'الدفتر المفقود', 'Kayıp defter', 'Das vermisste Heft'),
    description: text(
      'Ikki talaba sinfda kök daftarni qidiradi.',
      'Two students look for a blue notebook in the classroom.',
      'Двое студентов ищут синюю тетрадь в классе.',
      'يبحث طالبان عن دفتر أزرق في الصفّ.',
      'İki öğrenci sınıfta mavi bir defteri arar.',
      'Zwei Lernende suchen im Klassenzimmer ein blaues Heft.'
    ),
    turns: [
      turn('scene-lost-notebook', 1, 'f', role.studentFemale,
        'Keçirasiz, kök daftarimni kördingizmi? Stol ustida qora qalamim bor, lekin daftar yöq.',
        'Excuse me, have you seen my blue notebook? My black pencil is on the table, but the notebook is gone.',
        'Извините, вы не видели мою синюю тетрадь? Мой чёрный карандаш на столе, а тетради нет.',
        'عفوًا، هل رأيت دفتري الأزرق؟ قلمي الأسود على الطاولة لكنّ الدفتر غير موجود.',
        'Affedersiniz, mavi defterimi gördünüz mü? Siyah kalemim masada ama defter yok.',
        'Entschuldigung, haben Sie mein blaues Heft gesehen? Mein schwarzer Bleistift liegt auf dem Tisch, aber das Heft ist weg.',
        'ʿAfwan, hal raʾayta daftarī al-azraq? Qalamī al-aswadu ʿalā aṭ-ṭāwilati lākinna ad-daftara ghayru mawjūd.'
      ),
      turn('scene-lost-notebook', 2, 'm', role.classmate,
        'Qizil daftar quti yonida, kök daftar esa stol ostidagi oq sumka içida.',
        'The red notebook is next to the box, and the blue notebook is inside the white bag under the table.',
        'Красная тетрадь рядом с коробкой, а синяя — внутри белой сумки под столом.',
        'الدفتر الأحمر بجانب الصندوق، والدفتر الأزرق داخل الحقيبة البيضاء تحت الطاولة.',
        'Kırmızı defter kutunun yanında, mavi defter ise masanın altındaki beyaz çantanın içinde.',
        'Das rote Heft liegt neben der Schachtel, und das blaue Heft ist in der weißen Tasche unter dem Tisch.',
        'Ad-daftaru al-aḥmaru bi-jānibi aṣ-ṣundūq, wad-daftaru al-azraqu dākhila al-ḥaqībati al-bayḍāʾi taḥta aṭ-ṭāwila.'
      ),
      turn('scene-lost-notebook', 3, 'f', role.studentFemale,
        'Katta rahmat! Endi ikkinçi sahifadagi javobimni öqiy olaman.',
        'Thank you very much! Now I can read my answer on page two.',
        'Большое спасибо! Теперь я смогу прочитать свой ответ на второй странице.',
        'شكرًا جزيلًا! الآن يمكنني قراءة إجابتي في الصفحة الثانية.',
        'Çok teşekkür ederim! Şimdi ikinci sayfadaki cevabımı okuyabilirim.',
        'Vielen Dank! Jetzt kann ich meine Antwort auf Seite zwei vorlesen.',
        'Shukran jazīlan! Al-āna yumkinunī qirāʾatu ijābatī fī aṣ-ṣafḥati ath-thāniya.'
      )
    ],
    questions: [
      question('detail',
        phrase('Kök daftar qayerda ekan?', 'Where was the blue notebook?', 'Где оказалась синяя тетрадь?', 'أين كان الدفتر الأزرق؟', 'Mavi defter neredeymiş?', 'Wo war das blaue Heft?', 'Ayna kāna ad-daftaru al-azraq?'),
        phrase('Oq sumka içida', 'Inside the white bag', 'В белой сумке', 'داخل الحقيبة البيضاء', 'Beyaz çantanın içinde', 'In der weißen Tasche', 'Dākhila al-ḥaqībati al-bayḍāʾ'),
        phrase('Quti yonida', 'Next to the box', 'Рядом с коробкой', 'بجانب الصندوق', 'Kutunun yanında', 'Neben der Schachtel', 'Bi-jānibi aṣ-ṣundūq'),
        phrase('Qora qalam yonida', 'On top of the desk', 'На столе рядом с карандашом', 'فوق الطاولة بجانب القلم', 'Masanın üstünde', 'Auf dem Tisch', 'Fawqa aṭ-ṭāwilati bi-jānibi al-qalam')
      ),
      question('inference',
        phrase('Talaba daftarni topgaç nima qilmoqçi?', 'What is the student about to do now that she found it?', 'Что студентка собирается сделать, найдя тетрадь?', 'ماذا ستفعل الطالبة بعدما وجدت الدفتر؟', 'Öğrenci defteri bulunca ne yapacak?', 'Was will die Studentin tun, nachdem sie das Heft gefunden hat?', 'Mādhā sa-tafʿalu aṭ-ṭālibatu baʿdamā wajadati ad-daftar?'),
        phrase('Javobini öqib beradi', 'Read her answer aloud', 'Прочитать свой ответ', 'ستقرأ إجابتها', 'Cevabını okuyacak', 'Ihre Antwort vorlesen', 'Sa-taqraʾu ijābatahā'),
        phrase('Yangi qalam sotib oladi', 'Buy a new black pencil', 'Купить новый карандаш', 'ستشتري قلمًا جديدًا', 'Yeni bir kalem alacak', 'Einen neuen Stift kaufen', 'Sa-tashtarī qalaman jadīdan'),
        phrase('Qizil daftarga yozadi', 'Write in the red notebook', 'Писать в красной тетради', 'ستكتب في الدفتر الأحمر', 'Kırmızı deftere yazacak', 'Ins rote Heft schreiben', 'Sa-taktubu fī ad-daftari al-aḥmar')
      )
    ]
  },
  {
    id: 'scene-schedule-notice',
    level: 3,
    kind: 'announcement',
    title: text('Jadval e’loni', 'Schedule announcement', 'Объявление о расписании', 'إعلان الجدول', 'Program duyurusu', 'Stundenplan-Durchsage'),
    description: text(
      'Maktab e’loni bugungi dars vaqti va yangi daftar narxini bildiradi.',
      'A school announcement gives today’s class time and notebook price.',
      'Школьное объявление сообщает время сегодняшнего урока и цену тетради.',
      'يوضّح إعلان المدرسة موعد درس اليوم وسعر الدفتر الجديد.',
      'Okul duyurusu bugünkü dersin saatini ve yeni defter fiyatını bildirir.',
      'Eine Durchsage nennt die heutige Unterrichtszeit und den Heftpreis.'
    ),
    turns: [
      turn('scene-schedule-notice', 1, 'f', role.announcerFemale,
        'Diqqat! Bugun beşinçi may, ertalab yomğir yoğdi, lekin soat beşda darsimiz vaqtida boşlanadi.',
        'Attention! Today is May 5; it rained this morning, yet our class still starts on time at five.',
        'Внимание! Сегодня пятое мая, утром шёл дождь, но наш урок всё равно начнётся вовремя в пять.',
        'انتباه! اليوم الخامس من مايو، أمطرت هذا الصباح، لكنّ درسنا سيبدأ في موعده في الخامسة.',
        'Dikkat! Bugün beş Mayıs, sabah yağmur yağdı ama dersimiz yine de saat beşte zamanında başlıyor.',
        'Achtung! Heute ist der fünfte Mai; heute Morgen hat es geregnet, doch unser Unterricht beginnt pünktlich um fünf.',
        'Intibāh! Al-yawmu al-khāmisu min Māyū, amṭarat hādhā aṣ-ṣabāḥ, lākinna darsanā sa-yabdaʾu fī mawʿidihi fī al-khāmisa.'
      ),
      turn('scene-schedule-notice', 2, 'm', role.coordinator,
        'Yangi daftar ön beş yevro turadi. Juma kuni böş vaqtingiz bölsa, röyxatga yoziling.',
        'The new notebook costs fifteen euros. If you’re free on Friday, please sign up.',
        'Новая тетрадь стоит пятнадцать евро. Если вы свободны в пятницу, запишитесь в список.',
        'يكلف الدفتر الجديد خمسة عشر يورو. إذا كنت متفرّغًا يوم الجمعة، سجّل اسمك.',
        'Yeni defter on beş avro tutuyor. Cuma günü boşsanız listeye kaydolun.',
        'Das neue Heft kostet fünfzehn Euro. Wenn Sie am Freitag Zeit haben, tragen Sie sich bitte ein.',
        'Yukallifu ad-daftaru al-jadīdu khamsata ʿashara yūrū. Idhā kunta mutafarrighan yawma al-jumuʿa, sajjil ismak.'
      )
    ],
    questions: [
      question('detail',
        phrase('Yangi daftar qança turadi?', 'How much does the new notebook cost?', 'Сколько стоит новая тетрадь?', 'كم يكلّف الدفتر الجديد؟', 'Yeni defter ne kadar?', 'Wie viel kostet das neue Heft?', 'Kam yukallifu ad-daftaru al-jadīd?'),
        phrase('Ön beş yevro', 'Fifteen euros', 'Пятнадцать евро', 'خمسة عشر يورو', 'On beş avro', 'Fünfzehn Euro', 'Khamsata ʿashara yūrū'),
        phrase('Yigirma beş yevro', 'Twenty-five euros', 'Двадцать пять евро', 'خمسة وعشرون يورو', 'Yirmi beş avro', 'Fünfundzwanzig Euro', 'Khamsatun wa-ʿishrūna yūrū'),
        phrase('Bir yuz yevro', 'One hundred euros', 'Сто евро', 'مئة يورو', 'Yüz avro', 'Einhundert Euro', 'Miʾatu yūrū')
      ),
      question('inference',
        phrase('Yomğir sababli dars qoldirildimi?', 'Was the class canceled because of the rain?', 'Отменили ли урок из-за дождя?', 'هل أُلغي الدرس بسبب المطر؟', 'Yağmur yüzünden ders iptal edildi mi?', 'Fällt der Unterricht wegen des Regens aus?', 'Hal ulghiya ad-darsu bi-sababi al-maṭar?'),
        phrase('Yöq, soat beşda böladi', 'No, it still starts at five', 'Нет, он начнётся в пять', 'لا، سيبدأ في الخامسة', 'Hayır, saat beşte başlıyor', 'Nein, er beginnt um fünf', 'Lā, sa-yabdaʾu fī al-khāmisa'),
        phrase('Ha, juma kuniga köçirildi', 'Yes, it moved to Friday', 'Да, его перенесли на пятницу', 'نعم، أُجّل إلى يوم الجمعة', 'Evet, cumaya ertelendi', 'Ja, er wurde auf Freitag verschoben', 'Naʿam, ujjila ilā yawmi al-jumuʿa'),
        phrase('Ha, bir soat keç boşlanadi', 'Yes, it starts an hour later', 'Да, он начнётся на час позже', 'نعم، سيبدأ بعد ساعة', 'Evet, bir saat geç başlayacak', 'Ja, er beginnt eine Stunde später', 'Naʿam, sa-yabdaʾu baʿda sāʿa')
      )
    ]
  },
  {
    id: 'scene-saturday-voicemail',
    level: 4,
    kind: 'voicemail',
    title: text('Şanba kungi ovozli xabar', 'Saturday voicemail', 'Голосовое сообщение в субботу', 'رسالة صوتية يوم السبت', 'Cumartesi sesli mesajı', 'Sprachnachricht am Samstag'),
    description: text(
      'Opa uy işlarini bitirgani va ota-onasinikiga boriş haqida ovozli xabar qoldiradi.',
      'An older sister leaves a voicemail about chores and visiting their parents.',
      'Старшая сестра оставляет голосовое сообщение о домашних делах и поездке к родителям.',
      'تترك الأخت الكبرى رسالة صوتية عن أعمال المنزل وزيارة الوالدين.',
      'Bir abla ev işleri ve anne babalarını ziyaret hakkında sesli mesaj bırakır.',
      'Eine ältere Schwester hinterlässt eine Nachricht über Hausarbeit und einen Besuch bei den Eltern.'
    ),
    turns: [
      turn('scene-saturday-voicemail', 1, 'm', role.voicemail,
        'Salom, bu Karimning ovozli poçtasi. Iltimos, qisqa xabar qoldiring.',
        'Hello, you’ve reached Karim’s voicemail. Please leave a short message.',
        'Здравствуйте, это голосовой ящик Карима. Пожалуйста, оставьте короткое сообщение.',
        'مرحبًا، هذا البريد الصوتيّ لكريم. من فضلك اترك رسالة قصيرة.',
        'Merhaba, Karim’in sesli mesajına ulaştınız. Lütfen kısa bir mesaj bırakın.',
        'Hallo, hier ist die Mailbox von Karim. Bitte hinterlassen Sie eine kurze Nachricht.',
        'Marḥaban, hādhā al-barīdu aṣ-ṣawtiyyu li-Karīm. Min faḍlika utruk risālatan qaṣīra.'
      ),
      turn('scene-saturday-voicemail', 2, 'f', role.sister,
        'Salom Karim, men opangman. Bugun kir yuvib, xonamni yiğiştirib böldim. Ertaga ota-onamiznikiga birga boramizmi?',
        'Hi Karim, it’s your older sister. I finished the laundry and tidied my room today. Want to visit our parents together tomorrow?',
        'Привет, Карим, это твоя сестра. Я сегодня постирала и убрала комнату. Поедем завтра вместе к родителям?',
        'مرحبًا كريم، أنا أختك الكبرى. أنهيت غسيل الملابس وترتيب غرفتي اليوم. هل نزور والدينا معًا غدًا؟',
        'Merhaba Karim, ben ablan. Bugün çamaşırları yıkadım ve odamı topladım. Yarın annemlere birlikte gidelim mi?',
        'Hallo Karim, hier ist deine Schwester. Ich habe heute die Wäsche gewaschen und mein Zimmer aufgeräumt. Besuchen wir morgen zusammen unsere Eltern?',
        'Marḥaban Karīm, anā ukhtuka al-kubrā. Anhaytu ghasīla al-malābisi wa-tartība ghurfatī al-yawm. Hal nazūru wālidaynā maʿan ghadan?'
      )
    ],
    questions: [
      question('detail',
        phrase('Opa bugun qaysi uy işlarini bitirgan?', 'Which chores did the sister finish today?', 'Какие домашние дела сестра закончила сегодня?', 'ما الأعمال المنزلية التي أنهتها الأخت اليوم؟', 'Abla bugün hangi ev işlerini bitirmiş?', 'Welche Hausarbeit hat die Schwester heute erledigt?', 'Mā al-aʿmālu al-manziliyyatu allatī anhathā al-ukhtu al-yawm?'),
        phrase('Kir yuvdi va xonasini yiğiştirdi', 'Laundry and tidying her room', 'Стирку и уборку комнаты', 'الغسيل وترتيب الغرفة', 'Çamaşır ve oda toplama', 'Wäsche und Zimmeraufräumen', 'Al-ghasīla wa-tartība al-ghurfa'),
        phrase('Pol yuvdi va dasturxon tuzdi', 'Mopping the floor and setting the table', 'Мытьё пола и накрывание стола', 'مسح الأرض وإعداد المائدة', 'Yer silme ve sofra kurma', 'Bodenwischen und Tischdecken', 'Masḥa al-arḍi wa-iʿdāda al-māʾida'),
        phrase('Gullarni suğordi va axlat çiqardi', 'Watering flowers and taking out trash', 'Полив цветов и вынос мусора', 'سقي الزهور وإخراج القمامة', 'Çiçek sulama ve çöp çıkarma', 'Blumengießen und Müllrausbringen', 'Saqya az-zuhūri wa-ikhrāja al-qumāma')
      ),
      question('inference',
        phrase('Xabar yuborilgan paytda Karim qönğiroqqa javob berdimi?', 'Did Karim answer the phone when she called?', 'Ответил ли Карим на звонок?', 'هل ردّ كريم على المكالمة؟', 'Karim aramaya cevap verdi mi?', 'Hat Karim den Anruf angenommen?', 'Hal radda Karīmun ʿalā al-mukālama?'),
        phrase('Yöq, ovozli poçta ulandi', 'No, it went to voicemail', 'Нет, ответил автоответчик', 'لا، تحوّلت إلى البريد الصوتيّ', 'Hayır, sesli mesaja düştü', 'Nein, die Mailbox ging ran', 'Lā, taḥawwalat ilā al-barīdi aṣ-ṣawtiyy'),
        phrase('Ha, darhol rozi böldi', 'Yes, he agreed right away', 'Да, он сразу согласился', 'نعم، وافق على الفور', 'Evet, hemen kabul etti', 'Ja, er hat sofort zugesagt', 'Naʿam, wāfaqa ʿalā al-fawr'),
        phrase('Ha, ertaga band ekanini aytdi', 'Yes, he said he was busy', 'Да, он сказал, что занят', 'نعم، قال إنّه مشغول غدًا', 'Evet, meşgul olduğunu söyledi', 'Ja, er sagte, er habe keine Zeit', 'Naʿam, qāla innahu mashghūlun ghadan')
      )
    ]
  },
  {
    id: 'scene-river-walk',
    level: 5,
    kind: 'dialogue',
    title: text('Daryo böyidagi sayr', 'A walk along the river', 'Прогулка вдоль реки', 'نزهة على ضفّة النهر', 'Nehir boyunca yürüyüş', 'Spaziergang am Fluss'),
    description: text(
      'Ikki döst yakşanba kungi sayr va ob-havoni muhokama qiladi.',
      'Two friends discuss a Sunday walk and the weather.',
      'Двое друзей обсуждают воскресную прогулку и погоду.',
      'يناقش صديقان نزهة يوم الأحد وحالة الطقس.',
      'İki arkadaş pazar yürüyüşünü ve havayı konuşur.',
      'Zwei Freunde besprechen einen Sonntagsspaziergang und das Wetter.'
    ),
    turns: [
      turn('scene-river-walk', 1, 'f', role.friendA,
        'Bugun iliq, lekin işdan keyin biroz çarçadim. Daryo böyida qisqa sayr qilaylikmi?',
        'It’s warm today, though I’m a little tired after work. Shall we take a short walk along the river?',
        'Сегодня тепло, хотя после работы я немного устала. Прогуляемся немного вдоль реки?',
        'الجوّ دافئ اليوم، مع أنّني متعبة قليلًا بعد العمل. هل نتمشّى قليلًا على ضفّة النهر؟',
        'Bugün hava ılık ama işten sonra biraz yorgunum. Nehir boyunca kısa bir yürüyüş yapalım mı?',
        'Heute ist es warm, obwohl ich nach der Arbeit etwas müde bin. Wollen wir kurz am Fluss spazieren gehen?',
        'Al-jawwu dāfiʾun al-yawm, maʿa annanī mutʿabatun qalīlan baʿda al-ʿamal. Hal natamashshā qalīlan ʿalā ḍiffati an-nahr?'
      ),
      turn('scene-river-walk', 2, 'm', role.friendB,
        'Yaxşi fikr. Soyabon va bir şişa suv ham olaylik; daraxtlar soyasida ötiramiz.',
        'Good idea. Let’s take an umbrella and some water too; we can sit in the shade of the trees.',
        'Хорошая мысль. Возьмём зонт и воду, посидим в тени деревьев.',
        'فكرة جيّدة. لنأخذ المظلّة وبعض الماء أيضًا، ويمكننا الجلوس في ظلّ الأشجار.',
        'İyi fikir. Şemsiye ve biraz su da alalım; ağaçların gölgesinde otururuz.',
        'Gute Idee. Nehmen wir einen Regenschirm und etwas Wasser mit; wir können im Schatten der Bäume sitzen.',
        'Fikra jayyida. Li-naʾkhudhi al-miẓallata wa-baʿḍa al-māʾi ayḍan, wa-yumkinunā al-julūsu fī ẓilli al-ashjār.'
      ),
      turn('scene-river-walk', 3, 'f', role.friendA,
        'Ajoyib, yomğir yoğib qolsa, darhol uyga qaytamiz.',
        'Great, and if it starts to rain, we’ll head straight home.',
        'Отлично, а если пойдёт дождь, сразу пойдём домой.',
        'رائع، وإذا بدأ المطر نعود فورًا إلى البيت.',
        'Harika, yağmur başlarsa hemen eve döneriz.',
        'Super, und falls es regnet, gehen wir sofort nach Hause.',
        'Rāʾiʿ, wa-idhā badaʾa al-maṭaru naʿūdu fawran ilā al-bayt.'
      )
    ],
    questions: [
      question('detail',
        phrase('Ular qayerda ötirişni rejalaştiryapti?', 'Where do they plan to sit?', 'Где они планируют посидеть?', 'أين يخطّطان للجلوس؟', 'Nerede oturmayı planlıyorlar?', 'Wo wollen sie sitzen?', 'Ayna yukhaṭṭiṭāni lil-julūs?'),
        phrase('Daraxtlar soyasida', 'In the shade of the trees', 'В тени деревьев', 'في ظلّ الأشجار', 'Ağaçların gölgesinde', 'Im Schatten der Bäume', 'Fī ẓilli al-ashjār'),
        phrase('Kafeda', 'At a cafe', 'В кафе', 'في مقهى', 'Bir kafede', 'In einem Café', 'Fī maqhā'),
        phrase('Uy oşxonasida', 'In the kitchen at home', 'Дома на кухне', 'في المطبخ بالبيت', 'Evde mutfakta', 'Zu Hause in der Küche', 'Fī al-maṭbakhi bil-bayt')
      ),
      question('inference',
        phrase('Nega ular soyabon olib ketmoqçi?', 'Why are they bringing an umbrella?', 'Зачем они берут с собой зонт?', 'لماذا يأخذان المظلّة معهما؟', 'Neden yanlarına şemsiye alıyorlar?', 'Warum nehmen sie einen Regenschirm mit?', 'Limādhā yaʾkhudhāni al-miẓallata maʿahumā?'),
        phrase('Yomğir yoğişi ehtimoli bor', 'It might rain later', 'Может пойти дождь', 'لأنّ المطر قد يهطل', 'Yağmur yağma ihtimali var', 'Es könnte später regnen', 'Li-anna al-maṭara qad yahṭil'),
        phrase('Hozir kuçli yomğir yoğyapti', 'It is raining heavily right now', 'Сейчас идёт сильный дождь', 'المطر ينهمر بقوّة الآن', 'Şu an şiddetli yağmur yağıyor', 'Es regnet gerade stark', 'Al-maṭaru yanhamiru bi-quwwatin al-ān'),
        phrase('Daraxtlar soyasi yöq', 'There is no shade by the river', 'У реки совсем нет тени', 'لا يوجد ظلّ عند النهر', 'Nehir kenarında gölge yok', 'Am Fluss gibt es keinen Schatten', 'Lā yūjadu ẓillun ʿinda an-nahr')
      )
    ]
  },
  {
    id: 'scene-bakery-order',
    level: 6,
    kind: 'dialogue',
    title: text('Nonvoyxonada', 'At the bakery', 'В пекарне', 'في المخبز', 'Fırında', 'In der Bäckerei'),
    description: text(
      'Xaridor nonvoyxonada non va kruassan tanlaydi.',
      'A customer chooses bread and croissants at the bakery.',
      'Покупатель выбирает хлеб и круассаны в пекарне.',
      'يختار زبون الخبز والكرواسون في المخبز.',
      'Bir müşteri fırında ekmek ve kruvasan seçer.',
      'Ein Kunde wählt in der Bäckerei Brot und Croissants aus.'
    ),
    turns: [
      turn('scene-bakery-order', 1, 'm', role.customer,
        'Assalomu alaykum! Bu baget bugun pişirilganmi?',
        'Hello! Was this baguette baked today?',
        'Здравствуйте! Этот багет испекли сегодня?',
        'مرحبًا! هل خُبز هذا الباغيت اليوم؟',
        'Merhaba! Bu baget bugün mü pişti?',
        'Hallo! Wurde dieses Baguette heute gebacken?',
        'Marḥaban! Hal khubiza hādhā al-bāghītu al-yawm?'
      ),
      turn('scene-bakery-order', 2, 'f', role.baker,
        'Ha, yarim soat oldin peçdan çiqdi. Kesib beraymi?',
        'Yes, it came out of the oven half an hour ago. Would you like me to slice it?',
        'Да, его достали из печи полчаса назад. Нарезать вам его?',
        'نعم، خرج من الفرن قبل نصف ساعة. هل أقطّعه لك؟',
        'Evet, yarım saat önce fırından çıktı. Dilimlememi ister misiniz?',
        'Ja, es kam vor einer halben Stunde aus dem Ofen. Soll ich es schneiden?',
        'Naʿam, kharaja mina al-furni qabla niṣfi sāʿa. Hal uqaṭṭiʿuhu lak?'
      ),
      turn('scene-bakery-order', 3, 'm', role.customer,
        'Ha, yarimta bagetni yupqa kesib bering, yana ikkita kruassan ham olaman.',
        'Yes, please slice half a baguette thinly, and I’ll also take two croissants.',
        'Да, нарежьте, пожалуйста, полбагета тонко, и я ещё возьму два круассана.',
        'نعم، قطّعي لي نصف باغيت شرائح رفيعة من فضلك، وسآخذ أيضًا كرواسونين.',
        'Evet, yarım bageti ince dilimleyin lütfen, ayrıca iki kruvasan da alacağım.',
        'Ja, schneiden Sie bitte ein halbes Baguette dünn, und ich nehme noch zwei Croissants.',
        'Naʿam, qaṭṭiʿī lī niṣfa bāghītin sharāʾiḥa rafīʿatan min faḍlik, wa-sa-ākhudhu ayḍan kurwāsūnayn.'
      ),
      turn('scene-bakery-order', 4, 'f', role.baker,
        'Marhamat, hammasini qoğoz xaltaga solib qöydim.',
        'Here you go, I put everything into a paper bag.',
        'Пожалуйста, я сложила всё в бумажный пакет.',
        'تفضّل، وضعت كلّ شيء في كيس ورقيّ.',
        'Buyurun, hepsini kâğıt torbaya koydum.',
        'Bitte schön, ich habe alles in eine Papiertüte gelegt.',
        'Tafaḍḍal, waḍaʿtu kulla shayʾin fī kīsin waraqiyy.'
      )
    ],
    questions: [
      question('detail',
        phrase('Xaridor bagetdan qança oldi?', 'How much baguette did the customer take?', 'Сколько багета взял покупатель?', 'كم أخذ الزبون من الباغيت؟', 'Müşteri ne kadar baget aldı?', 'Wie viel Baguette hat der Kunde genommen?', 'Kam akhadha az-zabūnu mina al-bāghīt?'),
        phrase('Yarimta baget', 'Half a baguette', 'Полбагета', 'نصف باغيت', 'Yarım baget', 'Ein halbes Baguette', 'Niṣfa bāghīt'),
        phrase('Ikkita butun baget', 'Two whole baguettes', 'Два целых багета', 'باغيتان كاملان', 'İki tam baget', 'Zwei ganze Baguettes', 'Bāghītāni kāmilān'),
        phrase('Bir kilo non', 'A kilo of whole-grain bread', 'Килограмм хлеба', 'كيلو من الخبز', 'Bir kilo tam buğday ekmeği', 'Ein Kilo Vollkornbrot', 'Kīlū mina al-khubz')
      ),
      question('inference',
        phrase('Bagetning holati haqida nimani tuşuniş mumkin?', 'What can you tell about the baguette?', 'Что можно сказать о багете?', 'ماذا نستنتج عن الباغيت؟', 'Baget hakkında ne söylenebilir?', 'Was lässt sich über das Baguette sagen?', 'Mādhā nastantiju ʿani al-bāghīt?'),
        phrase('U juda yangi va issiq', 'It is very fresh', 'Он очень свежий', 'إنّه طازج جدًّا', 'Çok taze', 'Es ist ganz frisch', 'Innahu ṭāzijun jiddan'),
        phrase('U keça pişirilgan', 'It was baked yesterday', 'Его испекли вчера', 'خُبز بالأمس', 'Dün pişirilmiş', 'Es wurde gestern gebacken', 'Khubiza bil-ams'),
        phrase('Uning içida pişloq bor', 'It has cheese inside', 'Внутри него сыр', 'بداخله جبن', 'İçinde peynir var', 'Es ist mit Käse gefüllt', 'Bi-dākhilihi jubn')
      )
    ]
  },
  {
    id: 'scene-cafe-allergy',
    level: 7,
    kind: 'dialogue',
    title: text('Allergiya va buyurtma', 'Allergy and order', 'Аллергия и заказ', 'الحساسية والطلب', 'Alerji ve sipariş', 'Allergie und Bestellung'),
    description: text(
      'Mehmon restoranda yonğoqsiz taom va alohida sous söraydi.',
      'A guest asks for a nut-free dish and sauce on the side.',
      'Гостья просит блюдо без орехов и соус отдельно.',
      'تطلب ضيفة طبقًا خاليًا من المكسّرات وصلصة على حدة.',
      'Bir misafir kuruyemişsiz yemek ve ayrı sos ister.',
      'Ein Gast bittet um ein Gericht ohne Nüsse und getrennte Soße.'
    ),
    turns: [
      turn('scene-cafe-allergy', 1, 'f', role.guest,
        'Keçirasiz, mening yonğoqqa allergiyam bor. Sabzavotli şörvada yonğoq yöqmi?',
        'Excuse me, I’m allergic to nuts. Does the vegetable soup contain nuts?',
        'Извините, у меня аллергия на орехи. В овощном супе нет орехов?',
        'عفوًا، لديّ حساسية من المكسّرات. هل يحتوي حساء الخضار على مكسّرات؟',
        'Affedersiniz, kuruyemişe alerjim var. Sebze çorbasında kuruyemiş var mı?',
        'Entschuldigung, ich bin allergisch gegen Nüsse. Enthält die Gemüsesuppe Nüsse?',
        'ʿAfwan, ladayya ḥasāsiyyatun mina al-mukassarāt. Hal yaḥtawī ḥasāʾu al-khuḍāri ʿalā mukassarāt?'
      ),
      turn('scene-cafe-allergy', 2, 'm', role.waiter,
        'Yöq, unda yonğoq yöq va u aççiq ham emas. Yoniga gurunç olib kelaymi?',
        'No, it has no nuts and it isn’t spicy either. Would you like rice with it?',
        'Нет, орехов в нём нет, и он не острый. Принести к нему рис?',
        'لا، لا يحتوي على مكسّرات وليس حارًّا أيضًا. هل أحضر لك أرزًا معه؟',
        'Hayır, içinde kuruyemiş yok ve acı da değil. Yanında pilav getireyim mi?',
        'Nein, sie enthält keine Nüsse und ist auch nicht scharf. Soll ich Reis dazu bringen?',
        'Lā, lā yaḥtawī ʿalā mukassarātin wa-laysa ḥārran ayḍan. Hal uḥḍiru laki aruzzan maʿah?'
      ),
      turn('scene-cafe-allergy', 3, 'f', role.guest,
        'Ha, iltimos, sousni alohida qöying va olib ketişga alohida qutiga solib bering.',
        'Yes please, serve the sauce separately and pack it in a separate box to go.',
        'Да, пожалуйста, подайте соус отдельно и сложите всё с собой в отдельную коробку.',
        'نعم من فضلك، ضع الصلصة منفصلة وغلّفه في علبة منفصلة سفريًّا.',
        'Evet lütfen, sosu ayrı koyun ve paket olarak ayrı bir kutuya yerleştirin.',
        'Ja bitte, geben Sie die Soße extra und packen Sie es zum Mitnehmen getrennt ein.',
        'Naʿam min faḍlik, ḍaʿi aṣ-ṣalṣata munfaṣilatan wa-ghallif-hu fī ʿulbatin munfaṣilatin safariyyan.'
      ),
      turn('scene-cafe-allergy', 4, 'm', role.waiter,
        'Albatta, beş daqiqada tayyor böladi, qoşiq ham solib qöyaman.',
        'Of course, it will be ready in five minutes, and I’ll include a spoon too.',
        'Конечно, через пять минут будет готово, и я положу ложку.',
        'بالتأكيد، سيكون جاهزًا خلال خمس دقائق، وسأضع ملعقة أيضًا.',
        'Elbette, beş dakikada hazır olur, yanına kaşık da koyarım.',
        'Gern, in fünf Minuten ist es fertig, und ich lege auch einen Löffel dazu.',
        'Bi-t-taʾkīd, sa-yakūnu jāhizan khilāla khamsi daqāʾiq, wa-sa-aḍaʿu milʿaqatan ayḍan.'
      )
    ],
    questions: [
      question('detail',
        phrase('Buyurtma neça daqiqada tayyor böladi?', 'How soon will the order be ready?', 'Через сколько минут заказ будет готов?', 'متى سيكون الطلب جاهزًا؟', 'Sipariş kaç dakikada hazır olacak?', 'In wie vielen Minuten ist die Bestellung fertig?', 'Matā sa-yakūnu aṭ-ṭalabu jāhizan?'),
        phrase('Beş daqiqada', 'In five minutes', 'Через пять минут', 'خلال خمس دقائق', 'Beş dakikada', 'In fünf Minuten', 'Khilāla khamsi daqāʾiq'),
        phrase('Yigirma daqiqada', 'In twenty minutes', 'Через двадцать минут', 'خلال عشرين دقيقة', 'Yirmi dakikada', 'In zwanzig Minuten', 'Khilāla ʿishrīna daqīqa'),
        phrase('Yarim soatda', 'In half an hour', 'Через полчаса', 'خلال نصف ساعة', 'Yarım saatte', 'In einer halben Stunde', 'Khilāla niṣfi sāʿa')
      ),
      question('inference',
        phrase('Mehmon taomni qayerda yemoqçi?', 'Where does the guest plan to eat the meal?', 'Где гостья собирается съесть этот обед?', 'أين تنوي الضيفة تناول الوجبة؟', 'Misafir yemeği nerede yiyecek?', 'Wo möchte der Gast das Essen essen?', 'Ayna tanwī aḍ-ḍayfatu tanāwula al-wajba?'),
        phrase('Restorandan taşqarida', 'Somewhere else, not at the table', 'Не в ресторане, а с собой', 'خارج المطعم', 'Restoran dışında', 'Nicht im Restaurant, sondern unterwegs', 'Khārija al-maṭʿam'),
        phrase('Şu restoranda stol yonida', 'Right there at a table', 'За столиком в ресторане', 'على طاولة داخل المطعم', 'Restorandaki masada', 'Direkt am Tisch im Restaurant', 'ʿAlā ṭāwilatin dākhila al-maṭʿam'),
        phrase('Faqat şirinlikdan keyin', 'Only after choosing dessert', 'Только после десерта', 'بعد اختيار الحلوى فقط', 'Sadece tatlıdan sonra', 'Erst nach dem Nachtisch', 'Baʿda ikhtiyāri al-ḥalwā faqaṭ')
      )
    ]
  },
  {
    id: 'scene-subway-transfer',
    level: 8,
    kind: 'announcement',
    title: text('Metro bekati e’loni', 'Subway transfer announcement', 'Объявление о пересадке в метро', 'إعلان التبديل في المترو', 'Metro aktarma duyurusu', 'U-Bahn-Umsteigeansage'),
    description: text(
      'Metroda markaziy kutubxonaga ötiş va çiqiş haqida e’lon beriladi.',
      'A transit announcement explains how to transfer for the central library.',
      'Объявление в метро объясняет, как пересесть к центральной библиотеке.',
      'يوضح إعلان في المترو كيفية التبديل للوصول إلى المكتبة المركزية.',
      'Metro duyurusu merkez kütüphaneye aktarmayı ve çıkışı açıklar.',
      'Eine Durchsage erklärt den Umstieg und Ausgang zur Zentralbibliothek.'
    ),
    turns: [
      turn('scene-subway-transfer', 1, 'm', role.announcer,
        'Keyingi bekat — Markaziy maydon. Şahar kutubxonasi uçun şu bekatda tuşib, uçinçi tramvayga öting.',
        'Next stop: Central Square. For the city library, get off here and transfer to tram three.',
        'Следующая станция — Центральная площадь. Чтобы доехать до городской библиотеки, выходите здесь и пересаживайтесь на третий трамвай.',
        'المحطّة القادمة: الساحة المركزية. للوصول إلى مكتبة المدينة، انزل هنا وانتقل إلى الترام رقم ثلاثة.',
        'Sonraki durak: Merkez Meydan. Şehir kütüphanesi için burada inip üç numaralı tramvaya aktarma yapın.',
        'Nächster Halt: Zentralplatz. Für die Stadtbibliothek steigen Sie hier aus und nehmen die Straßenbahn drei.',
        'Al-maḥaṭṭatu al-qādima: as-Sāḥatu al-Markaziyya. Lil-wuṣūli ilā maktabati al-madīna, inzil hunā wa-ntaqil ilā at-trāmi raqmi thalātha.'
      ),
      turn('scene-subway-transfer', 2, 'f', role.announcerFemale,
        'Öngdagi lift ta’mirda. Kiriş bino orqasida, zinapoya esa çap tomonda joylaşgan.',
        'The elevator on the right is under repair. The entrance is at the back of the building, and the stairs are on the left.',
        'Лифт справа на ремонте. Вход находится сзади здания, а лестница — слева.',
        'المصعد على اليمين قيد الصيانة. المدخل في خلف المبنى، والدرج على اليسار.',
        'Sağdaki asansör bakımda. Giriş binanın arkasında, merdiven ise sol tarafta.',
        'Der Aufzug rechts wird gewartet. Der Eingang liegt hinter dem Gebäude, die Treppe befindet sich links.',
        'Al-miṣʿadu ʿalā al-yamīni qayda aṣ-ṣiyāna. Al-madkhalu fī khalfi al-mabnā, wad-daraju ʿalā al-yasār.'
      )
    ],
    questions: [
      question('detail',
        phrase('Şahar kutubxonasiga boriş uçun qaysi tramvayga ötiş kerak?', 'Which tram should riders take for the city library?', 'На какой трамвай нужно пересесть к библиотеке?', 'أيّ ترام يستقلّ الركّاب للوصول إلى المكتبة؟', 'Kütüphaneye gitmek için kaç numaralı tramvaya binilmeli?', 'Welche Straßenbahn fährt zur Stadtbibliothek?', 'Ayyu trāmin yastaqillu ar-rukkābu lil-wuṣūli ilā al-maktaba?'),
        phrase('Uçinçi tramvayga', 'Tram three', 'На третий трамвай', 'الترام رقم ثلاثة', 'Üç numaralı tramvaya', 'Straßenbahn drei', 'At-trāmi raqmi thalātha'),
        phrase('Ikkinçi tramvayga', 'Tram two', 'На второй трамвай', 'الترام رقم اثنين', 'İki numaralı tramvaya', 'Straßenbahn zwei', 'At-trāmi raqmi ithnayn'),
        phrase('Birinçi avtobusga', 'Bus one', 'На первый автобус', 'الحافلة رقم واحد', 'Bir numaralı otobüse', 'Bus eins', 'Al-ḥāfilati raqmi wāḥid')
      ),
      question('inference',
        phrase('Yölovçi çiqiş uçun nimadan foydalanişi kerak?', 'How should passengers leave the station right now?', 'Как пассажирам сейчас выйти со станции?', 'كيف ينبغي للركّاب الخروج من المحطّة الآن؟', 'Yolcular şu anda istasyondan nasıl çıkmalı?', 'Wie sollten Fahrgäste die Station jetzt verlassen?', 'Kayfa yanbaghī lir-rukkābi al-khurūju mina al-maḥaṭṭati al-ān?'),
        phrase('Çap tomondagi zinapoyadan', 'Use the stairs on the left', 'Подняться по лестнице слева', 'استخدام الدرج على اليسار', 'Soldaki merdiveni kullanmalı', 'Die Treppe links nehmen', 'Istikhdāmu ad-daraji ʿalā al-yasār'),
        phrase('Öng tomondagi liftdan', 'Take the elevator on the right', 'Воспользоваться лифтом справа', 'ركوب المصعد على اليمين', 'Sağdaki asansöre binmeli', 'Den Aufzug rechts benutzen', 'Rukūbu al-miṣʿadi ʿalā al-yamīn'),
        phrase('Keyingi bekatgaça qolişdan', 'Stay on until the last stop', 'Ехать до конечной остановки', 'البقاء حتّى المحطّة الأخيرة', 'Son durağa kadar devam etmeli', 'Bis zur Endhaltestelle fahren', 'Al-baqāʾu ḥattā al-maḥaṭṭati al-akhīra')
      )
    ]
  },
  {
    id: 'scene-clinic-reschedule',
    level: 9,
    kind: 'voicemail',
    title: text('Qabulni köçiriş xabari', 'Rescheduling voicemail', 'Перенос приёма', 'تأجيل الموعد', 'Randevu erteleme mesajı', 'Terminverschiebung'),
    description: text(
      'Bemor klinika ovozli poçtasiga qabulni çorşanba ertalabga köçiriş sörovini qoldiradi.',
      'A patient leaves a voicemail asking to move a Tuesday clinic appointment.',
      'Пациент оставляет голосовое сообщение с просьбой перенести приём со вторника.',
      'يترك مريض رسالة صوتية لطلب نقل موعد العيادة من يوم الثلاثاء.',
      'Bir hasta salı günkü klinik randevusunu ertelemek için sesli mesaj bırakır.',
      'Ein Patient bittet per Sprachnachricht darum, einen Dienstagstermin zu verlegen.'
    ),
    turns: [
      turn('scene-clinic-reschedule', 1, 'f', role.voicemail,
        'Şahar klinikasi. Hozir barça xodimlar band, iltimos, ismingiz va qulay vaqtingizni aytib qoldiring.',
        'City Clinic. All staff are busy right now; please leave your name and a convenient time.',
        'Городская клиника. Сейчас все сотрудники заняты, пожалуйста, оставьте имя и удобное время.',
        'عيادة المدينة. جميع الموظّفين مشغولون الآن، من فضلك اترك اسمك والوقت المناسب لك.',
        'Şehir Kliniği. Şu an tüm personel meşgul, lütfen adınızı ve uygun olduğunuz saati bırakın.',
        'Stadtklinik. Derzeit sind alle Mitarbeitenden beschäftigt; bitte nennen Sie Ihren Namen und eine passende Zeit.',
        'ʿIyādatu al-madīna. Jamīʿu al-muwaẓẓafīna mashghūlūna al-ān, min faḍlika utruk ismaka wal-waqta al-munāsiba lak.'
      ),
      turn('scene-clinic-reschedule', 2, 'm', role.patient,
        'Salom, men Timurman. Seşanba soat uçdagi qabulga kela olmayman, çunki işda majlis çiqib qoldi. Çorşanba soat töqqiz menga qulay, iltimos, beşdan keyin qayta qönğiroq qiling.',
        'Hello, this is Timur. I can’t make Tuesday at three because a work meeting came up. Wednesday at nine works for me; please call me back after five.',
        'Здравствуйте, это Тимур. Я не смогу прийти во вторник в три из-за рабочего совещания. Мне подходит среда в девять, перезвоните, пожалуйста, после пяти.',
        'مرحبًا، أنا تيمور. لا أستطيع الحضور يوم الثلاثاء في الثالثة بسبب اجتماع عمل. يناسبني الأربعاء في التاسعة، أرجو الاتصال بي بعد الخامسة.',
        'Merhaba, ben Timur. İş toplantısı çıktığı için salı saat üçe gelemeyeceğim. Çarşamba saat dokuz bana uygun, lütfen beşten sonra geri arayın.',
        'Hallo, hier ist Timur. Ich schaffe Dienstag um drei wegen einer Besprechung nicht. Mittwoch um neun passt mir gut; rufen Sie mich bitte nach fünf zurück.',
        'Marḥaban, anā Tīmūr. Lā astaṭīʿu al-ḥuḍūra yawma ath-thulāthāʾi fī ath-thālithati bi-sababi ijtimāʿi ʿamal. Yunāsibunī al-arbiʿāʾu fī at-tāsiʿa, arjū al-ittiṣāla bī baʿda al-khāmisa.'
      )
    ],
    questions: [
      question('detail',
        phrase('Timur qaysi vaqtni taklif qildi?', 'What new time did Timur suggest?', 'Какое новое время предложил Тимур?', 'ما الموعد الجديد الذي اقترحه تيمور؟', 'Timur hangi yeni saati önerdi?', 'Welchen neuen Termin schlug Timur vor?', 'Mā al-mawʿidu al-jadīdu alladhī iqtaraḥahu Tīmūr?'),
        phrase('Çorşanba soat töqqiz', 'Wednesday at nine', 'Среда в девять', 'الأربعاء في التاسعة', 'Çarşamba saat dokuz', 'Mittwoch um neun', 'Al-arbiʿāʾu fī at-tāsiʿa'),
        phrase('Seşanba soat beş', 'Tuesday at five', 'Вторник в пять', 'الثلاثاء في الخامسة', 'Salı saat beş', 'Dienstag um fünf', 'Ath-thulāthāʾu fī al-khāmisa'),
        phrase('Juma soat ön', 'Friday at ten', 'Пятница в десять', 'الجمعة في العاشرة', 'Cuma saat on', 'Freitag um zehn', 'Al-jumuʿatu fī al-ʿāshira')
      ),
      question('inference',
        phrase('Timurning çorşanba kungi qabuli nega hali tasdiqlanmagan?', 'Why isn’t Timur’s Wednesday appointment confirmed yet?', 'Почему запись Тимура на среду ещё не подтверждена?', 'لماذا لم يُؤكَّد موعد تيمور يوم الأربعاء بعد؟', 'Timur’un çarşamba randevusu neden henüz onaylanmadı?', 'Warum ist Timurs Termin am Mittwoch noch nicht bestätigt?', 'Limādhā lam yuʾakkad mawʿidu Tīmūra yawma al-arbiʿāʾi baʿd?'),
        phrase('U ovozli xabar qoldirdi va klinikadan javob kutyapti', 'He left a voicemail and is waiting for the clinic to call back', 'Он оставил голосовое сообщение и ждёт обратного звонка', 'ترك رسالة صوتية وينتظر أن تتّصل به العيادة', 'Sesli mesaj bıraktı ve klinikten geri arama bekliyor', 'Er hat eine Nachricht hinterlassen und wartet auf den Rückruf', 'Taraka risālatan ṣawtiyyatan wa-yantaẓiru an tattaṣila bihi al-ʿiyāda'),
        phrase('Klinika çorşanba kunlari işlamaydi', 'The clinic is closed on Wednesdays', 'Клиника не работает по средам', 'العيادة مغلقة أيّام الأربعاء', 'Klinik çarşamba günleri kapalı', 'Die Klinik hat mittwochs geschlossen', 'Al-ʿiyādatu mughlaqatun ayyāma al-arbiʿāʾ'),
        phrase('U qaysi kun qulayligini aytişni unutdi', 'He forgot to mention a day that works for him', 'Он забыл назвать удобный для себя день', 'نسي أن يذكر يومًا مناسبًا له', 'Uygun olduğu günü söylemeyi unuttu', 'Er hat vergessen, einen passenden Tag zu nennen', 'Nasiya an yadhkura yawman munāsiban lah')
      )
    ]
  },
  {
    id: 'scene-pharmacy-dose',
    level: 10,
    kind: 'dialogue',
    title: text('Dorixonadagi tuşuntiriş', 'Directions at the pharmacy', 'Объяснение в аптеке', 'إرشادات في الصيدلية', 'Eczanede tarif', 'Erklärung in der Apotheke'),
    description: text(
      'Dorixonaçi bemorga retsept böyiça dorini qanday içişni tuşuntiradi.',
      'A pharmacist clarifies how to take a prescribed medicine.',
      'Фармацевт объясняет пациенту, как принимать лекарство по рецепту.',
      'توضح الصيدلانية للمريض طريقة تناول الدواء بحسب الوصفة.',
      'Eczacı hastaya reçeteli ilacın nasıl kullanılacağını açıklar.',
      'Eine Apothekerin erklärt einem Patienten die Einnahme eines Medikaments.'
    ),
    turns: [
      turn('scene-pharmacy-dose', 1, 'm', role.patient,
        'Salom, menda şifokor retsepti bor. Ikki kundan beri tomoğim oğriyapti va yötalayapman.',
        'Hello, I have a prescription from my doctor. I’ve had a sore throat and a cough for two days.',
        'Здравствуйте, у меня рецепт от врача. Два дня болит горло и мучает кашель.',
        'مرحبًا، لديّ وصفة من طبيبي. أعاني من التهاب الحلق والسعال منذ يومين.',
        'Merhaba, doktorumdan reçetem var. İki gündür boğazım ağrıyor ve öksürüyorum.',
        'Hallo, ich habe ein Rezept von meinem Arzt. Seit zwei Tagen habe ich Halsschmerzen und Husten.',
        'Marḥaban, ladayya waṣfatun min ṭabībī. Uʿānī mina iltihābi al-ḥalqi was-suʿāli mundhu yawmayn.'
      ),
      turn('scene-pharmacy-dose', 2, 'f', role.pharmacist,
        'Bu dorini kuniga ikki marta ovqatdan keyin bir stakan suv bilan içing.',
        'Take this medicine twice a day after meals with a full glass of water.',
        'Принимайте это лекарство два раза в день после еды, запивая стаканом воды.',
        'تناول هذا الدواء مرّتين يوميًّا بعد الأكل مع كوب ماء.',
        'Bu ilacı günde iki kez yemeklerden sonra bir bardak suyla alın.',
        'Nehmen Sie dieses Medikament zweimal täglich nach dem Essen mit einem Glas Wasser ein.',
        'Tanāwal hādhā ad-dawāʾa marratayni yawmiyyan baʿda al-akli maʿa kūbi māʾ.'
      ),
      turn('scene-pharmacy-dose', 3, 'm', role.patient,
        'Yorliqdagi şu eslatmani yaxşi tuşunmadim, iltimos, qutiga yozib bera olasizmi?',
        'I didn’t quite understand this note on the label; could you write it down on the box?',
        'Я не совсем понял эту пометку на этикетке, можете написать её на коробке?',
        'لم أفهم هذه الملاحظة على الملصق جيّدًا، هل يمكنك كتابتها على العلبة؟',
        'Etiketteki bu notu tam anlamadım, kutunun üstüne yazabilir misiniz?',
        'Ich habe diesen Hinweis auf dem Etikett nicht ganz verstanden; könnten Sie ihn auf die Schachtel schreiben?',
        'Lam afham hādhihi al-mulāḥaẓata ʿalā al-mulṣaqi jayyidan, hal yumkinuki kitābatuhā ʿalā al-ʿulba?'
      ),
      turn('scene-pharmacy-dose', 4, 'f', role.pharmacist,
        'Albatta, yozib berdim. Agar uç kundan keyin alomatlar kamaymasa, şifokorga qayta uçraşing.',
        'Of course, I wrote it down. If your symptoms don’t improve after three days, see your doctor again.',
        'Конечно, я записала. Если через три дня симптомы не ослабнут, снова обратитесь к врачу.',
        'بالتأكيد، كتبتها لك. إذا لم تتحسّن الأعراض بعد ثلاثة أيّام، راجع طبيبك مجدّدًا.',
        'Elbette, yazdım. Üç gün sonra belirtiler hafiflemezse doktorunuza tekrar görünün.',
        'Gern, ich habe es aufgeschrieben. Wenn die Beschwerden nach drei Tagen nicht nachlassen, gehen Sie wieder zum Arzt.',
        'Bi-t-taʾkīd, katabtuhā lak. Idhā lam tataḥassani al-aʿrāḍu baʿda thalāthati ayyām, rājiʿ ṭabībaka mujaddadan.'
      )
    ],
    questions: [
      question('detail',
        phrase('Dorini qaçon içiş kerak?', 'When should the patient take the medicine?', 'Когда нужно принимать это лекарство?', 'متى ينبغي تناول الدواء؟', 'İlaç ne zaman alınmalı?', 'Wann soll das Medikament eingenommen werden?', 'Matā yanbaghī tanāwulu ad-dawāʾ?'),
        phrase('Kuniga ikki marta ovqatdan keyin', 'Twice a day after meals', 'Два раза в день после еды', 'مرّتين يوميًّا بعد الأكل', 'Günde iki kez yemeklerden sonra', 'Zweimal täglich nach dem Essen', 'Marratayni yawmiyyan baʿda al-akl'),
        phrase('Faqat ertalab oç qoringa', 'Once every morning before breakfast', 'Один раз утром до завтрака', 'مرّة صباحًا قبل الفطور', 'Günde bir kez aç karnına', 'Einmal morgens vor dem Frühstück', 'Marratan ṣabāḥan qabla al-fuṭūr'),
        phrase('Faqat keçqurun uyqudan oldin', 'Only at night before sleep', 'Только вечером перед сном', 'مساءً قبل النوم فقط', 'Sadece gece yatmadan önce', 'Nur abends vor dem Schlafen', 'Masāʾan qabla an-nawmi faqaṭ')
      ),
      question('inference',
        phrase('Bemor nega körsatmani qutiga yozib berişni söradi?', 'Why did the patient ask to have the directions written on the box?', 'Почему пациент попросил написать инструкцию на коробке?', 'لماذا طلب المريض كتابة الإرشادات على العلبة؟', 'Hasta talimatın kutuya yazılmasını neden istedi?', 'Warum bat der Patient darum, den Hinweis auf die Schachtel zu schreiben?', 'Limādhā ṭalaba al-marīḍu kitābata al-irshādāti ʿalā al-ʿulba?'),
        phrase('Uyda dozani adaşmaslik uçun', 'So he won’t mix up the dose at home', 'Чтобы дома не перепутать приём', 'حتّى لا يخطئ في الجرعة بالبيت', 'Evde dozu karıştırmamak için', 'Um die Einnahme zu Hause nicht zu verwechseln', 'Ḥattā lā yukhṭiʾa fī al-jurʿati bil-bayt'),
        phrase('Dorixonada retseptini yöqotgani uçun', 'Because he lost his prescription', 'Потому что потерял рецепт', 'لأنّه فقد الوصفة الطبّية', 'Reçetesini kaybettiği için', 'Weil er das Rezept verloren hat', 'Li-annahu faqada al-waṣfata aṭ-ṭibbiyya'),
        phrase('Boşqa dori sotib olmoqçi bölgani uçun', 'Because he wanted a different medicine', 'Потому что хотел другое лекарство', 'لأنّه أراد دواءً آخر', 'Başka bir ilaç istediği için', 'Weil er ein anderes Mittel wollte', 'Li-annahu arāda dawāʾan ākhar')
      )
    ]
  },
  {
    id: 'scene-broken-zipper',
    level: 11,
    kind: 'dialogue',
    title: text('Buzuq zamokli kurtka', 'Jacket with a broken zipper', 'Куртка со сломанной молнией', 'سترة بسحّاب مكسور', 'Fermuarı bozuk mont', 'Jacke mit kaputtem Reißverschluss'),
    description: text(
      'Xaridor zamogi buzuq kurtkani çek bilan almaştirişga olib keladi.',
      'A customer brings back a jacket with a broken zipper to exchange it.',
      'Покупательница приносит куртку со сломанной молнией, чтобы обменять её.',
      'تعيد زبونة سترة سحّابها مكسور لاستبدالها.',
      'Bir müşteri fermuarı bozuk bir montu değiştirmek için getirir.',
      'Eine Kundin bringt eine Jacke mit defektem Reißverschluss zum Umtausch.'
    ),
    turns: [
      turn('scene-broken-zipper', 1, 'f', role.customerFemale,
        'Salom, bu kurtkani ön kun oldin olgan edim, lekin zamogi buzuq çiqdi. Mana çeki.',
        'Hello, I bought this jacket ten days ago, but the zipper is broken. Here’s the receipt.',
        'Здравствуйте, я купила эту куртку десять дней назад, но молния сломана. Вот чек.',
        'مرحبًا، اشتريت هذه السترة قبل عشرة أيّام لكنّ سحّابها مكسور. هذا هو الإيصال.',
        'Merhaba, bu montu on gün önce aldım ama fermuarı bozuk çıktı. Fişim burada.',
        'Hallo, ich habe diese Jacke vor zehn Tagen gekauft, aber der Reißverschluss ist kaputt. Hier ist der Kassenbon.',
        'Marḥaban, ishtaraytu hādhihi as-sutrata qabla ʿasharati ayyāmin lākinna saḥḥābahā maksūr. Hādhā huwa al-īṣāl.'
      ),
      turn('scene-broken-zipper', 2, 'm', role.clerk,
        'Çek joyida, qaytariş muddati ön tört kun. Xuddi şu rangda yana bir donasi bor, almaştirib beraymi?',
        'The receipt is fine, and the return window is fourteen days. We have one left in the same color; shall I exchange it?',
        'Чек в порядке, срок возврата — четырнадцать дней. Есть ещё одна такого же цвета, обменять?',
        'الإيصال سليم ومهلة الإرجاع أربعة عشر يومًا. لدينا قطعة أخرى باللون نفسه، هل أستبدلها لك؟',
        'Fiş tamam, iade süresi on dört gün. Aynı renkte bir tane daha var, değiştireyim mi?',
        'Der Bon stimmt, und die Rückgabefrist beträgt vierzehn Tage. Wir haben noch eine in derselben Farbe; soll ich sie umtauschen?',
        'Al-īṣālu salīmun wa-muhlatu al-irjāʿi arbaʿata ʿashara yawman. Ladaynā qiṭʿatun ukhrā bil-lawni nafsih, hal astabdiluhā laki?'
      ),
      turn('scene-broken-zipper', 3, 'f', role.customerFemale,
        'Ha, rahmat, lekin bir ölçam kiçikroğini kiyib körsam böladimi?',
        'Yes thanks, though could I try on one size smaller?',
        'Да, спасибо, только можно примерить на размер меньше?',
        'نعم شكرًا، لكن هل يمكنني تجربة مقاس أصغر بدرجة؟',
        'Evet teşekkürler, ama bir beden küçüğünü deneyebilir miyim?',
        'Ja danke, dürfte ich aber eine Nummer kleiner anprobieren?',
        'Naʿam shukran, lākin hal yumkinunī tajribatu maqāsin aṣghara bi-daraja?'
      ),
      turn('scene-broken-zipper', 4, 'm', role.clerk,
        'Albatta, hozir ombordan olib çiqib beraman.',
        'Certainly, I’ll bring it out from the back right now.',
        'Конечно, сейчас принесу со склада.',
        'بالتأكيد، سأحضرها لك من المخزن حالًا.',
        'Elbette, hemen depodan getiriyorum.',
        'Gern, ich hole sie gleich aus dem Lager.',
        'Bi-t-taʾkīd, sa-uḥḍiruhā laki mina al-makhzani ḥālan.'
      )
    ],
    questions: [
      question('detail',
        phrase('Xaridor kurtkani neça kun oldin sotib olgan?', 'How many days ago did the customer buy the jacket?', 'Сколько дней назад покупательница купила куртку?', 'قبل كم يومًا اشترت الزبونة السترة؟', 'Müşteri montu kaç gün önce almış?', 'Vor wie vielen Tagen hat die Kundin die Jacke gekauft?', 'Qabla kam yawman ishtarati az-zabūnatu as-sutra?'),
        phrase('Ön kun oldin', 'Ten days ago', 'Десять дней назад', 'قبل عشرة أيّام', 'On gün önce', 'Vor zehn Tagen', 'Qabla ʿasharati ayyām'),
        phrase('Ön tört kun oldin', 'Fourteen days ago', 'Четырнадцать дней назад', 'قبل أربعة عشر يومًا', 'On dört gün önce', 'Vor vierzehn Tagen', 'Qabla arbaʿata ʿashara yawman'),
        phrase('Bir oy oldin', 'One month ago', 'Месяц назад', 'قبل شهر', 'Bir ay önce', 'Vor einem Monat', 'Qabla shahr')
      ),
      question('inference',
        phrase('Xaridor pulini qaytarib olişni xohladimi?', 'Did the customer ask for a cash refund?', 'Хотела ли покупательница забрать деньги обратно?', 'هل طلبت الزبونة استرداد المبلغ نقدًا؟', 'Müşteri parasını geri mi istedi?', 'Wollte die Kundin ihr Geld zurück?', 'Hal ṭalabati az-zabūnatu istirdāda al-mablaghi naqdan?'),
        phrase('Yöq, kiçikroq ölçamga almaştirmoqçi', 'No, she wants a smaller size instead', 'Нет, она хочет обменять на размер меньше', 'لا، تريد استبدالها بمقاس أصغر', 'Hayır, daha küçük bedenle değiştirmek istiyor', 'Nein, sie möchte eine kleinere Größe', 'Lā, turīdu istibdālahā bi-maqāsin aṣghar'),
        phrase('Ha, çunki qaytariş muddati ötib ketgan', 'Yes, because the return window expired', 'Да, потому что срок возврата истёк', 'نعم، لأنّ مهلة الإرجاع انتهت', 'Evet, çünkü iade süresi dolmuş', 'Ja, weil die Frist abgelaufen ist', 'Naʿam, li-anna muhlata al-irjāʿi intahat'),
        phrase('Ha, çunki öşa rangda qolmagan', 'Yes, because that color was sold out', 'Да, потому что этого цвета не осталось', 'نعم، لأنّ ذلك اللون نفد', 'Evet, çünkü o renk kalmamış', 'Ja, weil die Farbe ausverkauft war', 'Naʿam, li-anna dhālika al-lawna nafid')
      )
    ]
  },
  {
    id: 'scene-gate-change',
    level: 12,
    kind: 'announcement',
    title: text('Darvoza özgarişi e’loni', 'Gate change announcement', 'Объявление о смене выхода', 'إعلان تغيير البوّابة', 'Kapı değişikliği anonsu', 'Gate-Änderungsdurchsage'),
    description: text(
      'Aeroportda reys keçikişi va yangi çiqiş darvozasi e’lon qilinadi.',
      'An airport announcement explains a delay and a new boarding gate.',
      'В аэропорту объявляют о задержке рейса и смене выхода на посадку.',
      'يعلن المطار عن تأخّر رحلة وتغيير بوّابة الصعود.',
      'Havalimanında rötar ve yeni biniş kapısı anons edilir.',
      'Am Flughafen werden eine Verspätung und ein neues Gate durchgesagt.'
    ),
    turns: [
      turn('scene-gate-change', 1, 'f', role.gateAgent,
        'Diqqat, poytaxtga uçadigan reys yigirma daqiqaga keçikdi. Çiqiş darvozasi ikkinçidan beşinçiga köçirildi.',
        'Attention: the flight to the capital is delayed by twenty minutes. The boarding gate has moved from gate two to gate five.',
        'Внимание: рейс в столицу задерживается на двадцать минут. Выход на посадку перенесён со второго на пятый.',
        'انتباه: تأخّرت الرحلة المتّجهة إلى العاصمة عشرين دقيقة، ونُقلت بوّابة الصعود من الثانية إلى الخامسة.',
        'Dikkat: Başkent uçuşu yirmi dakika gecikti. Biniş kapısı ikiden beşe alındı.',
        'Achtung: Der Flug in die Hauptstadt hat zwanzig Minuten Verspätung. Das Gate wurde von zwei auf fünf verlegt.',
        'Intibāh: taʾakhkharati ar-riḥlatu al-muttajiha ilā al-ʿāṣimati ʿishrīna daqīqa, wa-nuqilat bawwābatu aṣ-ṣuʿūdi mina ath-thāniyati ilā al-khāmisa.'
      ),
      turn('scene-gate-change', 2, 'm', role.announcer,
        'Almaşişli reysi bor yölovçilar pasport va ötiriş taloni bilan beşinçi darvoza yonidagi peştaxtaga murojaat qilsin.',
        'Passengers with an onward connection should go to the desk by gate five with their passport and boarding pass.',
        'Пассажирам с пересадкой следует подойти к стойке у пятого выхода с паспортом и посадочным талоном.',
        'على المسافرين ذوي رحلة الربط التوجّه إلى المكتب قرب البوّابة الخامسة مع الجواز وبطاقة الصعود.',
        'Aktarmalı uçuşu olan yolcular pasaport ve biniş kartıyla beş numaralı kapıdaki bankoya başvursun.',
        'Fluggäste mit Anschlussflug melden sich bitte mit Reisepass und Bordkarte am Schalter an Gate fünf.',
        'ʿAlā al-musāfirīna dhawī riḥlati ar-rabṭi at-tawajjuhu ilā al-maktabi qurba al-bawwābati al-khāmisati maʿa al-jawāzi wa-biṭāqati aṣ-ṣuʿūd.'
      )
    ],
    questions: [
      question('detail',
        phrase('Yangi çiqiş darvozasi qaysi?', 'Which gate does the flight now leave from?', 'От какого выхода теперь отправляется рейс?', 'من أيّ بوّابة تغادر الرحلة الآن؟', 'Uçuş artık hangi kapıdan kalkacak?', 'Von welchem Gate startet der Flug jetzt?', 'Min ayyi bawwābatin tughādiru ar-riḥlatu al-ān?'),
        phrase('Beşinçi darvoza', 'Gate five', 'От пятого выхода', 'من البوّابة الخامسة', 'Beş numaralı kapıdan', 'Von Gate fünf', 'Mina al-bawwābati al-khāmisa'),
        phrase('Ikkinçi darvoza', 'Gate two', 'От второго выхода', 'من البوّابة الثانية', 'İki numaralı kapıdan', 'Von Gate zwei', 'Mina al-bawwābati ath-thāniya'),
        phrase('Yigirmançi darvoza', 'Gate twenty', 'От двадцатого выхода', 'من البوّابة العشرين', 'Yirmi numaralı kapıdan', 'Von Gate zwanzig', 'Mina al-bawwābati al-ʿishrīn')
      ),
      question('inference',
        phrase('Almaşişli reysi bor yölovçilar nega peştaxtaga borişi kerak?', 'Why are connecting passengers directed to the desk by gate five?', 'Зачем пассажиров с пересадкой приглашают к стойке у пятого выхода?', 'لماذا يُوجَّه مسافرو رحلات الربط إلى المكتب قرب البوّابة الخامسة؟', 'Aktarmalı yolcular neden beşinci kapıdaki bankoya yönlendiriliyor?', 'Warum sollen Umsteiger zum Schalter an Gate fünf gehen?', 'Limādhā yuwajjahu musāfirū riḥlāti ar-rabṭi ilā al-maktabi qurba al-bawwābati al-khāmisa?'),
        phrase('Keçikiş sababli keyingi reysni tekşiriş uçun', 'To check or rebook their onward connection', 'Чтобы проверить или перебронировать пересадку', 'للتحقّق من رحلة الربط بسبب التأخّر', 'Rötar yüzünden aktarmalarını kontrol etmek için', 'Um wegen der Verspätung den Anschluss zu klären', 'Lit-taḥaqquqi min riḥlati ar-rabṭi bi-sababi at-taʾakhkhur'),
        phrase('Yöqolgan çamodonni qidiriş uçun', 'To report a missing suitcase on the belt', 'Чтобы найти пропавший чемодан', 'للإبلاغ عن حقيبة مفقودة', 'Kayıp valiz bildirmek için', 'Um einen vermissten Koffer zu melden', 'Lil-iblāghi ʿan ḥaqībatin mafqūda'),
        phrase('Reys butunlay bekor qilingani uçun', 'Because the flight was canceled completely', 'Потому что рейс полностью отменили', 'لأنّ الرحلة أُلغيت بالكامل', 'Uçuş tamamen iptal edildiği için', 'Weil der Flug ganz gestrichen wurde', 'Li-anna ar-riḥlata ulghiyat bil-kāmil')
      )
    ]
  },
  {
    id: 'scene-old-neighborhood',
    level: 13,
    kind: 'dialogue',
    title: text('Eski mahalla xotiralari', 'Memories of the old neighborhood', 'Воспоминания о старом районе', 'ذكريات الحيّ القديم', 'Eski mahalle anıları', 'Erinnerungen ans alte Viertel'),
    description: text(
      'Ikki döst yangi şaharga köçiş va mahalladagi özgarişlar haqida suhbatlaşadi.',
      'Two friends talk about moving to a new city and how their neighborhood changed.',
      'Двое друзей говорят о переезде в новый город и переменах в районе.',
      'يتحدّث صديقان عن الانتقال إلى مدينة جديدة وتغيّر الحيّ.',
      'İki arkadaş yeni bir şehre taşınma ve mahalledeki değişim üzerine sohbet eder.',
      'Zwei Freunde sprechen über den Umzug in eine neue Stadt und Veränderungen im Viertel.'
    ),
    turns: [
      turn('scene-old-neighborhood', 1, 'm', role.friendB,
        'Eski suratlarga qarasam, universitetda kitob dökonida işlagan yillarim esimga tuşadi. Bu köçada avval maşinalar ança kam edi.',
        'Looking at old photos reminds me of working in the bookstore at university. There used to be far fewer cars on this street.',
        'Глядя на старые фото, я вспоминаю, как подрабатывал в книжном во время учёбы. Раньше на этой улице было гораздо меньше машин.',
        'النظر إلى الصور القديمة يذكّرني بعملي في متجر للكتب أثناء الجامعة. كانت السيارات أقلّ بكثير في هذا الشارع.',
        'Eski fotoğraflara bakınca üniversitede kitapçıda çalıştığım yıllar aklıma geliyor. Eskiden bu sokakta çok daha az araba vardı.',
        'Alte Fotos erinnern mich an meine Arbeit in der Buchhandlung während des Studiums. Früher gab es in dieser Straße viel weniger Autos.',
        'An-naẓaru ilā aṣ-ṣuwari al-qadīmati yudhakkirunī bi-ʿamalī fī matjarin lil-kutubi athnāʾa al-jāmiʿa. Kānati as-sayyārātu aqalla bi-kathīrin fī hādhā ash-shāriʿ.'
      ),
      turn('scene-old-neighborhood', 2, 'f', role.friendA,
        'Rostdan ham köp narsa özgargan. Men yangi şaharga köçganimda avval heç kimni tanimasdim, lekin tezda yangi tartibga könikdim.',
        'So much has changed indeed. When I first moved to a new city I didn’t know anyone, yet I soon got used to the new routine.',
        'Действительно, многое изменилось. Когда я переехала в новый город, сначала никого не знала, но быстро привыкла к новому укладу.',
        'تغيّر الكثير فعلًا. عندما انتقلت إلى مدينة جديدة لم أكن أعرف أحدًا، لكنّني تأقلمت سريعًا مع الروتين الجديد.',
        'Gerçekten çok şey değişmiş. Yeni şehre ilk taşındığımda kimseyi tanımıyordum ama yeni düzene çabuk alıştım.',
        'Es hat sich wirklich viel verändert. Als ich in die neue Stadt zog, kannte ich niemanden, gewöhnte mich aber schnell an den Alltag.',
        'Taghayyara al-kathīru fiʿlan. ʿIndamā intaqaltu ilā madīnatin jadīdatin lam akun aʿrifu aḥadan, lākinnanī taʾaqlamtu sarīʿan maʿa ar-rūtīni al-jadīd.'
      ),
      turn('scene-old-neighborhood', 3, 'm', role.friendB,
        'Orqaga nazar taşlasam, öşa yil menga köp narsa örgatganidan faxrlanaman.',
        'Looking back, I’m proud of how much that year taught me.',
        'Оглядываясь назад, я горжусь тем, сколь многому научил меня тот год.',
        'عندما أنظر إلى الوراء، أشعر بالفخر بكمّ ما علّمني إيّاه ذلك العام.',
        'Geriye baktığımda o yılın bana ne kadar çok şey öğrettiğiyle gurur duyuyorum.',
        'Im Rückblick bin ich stolz darauf, wie viel mich jenes Jahr gelehrt hat.',
        'ʿIndamā anẓuru ilā al-warāʾ, ashʿuru bil-fakhri bi-kammi mā ʿallamanī iyyāhu dhālika al-ʿām.'
      )
    ],
    questions: [
      question('detail',
        phrase('Birinçi döst universitet davrida qayerda işlagan?', 'Where did the first friend work during university?', 'Где первый друг подрабатывал во время учёбы?', 'أين عمل الصديق الأول أثناء الدراسة الجامعية؟', 'İlk arkadaş üniversitedeyken nerede çalışmış?', 'Wo arbeitete der erste Freund während des Studiums?', 'Ayna ʿamila aṣ-ṣadīqu al-awwalu athnāʾa ad-dirāsati al-jāmiʿiyya?'),
        phrase('Kitob dökonida', 'In a bookstore', 'В книжном магазине', 'في مكتبة لبيع الكتب', 'Bir kitapçıda', 'In einer Buchhandlung', 'Fī maktabatin li-bayʿi al-kutub'),
        phrase('Qişloq bozorida', 'At a village market', 'На деревенском рынке', 'في سوق القرية', 'Köy pazarında', 'Auf einem Dorfmarkt', 'Fī sūqi al-qarya'),
        phrase('Şahar kutubxonasida', 'At the city library', 'В городской библиотеке', 'في مكتبة المدينة', 'Şehir kütüphanesinde', 'In der Stadtbibliothek', 'Fī maktabati al-madīna')
      ),
      question('inference',
        phrase('Ikkinçi döstning yangi şaharga moslaşişi qanday keçgan?', 'How did the second friend feel about settling into her new city?', 'Как сложилась адаптация подруги в новом городе?', 'كيف كانت تجربة الصديقة في التأقلم مع المدينة الجديدة؟', 'Diğer arkadaşın yeni şehre alışma süreci nasıl geçmiş?', 'Wie erlebte die Freundin die Eingewöhnung in der neuen Stadt?', 'Kayfa kānati tajribatu aṣ-ṣadīqati fī at-taʾaqlumi maʿa al-madīnati al-jadīda?'),
        phrase('Boşida qiynalgan bölsa-da, tez könikdi', 'Unfamiliar at first, yet she adapted quickly', 'Сначала было непривычно, но она быстро освоилась', 'كان الأمر غريبًا في البداية لكنّها تأقلمت سريعًا', 'Başta yalnız hissetse de çabuk alıştı', 'Anfangs fremd, doch sie lebte sich rasch ein', 'Kāna al-amru gharīban fī al-bidāyati lākinnahā taʾaqlamat sarīʿan'),
        phrase('Könika olmagani uçun qaytib keldi', 'She moved back because she couldn’t adjust', 'Она вернулась, не сумев привыкнуть', 'عادت لأنّها لم تستطع التأقلم', 'Alışamadığı için geri döndü', 'Sie zog zurück, weil sie sich nicht eingewöhnte', 'ʿĀdat li-annahā lam tastaṭiʿi at-taʾaqlum'),
        phrase('U yerda avvaldan köp tanişlari bor edi', 'She already knew many people there', 'У неё уже было там много знакомых', 'كان لديها الكثير من المعارف هناك من قبل', 'Orada zaten çok tanıdığı vardı', 'Sie kannte dort schon viele Menschen', 'Kāna ladayhā al-kathīru mina al-maʿārifi hunāka min qabl')
      )
    ]
  },
  {
    id: 'scene-repair-estimate',
    level: 14,
    kind: 'voicemail',
    title: text('Ustaning ovozli xabari', 'Technician’s voicemail', 'Сообщение от мастера', 'رسالة من الفنّيّ', 'Teknisyenin mesajı', 'Nachricht vom Techniker'),
    description: text(
      'Usta oqayotgan jömrak ta’miri va smeta haqida xabar qoldiradi.',
      'A technician leaves a voicemail about a dripping faucet and cost estimate.',
      'Мастер оставляет сообщение о ремонте протекающего крана и смете.',
      'يترك فنّيّ رسالة صوتية حول إصلاح الصنبور المتسرّب وتقدير التكلفة.',
      'Teknisyen damlatan musluğun tamiri ve tahmini maliyet için mesaj bırakır.',
      'Ein Techniker hinterlässt eine Nachricht zu einem tropfenden Wasserhahn und Kostenvoranschlag.'
    ),
    turns: [
      turn('scene-repair-estimate', 1, 'f', role.voicemail,
        'Siz xonadon egasining ovozli poçtasiga ulandingiz. Xabaringizni qoldiring.',
        'You’ve reached the tenant’s voicemail. Please leave your message.',
        'Вы позвонили на голосовой ящик арендатора. Оставьте сообщение.',
        'وصلت إلى البريد الصوتيّ للمستأجر. يرجى ترك رسالتك.',
        'Kiracının sesli mesajına ulaştınız. Lütfen mesajınızı bırakın.',
        'Sie sind mit der Mailbox des Mieters verbunden. Bitte hinterlassen Sie eine Nachricht.',
        'Waṣalta ilā al-barīdi aṣ-ṣawtiyyi lil-mustaʾjir. Yurjā tarku risālatik.'
      ),
      turn('scene-repair-estimate', 2, 'm', role.technician,
        'Salom, siz yuborgan suratni kördim, qaysi ehtiyot qism kerakligi aniq. Ertaga soat önda kelaman, işni boşlaşdan oldin esa taxminiy xarajatni elektron poçtangizga yuboraman.',
        'Hello, I saw the photo you sent and know which spare part is needed. I’ll come tomorrow at ten, and I’ll email the cost estimate before starting the repair.',
        'Здравствуйте, я посмотрел присланное фото и знаю, какая запчасть нужна. Приду завтра в десять, а перед началом ремонта пришлю смету на почту.',
        'مرحبًا، اطّلعت على الصورة التي أرسلتها وعرفت القطعة المطلوبة. سأحضر غدًا في العاشرة وسأرسل تقدير التكلفة عبر البريد قبل بدء الإصلاح.',
        'Merhaba, gönderdiğiniz fotoğrafı gördüm ve hangi yedek parçanın gerektiğini biliyorum. Yarın saat onda geleceğim, onarıma başlamadan önce tahmini maliyeti e-postanıza göndereceğim.',
        'Hallo, ich habe Ihr Foto gesehen und weiß, welches Ersatzteil gebraucht wird. Ich komme morgen um zehn und schicke Ihnen den Kostenvoranschlag vor Beginn per E-Mail.',
        'Marḥaban, iṭṭalaʿtu ʿalā aṣ-ṣūrati allatī arsaltahā wa-ʿaraftu al-qiṭʿata al-maṭlūba. Sa-aḥḍuru ghadan fī al-ʿāshirati wa-sa-ursilu taqdīra at-taklifati ʿabra al-barīdi qabla badʾi al-iṣlāḥ.'
      )
    ],
    questions: [
      question('detail',
        phrase('Usta ertaga soat neçada kelişni rejalaştirgan?', 'What time does the technician plan to arrive tomorrow?', 'Во сколько мастер планирует прийти завтра?', 'في أيّ ساعة يخطّط الفنّيّ للحضور غدًا؟', 'Teknisyen yarın saat kaçta gelmeyi planlıyor?', 'Um wie viel Uhr will der Techniker morgen kommen?', 'Fī ayyi sāʿatin yukhaṭṭiṭu al-fanniyyu lil-ḥuḍūri ghadan?'),
        phrase('Soat önda', 'At ten o’clock', 'В десять часов', 'في الساعة العاشرة', 'Saat onda', 'Um zehn Uhr', 'Fī as-sāʿati al-ʿāshira'),
        phrase('Tuşdan keyin', 'After noon', 'После полудня', 'بعد الظهر', 'Öğleden sonra', 'Nach dem Mittag', 'Baʿda aẓ-ẓuhr'),
        phrase('Soat beşda', 'At five in the evening', 'В пять вечера', 'في الخامسة مساءً', 'Akşam beşte', 'Um fünf Uhr abends', 'Fī al-khāmisati masāʾan')
      ),
      question('inference',
        phrase('Ta’mir boşlanişidan oldin xonadon egasi nima qilişi kerak?', 'What should the tenant do before the repair begins?', 'Что арендатору стоит сделать до начала ремонта?', 'ماذا ينبغي للمستأجر أن يفعل قبل بدء الإصلاح؟', 'Kiracı onarım başlamadan önce ne yapmalı?', 'Was sollte der Mieter tun, bevor die Reparatur beginnt?', 'Mādhā yanbaghī lil-mustaʾjiri an yafʿala qabla badʾi al-iṣlāḥ?'),
        phrase('Taxminiy xarajatni köriş uçun elektron poçtasini tekşirişi', 'Check their email to review the repair cost estimate', 'Проверить почту, чтобы посмотреть смету ремонта', 'مراجعة البريد الإلكترونيّ للاطّلاع على تقدير التكلفة', 'Tahmini onarım maliyetini görmek için e-postasını kontrol etmeli', 'Seine E-Mails prüfen, um den Kostenvoranschlag zu lesen', 'Murājaʿatu al-barīdi al-iliktrūniyyi lil-iṭṭilāʿi ʿalā taqdīri at-taklifa'),
        phrase('Ertagaça ehtiyot qismni özi sotib olişi', 'Buy the spare part themselves before tomorrow', 'Самостоятельно купить нужную запчасть до завтра', 'شراء القطعة المطلوبة بنفسه قبل الغد', 'Yarına kadar yedek parçayı kendisi satın almalı', 'Das Ersatzteil bis morgen selbst besorgen', 'Shirāʾu al-qiṭʿati al-maṭlūbati bi-nafsihi qabla al-ghad'),
        phrase('Nosozlikning yana bir suratini yuborişi', 'Send a second photo because the first was unclear', 'Прислать ещё одно фото, потому что первое нечёткое', 'إرسال صورة ثانية لأنّ الأولى لم تكن واضحة', 'İlk fotoğraf net olmadığı için ikinci bir fotoğraf göndermeli', 'Ein zweites Foto schicken, da das erste unklar war', 'Irsālu ṣūratin thāniyatin li-anna al-ūlā lam takun wāḍiḥa')
      )
    ]
  },
  {
    id: 'scene-garden-report',
    level: 15,
    kind: 'dialogue',
    title: text('Boğ va mahalliy xabar', 'The garden and local news', 'Сад и местные новости', 'الحديقة والأخبار المحلّية', 'Bahçe ve yerel haber', 'Garten und Lokalnachrichten'),
    description: text(
      'Qöşnilar köçatlar parvarişi va gazeta xabarining manbasini muhokama qiladi.',
      'Neighbors discuss caring for seedlings and verifying a local news report.',
      'Соседи обсуждают уход за рассадой и проверку заметки в местной газете.',
      'يناقش جيران العناية بالشتلات والتحقّق من خبر في الصحيفة المحلّية.',
      'Komşular fidelerin bakımını ve yerel gazete haberinin kaynağını konuşur.',
      'Nachbarn sprechen über Setzlinge und die Prüfung einer Lokalzeitungsmeldung.'
    ),
    turns: [
      turn('scene-garden-report', 1, 'f', role.neighbor,
        'Tuproq hali nam ekan, bugun köçatlarni suğoriş şart emas. Aytgança, gazetada yangi köprik keyingi oy oçiladi deb yozilibdi.',
        'The soil is still damp, so we don’t need to water the seedlings today. By the way, the paper says the new bridge opens next month.',
        'Почва ещё влажная, поливать рассаду сегодня не нужно. Кстати, в газете написали, что новый мост откроют в следующем месяце.',
        'التربة ما زالت رطبة، فلا حاجة لسقي الشتلات اليوم. بالمناسبة، ذكرت الصحيفة أنّ الجسر الجديد سيُفتتح الشهر القادم.',
        'Toprak hâlâ nemli, bugün fideleri sulamaya gerek yok. Bu arada gazetede yeni köprünün gelecek ay açılacağı yazıyor.',
        'Die Erde ist noch feucht, wir müssen die Setzlinge heute nicht gießen. Übrigens meldet die Zeitung, die neue Brücke öffne nächsten Monat.',
        'At-turbatu mā zālat raṭba, falā ḥājata li-saqyi ash-shatalāti al-yawm. Bil-munāsaba, dhakarati aṣ-ṣaḥīfatu anna al-jisra al-jadīda sa-yuftataḥu ash-shahra al-qādim.'
      ),
      turn('scene-garden-report', 2, 'm', role.gardener,
        'Sarlavhani öqişning özi yetarli emas; rasmiy saytda sana hali tasdiqlanmaganini kördim.',
        'Reading only the headline isn’t enough; I saw that the date hasn’t been confirmed on the official website yet.',
        'Одного заголовка недостаточно: я видел, что на официальном сайте дату ещё не подтвердили.',
        'قراءة العنوان وحده لا تكفي؛ رأيت أنّ التاريخ لم يُؤكّد بعد على الموقع الرسميّ.',
        'Sadece başlığı okumak yetmez; resmî sitede tarihin henüz onaylanmadığını gördüm.',
        'Nur die Überschrift zu lesen reicht nicht; auf der offiziellen Website ist das Datum noch nicht bestätigt.',
        'Qirāʾatu al-ʿunwāni waḥdahu lā takfī; raʾaytu anna at-tārīkha lam yuʾakkad baʿdu ʿalā al-mawqiʿi ar-rasmiyy.'
      ),
      turn('scene-garden-report', 3, 'f', role.neighbor,
        'Töğri aytasiz, boşqalarga yuborişdan oldin töliq xabarni tekşiraman.',
        'You’re right, I’ll check the full report before sharing it with others.',
        'Верно, я проверю полный текст, прежде чем делиться им с другими.',
        'معك حقّ، سأتحقّق من التقرير كاملًا قبل مشاركته مع الآخرين.',
        'Haklısınız, başkalarıyla paylaşmadan önce haberin tamamını kontrol edeceğim.',
        'Stimmt, ich prüfe den vollständigen Bericht, bevor ich ihn weiterleite.',
        'Maʿaka ḥaqq, sa-ataḥaqqaqu mina at-taqrīri kāmilan qabla mushārakatihi maʿa al-ākharīn.'
      )
    ],
    questions: [
      question('detail',
        phrase('Ular nega bugun köçatlarni suğorişmaydi?', 'Why won’t they water the seedlings today?', 'Почему они не будут поливать рассаду сегодня?', 'لماذا لن يسقيا الشتلات اليوم؟', 'Bugün fideleri neden sulamayacaklar?', 'Warum gießen sie die Setzlinge heute nicht?', 'Limādhā lan yasqiyā ash-shatalāti al-yawm?'),
        phrase('Tuproq hali nam', 'The soil is still damp', 'Почва ещё влажная', 'التربة ما زالت رطبة', 'Toprak hâlâ nemli', 'Die Erde ist noch feucht', 'At-turbatu mā zālat raṭba'),
        phrase('Suv uzilib qolgan', 'The water is shut off', 'Отключили воду', 'المياه مقطوعة اليوم', 'Sular kesilmiş', 'Das Wasser ist abgestellt', 'Al-miyāhu maqṭūʿatun al-yawm'),
        phrase('Hosil yiğib bölingan', 'The harvest is already done', 'Урожай уже собран', 'انتهى موسم الحصاد', 'Hasat çoktan bitti', 'Die Ernte ist schon vorbei', 'Intahā mawsimu al-ḥaṣād')
      ),
      question('inference',
        phrase('Boğbon gazeta xabariga qanday munosabatda?', 'What is the gardener’s attitude toward the newspaper headline?', 'Как садовник относится к заметке в газете?', 'ما موقف البستانيّ من خبر الصحيفة؟', 'Bahçıvan gazete haberine nasıl yaklaşıyor?', 'Wie beurteilt der Gärtner die Zeitungsmeldung?', 'Mā mawqifu al-bustāniyyi min khabari aṣ-ṣaḥīfa?'),
        phrase('Tasdiqini kutib, ehtiyotkor qaraydi', 'Cautious until an official source confirms it', 'Осторожно, пока нет официального подтверждения', 'حذر حتّى يؤكّده مصدر رسميّ', 'Resmî onay olmadan temkinli yaklaşıyor', 'Vorsichtig, bis eine offizielle Bestätigung vorliegt', 'Ḥadhirun ḥattā yuʾakkidahu maṣdarun rasmiyy'),
        phrase('Köprik allaqaçon oçilganiga işonadi', 'Convinced the bridge has already opened', 'Уверен, что мост уже открыт', 'مقتنع بأنّ الجسر قد افتُتح بالفعل', 'Köprünün çoktan açıldığına emin', 'Überzeugt, dass die Brücke schon offen ist', 'Muqtaniʿun bi-anna al-jisra qad uftutiḥa bil-fiʿl'),
        phrase('Xabarni darhol hamma qöşnilarga tarqatmoqçi', 'Eager to forward the headline right away', 'Хочет сразу разослать заголовок соседям', 'يريد إرسال العنوان فورًا إلى الجيران', 'Başlığı hemen komşulara iletmek istiyor', 'Will die Schlagzeile sofort weiterleiten', 'Yurīdu irsāla al-ʿunwāni fawran ilā al-jīrān')
      )
    ]
  },
  {
    id: 'scene-route-tradeoff',
    level: 16,
    kind: 'dialogue',
    title: text('Ikki yönalişni qiyoslaş', 'Weighing two routes', 'Сравнение двух маршрутов', 'الموازنة بين مسارين', 'İki güzergâhı tartmak', 'Zwei Routen abwägen'),
    description: text(
      'Ikki hamkasb arzonroq avtobus va işonçli poyezd orasida tanlov qiladi.',
      'Two colleagues weigh a cheaper bus against a more reliable train.',
      'Двое коллег сравнивают более дешёвый автобус и более надёжный поезд.',
      'يوازن زميلان بين حافلة أرخص وقطار أكثر موثوقية.',
      'İki iş arkadaşı daha ucuz otobüs ile daha güvenilir treni karşılaştırır.',
      'Zwei Kollegen wägen einen günstigeren Bus gegen einen zuverlässigeren Zug ab.'
    ),
    turns: [
      turn('scene-route-tradeoff', 1, 'm', role.colleagueA,
        'Avtobus çiptasi arzonroq, lekin yöl vaqti va tirbandlikni hisobga olsak, ança jozibasini yöqotadi.',
        'The bus ticket is cheaper, yet once you factor in travel time and traffic, it loses much of its appeal.',
        'Билет на автобус дешевле, но если учесть время в пути и пробки, он теряет привлекательность.',
        'تذكرة الحافلة أرخص، لكن عند احتساب وقت السفر والازدحام تفقد كثيرًا من جاذبيّتها.',
        'Otobüs bileti daha ucuz ama yol süresini ve trafiği hesaba katınca cazibesini epey yitiriyor.',
        'Das Busticket ist billiger, aber wenn man Fahrzeit und Verkehr einrechnet, verliert es deutlich an Reiz.',
        'Tadhkiratu al-ḥāfilati arkhaṣ, lākin ʿinda iḥtisābi waqti as-safari wal-izdiḥāmi tafqidu kathīran min jādhibiyyatihā.'
      ),
      turn('scene-route-tradeoff', 2, 'f', role.colleagueB,
        'Qöşilaman. Menga uzoq muddatda işonçlilik kiçik tejamkorlikdan muhimroq.',
        'I agree. For me, reliability matters more than a small upfront savings in the long run.',
        'Согласна. Для меня в долгосрочной перспективе надёжность важнее небольшой экономии.',
        'أوافقك. بالنسبة إليّ، الموثوقية أهمّ من توفير بسيط على المدى الطويل.',
        'Katılıyorum. Benim için uzun vadede güvenilirlik küçük bir tasarruftan daha önemli.',
        'Einverstanden. Für mich wiegt Zuverlässigkeit langfristig schwerer als eine kleine Ersparnis.',
        'Uwāfiquk. Bin-nisbati ilayya, al-mawthūqiyyatu ahammu min tawfīrin basīṭin ʿalā al-madā aṭ-ṭawīl.'
      ),
      turn('scene-route-tradeoff', 3, 'm', role.colleagueA,
        'Agar vaqtimiz köproq bölsa avtobusni tanlardik, ammo juma kungi uçraşuvga keçikmasligimiz kerak.',
        'If we had more time we’d pick the bus, but we can’t afford to be late for Friday’s meeting.',
        'Будь у нас больше времени, мы бы выбрали автобус, но нам нельзя опаздывать на встречу в пятницу.',
        'لو كان لدينا وقت أطول لاخترنا الحافلة، لكن لا يمكننا التأخّر عن اجتماع الجمعة.',
        'Daha fazla vaktimiz olsaydı otobüsü seçerdik ama cuma toplantısına geç kalamayız.',
        'Hätten wir mehr Zeit, würden wir den Bus wählen, aber wir dürfen am Freitag nicht zu spät kommen.',
        'Law kāna ladaynā waqtun aṭwalu la-khtarnā al-ḥāfila, lākin lā yumkinunā at-taʾakhkhuru ʿan ijtimāʿi al-jumuʿa.'
      ),
      turn('scene-route-tradeoff', 4, 'f', role.colleagueB,
        'Unda poyezdni tanlaylik va blankni bugun töldirib yuboraylik.',
        'Then let’s go with the train and send in the booking form today.',
        'Тогда выберем поезд и отправим заявку уже сегодня.',
        'إذن لنختر القطار ونرسل استمارة الحجز اليوم.',
        'O hâlde treni seçelim ve rezervasyon formunu bugün gönderelim.',
        'Dann nehmen wir den Zug und schicken das Formular noch heute ab.',
        'Idhan li-nakhtari al-qiṭāra wa-nursil istimārata al-ḥajzi al-yawm.'
      )
    ],
    questions: [
      question('detail',
        phrase('Ular qaysi transportni tanlaşga qaror qildi?', 'Which option did they decide to book?', 'Какой вариант они решили выбрать?', 'أيّ خيار قرّرا حجزه؟', 'Hangi seçeneği ayırtmaya karar verdiler?', 'Für welche Option haben sie sich entschieden?', 'Ayya khiyārin qarrarā ḥajzah?'),
        phrase('Poyezdni', 'The train', 'Поезд', 'القطار', 'Treni', 'Den Zug', 'Al-qiṭār'),
        phrase('Avtobusni', 'The bus', 'Автобус', 'الحافلة', 'Otobüsü', 'Den Bus', 'Al-ḥāfila'),
        phrase('Birgalikdagi taksini', 'A shared taxi', 'Общее такси', 'سيّارة أجرة مشتركة', 'Ortak taksiyi', 'Ein gemeinsames Taxi', 'Sayyārata ujratin mushtaraka')
      ),
      question('inference',
        phrase('Ularning qarorida asosiy omil nima böldi?', 'What drove their final choice?', 'Что стало решающим фактором в их выборе?', 'ما العامل الحاسم في قرارهما النهائيّ؟', 'Son kararlarında belirleyici etken ne oldu?', 'Was war ausschlaggebend für ihre Entscheidung?', 'Mā al-ʿāmilu al-ḥāsimu fī qarārihimā an-nihāʾiyy?'),
        phrase('Uçraşuvga vaqtida yetib boriş işonçi', 'Arriving reliably on time for Friday’s meeting', 'Надёжность и прибытие вовремя на встречу', 'ضمان الوصول في الموعد إلى الاجتماع', 'Toplantıya zamanında varma güvencesi', 'Pünktlich und zuverlässig zum Termin zu kommen', 'Ḍamānu al-wuṣūli fī al-mawʿidi ilā al-ijtimāʿ'),
        phrase('Eng arzon narxni topiş', 'Spending the least money possible', 'Минимальная стоимость билета', 'اختيار السعر الأرخص مهما طال الوقت', 'Mümkün olan en ucuz bileti bulmak', 'Möglichst wenig Geld auszugeben', 'Ikhtiyāru as-siʿri al-arkhaṣi mahmā ṭāla al-waqt'),
        phrase('Poyezdda çegirma borligi', 'A weekend discount on train tickets', 'Скидка выходного дня на поезд', 'وجود خصم خاصّ على تذاكر القطار', 'Tren biletlerinde indirim olması', 'Ein Rabatt auf Zugfahrkarten', 'Wujūdu khaṣmin khāṣṣin ʿalā tadhākiri al-qiṭār')
      )
    ]
  },
  {
    id: 'scene-project-voicemail',
    level: 17,
    kind: 'voicemail',
    title: text('Qisqa loyiha hisoboti', 'Short project update', 'Краткая сводка по проекту', 'تحديث قصير للمشروع', 'Kısa proje güncellemesi', 'Kurzes Projekt-Update'),
    description: text(
      'Loyiha rahbari qoralama muddati va qisqa hisobot haqida xabar qoldiradi.',
      'A project lead leaves a brief status update and apologizes for a delay.',
      'Руководитель проекта оставляет короткий отчёт и извиняется за задержку.',
      'يترك قائد المشروع تحديثًا موجزًا ويعتذر عن التأخير.',
      'Proje lideri kısa bir durum güncellemesi bırakır ve gecikme için özür diler.',
      'Ein Projektleiter hinterlässt ein kurzes Status-Update und entschuldigt sich.'
    ),
    turns: [
      turn('scene-project-voicemail', 1, 'f', role.voicemail,
        'Jamoa liniyasi. Hozir javob bera olmaymiz, iltimos, qisqa xabar qoldiring.',
        'Team line. We can’t answer right now; please leave a brief message.',
        'Линия команды. Сейчас мы не можем ответить, оставьте, пожалуйста, краткое сообщение.',
        'خطّ الفريق. لا يمكننا الردّ الآن، يرجى ترك رسالة موجزة.',
        'Ekip hattı. Şu an yanıt veremiyoruz, lütfen kısa bir mesaj bırakın.',
        'Team-Anschluss. Wir sind gerade nicht erreichbar; bitte hinterlassen Sie eine kurze Nachricht.',
        'Khaṭṭu al-farīq. Lā yumkinunā ar-raddu al-ān, yurjā tarku risālatin mūjaza.'
      ),
      turn('scene-project-voicemail', 2, 'm', role.lead,
        'Keçikkan javob uçun uzr sörayman. Qisqasi, jadval böyiça ketyapmiz: birinçi qism tugadi, qoralamani juma kunigaça yuboraman. Hozirça faqat bitta tasdiqni kutyapmiz va keyingi majlisda beş daqiqa sörayman.',
        'Sorry for replying late. In short, we’re on schedule: part one is finished, and I’ll send the draft by Friday. We’re only waiting on one confirmation, and I’d like five minutes at the next meeting.',
        'Прошу прощения за поздний ответ. Коротко говоря, мы идём по графику: первая часть готова, черновик пришлю до пятницы. Ждём только одно подтверждение, и на следующей встрече мне понадобится пять минут.',
        'أعتذر عن التأخّر في الردّ. باختصار، نحن ضمن الجدول: انتهى الجزء الأول وسأرسل المسوّدة قبل الجمعة. ننتظر تأكيدًا واحدًا فقط، وأودّ خمس دقائق في الاجتماع القادم.',
        'Geç yanıt için özür dilerim. Kısacası takvime uyuyoruz: ilk bölüm bitti, taslağı cumaya kadar göndereceğim. Yalnızca bir onay bekliyoruz ve sonraki toplantıda beş dakika rica edeceğim.',
        'Entschuldigung für die späte Rückmeldung. Kurz gesagt liegen wir im Zeitplan: Teil eins ist fertig, der Entwurf kommt bis Freitag. Wir warten nur auf eine Bestätigung und ich bräuchte fünf Minuten beim nächsten Treffen.',
        'Aʿtadhiru ʿani at-taʾakhkhuri fī ar-radd. Bi-khtiṣār, naḥnu ḍimna al-jadwal: intahā al-juzʾu al-awwalu wa-sa-ursilu al-musawwadata qabla al-jumuʿa. Nantaẓiru taʾkīdan wāḥidan faqaṭ, wa-awaddu khamsa daqāʾiqa fī al-ijtimāʿi al-qādim.'
      )
    ],
    questions: [
      question('detail',
        phrase('Qoralama qaçongaça yuboriladi?', 'When will the draft be sent?', 'К какому дню отправят черновик?', 'متى ستُرسل المسوّدة؟', 'Taslak ne zamana kadar gönderilecek?', 'Bis wann wird der Entwurf verschickt?', 'Matā sa-tursalu al-musawwada?'),
        phrase('Juma kunigaça', 'By Friday', 'До пятницы', 'قبل يوم الجمعة', 'Cuma gününe kadar', 'Bis Freitag', 'Qabla yawmi al-jumuʿa'),
        phrase('Duşanba ertalab', 'Monday morning', 'В понедельник утром', 'صباح الاثنين', 'Pazartesi sabahı', 'Am Montagmorgen', 'Ṣabāḥa al-ithnayn'),
        phrase('Keyingi oy oxirida', 'At the end of next month', 'В конце следующего месяца', 'نهاية الشهر القادم', 'Gelecek ayın sonunda', 'Ende nächsten Monats', 'Nihāyata ash-shahri al-qādim')
      ),
      question('inference',
        phrase('Loyiha jiddiy tösiqqa uçradimi?', 'Is the project facing a major blocker?', 'Столкнулся ли проект с серьёзным препятствием?', 'هل يواجه المشروع عائقًا كبيرًا؟', 'Proje ciddi bir engelle karşılaştı mı?', 'Steht das Projekt vor einer großen Blockade?', 'Hal yuwājihu al-mashrūʿu ʿāʾiqan kabīran?'),
        phrase('Yöq, jadval böyiça davom etyapti', 'No, it remains on schedule with one reply pending', 'Нет, работа идёт по графику, ждут лишь один ответ', 'لا، يسير وفق الجدول بانتظار تأكيد واحد فقط', 'Hayır, tek bir onay dışında takvime uyuyor', 'Nein, es liegt im Zeitplan, nur eine Antwort fehlt', 'Lā, yasīru wifqa al-jadwali bi-ntiẓāri taʾkīdin wāḥidin faqaṭ'),
        phrase('Ha, birinçi qism hali boşlanmagan', 'Yes, part one hasn’t started yet', 'Да, первая часть ещё не начата', 'نعم، الجزء الأول لم يبدأ بعد', 'Evet, ilk bölüm henüz başlamadı', 'Ja, Teil eins hat noch nicht begonnen', 'Naʿam, al-juzʾu al-awwalu lam yabdaʾ baʿd'),
        phrase('Ha, keyingi majlis bekor qilindi', 'Yes, the next meeting was canceled', 'Да, следующую встречу отменили', 'نعم، أُلغي الاجتماع القادم', 'Evet, sonraki toplantı iptal edildi', 'Ja, das nächste Treffen fällt aus', 'Naʿam, ulghiya al-ijtimāʿu al-qādim')
      )
    ]
  },
  {
    id: 'scene-file-error',
    level: 18,
    kind: 'dialogue',
    title: text('Fayldagi xatolikni aniqlaş', 'Troubleshooting a file error', 'Устранение ошибки файла', 'تشخيص خطأ في الملفّ', 'Dosya hatasını giderme', 'Fehlersuche bei einer Datei'),
    description: text(
      'Tahlilçi va texnik yordam xodimi yangilanişdan keyingi xatoni tekşiradi.',
      'An analyst and tech support isolate an error that appeared after an update.',
      'Аналитик и специалист техподдержки разбирают ошибку после обновления.',
      'تبحث محلّلة مع الدعم الفنّيّ سبب خطأ ظهر بعد التحديث.',
      'Analist ve teknik destek güncelleme sonrası çıkan hatayı inceler.',
      'Eine Analystin und der Support grenzen einen Fehler nach einem Update ein.'
    ),
    turns: [
      turn('scene-file-error', 1, 'f', role.analyst,
        'Har safar umumiy faylni oçganimda ekranda xatolik çiqyapti. Bu muammo faqat sönggi yangilanişdan keyin paydo böldi.',
        'Whenever I open the shared file, an error appears on the screen. It only started after the latest update.',
        'Всякий раз, когда я открываю общий файл, на экране появляется ошибка. Это началось только после последнего обновления.',
        'كلّما فتحت الملفّ المشترك يظهر خطأ على الشاشة. لم يحدث هذا إلّا بعد التحديث الأخير.',
        'Ortak dosyayı her açtığımda ekranda hata çıkıyor. Bu sorun yalnızca son güncellemeden sonra başladı.',
        'Immer wenn ich die gemeinsame Datei öffne, erscheint eine Fehlermeldung. Das tritt erst seit dem letzten Update auf.',
        'Kullamā fataḥtu al-malaffa al-mushtaraka yaẓharu khaṭaʾun ʿalā ash-shāsha. Lam yaḥduth hādhā illā baʿda at-taḥdīthi al-akhīr.'
      ),
      turn('scene-file-error', 2, 'm', role.support,
        'Xato tasvirini yuborsangiz, sababini topiş osonroq bölardi. Avval zaxira nusxa saqlab, brauzer keşini tozalab körsak-çi?',
        'It would be easier to find the cause if you sent a screenshot. What if we save a backup copy first and try clearing the browser cache?',
        'Причину было бы проще найти, если бы вы прислали снимок экрана. Что если сначала сохранить резервную копию и очистить кэш браузера?',
        'سيكون إيجاد السبب أسهل لو أرسلتِ لقطة شاشة. ماذا لو حفظنا نسخة احتياطية أوّلًا ومسحنا ذاكرة المتصفّح المؤقّتة؟',
        'Hatanın ekran görüntüsünü gönderirseniz nedeni bulmak kolaylaşır. Önce yedek kopya kaydedip tarayıcı önbelleğini temizlesek nasıl olur?',
        'Die Ursache ließe sich leichter finden, wenn Sie einen Screenshot schicken. Wie wäre es, erst ein Backup zu sichern und den Browser-Cache zu leeren?',
        'Sa-yakūnu ījādu as-sababi as-hala law arsalti laqṭata shāsha. Mādhā law ḥafiẓnā nuskhatan iḥtiyāṭiyyatan awwalan wa-masaḥnā dhākirata al-mutaṣaffiḥi al-muʾaqqata?'
      ),
      turn('scene-file-error', 3, 'f', role.analyst,
        'Zaxirani saqladim va keşni tozaladim. Hozir qayta oçdim — xato yöqoldi!',
        'I saved a backup and cleared the cache. I just opened it again — the error is gone!',
        'Я сохранила копию и очистила кэш. Только что открыла снова — ошибка исчезла!',
        'حفظت نسخة احتياطية ومسحت الذاكرة المؤقّتة. فتحت الملفّ الآن مجدّدًا واختفى الخطأ!',
        'Yedeği kaydettim ve önbelleği temizledim. Şimdi tekrar açtım, hata kayboldu!',
        'Ich habe ein Backup gesichert und den Cache geleert. Jetzt habe ich die Datei erneut geöffnet — der Fehler ist weg!',
        'Ḥafiẓtu nuskhatan iḥtiyāṭiyyatan wa-masaḥtu adh-dhākirata al-muʾaqqata. Fataḥtu al-malaffa al-āna mujaddadan wa-khtafā al-khaṭaʾ!'
      ),
      turn('scene-file-error', 4, 'm', role.support,
        'Ajoyib, har ehtimolga qarşi bu qadamni jamoa eslatmasiga yozib qöyaman.',
        'Great, I’ll note this fix in the team guide just in case.',
        'Отлично, на всякий случай запишу это решение в памятку команды.',
        'ممتاز، سأدوّن هذا الحلّ في دليل الفريق تحسّبًا.',
        'Harika, ne olur ne olmaz bu çözümü ekip notuna ekliyorum.',
        'Prima, ich halte diese Lösung vorsichtshalber in der Teamnotiz fest.',
        'Mumtāz, sa-udawwinu hādhā al-ḥalla fī dalīli al-farīqi taḥassuban.'
      )
    ],
    questions: [
      question('detail',
        phrase('Qaysi amal xatolikni bartaraf etdi?', 'Which step resolved the error?', 'Какое действие устранило ошибку?', 'ما الخطوة التي أزالت الخطأ؟', 'Hangi adım hatayı çözdü?', 'Welcher Schritt behob den Fehler?', 'Mā al-khuṭwatu allatī azālati al-khaṭaʾ?'),
        phrase('Brauzer keşini tozalaş', 'Clearing the browser cache', 'Очистка кэша браузера', 'مسح ذاكرة المتصفّح المؤقّتة', 'Tarayıcı önbelleğini temizlemek', 'Den Browser-Cache zu leeren', 'Masḥu dhākirati al-mutaṣaffiḥi al-muʾaqqata'),
        phrase('Routerni almaştiriş', 'Replacing the office router', 'Замена офисного роутера', 'استبدال موجّه المكتب', 'Ofis yönlendiricisini değiştirmek', 'Den Router auszutauschen', 'Istibdālu muwajjihi al-maktab'),
        phrase('Faylni qayta yozib çiqiş', 'Rewriting the shared file', 'Переписывание общего файла', 'إعادة كتابة الملفّ المشترك', 'Ortak dosyayı baştan yazmak', 'Die Datei neu zu schreiben', 'Iʿādatu kitābati al-malaffi al-mushtarak')
      ),
      question('inference',
        phrase('Texnik yordam nega bu yeçimni jamoa eslatmasiga qöşmoqçi?', 'Why does tech support want to add this fix to the team guide?', 'Зачем техподдержка хочет записать решение в памятку команды?', 'لماذا يريد الدعم الفنّيّ تدوين الحلّ في دليل الفريق؟', 'Teknik destek bu çözümü ekip notuna neden eklemek istiyor?', 'Warum will der Support die Lösung in der Teamnotiz festhalten?', 'Limādhā yurīdu ad-daʿmu al-fanniyyu tadwīna al-ḥalli fī dalīli al-farīq?'),
        phrase('Yangilanişdan keyin boşqalarda ham çiqişi mumkin', 'Others may hit the same post-update issue', 'После обновления с этим могут столкнуться и другие', 'قد يواجه زملاء آخرون المشكلة نفسها بعد التحديث', 'Güncelleme sonrası başkaları da aynı hatayı yaşayabilir', 'Andere könnten nach dem Update dasselbe Problem haben', 'Qad yuwājihu zumalāʾu ākharūna al-mushkilata nafsahā baʿda at-taḥdīth'),
        phrase('Muammo hali hal bölgani yöq', 'Because the error still hasn’t disappeared', 'Потому что ошибка всё ещё не исправлена', 'لأنّ الخطأ لم يختفِ بعد', 'Sorun henüz çözülmediği için', 'Weil der Fehler noch weiter auftritt', 'Li-anna al-khaṭaʾa lam yakhtafi baʿd'),
        phrase('Zaxira nusxa yöqolib qolgani uçun', 'Because the backup copy was lost', 'Потому что резервная копия пропала', 'لأنّ النسخة الاحتياطية فُقدت', 'Yedek kopya kaybolduğu için', 'Weil das Backup verloren ging', 'Li-anna an-nuskhata al-iḥtiyāṭiyyata fuqidat')
      )
    ]
  },
  {
    id: 'scene-survey-risk',
    level: 19,
    kind: 'dialogue',
    title: text('Sörovnoma va xavf tahlili', 'Survey data and risk', 'Опрос и оценка рисков', 'بيانات الاستطلاع والمخاطر', 'Anket verileri ve risk', 'Umfragedaten und Risiko'),
    description: text(
      'Tadqiqotçi va menejer sörovnoma natijalari hamda zaxira rejani baholaydi.',
      'A researcher and manager evaluate survey limits and a fallback plan.',
      'Исследователь и менеджер оценивают ограничения опроса и запасной план.',
      'يقيّم باحث ومديرة حدود الاستطلاع والخطّة البديلة.',
      'Araştırmacı ve yönetici anket sınırlarını ve yedek planı değerlendirir.',
      'Ein Forscher und eine Managerin prüfen Umfragegrenzen und einen Ausweichplan.'
    ),
    turns: [
      turn('scene-survey-risk', 1, 'm', role.researcher,
        'Ötgan çorakda iş kunlaridagi qatnaşuv ön beş foizga oşdi, lekin dam oliş kunlarida körsatkiç özgarmadi.',
        'Over the past quarter weekday attendance rose by fifteen percent, while weekend numbers stayed flat.',
        'За прошлый квартал посещаемость по будням выросла на пятнадцать процентов, а в выходные осталась прежней.',
        'خلال الربع الماضي ارتفع الحضور في أيّام العمل بنسبة خمسة عشر في المئة، بينما بقيت أرقام عطلة نهاية الأسبوع ثابتة.',
        'Geçen çeyrekte hafta içi katılım yüzde on beş arttı ancak hafta sonu rakamları sabit kaldı.',
        'Im vergangenen Quartal stieg die Teilnahme werktags um fünfzehn Prozent, während sie am Wochenende gleich blieb.',
        'Khilāla ar-rubʿi al-māḍī irtafaʿa al-ḥuḍūru fī ayyāmi al-ʿamali bi-nisbati khamsata ʿashara fī al-miʾa, baynamā baqiyat arqāmu ʿuṭlati nihāyati al-usbūʿi thābita.'
      ),
      turn('scene-survey-risk', 2, 'f', role.manager,
        'Bu foydali ma’lumot, ammo kiçik filiallardan namuna hajmi kam bölgani uçun xulosani ehtiyotkor aytişimiz kerak.',
        'That’s useful, though because smaller branches had a small sample size, we should phrase our conclusion cautiously.',
        'Данные полезные, но выборка в небольших филиалах мала, поэтому вывод нужно формулировать осторожно.',
        'هذه البيانات مفيدة، لكن نظرًا لصغر حجم العيّنة في الفروع الأصغر ينبغي صياغة استنتاجنا بحذر.',
        'Bu faydalı bir veri ama küçük şubelerde örneklem küçük olduğu için sonucu temkinli ifade etmeliyiz.',
        'Das ist hilfreich, aber wegen der kleinen Stichprobe in kleineren Filialen sollten wir vorsichtig schlussfolgern.',
        'Hādhihi al-bayānātu mufīda, lākin naẓaran li-ṣighari ḥajmi al-ʿayyinati fī al-furūʿi al-aṣghari yanbaghī ṣiyāghatu istintājinā bi-ḥadhar.'
      ),
      turn('scene-survey-risk', 3, 'm', role.researcher,
        'Töğri. Birinçi bosqiç hajmini qisqartirsak va zaxira reja tayyor bölsa, şu haftada sinovni boşlaşimiz mumkin.',
        'Agreed. If we narrow phase one and have a fallback plan ready, we can start the pilot this week.',
        'Согласен. Если сократить объём первого этапа и подготовить запасной план, пилот можно начать на этой неделе.',
        'صحيح. إذا قلّصنا نطاق المرحلة الأولى وكانت الخطّة البديلة جاهزة، يمكننا بدء التجربة هذا الأسبوع.',
        'Katılıyorum. İlk aşamanın kapsamını daraltır ve yedek planı hazırlarsak denemeye bu hafta başlayabiliriz.',
        'Einverstanden. Wenn wir die erste Phase eingrenzen und ein Ausweichplan bereitliegt, können wir diese Woche starten.',
        'Ṣaḥīḥ. Idhā qallaṣnā niṭāqa al-marḥalati al-ūlā wa-kānati al-khiṭṭatu al-badīlatu jāhiza, yumkinunā badʾu at-tajribati hādhā al-usbūʿ.'
      ),
      turn('scene-survey-risk', 4, 'f', role.manager,
        'Yaxşi, qöşimça tekşiruv bosqiçini qöşaylik va kelişuvni yozma tasdiqlaylik.',
        'Good, let’s add an extra review step and confirm the agreement in writing.',
        'Хорошо, добавим дополнительный этап проверки и зафиксируем договорённость письменно.',
        'حسنًا، لنضف خطوة مراجعة إضافية ونؤكّد الاتّفاق كتابةً.',
        'Güzel, ek bir inceleme adımı ekleyelim ve anlaşmayı yazılı olarak onaylayalım.',
        'Gut, fügen wir einen zusätzlichen Prüfschritt hinzu und halten die Vereinbarung schriftlich fest.',
        'Ḥasanan, li-nuḍif khuṭwata murājaʿatin iḍāfiyyatin wa-nuʾakkidi al-ittifāqa kitābatan.'
      )
    ],
    questions: [
      question('detail',
        phrase('Dam oliş kunlaridagi qatnaşuv qanday özgardi?', 'What happened to weekend attendance?', 'Как изменилась посещаемость в выходные?', 'ماذا حدث للحضور في عطلة نهاية الأسبوع؟', 'Hafta sonu katılımında ne değişti?', 'Wie entwickelte sich die Teilnahme am Wochenende?', 'Mādhā ḥadatha lil-ḥuḍūri fī ʿuṭlati nihāyati al-usbūʿ?'),
        phrase('Özgarmay qoldi', 'It stayed flat', 'Она не изменилась', 'بقي ثابتًا', 'Sabit kaldı', 'Sie blieb gleich', 'Baqiya thābitan'),
        phrase('Ön beş foizga ösdi', 'It rose by fifteen percent', 'Она выросла на пятнадцать процентов', 'ارتفع بنسبة خمسة عشر في المئة', 'Yüzde on beş arttı', 'Sie stieg um fünfzehn Prozent', 'Irtafaʿa bi-nisbati khamsata ʿashara fī al-miʾa'),
        phrase('Keskin pasaydi', 'It dropped sharply', 'Она резко снизилась', 'انخفض بشكل حادّ', 'Sert biçimde düştü', 'Sie fiel stark ab', 'Inkhafaḍa bi-shaklin ḥādd')
      ),
      question('inference',
        phrase('Nega menejer butun tarmoq böyiça keskin xulosa çiqarmaslikni aytdi?', 'Why did the manager warn against a sweeping conclusion?', 'Почему менеджер предостерегла от поспешного обобщения?', 'لماذا حذّرت المديرة من استنتاج عامّ متسرّع؟', 'Yönetici neden genel bir sonuca varmaktan kaçınmayı önerdi?', 'Warum warnte die Managerin vor einer vorschnellen Verallgemeinerung?', 'Limādhā ḥadhdharati al-mudīratu min istintājin ʿāmmin mutasarriʿ?'),
        phrase('Kiçik filiallardagi ma’lumotlar kamligi sababli', 'Smaller branches had too small a sample', 'Из-за малой выборки в небольших филиалах', 'بسبب قلّة العيّنة في الفروع الأصغر', 'Küçük şubelerde örneklem yetersiz olduğu için', 'Wegen der kleinen Stichprobe in kleineren Filialen', 'Bi-sababi qillati al-ʿayyinati fī al-furūʿi al-aṣghar'),
        phrase('Heç qaysi filialda ösiş bölmagani uçun', 'Because no branch saw any growth', 'Потому что роста не было нигде', 'لأنّه لم يحدث أيّ نموّ في أيّ فرع', 'Hiçbir şubede artış olmadığı için', 'Weil es nirgends einen Anstieg gab', 'Li-annahu lam yaḥduth ayyu numuwwin fī ayyi farʿ'),
        phrase('Sinov allaqaçon muvaffaqiyatsiz tugagani uçun', 'Because the pilot had already failed', 'Потому что пилот уже провалился', 'لأنّ التجربة فشلت بالفعل', 'Deneme çoktan başarısız olduğu için', 'Weil der Pilotversuch gescheitert war', 'Li-anna at-tajribata fashilat bil-fiʿl')
      )
    ]
  },
  {
    id: 'scene-reconciling-reports',
    level: 20,
    kind: 'dialogue',
    title: text('Ikki hisobotni muvofiqlaştiriş', 'Reconciling two reports', 'Согласование двух отчётов', 'التوفيق بين تقريرين', 'İki raporu uzlaştırma', 'Zwei Berichte zusammenführen'),
    description: text(
      'Amaliyot va moliya rahbarlari ikki hisobotni birlaştirib, bosqiçma-bosqiç taklif tayyorlaydi.',
      'Operations and finance leads reconcile two reports into a phased proposal.',
      'Руководители операций и финансов сводят два отчёта в поэтапное предложение.',
      'توفّق مديرة التشغيل ومدير المالية بين تقريرين لصياغة مقترح تدريجيّ.',
      'Operasyon ve finans liderleri iki raporu aşamalı bir öneride birleştirir.',
      'Betriebs- und Finanzleitung führen zwei Berichte zu einem Stufenplan zusammen.'
    ),
    turns: [
      turn('scene-reconciling-reports', 1, 'f', role.operations,
        'Har ikki hisobot asosiy muammo borasida yakdil, ammo moliya xati qisqa muddatli tejamkorlikni, bizning jamoamiz esa xodimlar toliqişini ta’kidlayapti.',
        'Both reports agree on the core problem, yet the finance memo stresses short-term savings while our team warns about staff burnout.',
        'Оба отчёта сходятся в главной проблеме, но финансовая записка делает упор на краткосрочную экономию, а наша команда предупреждает о выгорании.',
        'يتّفق التقريران على المشكلة الأساسية، غير أنّ المذكّرة المالية تشدّد على التوفير قصير المدى بينما يحذّر فريقنا من إرهاق الموظّفين.',
        'İki rapor da temel sorun konusunda hemfikir ancak finans notu kısa vadeli tasarrufa, bizim ekibimiz ise personel tükenmişliğine dikkat çekiyor.',
        'Beide Berichte sind sich beim Kernproblem einig, doch das Finanzmemo betont kurzfristige Einsparungen, während unser Team vor Überlastung warnt.',
        'Yattafiqu at-taqrīrāni ʿalā al-mushkilati al-asāsiyya, ghayra anna al-mudhakkirata al-māliyyata tushaddidu ʿalā at-tawfīri qaṣīri al-madā baynamā yuḥadhdhiru farīqunā min irhāqi al-muwaẓẓafīn.'
      ),
      turn('scene-reconciling-reports', 2, 'm', role.finance,
        'Bu örinli fikr; şunday bölsa-da, keskin almaşuv örniga bosqiçma-bosqiç joriy etiş xarajatlarni ham, yuklamani ham muvozanatda uşlaydi.',
        'That’s a fair point; however, a phased rollout instead of an abrupt switch keeps both costs and workload balanced.',
        'Справедливое замечание; тем не менее поэтапный запуск вместо резкого перехода удержит в равновесии и расходы, и нагрузку.',
        'هذه نقطة وجيهة؛ غير أنّ التطبيق التدريجيّ بدل التحوّل المفاجئ يحافظ على توازن التكاليف وعبء العمل معًا.',
        'Yerinde bir nokta; yine de ani bir geçiş yerine aşamalı uygulama hem maliyetleri hem iş yükünü dengede tutar.',
        'Das ist ein berechtigter Punkt; eine schrittweise Einführung statt eines abrupten Wechsels hält jedoch sowohl Kosten als auch Belastung im Gleichgewicht.',
        'Hādhihi nuqṭatun wajīha; ghayra anna at-taṭbīqa at-tadrījiyya badala at-taḥawwuli al-mufājiʾi yuḥāfiẓu ʿalā tawāzuni at-takālīfi wa-ʿibʾi al-ʿamali maʿan.'
      ),
      turn('scene-reconciling-reports', 3, 'f', role.operations,
        'Ixtiyoriy smena almaşuvi qöşilsa, bu taklifni qöllab-quvvatlayman. Keyingi çorakdan olti oylik sinov muddati mantiqli körinadi.',
        'If voluntary shift rotation is included, I can back that proposal. A six-month trial starting next quarter makes sense.',
        'Если включить добровольную ротацию смен, я поддержу это предложение. Шестимесячный пробный период со следующего квартала выглядит разумно.',
        'إذا أُضيف التناوب الطوعيّ للورديات فسأدعم هذا المقترح. تبدو فترة تجريبية لستّة أشهر بدءًا من الربع القادم منطقية.',
        'Gönüllü vardiya değişimi de eklenirse bu öneriyi desteklerim. Gelecek çeyrekten itibaren altı aylık deneme mantıklı görünüyor.',
        'Wenn ein freiwilliger Schichtwechsel dazugehört, unterstütze ich den Vorschlag. Eine sechsmonatige Testphase ab nächstem Quartal leuchtet ein.',
        'Idhā uḍīfa at-tanāwubu aṭ-ṭawʿiyyu lil-wardiyyāti fa-sa-adʿamu hādhā al-muqtaraḥ. Tabdū fatratun tajrībiyyatun li-sittati ashhurin badʾan mina ar-rubʿi al-qādimi manṭiqiyya.'
      ),
      turn('scene-reconciling-reports', 4, 'm', role.finance,
        'Kelişdik. Taşqi hamkorlar uçun xulosani yumşoq va aniq rasmiy uslubda yozib çiqamiz.',
        'Agreed. Let’s draft the summary in a diplomatic, clear formal register for external partners.',
        'Договорились. Подготовим итоговый документ в сдержанном и ясном деловом стиле для внешних партнёров.',
        'اتّفقنا. لنصغ الملخّص بأسلوب رسميّ دبلوماسيّ وواضح للشركاء الخارجيّين.',
        'Anlaştık. Dış ortaklar için özeti diplomatik ve net bir resmî dille hazırlayalım.',
        'Abgemacht. Verfassen wir die Zusammenfassung in einem höflichen, klaren formellen Stil für externe Partner.',
        'Ittafaqnā. Li-naṣughi al-mulakhkhaṣa bi-uslūbin rasmiyyin diblūmāsiyyin wa-wāḍiḥin lish-shurakāʾi al-khārijiyyīn.'
      )
    ],
    questions: [
      question('detail',
        phrase('Sinov davri qança muddat davom etadi?', 'How long is the proposed trial period?', 'Сколько продлится предложенный пробный период?', 'كم تستمرّ الفترة التجريبية المقترحة؟', 'Önerilen deneme süresi ne kadar?', 'Wie lange soll die vorgeschlagene Testphase dauern?', 'Kam tastamirru al-fatratu at-tajrībiyyatu al-muqtaraḥa?'),
        phrase('Olti oy', 'Six months', 'Шесть месяцев', 'ستّة أشهر', 'Altı ay', 'Sechs Monate', 'Sittata ashhur'),
        phrase('Ikki hafta', 'Two weeks', 'Две недели', 'أسبوعين', 'İki hafta', 'Zwei Wochen', 'Usbūʿayn'),
        phrase('Ikki yil', 'Two years', 'Два года', 'سنتين', 'İki yıl', 'Zwei Jahre', 'Sanatayn')
      ),
      question('inference',
        phrase('Ikki rahbar qanday murosaga keldi?', 'What compromise did the two leads reach?', 'К какому компромиссу пришли оба руководителя?', 'ما التسوية التي توصّل إليها المديران؟', 'İki lider hangi uzlaşmaya vardı?', 'Auf welchen Kompromiss einigten sich die beiden?', 'Mā at-taswiyatu allatī tawaṣṣala ilayhā al-mudīrān?'),
        phrase('Ixtiyoriy smena almaşuvi bilan bosqiçma-bosqiç sinov', 'A phased trial with voluntary shift rotation', 'Поэтапный запуск с добровольной ротацией смен', 'تطبيق تدريجيّ مع تناوب طوعيّ للورديات', 'Gönüllü vardiya değişimli aşamalı deneme', 'Eine schrittweise Testphase mit freiwilligem Schichtwechsel', 'Taṭbīqun tadrījiyyun maʿa tanāwubin ṭawʿiyyin lil-wardiyyāt'),
        phrase('Birinçi kundan keskin almaşuv', 'An immediate, abrupt full switch', 'Немедленный резкий переход сразу', 'تحوّل مفاجئ كامل منذ اليوم الأول', 'İlk günden ani ve tam geçiş', 'Ein sofortiger abrupter Komplettwechsel', 'Taḥawwulun mufājiʾun kāmilun mundhu al-yawmi al-awwal'),
        phrase('Ikkala hisobotni ham rad etiş', 'Rejecting both reports altogether', 'Полный отказ от обоих отчётов', 'رفض التقريرين معًا بالكامل', 'Her iki raporu da tamamen reddetmek', 'Beide Berichte komplett zu verwerfen', 'Rafḍu at-taqrīrayni maʿan bil-kāmil')
      )
    ]
  }
]);

export function listeningScenesByLevel(level) {
  return listeningScenes.filter(scene => scene.level === level);
}

// Pure comprehension question builder following Stage 4.3's fixed v2 quiz-language bands:
// Levels 1-7 use base; Levels 8-12 ask Q0 (detail) in base and Q1 (inference) in target;
// Levels 13-20 ask both in paraphrased target.
export function buildListeningSceneQuestions(scene, base, target = base, random = Math.random) {
  if (typeof target === 'function') { random = target; target = base; }
  if (!scene?.id || !Array.isArray(scene.questions)) throw new RangeError('Invalid listening scene');
  return scene.questions.map(({ kind = 'detail', prompt, choices }, index) => {
    const lang = scene.level >= 13 || (scene.level >= 8 && index >= 1) ? target : base;
    const promptEntry = { ...prompt, id: scene.id + '-q' + index + '-prompt' };
    const answers = choices.map((entry, choice) => ({ ...entry, id: scene.id + '-q' + index + '-' + choice }));
    return {
      task: 'listening-scene',
      sceneId: scene.id,
      level: scene.level,
      prompt: promptEntry.text[lang],
      promptEntry,
      entry: answers[0],
      options: shuffled(answers, random),
      from: lang,
      to: lang,
      thinking: kind
    };
  });
}
