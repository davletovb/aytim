import { lesson, phrase as p, text as t } from '../../dist/catalog.mjs';

function newLesson(id, level, register, title, description, phrases, distractors = [], exchanges = []) {
  const unit = lesson(id, level, title, description, phrases);
  phrases.forEach((phrase, index) => { phrase.id = id + '-' + (index + 1); });
  return {
    ...unit, register, exchanges,
    distractors: distractors.map((entry, index) => ({ ...entry, id: 'distractor-' + id + '-' + (index + 1), level }))
  };
}

export const newLessons = [
  newLesson('yes-no-questions', 1, 'polite',
    t('Ha yoki yöq savollari', 'Yes-or-no questions', 'Вопросы с ответом «да» или «нет»', 'أسئلة نعم أو لا', 'Evet-hayır soruları', 'Ja-Nein-Fragen'),
    t('Sodda savol bering va qisqa javob qaytaring.', 'Ask a simple question and give a short answer.', 'Задайте простой вопрос и ответьте кратко.', 'اطرح سؤالًا بسيطًا وأجب عنه باختصار.', 'Basit bir soru sor ve kısa yanıt ver.', 'Stelle eine einfache Frage und antworte kurz.'), [
      p('Darsga tayyormisiz?', 'Are you ready for class?', 'Вы готовы к занятию?', 'هل أنت مستعدّ للدرس؟', 'Derse hazır mısınız?', 'Sind Sie bereit für den Unterricht?', 'Hal anta mustaʿiddun lid-dars?'),
      p('Ha, tayyorman.', 'Yes, I’m ready.', 'Да, я готов.', 'نعم، أنا مستعدّ.', 'Evet, hazırım.', 'Ja, ich bin bereit.', 'Naʿam, anā mustaʿidd.'),
      p('Bu ingliz tili darsimi?', 'Is this an English class?', 'Это занятие по английскому?', 'هل هذا درس الإنجليزية؟', 'Bu İngilizce dersi mi?', 'Ist das der Englischunterricht?', 'Hal hādhā darsu al-injilīziyya?'),
      p('Yöq, bu nemis tili darsi.', 'No, this is a German class.', 'Нет, это занятие по немецкому.', 'لا، هذا درس الألمانية.', 'Hayır, bu Almanca dersi.', 'Nein, das ist der Deutschunterricht.', 'Lā, hādhā darsu al-almāniyya.'),
      p('Dars hozir boşlanadimi?', 'Does the class start now?', 'Занятие начинается сейчас?', 'هل يبدأ الدرس الآن؟', 'Ders şimdi başlıyor mu?', 'Fängt der Unterricht jetzt an?', 'Hal yabdaʾu ad-darsu al-ān?'),
      p('Ha, hozir boşlanadi.', 'Yes, it starts now.', 'Да, начинается сейчас.', 'نعم، يبدأ الآن.', 'Evet, şimdi başlıyor.', 'Ja, er fängt jetzt an.', 'Naʿam, yabdaʾu al-ān.')
    ], [
      p('Bu arab tili darsimi?', 'Is this the Arabic class?', 'Это занятие по арабскому?', 'هل هذا درس العربية؟', 'Bu Arapça dersi mi?', 'Ist das der Arabischunterricht?', 'Hal hādhā darsu al-ʿarabiyya?'),
      p('Yöq, dars keyinroq boşlanadi.', 'No, the class starts later.', 'Нет, занятие начнётся позже.', 'لا، يبدأ الدرس لاحقًا.', 'Hayır, ders daha sonra başlayacak.', 'Nein, der Unterricht fängt später an.', 'Lā, yabdaʾu ad-darsu lāḥiqan.')
    ], [[1, 2], [3, 4], [5, 6]]),

  newLesson('countries-and-languages', 1, 'polite',
    t('Mamlakatlar va tillar', 'Countries and languages', 'Страны и языки', 'البلدان واللغات', 'Ülkeler ve diller', 'Länder und Sprachen'),
    t('Qayerdan kelganingizni va qaysi tillarda gaplaşişingizni ayting.', 'Say where you come from and which languages you speak.', 'Расскажите, откуда вы и на каких языках говорите.', 'اذكر من أين أتيت وما اللغات التي تتكلّم بها.', 'Nereli olduğunu ve hangi dilleri konuştuğunu söyle.', 'Sage, woher du kommst und welche Sprachen du sprichst.'), [
      p('Misrdanmisiz?', 'Are you from Egypt?', 'Вы из Египта?', 'هل أنت من مصر؟', 'Mısırlı mısınız?', 'Kommen Sie aus Ägypten?', 'Hal anta min Miṣr?'),
      p('Ha, men Misrdanman.', 'Yes, I’m from Egypt.', 'Да, я из Египта.', 'نعم، أنا من مصر.', 'Evet, Mısır’danım.', 'Ja, ich komme aus Ägypten.', 'Naʿam, anā min Miṣr.'),
      p('Uyda qaysi tilda gaplaşasiz?', 'Which language do you speak at home?', 'На каком языке вы говорите дома?', 'بأيّ لغة تتكلّم في البيت؟', 'Evde hangi dili konuşuyorsunuz?', 'Welche Sprache sprechen Sie zu Hause?', 'Bi-ayyi lughatin tatakallamu fī al-bayt?'),
      p('Uyda özbekça gaplaşaman.', 'At home I speak Uzbek.', 'Дома я говорю по-узбекски.', 'أتكلّم الأوزبكية في البيت.', 'Evde Özbekçe konuşuyorum.', 'Zu Hause spreche ich Usbekisch.', 'Atakallamu al-ūzbakiyya fī al-bayt.'),
      p('Men ozgina nemisça gaplaşaman.', 'I speak a little German.', 'Я немного говорю по-немецки.', 'أتكلّم الألمانية قليلًا.', 'Biraz Almanca konuşuyorum.', 'Ich spreche ein bisschen Deutsch.', 'Atakallamu al-almāniyya qalīlan.'),
      p('Singlim turk tilini örganyapti.', 'My sister is learning Turkish.', 'Моя младшая сестра учит турецкий.', 'أختي الصغرى تتعلّم التركية.', 'Kız kardeşim Türkçe öğreniyor.', 'Meine kleine Schwester lernt Türkisch.', 'Ukhtī aṣ-ṣughrā tataʿallamu at-turkiyya.')
    ], [
      p('Arabça gaplaşasizmi?', 'Do you speak Arabic?', 'Вы говорите по-арабски?', 'هل تتكلّم العربية؟', 'Arapça konuşuyor musunuz?', 'Sprechen Sie Arabisch?', 'Hal tatakallamu al-ʿarabiyya?'),
      p('Oilangiz Turkiyadanmi?', 'Is your family from Turkey?', 'Ваша семья из Турции?', 'هل عائلتك من تركيا؟', 'Aileniz Türkiye’den mi?', 'Kommt Ihre Familie aus der Türkei?', 'Hal ʿāʾilatuka min Turkiyā?')
    ], [[1, 2], [3, 4]]),

  newLesson('everyday-actions', 2, 'polite',
    t('Kundalik harakatlar', 'Everyday actions', 'Повседневные действия', 'أفعال يومية', 'Günlük eylemler', 'Alltagshandlungen'),
    t('Darsdagi harakatlarni ayting va sodda körsatmalarga amal qiling.', 'Describe classroom actions and follow simple instructions.', 'Называйте действия в классе и выполняйте простые указания.', 'صِف أفعال الصفّ واتّبع التعليمات البسيطة.', 'Sınıftaki eylemleri anlat ve basit yönergeleri izle.', 'Beschreibe Tätigkeiten im Unterricht und folge einfachen Anweisungen.'), [
      p('Kitobingizni ikkinçi betdan oçing.', 'Open your book to page two.', 'Откройте книгу на второй странице.', 'افتح كتابك على الصفحة الثانية.', 'Kitabınızı ikinci sayfadan açın.', 'Schlagen Sie Ihr Buch auf Seite zwei auf.', 'Iftaḥ kitābaka ʿalā aṣ-ṣafḥati ath-thāniya.'),
      p('Kitobim ikkinçi betda oçiq.', 'My book is open to page two.', 'Книга открыта на второй странице.', 'كتابي مفتوح على الصفحة الثانية.', 'Kitabım ikinci sayfada açık.', 'Mein Buch ist auf Seite zwei aufgeschlagen.', 'Kitābī maftūḥun ʿalā aṣ-ṣafḥati ath-thāniya.'),
      p('Ismingizni daftarga yozing.', 'Write your name in the notebook.', 'Напишите своё имя в тетради.', 'اكتب اسمك في الدفتر.', 'Adınızı deftere yazın.', 'Schreiben Sie Ihren Namen ins Heft.', 'Uktub ismaka fī ad-daftar.'),
      p('Bu qatorni ovoz çiqarib öqing.', 'Read this line out loud.', 'Прочитайте эту строку вслух.', 'اقرأ هذا السطر بصوت مسموع.', 'Bu satırı sesli okuyun.', 'Lesen Sie diese Zeile laut vor.', 'Iqraʾ hādhā as-saṭra bi-ṣawtin masmūʿ.'),
      p('Qalamni kitob yoniga qöying.', 'Put the pencil next to the book.', 'Положите карандаш рядом с книгой.', 'ضع قلم الرصاص بجانب الكتاب.', 'Kurşun kalemi kitabın yanına koyun.', 'Legen Sie den Bleistift neben das Buch.', 'Ḍaʿ qalama ar-raṣāṣi bijānibi al-kitāb.'),
      p('Men javobni daftarga yozyapman.', 'I’m writing the answer in my notebook.', 'Я пишу ответ в тетради.', 'أكتب الإجابة في دفتري.', 'Yanıtı defterime yazıyorum.', 'Ich schreibe die Antwort in mein Heft.', 'Aktubu al-ijābata fī daftarī.')
    ], [], [[1, 2]]),

  newLesson('counting-and-prices', 3, 'polite',
    t('Sanoq va narxlar', 'Counting and prices', 'Счёт и цены', 'العدّ والأسعار', 'Sayılar ve fiyatlar', 'Zahlen und Preise'),
    t('Murakkab sonlarni ayting va narxlarni soliştiring.', 'Say compound numbers and compare prices.', 'Произносите составные числа и сравнивайте цены.', 'انطق الأعداد المركّبة وقارن الأسعار.', 'Birleşik sayıları söyle ve fiyatları karşılaştır.', 'Sprich zusammengesetzte Zahlen aus und vergleiche Preise.'), [
      p('Bu daftar yigirma beş yevro turadimi?', 'Does this notebook cost twenty-five euros?', 'Эта тетрадь стоит двадцать пять евро?', 'هل ثمن هذا الدفتر خمسة وعشرون يورو؟', 'Bu defter yirmi beş avro mu?', 'Kostet dieses Heft fünfundzwanzig Euro?', 'Hal thamanu hādhā ad-daftari khamsatun wa-ʿishrūna yūrū?'),
      p('Yöq, bu daftar ön beş yevro turadi.', 'No, this notebook costs fifteen euros.', 'Нет, эта тетрадь стоит пятнадцать евро.', 'لا، ثمن هذا الدفتر خمسة عشر يورو.', 'Hayır, bu defter on beş avro.', 'Nein, dieses Heft kostet fünfzehn Euro.', 'Lā, thamanu hādhā ad-daftari khamsata ʿashara yūrū.'),
      p('Nega bu kitob qimmatroq?', 'Why is this book more expensive?', 'Почему эта книга дороже?', 'لماذا هذا الكتاب أغلى؟', 'Bu kitap neden daha pahalı?', 'Warum ist dieses Buch teurer?', 'Limādhā hādhā al-kitābu aghlā?'),
      p('Bu kitobda ming bet bor.', 'This book has a thousand pages.', 'В этой книге тысяча страниц.', 'في هذا الكتاب ألف صفحة.', 'Bu kitapta bin sayfa var.', 'Dieses Buch hat tausend Seiten.', 'Fī hādhā al-kitābi alfu ṣafḥa.'),
      p('Hammasi neça pul böldi?', 'How much does it all come to?', 'Сколько получилось за всё?', 'كم المبلغ الإجماليّ؟', 'Toplam kaç avro ediyor?', 'Wie viel kostet alles zusammen?', 'Kam al-mablaghu al-ijmāliyy?'),
      p('Hammasi bir yuz yigirma yevro böldi.', 'It comes to one hundred twenty euros.', 'Всё вместе стоит сто двадцать евро.', 'المجموع مئة وعشرون يورو.', 'Hepsi yüz yirmi avro tuttu.', 'Das macht zusammen hundertzwanzig Euro.', 'Al-majmūʿu miʾatun wa-ʿishrūna yūrū.')
    ], [
      p('Arzonroği bormi?', 'Is there a cheaper one?', 'Есть что-нибудь подешевле?', 'هل يوجد ما هو أرخص؟', 'Daha ucuzu var mı?', 'Gibt es etwas Günstigeres?', 'Hal yūjadu mā huwa arkhaṣ?'),
      p('Bu jami ikki yuz ellik yevro.', 'That’s two hundred fifty euros in total.', 'Итого двести пятьдесят евро.', 'المجموع مئتان وخمسون يورو.', 'Toplam iki yüz elli avro.', 'Das sind insgesamt zweihundertfünfzig Euro.', 'Al-majmūʿu miʾatāni wa-khamsūna yūrū.')
    ], [[1, 2], [5, 6]]),

  newLesson('days-and-dates', 3, 'polite',
    t('Hafta kunlari va sanalar', 'Days and dates', 'Дни недели и даты', 'أيّام الأسبوع والتواريخ', 'Günler ve tarihler', 'Wochentage und Daten'),
    t('Sana sörang va rejani hafta kuni bilan ayting.', 'Ask for the date and name the day of a plan.', 'Спрашивайте дату и называйте день запланированного дела.', 'اسأل عن التاريخ وحدّد يوم الموعد.', 'Tarihi sor ve bir planın gününü belirt.', 'Frage nach dem Datum und nenne den Wochentag eines Termins.'), [
      p('Bugun oyning neçançi kuni?', 'What’s today’s date?', 'Какое сегодня число?', 'ما تاريخ اليوم؟', 'Bugünün tarihi ne?', 'Welches Datum haben wir heute?', 'Mā tārīkhu al-yawm?'),
      p('Bugun beşinçi may.', 'Today is May 5.', 'Сегодня пятое мая.', 'اليوم الخامس من مايو.', 'Bugün beş Mayıs.', 'Heute ist der fünfte Mai.', 'Al-yawmu al-khāmisu min Māyū.'),
      p('Dars qaysi kuni böladi?', 'What day is the class on?', 'В какой день будет занятие?', 'في أيّ يوم سيكون الدرس؟', 'Ders hangi gün?', 'An welchem Tag findet der Unterricht statt?', 'Fī ayyi yawmin sayakūnu ad-dars?'),
      p('Dars çorşanba kuni böladi.', 'The class is on Wednesday.', 'Занятие будет в среду.', 'الدرس يوم الأربعاء.', 'Ders çarşamba günü.', 'Der Unterricht findet am Mittwoch statt.', 'Ad-darsu yawma al-arbiʿāʾ.'),
      p('Juma kuni men boşman.', 'I’m free on Friday.', 'В пятницу у меня есть время.', 'عندي وقت يوم الجمعة.', 'Cuma günü müsaitim.', 'Am Freitag habe ich Zeit.', 'ʿIndī waqtun yawma al-jumʿa.'),
      p('Dekabr noyabrdan keyin keladi.', 'December comes after November.', 'Декабрь идёт после ноября.', 'يأتي ديسمبر بعد نوفمبر.', 'Aralık kasımdan sonra gelir.', 'Auf November folgt Dezember.', 'Yaʾtī Dīsambiru baʿda Nūfambir.')
    ], [
      p('Duşanba kuni dars bormi?', 'Is there a class on Monday?', 'В понедельник будет занятие?', 'هل هناك درس يوم الاثنين؟', 'Pazartesi ders var mı?', 'Findet am Montag Unterricht statt?', 'Hal hunāka darsun yawma al-ithnayn?'),
      p('Bugun seşanbami?', 'Is it Tuesday today?', 'Сегодня вторник?', 'هل اليوم الثلاثاء؟', 'Bugün salı mı?', 'Ist heute Dienstag?', 'Hal al-yawmu ath-thulāthāʾ?')
    ], [[1, 2], [3, 4]]),

  newLesson('seasons-and-weather', 3, 'mixed',
    t('Fasllar va ob-havo', 'Seasons and weather', 'Времена года и погода', 'الفصول والطقس', 'Mevsimler ve hava', 'Jahreszeiten und Wetter'),
    t('Fasllarni atang va bugungi havoni tasvirlang.', 'Name the seasons and describe today’s weather.', 'Называйте времена года и описывайте сегодняшнюю погоду.', 'سمِّ الفصول وصِف طقس اليوم.', 'Mevsimleri adlandır ve bugünkü havayı anlat.', 'Benenne die Jahreszeiten und beschreibe das Wetter.'), [
      p('Bahorda kunlar uzayadi.', 'The days get longer in spring.', 'Весной дни становятся длиннее.', 'يطول النهار في الربيع.', 'İlkbaharda günler uzar.', 'Im Frühling werden die Tage länger.', 'Yaṭūlu an-nahāru fī ar-rabīʿ.'),
      p('Yozda bu yerda havo issiq böladi.', 'It’s hot here in summer.', 'Летом здесь жарко.', 'الجوّ حارّ هنا في الصيف.', 'Yazın burası sıcak olur.', 'Im Sommer ist es hier heiß.', 'Al-jawwu ḥārrun hunā fī aṣ-ṣayf.'),
      p('Kuzda tez-tez yomğir yoğadi.', 'It often rains in autumn.', 'Осенью часто идёт дождь.', 'تمطر كثيرًا في الخريف.', 'Sonbaharda sık sık yağmur yağar.', 'Im Herbst regnet es oft.', 'Tumṭiru kathīran fī al-kharīf.'),
      p('Qişda qor yoğadi.', 'It snows in winter.', 'Зимой идёт снег.', 'تتساقط الثلوج في الشتاء.', 'Kışın kar yağar.', 'Im Winter schneit es.', 'Tatasāqaṭu ath-thulūju fī ash-shitāʾ.'),
      p('Ertalab havo bulutli edi.', 'It was cloudy this morning.', 'Утром было облачно.', 'كان الجوّ غائمًا هذا الصباح.', 'Sabah hava bulutluydu.', 'Heute Morgen war es bewölkt.', 'Kāna al-jawwu ghāʾiman hādhā aṣ-ṣabāḥ.'),
      p('Hozir quyoş çiqdi.', 'The sun is out now.', 'Сейчас выглянуло солнце.', 'أشرقت الشمس الآن.', 'Şimdi güneş çıktı.', 'Jetzt scheint die Sonne.', 'Ashraqat ash-shamsu al-ān.')
    ], [], [[3, p('Unda soyabonni ham olaylik.', 'Then let’s bring an umbrella.', 'Тогда возьмём с собой зонт.', 'إذًا لنأخذ مظلّة معنا.', 'O zaman yanımıza şemsiye alalım.', 'Dann nehmen wir einen Regenschirm mit.', 'Idhan linaʾkhudh miẓallatan maʿanā.')]]),

  newLesson('talking-with-friends', 4, 'casual',
    t('Döstlar bilan suhbat', 'Talking with friends', 'Разговор с друзьями', 'الحديث مع الأصدقاء', 'Arkadaşlarla sohbet', 'Gespräche mit Freunden'),
    t('Döstona murojaat qiling va sodda rejalar haqida gaplaşing.', 'Use familiar address and talk about simple plans.', 'Обращайтесь к друзьям на «ты» и обсуждайте простые планы.', 'خاطب أصدقاءك وتحدّث معهم عن خطط بسيطة.', 'Samimi hitap kullan ve basit planlardan bahset.', 'Sprich Freunde mit du an und rede über einfache Pläne.'), [
      p('Hozir nima qilyapsan, Karim?', 'What are you doing now, Karim?', 'Что ты сейчас делаешь, Карим?', 'ماذا تفعل الآن يا كريم؟', 'Şu an ne yapıyorsun, Kerim?', 'Was machst du gerade, Karim?', 'Mādhā tafʿalu al-āna yā Karīm?'),
      p('Hozir uyda kitob öqiyapman.', 'I’m reading a book at home right now.', 'Я сейчас дома читаю книгу.', 'أقرأ كتابًا في البيت الآن.', 'Şu an evde kitap okuyorum.', 'Ich lese gerade zu Hause ein Buch.', 'Aqraʾu kitāban fī al-bayti al-ān.'),
      p('Bugun boşmisan, Lina?', 'Are you free today, Lina?', 'Ты сегодня свободна, Лина?', 'هل أنتِ متفرّغة اليوم يا لينا؟', 'Bugün müsait misin, Lina?', 'Hast du heute Zeit, Lina?', 'Hal anti mutafarrighatun al-yawma yā Līnā?'),
      p('Bugun vaqtim yöq.', 'I don’t have time today.', 'Сегодня у меня нет времени.', 'ليس لديّ وقت اليوم.', 'Bugün vaktim yok.', 'Heute habe ich keine Zeit.', 'Laysa ladayya waqtun al-yawm.'),
      p('Ertaga men bilan sayr qilasanmi?', 'Do you want to go for a walk with me tomorrow?', 'Хочешь завтра погулять со мной?', 'أتحبّ أن تتمشّى معي غدًا؟', 'Yarın benimle yürüyüşe gelir misin?', 'Willst du morgen mit mir spazieren gehen?', 'Atuḥibbu an tatamashshā maʿī ghadan?'),
      p('Yaxşi, ertaga körişamiz.', 'Great, see you tomorrow.', 'Хорошо, до завтра.', 'حسنًا، أراك غدًا.', 'Olur, yarın görüşürüz.', 'Gern, bis morgen.', 'Ḥasanan, arāka ghadan.')
    ], [
      p('Uyda kim bor?', 'Who’s at home?', 'Кто дома?', 'من في البيت؟', 'Evde kim var?', 'Wer ist zu Hause?', 'Man fī al-bayt?'),
      p('Bugun uyda qolaman.', 'I’m staying home today.', 'Сегодня я останусь дома.', 'سأبقى في البيت اليوم.', 'Bugün evde kalacağım.', 'Heute bleibe ich zu Hause.', 'Sa-abqā fī al-bayti al-yawm.')
    ], [[1, 2], [3, 4], [5, 6]]),

  newLesson('helping-at-home', 4, 'casual',
    t('Uyda yördamlaşiş', 'Helping at home', 'Помощь по дому', 'المساعدة في المنزل', 'Evde yardımlaşmak', 'Zu Hause mithelfen'),
    t('Uy yumuşlarini bölişing va yördam taklif qiling.', 'Share chores and offer help.', 'Распределяйте домашние дела и предлагайте помощь.', 'تقاسم الأعمال المنزلية واعرض المساعدة.', 'Ev işlerini paylaş ve yardım teklif et.', 'Teile Hausarbeiten auf und biete Hilfe an.'), [
      p('Idişlarni yuvişga yördam berasanmi?', 'Can you help wash the dishes?', 'Поможешь помыть посуду?', 'هل تساعدني في غسل الأطباق؟', 'Bulaşıkları yıkamama yardım eder misin?', 'Hilfst du mir beim Abwasch?', 'Hal tusāʿidunī fī ghasli al-aṭbāq?'),
      p('Albatta, men tarelkalarni yuvaman.', 'Sure, I’ll wash the plates.', 'Конечно, я помою тарелки.', 'طبعًا، سأغسل الصحون.', 'Tabii, tabakları ben yıkarım.', 'Klar, ich spüle die Teller.', 'Ṭabʿan, sa-aghsilu aṣ-ṣuḥūn.'),
      p('Sen piyolalarni quritib qöy.', 'You dry the cups.', 'А ты вытри чашки.', 'جفّف الأكواب أنت.', 'Bardakları da sen kurula.', 'Trockne du die Tassen ab.', 'Jaffifi al-akwāba anta.'),
      p('Dasturxonni men yozaman.', 'I’ll set the table.', 'Я накрою на стол.', 'سأجهّز المائدة.', 'Sofrayı ben kurarım.', 'Ich decke den Tisch.', 'Sa-ujahhizu al-māʾida.'),
      p('Stullarni oşxonaga olib kel.', 'Bring the chairs into the kitchen.', 'Принеси стулья на кухню.', 'أحضر الكراسي إلى المطبخ.', 'Sandalyeleri mutfağa getir.', 'Bring die Stühle in die Küche.', 'Aḥḍiri al-karāsiyya ilā al-maṭbakh.'),
      p('Bugun polni yuvmayman.', 'I’m not mopping the floor today.', 'Сегодня я не буду мыть пол.', 'لن أمسح الأرض اليوم.', 'Bugün yerleri silmeyeceğim.', 'Heute wische ich den Boden nicht.', 'Lan amsaḥa al-arḍa al-yawm.')
    ], [
      p('Bu piyolalar tozami?', 'Are these cups clean?', 'Эти чашки чистые?', 'هل هذه الأكواب نظيفة؟', 'Bu bardaklar temiz mi?', 'Sind diese Tassen sauber?', 'Hal hādhihi al-akwābu naẓīfa?'),
      p('Tarelkalarni qayerga qöyay?', 'Where should I put the plates?', 'Куда поставить тарелки?', 'أين أضع الصحون؟', 'Tabakları nereye koyayım?', 'Wohin soll ich die Teller stellen?', 'Ayna aḍaʿu aṣ-ṣuḥūn?'),
      p('Dasturxonni yozib böldingmi?', 'Have you finished setting the table?', 'Ты уже накрыл на стол?', 'هل انتهيت من تجهيز المائدة؟', 'Sofrayı kurdun mu?', 'Hast du schon den Tisch gedeckt?', 'Hal intahayta min tajhīzi al-māʾida?')
    ], [[1, 2]]),

  newLesson('meals-of-the-day', 5, 'mixed',
    t('Kun davomidagi ovqatlar', 'Meals of the day', 'Приёмы пищи', 'وجبات اليوم', 'Günün öğünleri', 'Die Mahlzeiten des Tages'),
    t('Qaçon va nimalar yeyişingizni ayting.', 'Say when you eat and what you have.', 'Расскажите, когда и что вы едите.', 'قل متى تأكل وماذا تتناول.', 'Ne zaman ve ne yediğini anlat.', 'Sage, wann und was du isst.'), [
      p('Nonuştada odatda tuxum yeyman.', 'I usually have eggs for breakfast.', 'На завтрак я обычно ем яйца.', 'أتناول البيض عادةً في الفطور.', 'Kahvaltıda genellikle yumurta yerim.', 'Zum Frühstück esse ich meistens Eier.', 'Atanāwalu al-bayḍa ʿādatan fī al-fuṭūr.'),
      p('Tuşlikni soat ön ikkida qilamiz.', 'We have lunch at twelve.', 'Мы обедаем в двенадцать.', 'نتغدّى عند الساعة الثانية عشرة.', 'Saat on ikide öğle yemeği yeriz.', 'Wir essen um zwölf zu Mittag.', 'Nataghaddā ʿinda as-sāʿati ath-thāniyati ʿashra.'),
      p('Keçki ovqatda köpinça şörva içaman.', 'I often have soup for dinner.', 'На ужин я часто ем суп.', 'أتناول الحساء كثيرًا في العشاء.', 'Akşam yemeğinde sık sık çorba içerim.', 'Zum Abendessen esse ich oft Suppe.', 'Atanāwalu al-ḥasāʾa kathīran fī al-ʿashāʾ.'),
      p('Men çoy içaman, ammo singlim suv içadi.', 'I drink tea, but my sister drinks water.', 'Я пью чай, а младшая сестра пьёт воду.', 'أشرب الشاي، لكن أختي الصغرى تشرب الماء.', 'Ben çay içerim ama kız kardeşim su içer.', 'Ich trinke Tee, aber meine Schwester trinkt Wasser.', 'Ashrabu ash-shāya, lākinna ukhtī aṣ-ṣughrā tashrabu al-māʾ.'),
      p('Non olmayman, çunki uyda non bor.', 'I’m not buying bread because we have some at home.', 'Я не покупаю хлеб, потому что дома он есть.', 'لا أشتري الخبز لأنّ لدينا خبزًا في البيت.', 'Evde ekmek olduğu için ekmek almıyorum.', 'Ich kaufe kein Brot, weil wir zu Hause noch welches haben.', 'Lā ashtarī al-khubza li-anna ladaynā khubzan fī al-bayt.'),
      p('Işdan keyin oç qolaman.', 'I get hungry after work.', 'После работы я обычно хочу есть.', 'أشعر بالجوع بعد العمل.', 'İşten sonra acıkırım.', 'Nach der Arbeit bekomme ich Hunger.', 'Ashʿuru bil-jūʿi baʿda al-ʿamal.')
    ], [], [[2, p('Men ham siz bilan tuşlik qilsam böladimi?', 'May I join you for lunch?', 'Можно мне пообедать с вами?', 'هل يمكنني أن أتغدّى معكم؟', 'Sizinle öğle yemeği yiyebilir miyim?', 'Darf ich mit Ihnen zu Mittag essen?', 'Hal yumkinunī an ataghaddā maʿakum?')]]),

  newLesson('fruits-and-vegetables', 6, 'polite',
    t('Meva va sabzavotlar', 'Fruits and vegetables', 'Фрукты и овощи', 'الفواكه والخضراوات', 'Meyve ve sebzeler', 'Obst und Gemüse'),
    t('Bozorda miqdorni ayting va kerakli mahsulotni tanlang.', 'Name a quantity and choose produce at the market.', 'Называйте количество и выбирайте продукты на рынке.', 'حدّد الكمية واختر ما تحتاج إليه في السوق.', 'Pazarda miktar belirt ve sebze meyve seç.', 'Nenne Mengen und wähle auf dem Markt Obst und Gemüse aus.'), [
      p('Menga yarim kilo nok bering, iltimos.', 'Half a kilo of pears, please.', 'Дайте мне полкило груш, пожалуйста.', 'أعطني نصف كيلو من الإجّاص، من فضلك.', 'Lütfen yarım kilo armut verin.', 'Ein halbes Kilo Birnen, bitte.', 'Aʿṭinī niṣfa kīlū mina al-ijjāṣi, min faḍlik.'),
      p('Bu uzumni tortib bering.', 'Please weigh these grapes.', 'Взвесьте этот виноград, пожалуйста.', 'زِن هذا العنب، من فضلك.', 'Lütfen bu üzümü tartın.', 'Wiegen Sie bitte diese Trauben.', 'Zin hādhā al-ʿinaba, min faḍlik.'),
      p('Men bu sabzini olaman.', 'I’ll take these carrots.', 'Я возьму эту морковь.', 'سآخذ هذا الجزر.', 'Bu havuçları alacağım.', 'Ich nehme diese Karotten.', 'Sa-ākhudhu hādhā al-jazar.'),
      p('Menga ikki dona bodring kerak.', 'I need two cucumbers.', 'Мне нужны два огурца.', 'أحتاج إلى خيارتين.', 'Bana iki salatalık lazım.', 'Ich brauche zwei Gurken.', 'Aḥtāju ilā khiyāratayn.'),
      p('Bir kilo kartoşka ham olaman.', 'I’ll also take a kilo of potatoes.', 'Я возьму ещё килограмм картофеля.', 'سآخذ كيلو من البطاطا أيضًا.', 'Bir kilo da patates alacağım.', 'Ich nehme auch ein Kilo Kartoffeln.', 'Sa-ākhudhu kīlū mina al-baṭāṭā ayḍan.'),
      p('Mevalarni alohida paketga soling.', 'Please put the fruit in a separate bag.', 'Положите фрукты в отдельный пакет, пожалуйста.', 'ضع الفاكهة في كيس منفصل، من فضلك.', 'Lütfen meyveleri ayrı bir poşete koyun.', 'Packen Sie das Obst bitte in eine separate Tüte.', 'Ḍaʿi al-fākihata fī kīsin munfaṣilin, min faḍlik.')
    ], [], [[4, p('Marhamat, mana ikki dona bodring.', 'Here are two cucumbers for you.', 'Вот два огурца, пожалуйста.', 'تفضّل، هذان خياران.', 'Buyurun, iki salatalık.', 'Bitte schön, hier sind zwei Gurken.', 'Tafaḍḍal, hādhāni khiyārān.')]]),

  newLesson('restaurant-problems', 7, 'polite',
    t('Restoranda muammo', 'Restaurant problems', 'Проблемы в ресторане', 'مشكلات في المطعم', 'Restoranda sorunlar', 'Probleme im Restaurant'),
    t('Buyurtmadagi xatoni muloyim ayting va yeçim sörang.', 'Explain an order mix-up politely and ask for a solution.', 'Вежливо объясните, что не так с заказом, и попросите решить проблему.', 'اشرح الخطأ في الطلب بأدب واطلب حلًّا.', 'Siparişteki hatayı kibarca anlat ve çözüm iste.', 'Erkläre höflich einen Fehler bei der Bestellung und bitte um eine Lösung.'), [
      p('Keçirasiz, men şörva buyurtma qilgan edim.', 'Excuse me, I ordered soup.', 'Извините, я просил суп.', 'عذرًا، لقد طلبت الحساء.', 'Affedersiniz, ben çorba sipariş etmiştim.', 'Entschuldigen Sie, ich hatte Suppe bestellt.', 'ʿUdhran, laqad ṭalabtu al-ḥasāʾ.'),
      p('Bu taom soğuq ekan.', 'This dish is cold.', 'Блюдо холодное.', 'هذا الطبق بارد.', 'Bu yemek soğuk.', 'Dieses Gericht ist kalt.', 'Hādhā aṭ-ṭabaqu bārid.'),
      p('Taomni isitib bera olasizmi?', 'Could you warm up the dish?', 'Не могли бы вы разогреть блюдо?', 'هل يمكنك تسخين الطبق؟', 'Yemeği ısıtabilir misiniz?', 'Könnten Sie das Gericht aufwärmen?', 'Hal yumkinuka taskhīnu aṭ-ṭabaq?'),
      p('Albatta, hozir isitib beraman.', 'Of course, I’ll warm it up now.', 'Конечно, сейчас разогрею.', 'بالطبع، سأسخّنه الآن.', 'Elbette, hemen ısıtırım.', 'Natürlich, ich wärme es gleich auf.', 'Biṭ-ṭabʿi, sa-usakhkhinuhu al-ān.'),
      p('Men piyozsiz salat söragan edim.', 'I asked for the salad without onions.', 'Я просил салат без лука.', 'لقد طلبت السلطة من دون بصل.', 'Salatayı soğansız istemiştim.', 'Ich hatte den Salat ohne Zwiebeln bestellt.', 'Laqad ṭalabtu as-salaṭata min dūni baṣal.'),
      p('Buni almaştirib bera olasizmi?', 'Could you replace this?', 'Не могли бы вы заменить это?', 'هل يمكنك استبدال هذا؟', 'Bunu değiştirebilir misiniz?', 'Könnten Sie das austauschen?', 'Hal yumkinuka istibdālu hādhā?')
    ], [
      p('Buni piyozsiz tayyorlasa böladimi?', 'Could this be made without onions?', 'Можно приготовить это без лука?', 'هل يمكن إعداد هذا من دون بصل؟', 'Bu yemek soğansız hazırlanabilir mi?', 'Kann man das ohne Zwiebeln zubereiten?', 'Hal yumkinu iʿdādu hādhā min dūni baṣal?'),
      p('Buyurtmani tekşirib bera olasizmi?', 'Could you check my order?', 'Не могли бы вы проверить мой заказ?', 'هل يمكنك مراجعة طلبي؟', 'Siparişimi kontrol edebilir misiniz?', 'Könnten Sie meine Bestellung prüfen?', 'Hal yumkinuka murājaʿatu ṭalabī?')
    ], [[3, 4]]),

  newLesson('city-transport', 8, 'polite',
    t('Şahar transporti', 'City transport', 'Городской транспорт', 'النقل في المدينة', 'Şehir içi ulaşım', 'Verkehr in der Stadt'),
    t('Bekatni aniqlang va qayerda tuşişni sörang.', 'Find the right stop and ask where to get off.', 'Находите нужную остановку и спрашивайте, где выходить.', 'حدّد المحطّة المناسبة واسأل أين تنزل.', 'Doğru durağı bul ve nerede ineceğini sor.', 'Finde die richtige Haltestelle und frage, wo du aussteigen sollst.'), [
      p('Bu tramvay markazga boradimi?', 'Does this tram go downtown?', 'Этот трамвай идёт в центр?', 'هل يذهب هذا الترام إلى وسط المدينة؟', 'Bu tramvay merkeze gider mi?', 'Fährt diese Straßenbahn ins Zentrum?', 'Hal yadhhabu hādhā at-trāmu ilā wasaṭi al-madīna?'),
      p('Ha, uçinçi bekatda tuşing.', 'Yes, get off at the third stop.', 'Да, выходите на третьей остановке.', 'نعم، انزل في المحطّة الثالثة.', 'Evet, üçüncü durakta inin.', 'Ja, steigen Sie an der dritten Haltestelle aus.', 'Naʿam, inzil fī al-maḥaṭṭati ath-thālitha.'),
      p('Metroga qayerdan kiriladi?', 'Where’s the entrance to the subway?', 'Где вход в метро?', 'أين مدخل المترو؟', 'Metroya nereden giriliyor?', 'Wo ist der Eingang zur U-Bahn?', 'Ayna madkhalu al-mitrū?'),
      p('Kiriş şu binoning yonida.', 'The entrance is next to this building.', 'Вход рядом с этим зданием.', 'المدخل بجانب هذا المبنى.', 'Giriş bu binanın yanında.', 'Der Eingang ist neben diesem Gebäude.', 'Al-madkhalu bijānibi hādhā al-mabnā.'),
      p('Men keyingi bekatda tuşaman.', 'I’m getting off at the next stop.', 'Я выхожу на следующей остановке.', 'سأنزل في المحطّة التالية.', 'Bir sonraki durakta ineceğim.', 'Ich steige an der nächsten Haltestelle aus.', 'Sa-anzilu fī al-maḥaṭṭati at-tāliya.'),
      p('Xaritada bekatni körsating.', 'Please show me the stop on the map.', 'Покажите остановку на карте, пожалуйста.', 'أرني المحطّة على الخريطة، من فضلك.', 'Lütfen durağı haritada gösterin.', 'Zeigen Sie mir bitte die Haltestelle auf dem Stadtplan.', 'Arinī al-maḥaṭṭata ʿalā al-kharīṭa, min faḍlik.')
    ], [
      p('Bu avtobus vokzal yonida töxtaydimi?', 'Does this bus stop by the station?', 'Этот автобус останавливается у вокзала?', 'هل تقف هذه الحافلة قرب محطّة القطار؟', 'Bu otobüs garın yanında durur mu?', 'Hält dieser Bus am Bahnhof?', 'Hal taqifu hādhihi al-ḥāfilatu qurba maḥaṭṭati al-qiṭār?'),
      p('Qaysi bekatda tramvayga ötiş mumkin?', 'At which stop can I change to a tram?', 'На какой остановке можно пересесть на трамвай?', 'في أيّ محطّة يمكنني الانتقال إلى الترام؟', 'Hangi durakta tramvaya aktarma yapabilirim?', 'An welcher Haltestelle kann ich in die Straßenbahn umsteigen?', 'Fī ayyi maḥaṭṭatin yumkinunī al-intiqālu ilā at-trām?')
    ], [[1, 2], [3, 4]]),

  newLesson('invitations-and-replies', 9, 'mixed',
    t('Taklif va javob', 'Invitations and replies', 'Приглашения и ответы', 'الدعوات والردود', 'Davetler ve yanıtlar', 'Einladungen und Antworten'),
    t('Döstona va muloyim taklif qiling, qabul qiling yoki rad eting.', 'Invite someone casually or politely, then accept or decline.', 'Приглашайте близких и знакомых и отвечайте согласием или отказом.', 'وجّه دعوة ودّية أو مهذّبة واقبل الدعوة أو اعتذر عنها.', 'Samimi ya da kibar bir davette bulun, kabul et veya geri çevir.', 'Lade andere vertraut oder höflich ein und sage zu oder ab.'), [
      p('Ertaga biz bilan çoy içasanmi?', 'Want to join us for tea tomorrow?', 'Хочешь завтра попить с нами чаю?', 'أتحبّ أن تشرب الشاي معنا غدًا؟', 'Yarın bizimle çay içer misin?', 'Magst du morgen mit uns Tee trinken?', 'Atuḥibbu an tashraba ash-shāya maʿanā ghadan?'),
      p('Albatta, ertaga kelaman.', 'Sure, I’ll come tomorrow.', 'Конечно, завтра приду.', 'بكلّ سرور، سأجيء غدًا.', 'Tabii, yarın gelirim.', 'Gern, ich komme morgen.', 'Bi-kulli surūrin, sa-ajīʾu ghadan.'),
      p('Şanba kuni biznikiga mehmonga kelişni xohlaysizmi?', 'Would you like to come over on Saturday?', 'Хотели бы вы прийти к нам в гости в субботу?', 'هل ترغب في زيارتنا يوم السبت؟', 'Cumartesi bize gelmek ister misiniz?', 'Möchten Sie am Samstag zu uns kommen?', 'Hal targhabu fī ziyāratinā yawma as-sabt?'),
      p('Taklif uçun rahmat, ammo şanba kuni işlayman.', 'Thank you for inviting me, but I work on Saturday.', 'Спасибо за приглашение, но в субботу я работаю.', 'شكرًا على الدعوة، لكنّني أعمل يوم السبت.', 'Davetiniz için teşekkür ederim ama cumartesi çalışıyorum.', 'Danke für die Einladung, aber ich arbeite am Samstag.', 'Shukran ʿalā ad-daʿwati, lākinnanī aʿmalu yawma as-sabt.'),
      p('Unga vaqtni aytib qöyaman.', 'I’ll tell her the time.', 'Я скажу ей, во сколько.', 'سأخبرها بالوقت.', 'Ona saati söylerim.', 'Ich sage ihr die Uhrzeit.', 'Sa-ukhbiruhā bil-waqt.'),
      p('Men keyinroq sizga xabar yozaman.', 'I’ll send you a message later.', 'Я напишу вам позже.', 'سأرسل إليك رسالة لاحقًا.', 'Size daha sonra mesaj yazacağım.', 'Ich schreibe Ihnen später eine Nachricht.', 'Sa-ursilu ilayka risālatan lāḥiqan.')
    ], [
      p('Kelasi hafta körişamizmi?', 'Shall we meet next week?', 'Увидимся на следующей неделе?', 'هل نلتقي الأسبوع المقبل؟', 'Gelecek hafta görüşelim mi?', 'Treffen wir uns nächste Woche?', 'Hal naltaqī al-usbūʿa al-muqbil?'),
      p('Sizga yakşanba qulaymi?', 'Does Sunday work for you?', 'Вам удобно в воскресенье?', 'هل يناسبك يوم الأحد؟', 'Pazar günü sizin için uygun mu?', 'Passt Ihnen der Sonntag?', 'Hal yunāsibuka yawmu al-aḥad?')
    ], [[1, 2], [3, 4]]),

  newLesson('symptoms-and-pain', 10, 'polite',
    t('Alomatlar va oğriq', 'Symptoms and pain', 'Симптомы и боль', 'الأعراض والألم', 'Belirtiler ve ağrı', 'Beschwerden und Schmerzen'),
    t('Qayeringiz oğriyotganini va qança vaqtdan beri davom etayotganini ayting.', 'Say what hurts and how long it has lasted.', 'Расскажите, что болит и как долго это продолжается.', 'اذكر موضع الألم ومدّته.', 'Nerenin ağrıdığını ve ne zamandır sürdüğünü söyle.', 'Sage, wo es wehtut und seit wann.'), [
      p('Keçadan beri tomoğim oğriyapti.', 'I’ve had a sore throat since yesterday.', 'У меня со вчерашнего дня болит горло.', 'يؤلمني حلقي منذ أمس.', 'Dünden beri boğazım ağrıyor.', 'Seit gestern tut mir der Hals weh.', 'Yuʾlimunī ḥalqī mundhu ams.'),
      p('Ikki kundan beri yötalyapman.', 'I’ve been coughing for two days.', 'Я кашляю уже два дня.', 'أسعل منذ يومين.', 'İki gündür öksürüyorum.', 'Ich huste seit zwei Tagen.', 'Asʿulu mundhu yawmayn.'),
      p('Isitmam bor va tez çarçayapman.', 'I have a fever and get tired quickly.', 'У меня температура, и я быстро устаю.', 'عندي حمّى وأتعب بسرعة.', 'Ateşim var ve çabuk yoruluyorum.', 'Ich habe Fieber und werde schnell müde.', 'ʿIndī ḥumman wa-atʿabu bisurʿa.'),
      p('Oğriq ertalab boşlandi.', 'The pain started this morning.', 'Боль началась утром.', 'بدأ الألم هذا الصباح.', 'Ağrı bu sabah başladı.', 'Die Schmerzen haben heute Morgen angefangen.', 'Badaʾa al-alamu hādhā aṣ-ṣabāḥ.'),
      p('Yurganimda tizzam oğriydi.', 'My knee hurts when I walk.', 'Когда я иду, у меня болит колено.', 'تؤلمني ركبتي عندما أمشي.', 'Yürüdüğümde dizim ağrıyor.', 'Beim Gehen tut mein Knie weh.', 'Tuʾlimunī rukbatī ʿindamā amshī.'),
      p('Hozir nafas olişim qiyin.', 'I’m having difficulty breathing right now.', 'Мне сейчас трудно дышать.', 'أجد صعوبة في التنفّس الآن.', 'Şu an nefes almakta zorlanıyorum.', 'Ich bekomme gerade schlecht Luft.', 'Ajidu ṣuʿūbatan fī at-tanaffusi al-ān.')
    ], [], [[1, p('Alomat qaçon boşlanganini yozib olaman.', 'I’ll note when the symptom started.', 'Я запишу, когда появился симптом.', 'سأدوّن متى بدأ العَرَض.', 'Belirtinin ne zaman başladığını not edeceğim.', 'Ich notiere, wann die Beschwerden begonnen haben.', 'Sa-udawwinu matā badaʾa al-ʿaraḍ.')]]),

  newLesson('doctor-visit', 10, 'polite',
    t('Şifokor qabulida', 'At the doctor’s office', 'На приёме у врача', 'في عيادة الطبيب', 'Doktor muayenesinde', 'In der Arztpraxis'),
    t('Qabuldagi savollarni tuşuning va qayta keliş vaqtini sörang.', 'Understand questions at a consultation and ask when to return.', 'Понимайте вопросы врача и уточняйте, когда прийти снова.', 'افهم أسئلة الطبيب واسأل متى تعود.', 'Muayenedeki soruları anla ve ne zaman dönmen gerektiğini sor.', 'Verstehe Fragen in der Sprechstunde und frage nach dem nächsten Termin.'), [
      p('Özingizni qaçondan beri yomon his qilyapsiz?', 'How long have you been feeling unwell?', 'Как давно вы плохо себя чувствуете?', 'منذ متى وأنت تشعر بالتوعّك؟', 'Ne zamandır kendinizi iyi hissetmiyorsunuz?', 'Seit wann fühlen Sie sich unwohl?', 'Mundhu matā wa-anta tashʿuru bit-tawaʿʿuk?'),
      p('Uç kundan beri özimni yomon his qilyapman.', 'I’ve been feeling unwell for three days.', 'Я плохо себя чувствую уже три дня.', 'أشعر بالتوعّك منذ ثلاثة أيّام.', 'Üç gündür kendimi iyi hissetmiyorum.', 'Ich fühle mich seit drei Tagen unwohl.', 'Ashʿuru bit-tawaʿʿuki mundhu thalāthati ayyām.'),
      p('Iltimos, şifokorga qaysi dorilarni içayotganingizni ayting.', 'Please tell the doctor which medicines you’re taking.', 'Пожалуйста, скажите врачу, какие лекарства вы принимаете.', 'أخبر الطبيب بالأدوية التي تتناولها، من فضلك.', 'Lütfen hangi ilaçları kullandığınızı doktora söyleyin.', 'Sagen Sie dem Arzt bitte, welche Medikamente Sie einnehmen.', 'Akhbiri aṭ-ṭabība bil-adwiyati allatī tatanāwaluhā, min faḍlik.'),
      p('Natijani olganingizda, qabul vaqtini belgilang.', 'Make an appointment when you get your test results.', 'Запишитесь на приём, когда получите результат.', 'احجز موعدًا عندما تحصل على النتيجة.', 'Sonucu alınca randevu alın.', 'Vereinbaren Sie einen Termin, wenn das Ergebnis da ist.', 'Iḥjiz mawʿidan ʿindamā taḥṣulu ʿalā an-natīja.'),
      p('Qaçon yana kelişim kerak?', 'When should I come back?', 'Когда мне прийти снова?', 'متى عليّ أن أعود؟', 'Ne zaman tekrar gelmeliyim?', 'Wann soll ich wiederkommen?', 'Matā ʿalayya an aʿūd?'),
      p('Kelasi hafta yana keling, iltimos.', 'Please come back next week.', 'Приходите снова на следующей неделе, пожалуйста.', 'عُد في الأسبوع المقبل، من فضلك.', 'Lütfen gelecek hafta tekrar gelin.', 'Kommen Sie bitte nächste Woche wieder.', 'ʿUd fī al-usbūʿi al-muqbili, min faḍlik.')
    ], [
      p('Hozir isitmangiz bormi?', 'Do you have a fever now?', 'У вас сейчас есть температура?', 'هل لديك حمّى الآن؟', 'Şu anda ateşiniz var mı?', 'Haben Sie gerade Fieber?', 'Hal ladayka ḥumman al-ān?'),
      p('Bu yerda kutişim kerakmi?', 'Should I wait here?', 'Мне подождать здесь?', 'هل عليّ أن أنتظر هنا؟', 'Burada beklemem gerekiyor mu?', 'Soll ich hier warten?', 'Hal ʿalayya an antaẓira hunā?')
    ], [[1, 2], [5, 6]]),

  newLesson('at-the-pharmacy', 10, 'polite',
    t('Dorixonada', 'At the pharmacy', 'В аптеке', 'في الصيدلية', 'Eczanede', 'In der Apotheke'),
    t('Retseptni körsating va qöllaş tartibini sörang.', 'Show a prescription and ask about the directions.', 'Покажите рецепт и уточните, как пользоваться лекарством.', 'أرِ الصيدلي الوصفة واسأل عن التعليمات.', 'Reçeteni göster ve kullanım talimatlarını sor.', 'Zeige ein Rezept und frage nach der Anwendung.'), [
      p('Menda şifokor yozgan retsept bor.', 'I have a prescription from my doctor.', 'У меня есть рецепт от врача.', 'معي وصفة من الطبيب.', 'Doktorumun yazdığı bir reçetem var.', 'Ich habe ein Rezept vom Arzt.', 'Maʿī waṣfatun mina aṭ-ṭabīb.'),
      p('Bu dorini qanday qöllaşim kerak?', 'How should I use this medicine?', 'Как мне пользоваться этим лекарством?', 'كيف عليّ أن أستعمل هذا الدواء؟', 'Bu ilacı nasıl kullanmalıyım?', 'Wie soll ich dieses Medikament anwenden?', 'Kayfa ʿalayya an astaʿmila hādhā ad-dawāʾ?'),
      p('Retseptdagi körsatmalarga amal qiling.', 'Follow the directions on the prescription.', 'Следуйте указаниям в рецепте.', 'اتّبع التعليمات الواردة في الوصفة.', 'Reçetedeki talimatlara uyun.', 'Halten Sie sich an die Anweisungen auf dem Rezept.', 'Ittabiʿi at-taʿlīmāti al-wāridata fī al-waṣfa.'),
      p('Bu yozuvni tuşunmadim.', 'I didn’t understand this note.', 'Я не понял эту надпись.', 'لم أفهم هذه العبارة.', 'Bu yazıyı anlamadım.', 'Ich habe diesen Hinweis nicht verstanden.', 'Lam afham hādhihi al-ʿibāra.'),
      p('Iltimos, buni yana bir marta tuşuntirib bering.', 'Please explain it one more time.', 'Пожалуйста, объясните это ещё раз.', 'اشرح ذلك مرّة أخرى، من فضلك.', 'Lütfen bunu bir kez daha açıklayın.', 'Erklären Sie mir das bitte noch einmal.', 'Ishraḥ dhālika marratan ukhrā, min faḍlik.'),
      p('Qöllaş tartibini yozib bera olasizmi?', 'Could you write down the directions?', 'Не могли бы вы записать указания?', 'هل يمكنك كتابة التعليمات؟', 'Kullanım talimatlarını yazabilir misiniz?', 'Könnten Sie die Anwendung bitte aufschreiben?', 'Hal yumkinuka kitābatu at-taʿlīmāt?')
    ], [
      p('Retseptni körsatişim kerakmi?', 'Do I need to show the prescription?', 'Нужно показать рецепт?', 'هل عليّ أن أريك الوصفة؟', 'Reçeteyi göstermem gerekiyor mu?', 'Muss ich das Rezept vorzeigen?', 'Hal ʿalayya an urīka al-waṣfa?'),
      p('Körsatmalar qayerda yozilgan?', 'Where are the directions written?', 'Где записаны указания?', 'أين كُتبت التعليمات؟', 'Talimatlar nerede yazıyor?', 'Wo stehen die Anweisungen?', 'Ayna kutibati at-taʿlīmāt?')
    ], [[2, 3]]),

  newLesson('emergencies-and-help', 10, 'polite',
    t('Şoşilinç yördam', 'Emergencies and help', 'Экстренная помощь', 'الطوارئ وطلب المساعدة', 'Acil durumlar ve yardım', 'Notfälle und Hilfe'),
    t('Yördam sörang, manzilni ayting va şoşilinç körsatmani tuşuning.', 'Ask for help, give a location, and understand an urgent instruction.', 'Просите о помощи, называйте адрес и понимайте срочное указание.', 'اطلب المساعدة وحدّد المكان وافهم التعليمات العاجلة.', 'Yardım iste, konumu söyle ve acil yönergeleri anla.', 'Bitte um Hilfe, nenne den Ort und verstehe eine dringende Anweisung.'), [
      p('Bu yerda şoşilinç yördam kerak.', 'We need help right away.', 'Здесь нужна срочная помощь.', 'نحتاج إلى مساعدة عاجلة هنا.', 'Burada acil yardıma ihtiyacımız var.', 'Wir brauchen hier dringend Hilfe.', 'Naḥtāju ilā musāʿadatin ʿājilatin hunā.'),
      p('Tez yördam çaqiring, iltimos.', 'Please call an ambulance.', 'Вызовите скорую помощь, пожалуйста.', 'اتّصل بالإسعاف، من فضلك.', 'Lütfen ambulans çağırın.', 'Rufen Sie bitte einen Krankenwagen.', 'Ittaṣil bil-isʿāfi, min faḍlik.'),
      p('Biz dorixonaning oldidamiz.', 'We’re in front of the pharmacy.', 'Мы перед аптекой.', 'نحن أمام الصيدلية.', 'Eczanenin önündeyiz.', 'Wir sind vor der Apotheke.', 'Naḥnu amāma aṣ-ṣaydaliyya.'),
      p('Manzilni aniq ayting.', 'Give the exact address.', 'Назовите точный адрес.', 'اذكر العنوان بدقّة.', 'Adresi tam olarak söyleyin.', 'Nennen Sie die genaue Adresse.', 'Udhkuri al-ʿunwāna bidiqqa.'),
      p('Aloqani uzmang, iltimos.', 'Please stay on the line.', 'Оставайтесь на линии, пожалуйста.', 'ابقَ على الخطّ، من فضلك.', 'Lütfen hattan ayrılmayın.', 'Bleiben Sie bitte am Apparat.', 'Ibqa ʿalā al-khaṭṭi, min faḍlik.'),
      p('Yördam yölda.', 'Help is on the way.', 'Помощь уже в пути.', 'المساعدة في الطريق.', 'Yardım yolda.', 'Hilfe ist unterwegs.', 'Al-musāʿadatu fī aṭ-ṭarīq.')
    ], [], [[2, 6]]),

  newLesson('healthy-habits', 10, 'mixed',
    t('Soğlom odatlar', 'Healthy habits', 'Полезные привычки', 'عادات صحّية', 'Sağlıklı alışkanlıklar', 'Gesunde Gewohnheiten'),
    t('Uyqu, suv içiş va harakat odatlaringiz haqida gapiring.', 'Talk about sleep, drinking water, and staying active.', 'Рассказывайте о сне, воде и движении.', 'تحدّث عن النوم وشرب الماء والحركة.', 'Uyku, su içme ve hareket alışkanlıklarını anlat.', 'Sprich über Schlaf, Wassertrinken und Bewegung.'), [
      p('Odatda vaqtida uxlagani yotaman.', 'I usually go to bed on time.', 'Обычно я ложусь спать вовремя.', 'أذهب إلى النوم عادةً في الوقت المحدّد.', 'Genellikle zamanında yatarım.', 'Ich gehe normalerweise pünktlich ins Bett.', 'Adhhabu ilā an-nawmi ʿādatan fī al-waqti al-muḥaddad.'),
      p('Ovqat bilan suv içaman.', 'I drink water with meals.', 'Во время еды я пью воду.', 'أشرب الماء مع الوجبات.', 'Yemeklerde su içerim.', 'Zu den Mahlzeiten trinke ich Wasser.', 'Ashrabu al-māʾa maʿa al-wajabāt.'),
      p('Tuşlikdan keyin ön daqiqa piyoda yuraman.', 'I walk for ten minutes after lunch.', 'После обеда я хожу пешком десять минут.', 'أمشي عشر دقائق بعد الغداء.', 'Öğle yemeğinden sonra on dakika yürürüm.', 'Nach dem Mittagessen gehe ich zehn Minuten zu Fuß.', 'Amshī ʿashra daqāʾiqa baʿda al-ghadāʾ.'),
      p('Uzoq ötirsam, tanaffus qilaman.', 'If I sit for a long time, I take a break.', 'Если я долго сижу, то делаю перерыв.', 'إذا جلست طويلًا، آخذ استراحة.', 'Uzun süre oturunca mola veririm.', 'Wenn ich lange sitze, mache ich eine Pause.', 'Idhā jalastu ṭawīlan, ākhudhu istirāḥa.'),
      p('Oxirgi ikki haftada köproq piyoda yuryapman.', 'I’ve been walking more for the last two weeks.', 'Последние две недели я больше хожу пешком.', 'أمشي أكثر منذ أسبوعين.', 'Son iki haftadır daha çok yürüyorum.', 'Seit zwei Wochen gehe ich mehr zu Fuß.', 'Amshī akthara mundhu usbūʿayn.'),
      p('Bu odatni davom ettirmoqçiman.', 'I want to keep up this habit.', 'Я хочу сохранить эту привычку.', 'أريد أن أحافظ على هذه العادة.', 'Bu alışkanlığı sürdürmek istiyorum.', 'Ich möchte diese Gewohnheit beibehalten.', 'Urīdu an uḥāfiẓa ʿalā hādhihi al-ʿāda.')
    ], [], [[3, p('Ertaga birga yuraylik.', 'Let’s walk together tomorrow.', 'Давайте завтра пройдёмся вместе.', 'لنتمشَّ معًا غدًا.', 'Yarın birlikte yürüyelim.', 'Lass uns morgen zusammen spazieren gehen.', 'Linatamashsha maʿan ghadan.')]])
];
