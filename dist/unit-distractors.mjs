import { phrase } from './catalog.mjs';

// Topic-coherent, punctuation-matched distractors for units that have fewer
// than four phrases of a terminal punctuation class (?/؟, !, or .), so in-lesson
// multiple-choice questions never give away the answer by punctuation or by
// contrasting one previewed sentence against three off-topic lessons.
export const unitDistractors = {
  greetings: [
    phrase('Bugun hamma şu yerdami?', 'Is everyone here today?', 'Сегодня все здесь?', 'هل الجميع هنا اليوم؟', 'Bugün herkes burada mı?', 'Sind heute alle hier?', 'Hal al-jamīʿu hunā al-yawm?'),
    phrase('Darsga tayyormisiz?', 'Are you ready for the lesson?', 'Вы готовы к уроку?', 'هل أنت مستعدّ للدرس؟', 'Derse hazır mısınız?', 'Sind Sie bereit für den Unterricht?', 'Hal anta mustaʿiddun lid-dars?'),
    phrase('Ismingiz röyxatda bormi?', 'Is your name on the list?', 'Ваше имя есть в списке?', 'هل اسمك في القائمة؟', 'Adınız listede var mı?', 'Steht Ihr Name auf der Liste?', 'Hal ismuka fī al-qāʾima?'),
    phrase('Xayrli oqşom!', 'Good evening!', 'Добрый вечер!', 'مساء الخير!', 'İyi akşamlar!', 'Guten Abend!', 'Masāʾu al-khayr!'),
    phrase('Bugun havo oçiq.', 'The weather is clear today.', 'Сегодня ясная погода.', 'الجوّ صافٍ اليوم.', 'Bugün hava açık.', 'Heute ist das Wetter klar.', 'Al-jawwu ṣāfin al-yawm.'),
    phrase('Men allaqaçon şu yerdaman.', 'I’m already here.', 'Я уже здесь.', 'أنا هنا بالفعل.', 'Ben zaten buradayım.', 'Ich bin schon da.', 'Anā hunā bil-fiʿl.')
  ],
  introductions: [
    phrase('Siz şu şaharda işlaysizmi?', 'Do you work in this city?', 'Вы работаете в этом городе?', 'هل تعمل في هذه المدينة؟', 'Bu şehirde mi çalışıyorsunuz?', 'Arbeiten Sie in dieser Stadt?', 'Hal taʿmalu fī hādhihi al-madīna?'),
    phrase('Qaysi tilni örganmoqdasiz?', 'Which language are you learning?', 'Какой язык вы изучаете?', 'أيّ لغة تتعلّم؟', 'Hangi dili öğreniyorsunuz?', 'Welche Sprache lernen Sie?', 'Ayya lughatin tataʿallam?')
  ],
  numbers: [
    phrase('Xonada neçta stul bor?', 'How many chairs are in the room?', 'Сколько стульев в комнате?', 'كم كرسيًّا في الغرفة؟', 'Odada kaç sandalye var?', 'Wie viele Stühle sind im Zimmer?', 'Kam kursiyyan fī al-ghurfa?'),
    phrase('Bu avtobusning raqami neça?', 'What number is this bus?', 'Какой номер у этого автобуса?', 'ما رقم هذه الحافلة؟', 'Bu otobüsün numarası kaç?', 'Welche Nummer hat dieser Bus?', 'Mā raqmu hādhihi al-ḥāfila?')
  ],
  'classroom-phrases': [
    phrase('Daftarim stol ustida.', 'My notebook is on the table.', 'Моя тетрадь на столе.', 'دفتري على الطاولة.', 'Defterim masanın üstünde.', 'Mein Heft liegt auf dem Tisch.', 'Daftarī ʿalā aṭ-ṭāwila.'),
    phrase('Doskadagi misol aniq.', 'The example on the board is clear.', 'Пример на доске понятный.', 'المثال على السبّورة واضح.', 'Tahtadaki örnek açık.', 'Das Beispiel an der Tafel ist klar.', 'Al-mithālu ʿalā as-sabbūrati wāḍiḥ.')
  ],
  colors: [
    phrase('Yaşil daftar kimniki?', 'Whose green notebook is this?', 'Чья это зелёная тетрадь?', 'لمن هذا الدفتر الأخضر؟', 'Bu yeşil defter kimin?', 'Wem gehört dieses grüne Heft?', 'Liman hādhā ad-daftaru al-akhḍar?'),
    phrase('Sizga qizil rang yoqadimi?', 'Do you like the color red?', 'Вам нравится красный цвет?', 'هل يعجبك اللون الأحمر؟', 'Kırmızı rengi sever misiniz?', 'Gefällt Ihnen die Farbe Rot?', 'Hal yuʿjibuka al-lawnu al-aḥmar?'),
    phrase('Qora qalam qayerda?', 'Where is the black pencil?', 'Где чёрный карандаш?', 'أين القلم الأسود؟', 'Siyah kurşun kalem nerede?', 'Wo ist der schwarze Bleistift?', 'Ayna al-qalamu al-aswad?')
  ],
  'polite-requests': [
    phrase('Xuş kelibsiz!', 'Welcome!', 'Добро пожаловать!', 'أهلًا وسهلًا!', 'Hoş geldiniz!', 'Willkommen!', 'Ahlan wa-sahlan!'),
    phrase('Yordamingiz uçun rahmat!', 'Thanks for your help!', 'Спасибо за помощь!', 'شكرًا على مساعدتك!', 'Yardımınız için teşekkürler!', 'Danke für Ihre Hilfe!', 'Shukran ʿalā musāʿadatika!'),
    phrase('Omad tilayman!', 'Good luck!', 'Удачи!', 'حظًّا سعيدًا!', 'İyi şanslar!', 'Viel Glück!', 'Ḥaẓẓan saʿīdan!')
  ],
  belongings: [
    phrase('Bu soyabon siznikimi?', 'Is this umbrella yours?', 'Это ваш зонт?', 'هل هذه المظلّة لك؟', 'Bu şemsiye sizin mi?', 'Gehört dieser Regenschirm Ihnen?', 'Hal hādhihi al-miẓallatu laka?'),
    phrase('Hamyoningiz sumka içidami?', 'Is your wallet inside the bag?', 'Ваш кошелёк в сумке?', 'هل محفظتك داخل الحقيبة؟', 'Cüzdanınız çantanın içinde mi?', 'Ist Ihre Geldbörse in der Tasche?', 'Hal miḥfaẓatuka dākhila al-ḥaqība?')
  ],
  'where-things-are': [
    phrase('Kök piyola stol ustidami?', 'Is the blue cup on the table?', 'Синяя чашка на столе?', 'هل الكوب الأزرق على الطاولة؟', 'Mavi fincan masanın üstünde mi?', 'Steht die blaue Tasse auf dem Tisch?', 'Hal al-kūbu al-azraqu ʿalā aṭ-ṭāwila?'),
    phrase('Soyabon eşik yonidami?', 'Is the umbrella next to the door?', 'Зонт рядом с дверью?', 'هل المظلّة بجانب الباب؟', 'Şemsiye kapının yanında mı?', 'Steht der Regenschirm neben der Tür?', 'Hal al-miẓallatu bijānibi al-bāb?'),
    phrase('Quti stul ostidami?', 'Is the box under the chair?', 'Коробка под стулом?', 'هل الصندوق تحت الكرسيّ؟', 'Kutu sandalyenin altında mı?', 'Steht die Kiste unter dem Stuhl?', 'Hal aṣ-ṣundūqu taḥta al-kursī?')
  ],
  family: [
    phrase('Akangiz şu şaharda işlaydimi?', 'Does your older brother work in this city?', 'Ваш старший брат работает в этом городе?', 'هل يعمل أخوك الأكبر في هذه المدينة؟', 'Ağabeyiniz bu şehirde mi çalışıyor?', 'Arbeitet Ihr älterer Bruder in dieser Stadt?', 'Hal yaʿmalu akhūka al-akbaru fī hādhihi al-madīna?'),
    phrase('Dam oliş kunlari ota-onangizni körasizmi?', 'Do you see your parents on weekends?', 'Вы видитесь с родителями по выходным?', 'هل ترى والديك في عطلة نهاية الأسبوع؟', 'Hafta sonları anne babanızı görür müsünüz?', 'Sehen Sie Ihre Eltern am Wochenende?', 'Hal tarā wālidayka fī ʿuṭlati nihāyati al-usbūʿ?'),
    phrase('Neçta aka-ukangiz bor?', 'How many brothers do you have?', 'Сколько у вас братьев?', 'كم أخًا لديك؟', 'Kaç erkek kardeşiniz var?', 'Wie viele Brüder haben Sie?', 'Kam akhan ladayka?')
  ],
  apartment: [
    phrase('Oşxonada katta deraza bormi?', 'Is there a big window in the kitchen?', 'На кухне есть большое окно?', 'هل في المطبخ نافذة كبيرة؟', 'Mutfakta büyük bir pencere var mı?', 'Gibt es in der Küche ein großes Fenster?', 'Hal fī al-maṭbakhi nāfidhatun kabīra?'),
    phrase('Xonadoningiz ikkinçi qavatdami?', 'Is your apartment on the second floor?', 'Ваша квартира на втором этаже?', 'هل شقّتك في الطابق الثاني؟', 'Daireniz ikinci katta mı?', 'Liegt Ihre Wohnung im zweiten Stock?', 'Hal shaqqatuka fī aṭ-ṭābiqi ath-thānī?'),
    phrase('Derazani oçib qöysam böladimi?', 'May I open the window?', 'Можно открыть окно?', 'هل يمكنني فتح النافذة؟', 'Pencereyi açabilir miyim?', 'Darf ich das Fenster öffnen?', 'Hal yumkinunī fatḥu an-nāfidha?')
  ],
  'free-time': [
    phrase('Siz qaysi musiqani yoqtirasiz?', 'What kind of music do you like?', 'Какую музыку вы любите?', 'أيّ موسيقى تحبّ؟', 'Ne tür müzik seversiniz?', 'Welche Musik hören Sie gern?', 'Ayya mūsīqā tuḥibb?'),
    phrase('Keçqurun kitob öqiysizmi?', 'Do you read books in the evening?', 'Вы читаете книги вечером?', 'هل تقرأ الكتب في المساء؟', 'Akşamları kitap okur musunuz?', 'Lesen Sie abends Bücher?', 'Hal taqraʾu al-kutuba fī al-masāʾ?'),
    phrase('Yakşanba kuni qayerga sayrga borasiz?', 'Where do you go for a walk on Sundays?', 'Куда вы ходите гулять по воскресеньям?', 'أين تذهب للتنزّه أيّام الأحد؟', 'Pazar günleri yürüyüşe nereye gidersiniz?', 'Wohin gehen Sie sonntags spazieren?', 'Ayna tadhhabu lit-tanazzuhi ayyāma al-aḥad?')
  ],
  outdoors: [
    phrase('Bugun daryo böyida şamol bormi?', 'Is it windy by the river today?', 'Сегодня у реки ветрено?', 'هل الجوّ عاصف بجانب النهر اليوم؟', 'Bugün nehir kıyısında rüzgâr var mı?', 'Ist es heute am Fluss windig?', 'Hal al-jawwu ʿāṣifun bijānibi an-nahri al-yawm?'),
    phrase('Köprikdan piyoda ötamizmi?', 'Shall we walk across the bridge?', 'Перейдём мост пешком?', 'هل نعبر الجسر مشيًا؟', 'Köprüden yürüyerek geçelim mi?', 'Gehen wir zu Fuß über die Brücke?', 'Hal naʿburu al-jisra mashyan?'),
    phrase('Daraxt tagidagi skameyka böşmi?', 'Is the bench under the tree free?', 'Скамейка под деревом свободна?', 'هل المقعد تحت الشجرة شاغر؟', 'Ağacın altındaki bank boş mu?', 'Ist die Parkbank unter dem Baum frei?', 'Hal al-maqʿadu taḥta ash-shajarati shāghir?')
  ],
  'home-chores': [
    phrase('Bugun polni supurib qöya olasizmi?', 'Could you sweep the floor today?', 'Можете сегодня подмести пол?', 'هل يمكنك كنس الأرض اليوم؟', 'Bugün yeri süpürebilir misiniz?', 'Könnten Sie heute den Boden fegen?', 'Hal yumkinuka kansu al-arḍi al-yawm?'),
    phrase('Gullarga keça suv quydingizmi?', 'Did you water the flowers yesterday?', 'Вы вчера полили цветы?', 'هل سقيت الأزهار أمس؟', 'Dün çiçekleri suladınız mı?', 'Haben Sie gestern die Blumen gegossen?', 'Hal saqayta al-azhāra amsi?'),
    phrase('Oşxona stoli allaqaçon tozami?', 'Is the kitchen table already clean?', 'Кухонный стол уже чистый?', 'هل طاولة المطبخ نظيفة بالفعل؟', 'Mutfak masası şimdiden temiz mi?', 'Ist der Küchentisch schon sauber?', 'Hal ṭāwilatu al-maṭbakhi naẓīfatun bil-fiʿl?')
  ],
  'telling-time': [
    phrase('Keyingi avtobus soat neçada jönaydi?', 'What time does the next bus leave?', 'Во сколько отправляется следующий автобус?', 'في أيّ ساعة تنطلق الحافلة التالية؟', 'Bir sonraki otobüs saat kaçta kalkıyor?', 'Um wie viel Uhr fährt der nächste Bus ab?', 'Fī ayyi sāʿatin tanṭaliqu al-ḥāfilatu at-tāliya?'),
    phrase('Darsgaça yana neça daqiqa bor?', 'How many minutes are left before class?', 'Сколько минут осталось до урока?', 'كم دقيقة بقيت قبل الدرس؟', 'Derse kaç dakika kaldı?', 'Wie viele Minuten sind es noch bis zum Unterricht?', 'Kam daqīqatan baqiyat qabla ad-dars?'),
    phrase('Bugun soat oltida böşmisiz?', 'Are you free at six o’clock today?', 'Вы свободны сегодня в шесть часов?', 'هل أنت متفرّغ اليوم في الساعة السادسة؟', 'Bugün saat altıda müsait misiniz?', 'Haben Sie heute um sechs Uhr Zeit?', 'Hal anta mutafarrighun al-yawma fī as-sāʿati as-sādisa?')
  ],
  cafe: [
    phrase('Deraza yonidagi stol böş.', 'The table by the window is free.', 'Столик у окна свободен.', 'الطاولة بجانب النافذة شاغرة.', 'Pencerenin yanındaki masa boş.', 'Der Tisch am Fenster ist frei.', 'Aṭ-ṭāwilatu bijānibi an-nāfidhati shāghira.'),
    phrase('Qahva juda issiq.', 'The coffee is very hot.', 'Кофе очень горячий.', 'القهوة ساخنة جدًّا.', 'Kahve çok sıcak.', 'Der Kaffee ist sehr heiß.', 'Al-qahwatu sākhinatun jiddan.')
  ],
  cooking: [
    phrase('Şörvaga yana suv qöşaymi?', 'Should I add more water to the soup?', 'Добавить в суп ещё воды?', 'هل أضيف مزيدًا من الماء إلى الحساء؟', 'Çorbaya biraz daha su ekleyeyim mi?', 'Soll ich noch Wasser in die Suppe geben?', 'Hal uḍīfu mazīdan mina al-māʾi ilā al-ḥasāʾ?'),
    phrase('Piyozni mayda töğraymi?', 'Should I chop the onion finely?', 'Мелко нарезать лук?', 'هل أقطّع البصل قطعًا صغيرة؟', 'Soğanı ince doğrayayım mı?', 'Soll ich die Zwiebel klein schneiden?', 'Hal uqaṭṭiʿu al-baṣala qiṭaʿan ṣaghīra?'),
    phrase('Katta kosa qayerda turibdi?', 'Where is the large bowl?', 'Где стоит большая миска?', 'أين الوعاء الكبير؟', 'Büyük kâse nerede duruyor?', 'Wo steht die große Schüssel?', 'Ayna al-wiʿāʾu al-kabīr?')
  ],
  'changing-plans': [
    phrase('Soat ön bir sizga qulaymi?', 'Does eleven o’clock work for you?', 'Одиннадцать часов вам подойдёт?', 'هل تناسبك الساعة الحادية عشرة؟', 'Saat on bir size uygun mu?', 'Passt Ihnen elf Uhr?', 'Hal tunāsibuka as-sāʿatu al-ḥādiyata ʿashra?'),
    phrase('Uçraşuv joyini ham özgartiramizmi?', 'Should we change the meeting place too?', 'Мы поменяем и место встречи?', 'هل نغيّر مكان اللقاء أيضًا؟', 'Buluşma yerini de değiştirelim mi?', 'Sollen wir auch den Treffpunkt ändern?', 'Hal nughayyiru makāna al-liqāʾi ayḍan?'),
    phrase('Payşanba kuni tuşdan keyin vaqtingiz bormi?', 'Do you have time on Thursday afternoon?', 'У вас есть время в четверг после обеда?', 'هل لديك وقت بعد ظهر الخميس؟', 'Perşembe öğleden sonra vaktiniz var mı?', 'Haben Sie am Donnerstagnachmittag Zeit?', 'Hal ladayka waqtun baʿda ẓuhri al-khamīs?')
  ],
  'coach-trip': [
    phrase('Keyingi tezkor avtobus yarim soatdan keyin jönaydi.', 'The next express bus leaves in half an hour.', 'Следующий экспресс-автобус отправляется через полчаса.', 'تنطلق الحافلة السريعة التالية بعد نصف ساعة.', 'Bir sonraki ekspres otobüs yarım saat sonra kalkıyor.', 'Der nächste Expressbus fährt in einer halben Stunde ab.', 'Tanṭaliqu al-ḥāfilatu as-sarīʿatu at-tāliyata baʿda niṣfi sāʿa.'),
    phrase('Katta çamadonlar pastki yuk bölmasiga qöyiladi.', 'Large suitcases go in the lower luggage compartment.', 'Большие чемоданы кладут в нижнее багажное отделение.', 'توضع الحقائب الكبيرة في حجرة الأمتعة السفليّة.', 'Büyük valizler alt bagaj bölmesine konuluyor.', 'Große Koffer kommen in den unteren Gepäckraum.', 'Tūḍaʿu al-ḥaqāʾibu al-kabīratu fī ḥujrati al-amtiʿati as-sufliyya.'),
    phrase('Çiptada örin raqami körsatilgan.', 'The seat number is shown on the ticket.', 'Номер места указан на билете.', 'رقم المقعد مذكور على التذكرة.', 'Bilette koltuk numarası yazıyor.', 'Die Sitzplatznummer steht auf dem Ticket.', 'Raqmu al-maqʿadi madhkūrun ʿalā at-tadhkira.')
  ],
  opinions: [
    phrase('Siz har bir bandga qöşilasizmi?', 'Do you agree with every point?', 'Вы согласны с каждым пунктом?', 'هل توافق على كلّ نقطة؟', 'Her maddeye katılıyor musunuz?', 'Stimmen Sie jedem Punkt zu?', 'Hal tuwāfiqu ʿalā kulli nuqṭa?'),
    phrase('Nega birinçi rejani ma’qul körasiz?', 'Why do you prefer the first plan?', 'Почему вы предпочитаете первый план?', 'لماذا تفضّل الخطّة الأولى؟', 'Neden ilk planı tercih ediyorsunuz?', 'Warum bevorzugen Sie den ersten Plan?', 'Limādhā tufaḍḍilu al-khuṭṭata al-ūlā?'),
    phrase('Qaysi sabab sizga eng muhim körinyapti?', 'Which reason seems most important to you?', 'Какая причина кажется вам самой важной?', 'أيّ سبب يبدو لك الأهمّ؟', 'Hangi neden size en önemli görünüyor?', 'Welcher Grund erscheint Ihnen am wichtigsten?', 'Ayyu sababin yabdū laka al-ahamm?')
  ],
  compare: [
    phrase('Ertalabki poyezd keçqurungisidan arzonroqmi?', 'Is the morning train cheaper than the evening one?', 'Утренний поезд дешевле вечернего?', 'هل قطار الصباح أرخص من قطار المساء؟', 'Sabah treni akşamkinden daha ucuz mu?', 'Ist der Morgenzug günstiger als der Abendzug?', 'Hal qiṭāru aṣ-ṣabāḥi arkhaṣu min qiṭāri al-masāʾ?'),
    phrase('Qaysi yöl kamroq vaqt oladi?', 'Which route takes less time?', 'Какой маршрут занимает меньше времени?', 'أيّ طريق يستغرق وقتًا أقلّ؟', 'Hangi güzergâh daha az zaman alıyor?', 'Welche Strecke dauert kürzer?', 'Ayyu ṭarīqin yastaghriqu waqtan aqall?'),
    phrase('Ikkinçi variantda qöşimça haq bormi?', 'Does the second option have an extra fee?', 'Во втором варианте есть доплата?', 'هل في الخيار الثاني رسوم إضافيّة؟', 'İkinci seçenekte ek ücret var mı?', 'Gibt es bei der zweiten Möglichkeit eine Zusatzgebühr?', 'Hal fī al-khiyāri ath-thānī rusūmun iḍāfiyya?')
  ],
  'describing-people': [
    phrase('Yangi hamkasbingiz kim bilan işlaydi?', 'Who does your new colleague work with?', 'С кем работает ваш новый коллега?', 'مع من يعمل زميلك الجديد؟', 'Yeni iş arkadaşınız kiminle çalışıyor?', 'Mit wem arbeitet Ihr neuer Kollege zusammen?', 'Maʿa man yaʿmalu zamīluka al-jadīd?'),
    phrase('Akangiz ham şunday vazminmi?', 'Is your older brother just as calm?', 'Ваш старший брат такой же спокойный?', 'هل أخوك الأكبر هادئ بالقدر نفسه؟', 'Ağabeyiniz de bu kadar sakin mi?', 'Ist Ihr älterer Bruder genauso ruhig?', 'Hal akhūka al-akbaru hādiʾun bil-qadri nafsihi?'),
    phrase('U odamlar bilan tez til topişadimi?', 'Does she get along with people quickly?', 'Она быстро находит общий язык с людьми?', 'هل تنسجم مع الناس بسرعة؟', 'İnsanlarla çabuk anlaşır mı?', 'Kommt sie schnell mit anderen Leuten ins Gespräch?', 'Hal tansajimu maʿa an-nāsi bisurʿa?')
  ],
  instructions: [
    phrase('Blankni yuborişdan oldin kimga körsatiş kerak?', 'Who should see the form before you send it?', 'Кому нужно показать бланк перед отправкой?', 'على من يجب عرض الاستمارة قبل إرسالها؟', 'Formu göndermeden önce kime göstermek gerekiyor?', 'Wem soll man das Formular vor dem Absenden zeigen?', 'ʿAlā man yajibu ʿarḍu al-istimārati qabla irsālihā?'),
    phrase('Ikkinçi qadamni qaçon boşlaşimiz kerak?', 'When should we start the second step?', 'Когда нам следует начать второй шаг?', 'متى ينبغي أن نبدأ الخطوة الثانية؟', 'İkinci adıma ne zaman başlamalıyız?', 'Wann sollen wir mit dem zweiten Schritt beginnen?', 'Matā yanbaghī an nabdaʾa al-khuṭwata ath-thāniya?'),
    phrase('Bu nusxani ham imzolaş kerakmi?', 'Does this copy need a signature too?', 'Эту копию тоже нужно подписать?', 'هل يجب توقيع هذه النسخة أيضًا؟', 'Bu kopyayı da imzalamak gerekiyor mu?', 'Muss diese Kopie ebenfalls unterschrieben werden?', 'Hal yajibu tawqīʿu hādhihi an-nuskhati ayḍan?')
  ],
  'formal-requests': [
    phrase('Tölov qaytarilganini yozma ravişda tasdiqlay olasizmi?', 'Could you confirm the refund in writing?', 'Не могли бы вы письменно подтвердить возврат средств?', 'هل يمكنكم تأكيد استرداد المبلغ كتابيًّا؟', 'Ödeme iadesini yazılı olarak teyit edebilir misiniz?', 'Könnten Sie die Rückerstattung schriftlich bestätigen?', 'Hal yumkinukum taʾkīdu istirdādi al-mablaghi kitābiyyan?'),
    phrase('Yangilangan yetkaziş sanasini bugun yubora olasizmi?', 'Could you send the updated delivery date today?', 'Можете сегодня прислать обновлённую дату доставки?', 'هل يمكنكم إرسال موعد التسليم المحدّث اليوم؟', 'Güncellenmiş teslimat tarihini bugün gönderebilir misiniz?', 'Könnten Sie heute den aktualisierten Liefertermin senden?', 'Hal yumkinukum irsālu mawʿidi at-taslīmi al-muḥaddathi al-yawm?'),
    phrase('Murojaatimni qaysi bölim körib çiqyapti?', 'Which department is reviewing my request?', 'Какой отдел рассматривает моё обращение?', 'أيّ قسم يراجع طلبي؟', 'Başvurumu hangi bölüm inceliyor?', 'Welche Abteilung prüft meine Anfrage?', 'Ayyu qismin yurājiʿu ṭalabī?')
  ],
  apologising: [
    phrase('Tuzatilgan nusxani hozir yuborsam böladimi?', 'May I send the corrected copy right now?', 'Могу я прямо сейчас отправить исправленную копию?', 'هل يمكنني إرسال النسخة المصحّحة الآن؟', 'Düzeltilmiş kopyayı hemen gönderebilir miyim?', 'Darf ich die korrigierte Fassung sofort schicken?', 'Hal yumkinunī irsālu an-nuskhati al-muṣaḥḥaḥati al-ān?'),
    phrase('Uçraşuvni ertaga ertalab qayta tayinlasak böladimi?', 'Could we reschedule the meeting for tomorrow morning?', 'Можем перенести встречу на завтрашнее утро?', 'هل يمكننا تحديد موعد جديد للقاء صباح الغد؟', 'Toplantıyı yarın sabaha yeniden planlayabilir miyiz?', 'Könnten wir die Besprechung auf morgen früh verlegen?', 'Hal yumkinunā taḥdīdu mawʿidin jadīdin lil-liqāʾi ṣabāḥa al-ghad?'),
    phrase('Bu keçikiş keyingi bosqiçga ta’sir qiladimi?', 'Will this delay affect the next stage?', 'Эта задержка повлияет на следующий этап?', 'هل سيؤثّر هذا التأخير في المرحلة التالية؟', 'Bu gecikme bir sonraki aşamayı etkiler mi?', 'Wird sich diese Verzögerung auf den nächsten Schritt auswirken?', 'Hal sayuʾaththiru hādhā at-taʾkhīru fī al-marḥalati at-tāliya?')
  ],
  decisions: [
    phrase('Sinov muddatini qaysi sanada yakunlaymiz?', 'On what date shall we finish the trial period?', 'Какого числа мы завершим пробный период?', 'في أيّ تاريخ ننهي الفترة التجريبيّة؟', 'Deneme süresini hangi tarihte tamamlayalım?', 'An welchem Datum beenden wir die Probezeit?', 'Fī ayyi tārīkhin nunhī al-fatrata at-tajrībiyya?'),
    phrase('Birinçi bosqiç uçun kim javobgar böladi?', 'Who will be responsible for the first phase?', 'Кто будет отвечать за первый этап?', 'من سيكون مسؤولًا عن المرحلة الأولى؟', 'İlk aşamadan kim sorumlu olacak?', 'Wer ist für die erste Phase zuständig?', 'Man sayakūnu masʾūlan ʿani al-marḥalati al-ūlā?'),
    phrase('Natijalarni baholaşdan oldin yana ma’lumot kerakmi?', 'Do we need more data before evaluating the results?', 'Нужны ли ещё данные перед оценкой результатов?', 'هل نحتاج إلى مزيد من البيانات قبل تقييم النتائج؟', 'Sonuçları değerlendirmeden önce daha fazla veri gerekiyor mu?', 'Brauchen wir vor der Auswertung der Ergebnisse noch weitere Daten?', 'Hal naḥtāju ilā mazīdin mina al-bayānāti qabla taqyīmi an-natāʾij?')
  ],
  feedback: [
    phrase('Ikkinçi bölimni qisqartirsak, matn aniqroq böladimi?', 'Would the text be clearer if we shortened the second section?', 'Станет ли текст яснее, если сократить второй раздел?', 'هل سيصبح النصّ أوضح إذا اختصرنا القسم الثاني؟', 'İkinci bölümü kısaltırsak metin daha açık olur mu?', 'Wäre der Text klarer, wenn wir den zweiten Abschnitt kürzen?', 'Hal sayuṣbiḥu an-naṣṣu awḍaḥa idhā ikhtaṣarnā al-qisma ath-thānī?'),
    phrase('Xulosadan oldin yana bitta amaliy misol qöşaylikmi?', 'Should we add one more practical example before the conclusion?', 'Добавим ещё один практический пример перед заключением?', 'هل نضيف مثالًا عمليًّا آخر قبل الخاتمة؟', 'Sonuçtan önce pratik bir örnek daha ekleyelim mi?', 'Sollen wir vor dem Schluss noch ein praktisches Beispiel ergänzen?', 'Hal nuḍīfu mithālan ʿamaliyyan ākhara qabla al-khātima?'),
    phrase('Qaysi qism öquvçiga eng qiyin tuyuldi?', 'Which part seemed hardest for the reader?', 'Какая часть показалась читателю самой сложной?', 'أيّ جزء بدا الأصعب على القارئ؟', 'Okuyucuya hangi kısım en zor göründü?', 'Welcher Teil fiel dem Leser am schwersten?', 'Ayyu juzʾin badā al-aṣʿaba ʿalā al-qāriʾ?')
  ],
  'meeting-summary': [
    phrase('Keyingi yiğilişgaça xonalar röyxatini kim tekşiradi?', 'Who will check the room list before the next meeting?', 'Кто проверит список помещений до следующего совещания?', 'من سيتحقّق من قائمة القاعات قبل الاجتماع المقبل؟', 'Bir sonraki toplantıya kadar oda listesini kim kontrol edecek?', 'Wer prüft bis zur nächsten Besprechung die Raumliste?', 'Man sayataḥaqqaqu min qāʾimati al-qāʿāti qabla al-ijtimāʿi al-muqbil?'),
    phrase('Yiğiliş bayonnomasini bugun keçqurungaça yubora olasizmi?', 'Could you send the meeting minutes by this evening?', 'Можете разослать протокол совещания до сегодняшнего вечера?', 'هل يمكنكم إرسال محضر الاجتماع بحلول مساء اليوم؟', 'Toplantı tutanağını bu akşama kadar gönderebilir misiniz?', 'Können Sie das Sitzungsprotokoll bis heute Abend verschicken?', 'Hal yumkinukum irsālu maḥḍari al-ijtimāʿi biḥulūli masāʾi al-yawm?'),
    phrase('Bu vazifa uçun oxirgi muddat juma kunimi?', 'Is Friday the deadline for this task?', 'Крайний срок по этой задаче в пятницу?', 'هل يوم الجمعة هو الموعد النهائيّ لهذه المهمّة؟', 'Bu görev için son tarih cuma günü mü?', 'Ist Freitag die Frist für diese Aufgabe?', 'Hal yawmu al-jumʿati huwa al-mawʿidu an-nihāʾiyyu lihādhihi al-muhimma?')
  ],
  'negotiating-priorities': [
    phrase('Birinçi bosqiçni ikki haftaga uzaytira olamizmi?', 'Can we extend the first phase by two weeks?', 'Можем ли мы продлить первый этап на две недели?', 'هل يمكننا تمديد المرحلة الأولى أسبوعين؟', 'İlk aşamayı iki hafta uzatabilir miyiz?', 'Können wir die erste Phase um zwei Wochen verlängern?', 'Hal yumkinunā tamdīdu al-marḥalati al-ūlā usbūʿayn?'),
    phrase('Sifatni saqlaş uçun qaysi vazifani keyinga qoldiramiz?', 'Which task shall we postpone to maintain quality?', 'Какую задачу мы отложим, чтобы сохранить качество?', 'أيّ مهمّة نؤجّل للحفاظ على الجودة؟', 'Kaliteyi korumak için hangi görevi erteleyelim?', 'Welche Aufgabe verschieben wir, um die Qualität zu sichern?', 'Ayya muhimmatin nuʾajjilu lil-ḥifāẓi ʿalā al-jawda?'),
    phrase('Yozma tasdiqni juma kungi yiğilişdan oldin yuboramizmi?', 'Shall we send the written confirmation before Friday’s meeting?', 'Отправим письменное подтверждение до пятничного совещания?', 'هل نرسل التأكيد الكتابيّ قبل اجتماع الجمعة؟', 'Yazılı teyidi cuma toplantısından önce gönderelim mi?', 'Schicken wir die schriftliche Bestätigung vor der Freitagsbesprechung?', 'Hal nursilu at-taʾkīda al-kitābiyya qabla ijtimāʿi al-jumʿa?')
  ]
};

// Curated gap pivots for sentences where longest-word selection previously
// targeted a transparent internationalism or compound noun instead of the
// high-value verb, collocation, or grammatical connector.
export const phraseGaps = {
  'numbers-4': {
    uz: ['raqamingiz', 'qanday'],
    en: ['your', 'number'],
    ru: ['вас', 'номер'],
    ar: ['رقم', 'هاتفك'],
    tr: ['numaranız', 'nedir'],
    de: ['lautet', 'Ihre']
  },
  'apartment-2': {
    uz: ['zalning', 'yonida'],
    en: ['next', 'living'],
    ru: ['рядом', 'гостиной'],
    ar: ['بجانب', 'غرفة'],
    tr: ['oturma', 'yanında'],
    de: ['neben', 'dem']
  },
  'cafe-3': {
    uz: ['qança', 'turadi'],
    en: ['much', 'this'],
    ru: ['это', 'стоит'],
    ar: ['سعر', 'هذا'],
    tr: ['ne', 'kadar'],
    de: ['kostet', 'das']
  },
  'takeaway-1': {
    en: [{ word: 'go', choices: ['eat', 'try', 'pay'] }]
  },
  'directions-5': {
    uz: ['avtobus', 'boradi'],
    en: ['goes', 'center'],
    ru: ['идёт', 'центр'],
    ar: ['تذهب', 'وسط'],
    tr: ['otobüs', 'gider'],
    de: ['fährt', 'ins']
  },
  'appointment-3': {
    uz: ['soat', 'keyinroq'],
    en: ['meet', 'later'],
    ru: ['час', 'позже'],
    ar: ['نلتقي', 'بساعة'],
    tr: ['daha', 'buluşabilir'],
    de: ['später', 'treffen']
  },
  'hotel-2': {
    uz: ['narxga', 'kiradimi'],
    en: ['included', 'price'],
    ru: ['входит', 'стоимость'],
    ar: ['مشمول', 'السعر'],
    tr: ['fiyata', 'dâhil'],
    de: ['Preis', 'enthalten']
  },
  'compare-4': {
    uz: ['vaqtingiz', 'tanlardingiz'],
    en: ['choose', 'more'],
    ru: ['выбрали', 'больше'],
    ar: ['ستختار', 'أطول'],
    tr: ['vaktiniz', 'seçerdiniz'],
    de: ['würden', 'hätten']
  },
  'community-garden-4': {
    uz: ['bölsa', 'hojat'],
    en: ['damp', 'need'],
    ru: ['влажная', 'поливать'],
    ar: ['رطبة', 'حاجة'],
    tr: ['nemliyse', 'gerek'],
    de: ['feucht', 'gießen']
  },
  'instructions-3': {
    uz: ['töldirgaç', 'yuboring'],
    en: ['filled', 'send'],
    ru: ['отправьте', 'этому'],
    ar: ['ملء', 'أرسلها'],
    tr: ['doldurduktan', 'gönderin'],
    de: ['ausgefüllt', 'schicken']
  },
  'delivery-problem-1': {
    uz: ['yetkazilgani', 'yozilgan'],
    en: ['delivered', 'yesterday'],
    ru: ['указано', 'доставили'],
    ar: ['صفحة', 'أمس'],
    tr: ['teslim', 'yazıyor'],
    de: ['wurde', 'zugestellt']
  },
  'maintenance-1': {
    uz: ['yopiq', 'tomçilayapti'],
    en: ['keeps', 'turned'],
    ru: ['капает', 'закрыт'],
    ar: ['التنقيط', 'مغلقًا'],
    tr: ['kapalıyken', 'damlatıyor'],
    de: ['tropft', 'zugedreht']
  },
  // "It" and "this" are both valid in this sentence. Test the verb instead.
  'apologising-3': {
    en: ['happen']
  },
  'decisions-3': {
    uz: ['boşlab', 'körib'],
    en: ['start', 'review'],
    ru: ['начнём', 'вернёмся'],
    ar: ['نبدأ', 'ونراجعها'],
    tr: ['başlayıp', 'değerlendirsek'],
    de: ['anfangen', 'besprechen']
  }
};
