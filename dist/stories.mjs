import { localized as line, phrase as sentence } from './content.mjs';
import { moreStories } from './more-stories.mjs';
import { extendedStories } from './extended-stories.mjs';

function question(prompt, correct, firstDistractor, secondDistractor, kind) {
  const entry = { prompt, choices: [correct, firstDistractor, secondDistractor] };
  if (kind) entry.kind = kind;
  return entry;
}

function story(id, level, tone, title, description, lines, questions) {
  lines.forEach((entry, index) => { entry.id = 'story-' + id + '-' + (index + 1); });
  return { id, level, tone, title, description, lines, questions };
}

export const stories = [
  story('rain', 3, 'sky',
    line('Yomğirda bir piyola çoy', 'Tea in the rain', 'Чай в дождливый день', 'شاي في يوم ممطر', 'Yağmurda bir çay', 'Tee im Regen'),
    line('Yomğir Lolaning tuşlik rejasini özgartiradi.', 'Rain changes Lola’s lunch plans.', 'Дождь меняет планы Лолы на обед.', 'يغيّر المطر خطط لولا للغداء.', 'Yağmur Lola’nın öğle planını değiştiriyor.', 'Regen ändert Lolas Pläne für die Mittagspause.'),
    [
      sentence('Lola tuşlik tanaffusida boğga bormoqçi.', 'Lola wants to go to the park on her lunch break.', 'В обеденный перерыв Лола хочет пойти в парк.', 'تريد لولا الذهاب إلى الحديقة في استراحة الغداء.', 'Lola öğle arasında parka gitmek istiyor.', 'Lola möchte in ihrer Mittagspause in den Park gehen.', 'Turīdu Lūlā adh-dhahāba ilā al-ḥadīqati fī istirāḥati al-ghadāʾ.'),
      sentence('U köçaga çiqqanida yomğir yoğa boşlaydi.', 'It starts to rain when she steps outside.', 'Когда она выходит на улицу, начинается дождь.', 'عندما تخرج، يبدأ المطر بالهطول.', 'Dışarı çıktığında yağmur yağmaya başlıyor.', 'Als sie hinausgeht, fängt es an zu regnen.', 'ʿIndamā takhruju, yabdaʾu al-maṭaru bil-huṭūl.'),
      sentence('U kiçik kafega kirib, bir piyola çoy buyurtma qiladi.', 'She goes into a small café and orders a cup of tea.', 'Она заходит в маленькое кафе и заказывает чашку чая.', 'تدخل مقهًى صغيرًا وتطلب كوبًا من الشاي.', 'Küçük bir kafeye girip bir fincan çay söylüyor.', 'Sie geht in ein kleines Café und bestellt eine Tasse Tee.', 'Tadkhulu maqhan ṣaghīran wa-taṭlubu kūban min ash-shāy.'),
      sentence('Deraza yonida qöşnisi ötiribdi.', 'Her neighbor is sitting by the window.', 'У окна сидит её сосед.', 'يجلس جارها قرب النافذة.', 'Komşusu pencerenin yanında oturuyor.', 'Ihr Nachbar sitzt am Fenster.', 'Yajlisu jāruhā qurba an-nāfidha.'),
      sentence('Lola qöşnisining yoniga ötiradi va ular birga çoy içişadi.', 'Lola sits beside her neighbor and they drink tea together.', 'Лола садится рядом с соседом, и они пьют чай вместе.', 'تجلس لولا بجانب جارها ويشربان الشاي معًا.', 'Lola komşusunun yanına oturuyor ve birlikte çay içiyorlar.', 'Lola setzt sich neben ihren Nachbarn, und sie trinken zusammen Tee.', 'Tajlisu Lūlā bijānibi jārihā wa-yashrabāni ash-shāya maʿan.')
    ],
    [
      question(
        line('Lola avval qayerga bormoqçi edi?', 'Where did Lola plan to go first?', 'Куда Лола сначала собиралась пойти?', 'أين أرادت لولا الذهاب في البداية؟', 'Lola önce nereye gitmek istiyordu?', 'Wohin wollte Lola zuerst gehen?'),
        line('Boğga', 'To the park', 'В парк', 'إلى الحديقة', 'Parka', 'In den Park'),
        line('Kutubxonaga', 'To the library', 'В библиотеку', 'إلى المكتبة', 'Kütüphaneye', 'In die Bibliothek'),
        line('Bozorga', 'To the market', 'На рынок', 'إلى السوق', 'Pazara', 'Auf den Markt')),
      question(
        line('Nega Lola kafega kirdi?', 'Why did Lola go into the café?', 'Почему Лола зашла в кафе?', 'لماذا دخلت لولا المقهى؟', 'Lola kafeye neden girdi?', 'Warum ging Lola ins Café?'),
        line('Yomğir yoğa boşladi.', 'It started to rain.', 'Начался дождь.', 'بدأ المطر بالهطول.', 'Yağmur yağmaya başladı.', 'Es fing an zu regnen.'),
        line('U yölini yöqotdi.', 'She got lost.', 'Она заблудилась.', 'ضلّت طريقها.', 'Yolunu kaybetti.', 'Sie hatte sich verlaufen.'),
        line('Boğ yopiq edi.', 'The park was closed.', 'Парк был закрыт.', 'كانت الحديقة مغلقة.', 'Park kapalıydı.', 'Der Park war geschlossen.')),
      question(
        line('Lola kim bilan çoy içdi?', 'Who drank tea with Lola?', 'С кем Лола пила чай?', 'مع من شربت لولا الشاي؟', 'Lola kiminle çay içti?', 'Mit wem trank Lola Tee?'),
        line('Qöşnisi bilan', 'Her neighbor', 'С соседом', 'مع جارها', 'Komşusuyla', 'Mit ihrem Nachbarn'),
        line('Akasi bilan', 'Her older brother', 'Со старшим братом', 'مع أخيها الأكبر', 'Ağabeyiyle', 'Mit ihrem älteren Bruder'),
        line('Hamkasbi bilan', 'Her colleague', 'С коллегой', 'مع زميلها', 'İş arkadaşıyla', 'Mit ihrem Kollegen'))
    ]),
  story('gift', 3, 'peach',
    line('Qöşniga sovğa', 'A gift for the neighbor', 'Подарок для соседки', 'هدية للجارة', 'Komşuya bir hediye', 'Ein Geschenk für die Nachbarin'),
    line('Samir yangi qöşnisiga kiçik sovğa olib boradi.', 'Samir brings a small gift to his new neighbor.', 'Самир приносит новой соседке небольшой подарок.', 'يقدّم سمير هدية صغيرة لجارته الجديدة.', 'Samir yeni komşusuna küçük bir hediye götürüyor.', 'Samir bringt seiner neuen Nachbarin ein kleines Geschenk.'),
    [
      sentence('Samir yaşaydigan binoga yangi qöşni köçib keldi.', 'A new neighbor has moved into Samir’s building.', 'В доме Самира поселилась новая соседка.', 'انتقلت جارة جديدة إلى المبنى الذي يسكن فيه سمير.', 'Samir’in apartmanına yeni bir komşu taşındı.', 'Eine neue Nachbarin ist in Samirs Haus eingezogen.', 'Intaqalat jāratun jadīdatun ilā al-mabnā alladhī yaskunu fīhi Samīr.'),
      sentence('Samir bozordan bir kilo olma sotib oladi.', 'Samir buys a kilo of apples at the market.', 'Самир покупает на рынке килограмм яблок.', 'يشتري سمير كيلوغرامًا من التفاح من السوق.', 'Samir pazardan bir kilo elma alıyor.', 'Samir kauft auf dem Markt ein Kilo Äpfel.', 'Yashtarī Samīr kīlūghrāman min at-tuffāḥi min as-sūq.'),
      sentence('U olmalarni qoğoz paketga soladi va qöşnisining eşigini taqillatadi.', 'He puts the apples in a paper bag and knocks on his neighbor’s door.', 'Он кладёт яблоки в бумажный пакет и стучит в дверь соседки.', 'يضع التفاح في كيس ورقيّ ويطرق باب جارته.', 'Elmaları kâğıt bir poşete koyup komşusunun kapısını çalıyor.', 'Er legt die Äpfel in eine Papiertüte und klopft bei seiner Nachbarin.', 'Yaḍaʿu at-tuffāḥa fī kīsin waraqiyyin wa-yaṭruqu bāba jāratihi.'),
      sentence('Qöşnisi eşikni oçadi va unga rahmat aytadi.', 'The neighbor opens the door and thanks him.', 'Соседка открывает дверь и благодарит его.', 'تفتح الجارة الباب وتشكره.', 'Komşusu kapıyı açıp ona teşekkür ediyor.', 'Die Nachbarin öffnet die Tür und bedankt sich bei ihm.', 'Taftaḥu al-jāratu al-bāba wa-tashkuruhu.'),
      sentence('Ertasi kuni u Samirni çoyga taklif qiladi.', 'The next day, she invites Samir over for tea.', 'На следующий день она приглашает Самира на чай.', 'في اليوم التالي تدعو سميرًا لشرب الشاي عندها.', 'Ertesi gün Samir’i çaya davet ediyor.', 'Am nächsten Tag lädt sie Samir zum Tee ein.', 'Fī al-yawmi at-tālī tadʿū Samīran lishurbi ash-shāyi ʿindahā.')
    ],
    [
      question(
        line('Samir nima sotib oldi?', 'What did Samir buy?', 'Что купил Самир?', 'ماذا اشترى سمير؟', 'Samir ne aldı?', 'Was kaufte Samir?'),
        line('Bir kilo olma', 'A kilo of apples', 'Килограмм яблок', 'كيلوغرامًا من التفاح', 'Bir kilo elma', 'Ein Kilo Äpfel'),
        line('Ikki dona non', 'Two loaves of bread', 'Две буханки хлеба', 'رغيفين من الخبز', 'İki ekmek', 'Zwei Laibe Brot'),
        line('Bir paket çoy', 'A package of tea', 'Пачку чая', 'علبة شاي', 'Bir paket çay', 'Eine Packung Tee')),
      question(
        line('Olmalar kim uçun edi?', 'Who were the apples for?', 'Для кого были яблоки?', 'لمن كان التفاح؟', 'Elmalar kimin içindi?', 'Für wen waren die Äpfel?'),
        line('Yangi qöşnisi uçun', 'His new neighbor', 'Для новой соседки', 'لجارته الجديدة', 'Yeni komşusu için', 'Für seine neue Nachbarin'),
        line('Uning oilasi uçun', 'His family', 'Для его семьи', 'لعائلته', 'Ailesi için', 'Für seine Familie'),
        line('Sotuvçi uçun', 'The seller', 'Для продавца', 'للبائع', 'Satıcı için', 'Für den Verkäufer')),
      question(
        line('Qöşnisi ertasi kuni nima qildi?', 'What did the neighbor do the next day?', 'Что соседка сделала на следующий день?', 'ماذا فعلت الجارة في اليوم التالي؟', 'Komşusu ertesi gün ne yaptı?', 'Was machte die Nachbarin am nächsten Tag?'),
        line('Samirni çoyga taklif qildi.', 'She invited Samir for tea.', 'Пригласила Самира на чай.', 'دعت سميرًا لشرب الشاي.', 'Samir’i çaya davet etti.', 'Sie lud Samir zum Tee ein.'),
        line('U bozorga bordi.', 'She went to the market.', 'Пошла на рынок.', 'ذهبت إلى السوق.', 'Pazara gitti.', 'Sie ging auf den Markt.'),
        line('U Samirga non olib keldi.', 'She brought Samir bread.', 'Принесла Самиру хлеб.', 'أحضرت خبزًا لسمير.', 'Samir’e ekmek getirdi.', 'Sie brachte Samir Brot.'))
    ]),
  story('walk', 2, 'mint',
    line('Işga piyoda', 'A walk to work', 'На работу пешком', 'إلى العمل سيرًا', 'İşe yürüyerek', 'Zu Fuß zur Arbeit'),
    line('Mira ertalab boşqa yöldan borib köradi.', 'Mira takes a different route in the morning.', 'Утром Мира выбирает другой путь.', 'تسلك ميرا طريقًا مختلفًا في الصباح.', 'Mira sabah başka bir yoldan gidiyor.', 'Mira nimmt morgens einen anderen Weg.'),
    [
      sentence('Mira odatda işga avtobusda boradi.', 'Mira usually takes the bus to work.', 'Обычно Мира ездит на работу на автобусе.', 'تذهب ميرا عادةً إلى العمل بالحافلة.', 'Mira genellikle işe otobüsle gider.', 'Mira fährt normalerweise mit dem Bus zur Arbeit.', 'Tadhhabu Mīrā ʿādatan ilā al-ʿamali bil-ḥāfila.'),
      sentence('Bugun u erta turadi va havo iliq.', 'Today she gets up early, and the weather is warm.', 'Сегодня она встаёт рано, и на улице тепло.', 'اليوم تستيقظ مبكّرًا والجوّ دافئ.', 'Bugün erken kalkıyor ve hava ılık.', 'Heute steht sie früh auf, und es ist warm.', 'Al-yawma tastayqiẓu mubakkiran wal-jawwu dāfiʾ.'),
      sentence('U piyoda ketişga qaror qiladi va köprikdan ötadi.', 'She decides to walk and crosses the bridge.', 'Она решает пойти пешком и переходит через мост.', 'تقرّر الذهاب مشيًا وتعبر الجسر.', 'Yürümeye karar verip köprüden geçiyor.', 'Sie beschließt, zu Fuß zu gehen, und überquert die Brücke.', 'Tuqarriru adh-dhahāba mashyan wa-taʿburu al-jisr.'),
      sentence('Yölda u kiçkina nonvoyxonani körib qoladi va non sotib oladi.', 'On the way, she spots a small bakery and buys some bread.', 'По дороге она замечает маленькую пекарню и покупает хлеб.', 'في الطريق تلاحظ مخبزًا صغيرًا وتشتري بعض الخبز.', 'Yolda küçük bir fırın görüp ekmek alıyor.', 'Unterwegs entdeckt sie eine kleine Bäckerei und kauft Brot.', 'Fī aṭ-ṭarīqi tulāḥiẓu makhbazan ṣaghīran wa-tashtarī baʿḍa al-khubz.'),
      sentence('U işga vaqtida yetib boradi va ertaga ham piyoda kelmoqçi.', 'She arrives at work on time and wants to walk again tomorrow.', 'Она приходит на работу вовремя и завтра тоже хочет пойти пешком.', 'تصل إلى العمل في الوقت المحدّد وتريد أن تذهب مشيًا غدًا أيضًا.', 'İşe zamanında varıyor ve yarın da yürümek istiyor.', 'Sie kommt pünktlich zur Arbeit und möchte morgen wieder zu Fuß gehen.', 'Taṣilu ilā al-ʿamali fī al-waqti al-muḥaddadi wa-turīdu an tadhhaba mashyan ghadan ayḍan.')
    ],
    [
      question(
        line('Mira odatda işga qanday boradi?', 'How does Mira usually get to work?', 'Как Мира обычно добирается до работы?', 'كيف تذهب ميرا عادةً إلى العمل؟', 'Mira genellikle işe nasıl gider?', 'Wie kommt Mira normalerweise zur Arbeit?'),
        line('Avtobusda', 'By bus', 'На автобусе', 'بالحافلة', 'Otobüsle', 'Mit dem Bus'),
        line('Velosipedda', 'By bicycle', 'На велосипеде', 'بالدرّاجة', 'Bisikletle', 'Mit dem Fahrrad'),
        line('Piyoda', 'On foot', 'Пешком', 'مشيًا', 'Yürüyerek', 'Zu Fuß')),
      question(
        line('Mira yölda nimani topdi?', 'What did Mira find on the way?', 'Что Мира нашла по дороге?', 'ماذا وجدت ميرا في الطريق؟', 'Mira yolda ne buldu?', 'Was entdeckte Mira unterwegs?'),
        line('Kiçik nonvoyxonani', 'A small bakery', 'Маленькую пекарню', 'مخبزًا صغيرًا', 'Küçük bir fırın', 'Eine kleine Bäckerei'),
        line('Yangi avtobus bekatini', 'A new bus stop', 'Новую автобусную остановку', 'موقف حافلات جديدًا', 'Yeni bir otobüs durağı', 'Eine neue Bushaltestelle'),
        line('Oçiq bozorni', 'An open market', 'Открытый рынок', 'سوقًا مفتوحة', 'Açık bir pazar', 'Einen geöffneten Markt')),
      question(
        line('Mira ertaga nima qilmoqçi?', 'What does Mira want to do tomorrow?', 'Что Мира хочет сделать завтра?', 'ماذا تريد ميرا أن تفعل غدًا؟', 'Mira yarın ne yapmak istiyor?', 'Was möchte Mira morgen tun?'),
        line('Yana piyoda borişni', 'Walk to work again', 'Снова пойти на работу пешком', 'أن تذهب إلى العمل مشيًا مرة أخرى', 'İşe yine yürümek', 'Wieder zu Fuß zur Arbeit gehen'),
        line('Keçroq turişni', 'Get up later', 'Встать позже', 'أن تستيقظ في وقت متأخّر', 'Daha geç kalkmak', 'Später aufstehen'),
        line('Yana non olişni', 'Buy bread again', 'Снова купить хлеб', 'أن تشتري الخبز مرة أخرى', 'Yine ekmek almak', 'Wieder Brot kaufen'))
    ]),
  story('keys', 6, 'lilac',
    line('Yöqolgan kalitlar', 'The missing keys', 'Пропавшие ключи', 'المفاتيح المفقودة', 'Kayıp anahtarlar', 'Die verschwundenen Schlüssel'),
    line('Nuri kalitlarini qidirayotib, ertalab qilgan işlarini eslaydi.', 'Nuri retraces his morning to find his keys.', 'Нури вспоминает события утра, чтобы найти ключи.', 'يستعيد نوري أحداث الصباح بحثًا عن مفاتيحه.', 'Nuri anahtarlarını bulmak için sabah yaptıklarını hatırlıyor.', 'Nuri geht den Morgen im Kopf durch, um seine Schlüssel zu finden.'),
    [
      sentence('Keçqurun Nuri uyiga qaytdi, lekin kalitlari çöntagida yöq edi.', 'Nuri came home in the evening, but his keys weren’t in his pocket.', 'Вечером Нури вернулся домой, но ключей в кармане не оказалось.', 'عاد نوري إلى البيت مساءً، لكن مفاتيحه لم تكن في جيبه.', 'Nuri akşam eve döndü ama anahtarları cebinde yoktu.', 'Nuri kam abends nach Hause, aber seine Schlüssel waren nicht in seiner Tasche.', 'ʿĀda Nūrī ilā al-bayti masāʾan, lākin mafātīḥahu lam takun fī jaybihi.'),
      sentence('Avvaliga u kalitlarini işda qoldirdim deb öyladi.', 'At first, he thought he had left them at work.', 'Сначала он подумал, что оставил их на работе.', 'في البداية ظنّ أنه تركها في العمل.', 'İlk başta onları iş yerinde unuttuğunu düşündü.', 'Zuerst dachte er, er hätte sie bei der Arbeit liegen lassen.', 'Fī al-bidāya ẓanna annahu tarakahā fī al-ʿamal.'),
      sentence('Keyin ertalab döstiga kitob berganini esladi.', 'Then he remembered giving a book to a friend that morning.', 'Потом он вспомнил, как утром отдал книгу другу.', 'ثم تذكّر أنه أعطى صديقًا كتابًا ذلك الصباح.', 'Sonra o sabah bir arkadaşına kitap verdiğini hatırladı.', 'Dann erinnerte er sich daran, dass er einem Freund am Morgen ein Buch gegeben hatte.', 'Thumma tadhakkara annahu aʿṭā ṣadīqan kitāban dhālika aṣ-ṣabāḥ.'),
      sentence('Kitobni uzatayotganda kalitlarini döstining stoli ustiga qöygan edi.', 'He had put his keys on his friend’s table while handing over the book.', 'Когда он передавал книгу, он положил ключи на стол друга.', 'وضع مفاتيحه على طاولة صديقه أثناء تسليمه الكتاب.', 'Kitabı uzatırken anahtarlarını arkadaşının masasına koymuştu.', 'Als er das Buch überreichte, hatte er seine Schlüssel auf den Tisch seines Freundes gelegt.', 'Waḍaʿa mafātīḥahu ʿalā ṭāwilati ṣadīqihi athnāʾa taslīmihi al-kitāb.'),
      sentence('Nuri döstiga qönğiroq qildi. Yaxşiyamki, kalitlar hali ham öşa yerda edi.', 'Nuri called his friend. Luckily, the keys were still there.', 'Нури позвонил другу. К счастью, ключи всё ещё были там.', 'اتّصل نوري بصديقه. لحسن الحظ، كانت المفاتيح لا تزال هناك.', 'Nuri arkadaşını aradı. Neyse ki anahtarlar hâlâ oradaydı.', 'Nuri rief seinen Freund an. Zum Glück lagen die Schlüssel noch dort.', 'Ittaṣala Nūrī biṣadīqihi. Liḥusni al-ḥaẓẓ, kānat al-mafātīḥu lā tazālu hunāk.')
    ],
    [
      question(
        line('Nuri avval kalitlarini qayerda deb öyladi?', 'Where did Nuri first think he had left his keys?', 'Где Нури, как он сначала подумал, оставил ключи?', 'أين ظنّ نوري في البداية أنه ترك مفاتيحه؟', 'Nuri önce anahtarlarını nerede bıraktığını düşündü?', 'Wo glaubte Nuri zuerst, seine Schlüssel gelassen zu haben?'),
        line('Işda', 'At work', 'На работе', 'في العمل', 'İş yerinde', 'Bei der Arbeit'),
        line('Döstining uyida', 'At his friend’s home', 'Дома у друга', 'في بيت صديقه', 'Arkadaşının evinde', 'Bei seinem Freund zu Hause'),
        line('Uyga ketayotgan avtobusda', 'On the bus home', 'В автобусе по дороге домой', 'في الحافلة في طريق العودة', 'Eve giden otobüste', 'Im Bus nach Hause')),
      question(
        line('Kalitlarni eslaşga nima yordam berdi?', 'What helped Nuri remember where the keys were?', 'Что помогло Нури вспомнить, где ключи?', 'ما الذي ساعد نوري على تذكّر مكان المفاتيح؟', 'Nuri’nin anahtarları hatırlamasına ne yardımcı oldu?', 'Was half Nuri, sich an den Ort der Schlüssel zu erinnern?'),
        line('Döstiga kitob berganini esladi.', 'He remembered handing his friend a book.', 'Он вспомнил, как передал другу книгу.', 'تذكّر أنه سلّم صديقه كتابًا.', 'Arkadaşına kitap verdiğini hatırladı.', 'Er erinnerte sich daran, seinem Freund ein Buch gegeben zu haben.'),
        line('Çöntagidan xat çiqdi.', 'He found a note in his pocket.', 'Он нашёл записку в кармане.', 'وجد ملاحظة في جيبه.', 'Cebinde bir not buldu.', 'Er fand einen Zettel in seiner Tasche.'),
        line('Hamkasbi unga yozdi.', 'A colleague texted him.', 'Коллега написал ему.', 'أرسل له زميل رسالة.', 'Bir iş arkadaşı ona mesaj attı.', 'Ein Kollege schrieb ihm eine Nachricht.')),
      question(
        line('Nega kalitlar keçqurungaça döstining uyida turgan edi?', 'Why were the keys still at his friend’s place in the evening?', 'Почему ключи так и пролежали у друга до вечера?', 'لماذا بقيت المفاتيح عند صديقه حتّى المساء؟', 'Anahtarlar neden akşama kadar arkadaşının evinde kalmıştı?', 'Warum lagen die Schlüssel abends noch bei seinem Freund?'),
        line('Ertalabdan beri ularni na Nuri, na dösti stol ustida payqagan edi.', 'Neither Nuri nor his friend had noticed them on the table since morning.', 'Ни Нури, ни его друг с утра не заметили их на столе.', 'لم ينتبه إليها لا نوري ولا صديقه على الطاولة منذ الصباح.', 'Sabahtan beri ne Nuri ne de arkadaşı masadaki anahtarları fark etmişti.', 'Weder Nuri noch sein Freund hatten sie seit dem Morgen auf dem Tisch bemerkt.'),
        line('Dösti kitobni işdan keyin qaytariş uçun kalitlarni olib turgan edi.', 'His friend had borrowed the keys to return the book after work.', 'Друг специально взял ключи, чтобы вернуть книгу после работы.', 'استعار صديقه المفاتيح ليعيد الكتاب بعد انتهاء العمل مساءً.', 'Arkadaşı kitabı işten sonra geri getirmek için anahtarları ödünç almıştı.', 'Sein Freund hatte die Schlüssel behalten, um das Buch nach der Arbeit zurückzubringen.'),
        line('Nuri iş tugaguniça kalitlarni saqlab turişni döstidan söragan edi.', 'Nuri had asked his friend to hold onto them until he finished work.', 'Нури сам попросил друга поберечь их до конца рабочего дня.', 'كان نوري قد طلب من صديقه الاحتفاظ بها حتّى ينتهي من عمله.', 'Nuri işten çıkana kadar anahtarları saklamasını arkadaşından istemişti.', 'Nuri hatte seinen Freund gebeten, sie bis zum Feierabend für ihn aufzubewahren.'),
        'inference')
    ]),
  story('platform', 5, 'sand',
    line('Boşqa platforma', 'A change of platform', 'Смена платформы', 'تغيير الرصيف', 'Peron değişikliği', 'Ein Gleiswechsel'),
    line('Safarda bitta e’lon Safiyaning rejasini özgartiradi.', 'An announcement changes Safiya’s travel plans.', 'Объявление меняет планы Сафии на поездку.', 'يغيّر إعلان خطط صفية للسفر.', 'Bir anons Safiye’nin yolculuk planını değiştiriyor.', 'Eine Durchsage ändert Safiyas Reisepläne.'),
    [
      sentence('Safiyaning poyezdi soat ikkida jönaşi kerak edi.', 'Safiya’s train was due to leave at two.', 'Поезд Сафии должен был отправиться в два часа.', 'كان من المفترض أن يغادر قطار صفية في الساعة الثانية.', 'Safiye’nin treni saat ikide kalkacaktı.', 'Safiyas Zug sollte um zwei Uhr abfahren.', 'Kāna min al-muftaraḍi an yughādira qiṭāru Ṣafiyya fī as-sāʿati ath-thāniya.'),
      sentence('U ikkinçi platformada kutayotganida poyezdning keçikişi haqida e’lon qilişdi.', 'While she waited on platform two, there was an announcement that the train was delayed.', 'Пока она ждала на второй платформе, объявили о задержке поезда.', 'بينما كانت تنتظر على الرصيف الثاني، أُعلن عن تأخّر القطار.', 'İkinci peronda beklerken trenin gecikeceği anons edildi.', 'Während sie am zweiten Bahnsteig wartete, wurde eine Verspätung durchgesagt.', 'Baynamā kānat tantaẓiru ʿalā ar-raṣīfi ath-thānī, uʿlina ʿan taʾakhkhuri al-qiṭār.'),
      sentence('Vokzal xodimi poyezd törtinçi platformadan jönaşini aytdi.', 'A station employee told her the train would leave from platform four.', 'Сотрудник вокзала сказал, что поезд отправится с четвёртой платформы.', 'أخبرها موظّف المحطّة بأن القطار سيغادر من الرصيف الرابع.', 'Bir görevli trenin dördüncü perondan kalkacağını söyledi.', 'Ein Mitarbeiter sagte ihr, dass der Zug von Gleis vier abfahren würde.', 'Akhbarahā muwaẓẓafu al-maḥaṭṭati bi-anna al-qiṭāra sayughādiru min ar-raṣīfi ar-rābiʿ.'),
      sentence('Safiya opasiga keçroq yetib borişini yozdi.', 'Safiya texted her older sister that she would arrive later.', 'Сафия написала старшей сестре, что приедет позже.', 'كتبت صفية لأختها الكبرى أنها ستصل متأخّرة.', 'Safiye ablasına daha geç varacağını yazdı.', 'Safiya schrieb ihrer älteren Schwester, dass sie später ankommen würde.', 'Katabat Ṣafiyya li-ukhtihā al-kubrā annahā sataṣilu mutaʾakhkhira.'),
      sentence('U platformani almaştirdi va yarim soatdan keyin poyezdga çiqdi.', 'She changed platforms and boarded the train half an hour later.', 'Она перешла на другую платформу и через полчаса села в поезд.', 'انتقلت إلى الرصيف الآخر وركبت القطار بعد نصف ساعة.', 'Peron değiştirdi ve yarım saat sonra trene bindi.', 'Sie wechselte den Bahnsteig und stieg eine halbe Stunde später in den Zug.', 'Intaqalat ilā ar-raṣīfi al-ākhar wa-rakibat al-qiṭāra baʿda niṣfi sāʿa.')
    ],
    [
      question(
        line('Safiya dastlab qayerda kutdi?', 'Where did Safiya wait at first?', 'Где Сафия ждала сначала?', 'أين انتظرت صفية في البداية؟', 'Safiye başta nerede bekledi?', 'Wo wartete Safiya zuerst?'),
        line('Ikkinçi platformada', 'On platform two', 'На второй платформе', 'على الرصيف الثاني', 'İkinci peronda', 'Am zweiten Bahnsteig'),
        line('Törtinçi platformada', 'On platform four', 'На четвёртой платформе', 'على الرصيف الرابع', 'Dördüncü peronda', 'Am vierten Bahnsteig'),
        line('Kafeda', 'In a café', 'В кафе', 'في مقهى', 'Bir kafede', 'In einem Café')),
      question(
        line('Nega u platformani almaştirdi?', 'Why did she change platforms?', 'Почему она перешла на другую платформу?', 'لماذا انتقلت إلى رصيف آخر؟', 'Neden peron değiştirdi?', 'Warum wechselte sie den Bahnsteig?'),
        line('Poyezd boşqa platformadan jönardi.', 'The train was leaving from another platform.', 'Поезд отправлялся с другой платформы.', 'كان القطار سيغادر من رصيف آخر.', 'Tren başka bir perondan kalkacaktı.', 'Der Zug sollte von einem anderen Gleis abfahren.'),
        line('Opasi uni öşa yerda kutayotgan edi.', 'Her sister was waiting for her there.', 'Там её ждала сестра.', 'كانت أختها تنتظرها هناك.', 'Ablası onu orada bekliyordu.', 'Ihre Schwester wartete dort auf sie.'),
        line('U notöğri poyezdga çiqqan edi.', 'She had boarded the wrong train.', 'Она села не в тот поезд.', 'ركبت القطار الخطأ.', 'Yanlış trene binmişti.', 'Sie war in den falschen Zug gestiegen.')),
      question(
        line('Hikoyadan Safiyaning opasi haqida qanday xulosa çiqariş mumkin?', 'What can we conclude about Safiya’s sister from the story?', 'Какой вывод о сестре Сафии можно сделать из рассказа?', 'ماذا يمكن أن نستنتج عن أخت صفية من القصّة؟', 'Hikâyeden Safiye’nin ablası hakkında ne çıkarılabilir?', 'Was lässt sich aus der Geschichte über Safiyas Schwester schließen?'),
        line('U Safiyani avvalgi vaqtda kutayotgani uçun keçikiş haqida bilişi kerak edi.', 'She expected Safiya on the earlier schedule, so the delay mattered to her.', 'Она ждала Сафию к прежнему времени, поэтому задержка имела значение.', 'كانت تنتظر وصول صفية في الموعد الأوّل، فكان التأخّر يهمّها.', 'Safiye’yi önceki saate göre beklediği için gecikmeyi bilmesi gerekiyordu.', 'Sie erwartete Safiya zur ursprünglichen Zeit, daher war die Verspätung wichtig.'),
        line('U ham öşa soat ikkidagi poyezdga çiqiş uçun törtinçi platformada kutayotgandi.', 'She was already waiting on platform four to board the same two o’clock train.', 'Она уже ждала на четвёртой платформе, чтобы сесть на тот же поезд.', 'كانت تنتظر بالفعل على الرصيف الرابع لتركب قطار الساعة الثانية نفسه.', 'Aynı saat iki trenine binmek için dördüncü peronda bekliyordu.', 'Sie wartete bereits an Gleis vier, um denselben Zug um zwei Uhr zu nehmen.'),
        line('U vokzalda işlardi va Safiyaga poyezd qaysi platformadan ketişini aytdi.', 'She worked at the station and told Safiya which platform the train would use.', 'Она работала на вокзале и сообщила Сафии номер новой платформы.', 'كانت تعمل في المحطّة وأخبرت صفية بالرصيف الجديد للقطار.', 'İstasyonda çalışıyordu ve Safiye’ye trenin kalkacağı yeni peronu söyledi.', 'Sie arbeitete am Bahnhof und nannte Safiya das neue Abfahrtsgleis.'),
        'inference')
    ]),
  story('team', 8, 'rose',
    line('Jamoaga yangi a’zo', 'New on the team', 'Новичок в команде', 'عضو جديد في الفريق', 'Ekibin yeni üyesi', 'Neu im Team'),
    line('Lea tuşunmagan vazifasini savol berib aniqlaştiradi.', 'Lea asks a question to clarify an unfamiliar task.', 'Леа задаёт вопрос, чтобы разобраться с новым заданием.', 'تطرح ليا سؤالًا لتفهم مهمّة جديدة.', 'Lea yeni bir görevi anlamak için soru soruyor.', 'Lea stellt eine Frage, um eine neue Aufgabe besser zu verstehen.'),
    [
      sentence('Lea işdagi birinçi kunida jamoa yiğilişiga qöşildi.', 'On her first day at work, Lea joined a team meeting.', 'В первый рабочий день Леа пришла на совещание команды.', 'في يومها الأول في العمل، حضرت ليا اجتماع الفريق.', 'Lea işteki ilk gününde ekip toplantısına katıldı.', 'An ihrem ersten Arbeitstag nahm Lea an einer Teambesprechung teil.', 'Fī yawmihā al-awwali fī al-ʿamal, ḥaḍarat Liyā ijtimāʿa al-farīq.'),
      sentence('Unga juma kunigaça hisobot qoralamasini tayyorlaşni topşirişdi.', 'She was asked to prepare a draft report by Friday.', 'Её попросили подготовить черновик отчёта к пятнице.', 'طُلب منها إعداد مسوّدة تقرير بحلول يوم الجمعة.', 'Cumaya kadar bir rapor taslağı hazırlaması istendi.', 'Sie sollte bis Freitag den Entwurf für einen Bericht vorbereiten.', 'Ṭuliba minhā iʿdādu musawwadati taqrīrin biḥulūli yawmi al-jumʿa.'),
      sentence('Lea nimadan boşlaşni bilmagani uçun oldingi hisobotdan namuna söradi.', 'Unsure where to begin, Lea asked for an example of a previous report.', 'Леа не знала, с чего начать, и попросила показать прошлый отчёт.', 'لم تعرف ليا من أين تبدأ، فطلبت مثالًا على تقرير سابق.', 'Nereden başlayacağını bilemeyen Lea, önceki bir raporu örnek olarak istedi.', 'Lea wusste nicht, wo sie anfangen sollte, und bat um einen früheren Bericht als Beispiel.', 'Lam taʿrif Liyā min ayna tabdaʾu, faṭalabat mithālan ʿalā taqrīrin sābiq.'),
      sentence('Hamkasbi unga havola yubordi va avval qaysi bölimni yoziş kerakligini aytdi.', 'A colleague sent her a link and explained which section to write first.', 'Коллега прислал ей ссылку и объяснил, какой раздел написать первым.', 'أرسل لها زميل رابطًا وشرح لها أيّ قسم تكتب أولًا.', 'Bir iş arkadaşı ona bağlantı gönderip önce hangi bölümü yazacağını açıkladı.', 'Ein Kollege schickte ihr einen Link und erklärte, welchen Abschnitt sie zuerst schreiben sollte.', 'Arsala lahā zamīlun rābiṭan wa-sharaḥa lahā ayya qismin taktubu awwalan.'),
      sentence('Vazifa aniqroq bölgaç, Lea qoralamani öşa kuniyoq boşladi.', 'With the task clearer, Lea started the draft that same day.', 'Когда задача стала понятнее, Леа начала писать черновик в тот же день.', 'بعد أن اتّضحت المهمّة، بدأت ليا كتابة المسوّدة في اليوم نفسه.', 'Görev netleşince Lea taslağa aynı gün başladı.', 'Als die Aufgabe klarer war, begann Lea noch am selben Tag mit dem Entwurf.', 'Baʿda an ittaḍaḥat al-muhimma, badaʾat Liyā kitābata al-musawwada fī al-yawmi nafsihi.')
    ],
    [
      question(
        line('Qoralamani qaçongaça tayyorlaş kerak edi?', 'When was the draft due?', 'К какому сроку нужно было подготовить черновик?', 'متى كان موعد تسليم المسوّدة؟', 'Taslak ne zamana kadar hazırlanmalıydı?', 'Bis wann sollte der Entwurf fertig sein?'),
        line('Juma kunigaça', 'By Friday', 'К пятнице', 'بحلول يوم الجمعة', 'Cumaya kadar', 'Bis Freitag'),
        line('Yiğilişgaça', 'Before the meeting', 'До совещания', 'قبل الاجتماع', 'Toplantıdan önce', 'Vor der Besprechung'),
        line('Duşanba kunigaça', 'By Monday', 'К понедельнику', 'بحلول يوم الاثنين', 'Pazartesiye kadar', 'Bis Montag')),
      question(
        line('Lea nimani söradi?', 'What did Lea ask for?', 'О чём попросила Леа?', 'ماذا طلبت ليا؟', 'Lea ne istedi?', 'Worum bat Lea?'),
        line('Oldingi hisobotdan namuna', 'An example of a previous report', 'Пример прошлого отчёта', 'مثالًا على تقرير سابق', 'Önceki bir rapor örneği', 'Einen früheren Bericht als Beispiel'),
        line('Boşqa vazifa', 'A different task', 'Другое задание', 'مهمّة أخرى', 'Başka bir görev', 'Eine andere Aufgabe'),
        line('Köproq vaqt', 'More time', 'Больше времени', 'مزيدًا من الوقت', 'Daha fazla zaman', 'Mehr Zeit')),
      question(
        line('Leaga hisobotni keyinga qoldirmay öşa kuniyoq boşlaşga nima yordam berdi?', 'What helped Lea begin the report that day instead of putting it off?', 'Что помогло Леа приступить к отчёту в тот же день, не откладывая его?', 'ما الذي ساعد ليا على بدء التقرير في اليوم نفسه بدل تأجيله؟', 'Lea’nın raporu ertelemeden aynı gün başlamasına ne yardımcı oldu?', 'Was half Lea, noch am selben Tag mit dem Bericht zu beginnen?'),
        line('Namuna va birinçi bölim haqidagi izoh unga aniq boşlaniş nuqtasini berdi.', 'A model report and advice on the first section gave her a clear start.', 'Образец и подсказка о первом разделе дали ей понятную точку старта.', 'منحها التقرير النموذجيّ وتوضيح القسم الأوّل نقطة انطلاق واضحة.', 'Örnek rapor ve ilk bölüme dair açıklama ona net bir başlangıç sağladı.', 'Ein Musterbericht und der Hinweis zum ersten Abschnitt gaben ihr Orientierung.'),
        line('Hamkasbi kiriş bölimini yozib berişni va juma kuni tekşirişni taklif qildi.', 'Her colleague offered to write the opening section before Friday for her.', 'Коллега предложил сам написать введение к пятничному черновику.', 'عرض زميلها أن يكتب القسم الافتتاحيّ نيابةً عنها قبل يوم الجمعة.', 'İş arkadaşı cuma gününden önce giriş bölümünü onun yerine yazmayı önerdi.', 'Ihr Kollege bot an, den ersten Abschnitt bis Freitag selbst zu verfassen.'),
        line('Jamoa hisobot hajmini qisqartirdi, şuning uçun faqat bitta jadval qoldi.', 'The team shortened the report at the meeting so only one table remained.', 'На совещании отчёт сократили, оставив в нём только одну таблицу.', 'اختصر الفريق التقرير خلال الاجتماع فلم يبقَ فيه سوى جدول واحد.', 'Ekip toplantıda raporu kısaltınca geriye yalnızca tek bir tablo kaldı.', 'Das Team kürzte den Bericht in der Sitzung auf eine einzige Tabelle.'),
        'inference')
    ]),
  story('chairs', 1, 'mint',
    line('Uçta stul', 'Three chairs', 'Три стула', 'ثلاثة كراسٍ', 'Üç sandalye', 'Drei Stühle'),
    line('Lina döstlari uçun joy tayyorlaydi.', 'Lina makes room for her friends.', 'Лина готовит места для друзей.', 'تهيّئ لينا مكانًا لأصدقائها.', 'Lina arkadaşlarına yer açıyor.', 'Lina macht Platz für ihre Freunde.'),
    [
      sentence('Lina kafeda.', 'Lina is in a café.', 'Лина в кафе.', 'لينا في المقهى.', 'Lina kafede.', 'Lina ist in einem Café.', 'Līnā fī al-maqhā.'),
      sentence('Uning stoli yonida ikkita stul bor.', 'There are two chairs at her table.', 'У её столика два стула.', 'عند طاولتها كرسيّان.', 'Masasının yanında iki sandalye var.', 'An ihrem Tisch stehen zwei Stühle.', 'ʿInda ṭāwilatihā kursiyyān.'),
      sentence('Lina ofitsiantga «Biz uç kişimiz», deydi.', 'Lina tells the waiter, “There are three of us.”', 'Лина говорит официанту: «Нас трое».', 'تقول لينا للنادل: «نحن ثلاثة».', 'Lina garsona “Biz üç kişiyiz”, diyor.', 'Lina sagt zum Kellner: „Wir sind zu dritt.“', 'Taqūlu Līnā lin-nādili: «Naḥnu thalātha».'),
      sentence('Ofitsiant yana bitta stul olib keladi.', 'The waiter brings another chair.', 'Официант приносит ещё один стул.', 'يحضر النادل كرسيًّا آخر.', 'Garson bir sandalye daha getiriyor.', 'Der Kellner bringt noch einen Stuhl.', 'Yuḥḍiru an-nādilu kursiyyan ākhar.'),
      sentence('Endi hamma uçun joy bor.', 'Now there’s a seat for everyone.', 'Теперь места хватает всем.', 'الآن يوجد مكان للجميع.', 'Artık herkese yer var.', 'Jetzt gibt es einen Platz für alle.', 'Al-āna yūjadu makānun lil-jamīʿ.')
    ],
    [
      question(
        line('Lina qayerda?', 'Where is Lina?', 'Где Лина?', 'أين لينا؟', 'Lina nerede?', 'Wo ist Lina?'),
        line('Kafeda', 'In a café', 'В кафе', 'في المقهى', 'Kafede', 'In einem Café'),
        line('Uyda', 'At home', 'Дома', 'في البيت', 'Evde', 'Zu Hause'),
        line('Maktabda', 'At school', 'В школе', 'في المدرسة', 'Okulda', 'In der Schule')),
      question(
        line('Avval stol yonida neçta stul bor edi?', 'How many chairs were at the table at first?', 'Сколько стульев было у столика сначала?', 'كم كرسيًّا كان عند الطاولة في البداية؟', 'Başta masanın yanında kaç sandalye vardı?', 'Wie viele Stühle standen zuerst am Tisch?'),
        line('Ikkita', 'Two', 'Два', 'كرسيّان', 'İki', 'Zwei'),
        line('Uçta', 'Three', 'Три', 'ثلاثة كراسٍ', 'Üç', 'Drei'),
        line('Törtta', 'Four', 'Четыре', 'أربعة كراسٍ', 'Dört', 'Vier')),
      question(
        line('Ofitsiant nima olib keldi?', 'What did the waiter bring?', 'Что принёс официант?', 'ماذا أحضر النادل؟', 'Garson ne getirdi?', 'Was brachte der Kellner?'),
        line('Yana bitta stul', 'Another chair', 'Ещё один стул', 'كرسيًّا آخر', 'Bir sandalye daha', 'Noch einen Stuhl'),
        line('Bir piyola çoy', 'A cup of tea', 'Чашку чая', 'كوبًا من الشاي', 'Bir fincan çay', 'Eine Tasse Tee'),
        line('Hisobni', 'The bill', 'Счёт', 'الحساب', 'Hesabı', 'Die Rechnung'))
    ]),
  story('soup', 3, 'peach',
    line('Oxirgi kosa şörva', 'The last bowl of soup', 'Последняя порция супа', 'آخر طبق حساء', 'Son kâse çorba', 'Die letzte Schale Suppe'),
    line('Malik va Sano tuşlikka nima buyurtma qilişni kelişib olişadi.', 'Malik and Sana work out what to order for lunch.', 'Малик и Сана решают, что заказать на обед.', 'يتّفق مالك وسناء على ما سيطلبانه للغداء.', 'Malik ve Sena öğle yemeğinde ne sipariş edeceklerine karar veriyor.', 'Malik und Sana entscheiden, was sie zum Mittagessen bestellen.'),
    [
      sentence('Malik va Sano kiçik restoranda tuşlik qilişyapti.', 'Malik and Sana are having lunch in a small restaurant.', 'Малик и Сана обедают в маленьком ресторане.', 'يتناول مالك وسناء الغداء في مطعم صغير.', 'Malik ve Sena küçük bir restoranda öğle yemeği yiyor.', 'Malik und Sana essen in einem kleinen Restaurant zu Mittag.', 'Yatanāwalu Mālikun wa-Sanāʾu al-ghadāʾa fī maṭʿamin ṣaghīr.'),
      sentence('Ikkalasi ham sabzavotli şörva buyurtma qilmoqçi.', 'They both want to order vegetable soup.', 'Оба хотят заказать овощной суп.', 'يريدان طلب حساء الخضار.', 'İkisi de sebze çorbası sipariş etmek istiyor.', 'Beide möchten Gemüsesuppe bestellen.', 'Yurīdāni ṭalaba ḥasāʾi al-khuḍār.'),
      sentence('Ofitsiant bir kosagina şörva qolganini aytadi.', 'The waiter says there’s only one bowl of soup left.', 'Официант говорит, что осталась только одна порция супа.', 'يقول النادل إنّه لم يبقَ إلا طبق واحد من الحساء.', 'Garson sadece bir kâse çorba kaldığını söylüyor.', 'Der Kellner sagt, dass nur noch eine Schale Suppe übrig ist.', 'Yaqūlu an-nādilu innahu lam yabqa illā ṭabaqun wāḥidun mina al-ḥasāʾ.'),
      sentence('Sano guruçli baliqni, Malik esa şörvani tanlaydi.', 'Sana chooses fish with rice, and Malik takes the soup.', 'Сана выбирает рыбу с рисом, а Малик берёт суп.', 'تختار سناء السمك مع الأرزّ، ويطلب مالك الحساء.', 'Sena pilavlı balığı, Malik de çorbayı seçiyor.', 'Sana nimmt Fisch mit Reis, und Malik bestellt die Suppe.', 'Takhtāru Sanāʾu as-samaka maʿa al-aruzz, wa-yaṭlubu Mālikun al-ḥasāʾ.'),
      sentence('Tuşlikdan keyin ular bitta şirinlikni bölişib yeyişadi.', 'After lunch, they share one dessert.', 'После обеда они делят один десерт на двоих.', 'بعد الغداء يتقاسمان طبقًا واحدًا من الحلوى.', 'Yemekten sonra bir tatlıyı paylaşıyorlar.', 'Nach dem Mittagessen teilen sie sich eine Nachspeise.', 'Baʿda al-ghadāʾi yataqāsamāni ṭabaqan wāḥidan mina al-ḥalwā.')
    ],
    [
      question(
        line('Avval ikkalasi nima buyurtma qilmoqçi edi?', 'What did they both want to order at first?', 'Что оба сначала хотели заказать?', 'ماذا أراد كلاهما أن يطلب في البداية؟', 'Başta ikisi de ne sipariş etmek istiyordu?', 'Was wollten beide zuerst bestellen?'),
        line('Sabzavotli şörva', 'Vegetable soup', 'Овощной суп', 'حساء الخضار', 'Sebze çorbası', 'Gemüsesuppe'),
        line('Guruçli baliq', 'Fish with rice', 'Рыбу с рисом', 'سمكًا مع الأرزّ', 'Pilavlı balık', 'Fisch mit Reis'),
        line('Tovuqli salat', 'Chicken salad', 'Салат с курицей', 'سلطة الدجاج', 'Tavuklu salata', 'Hähnchensalat')),
      question(
        line('Nega Sano boşqa taom tanladi?', 'Why did Sana choose a different dish?', 'Почему Сана выбрала другое блюдо?', 'لماذا اختارت سناء طبقًا آخر؟', 'Sena neden başka bir yemek seçti?', 'Warum wählte Sana ein anderes Gericht?'),
        line('Bir kosagina şörva qolgandi.', 'There was only one bowl of soup left.', 'Осталась только одна порция супа.', 'لم يبقَ إلا طبق واحد من الحساء.', 'Sadece bir kâse çorba kalmıştı.', 'Es war nur noch eine Schale Suppe übrig.'),
        line('Şörva juda aççiq edi.', 'The soup was too spicy.', 'Суп был слишком острым.', 'كان الحساء حارًّا جدًّا.', 'Çorba çok acıydı.', 'Die Suppe war zu scharf.'),
        line('Malik baliqni tanlagandi.', 'Malik had chosen the fish.', 'Малик выбрал рыбу.', 'كان مالك قد اختار السمك.', 'Malik balığı seçmişti.', 'Malik hatte den Fisch gewählt.')),
      question(
        line('Tuşlikdan keyin ular nimani bölişdi?', 'What did they share after lunch?', 'Что они поделили после обеда?', 'ماذا تقاسما بعد الغداء؟', 'Öğle yemeğinden sonra neyi paylaştılar?', 'Was teilten sie sich nach dem Mittagessen?'),
        line('Bitta şirinlikni', 'One dessert', 'Один десерт', 'حلوى واحدة', 'Bir tatlıyı', 'Eine Nachspeise'),
        line('Bir kosa şörvani', 'A bowl of soup', 'Порцию супа', 'طبقًا من الحساء', 'Bir kâse çorbayı', 'Eine Schale Suppe'),
        line('Bir tovoq salatni', 'A plate of salad', 'Тарелку салата', 'طبقًا من السلطة', 'Bir tabak salatayı', 'Einen Teller Salat'))
    ]),
  story('route-home', 6, 'sky',
    line('Uyga qaytişning ikki yöli', 'Two ways home', 'Две дороги домой', 'طريقان إلى البيت', 'Eve dönmenin iki yolu', 'Zwei Wege nach Hause'),
    line('Ra’no va Emil konsertdan keyin uyga qanday qaytişni hal qilişadi.', 'Rana and Emil weigh their options after a concert.', 'Рана и Эмиль решают, как добраться домой после концерта.', 'توازن رنا وإميل بين خيارات العودة بعد حفل موسيقيّ.', 'Rana ve Emil konserden sonra eve nasıl döneceklerini düşünüyor.', 'Rana und Emil wägen nach einem Konzert ihre Möglichkeiten ab.'),
    [
      sentence('Ra’no bilan Emil konsert tugagaç, uyga yöl olişdi.', 'Rana and Emil set off for home when the concert ended.', 'Когда концерт закончился, Рана и Эмиль отправились домой.', 'انطلقت رنا وإميل إلى البيت بعد انتهاء الحفل.', 'Konser bitince Rana ile Emil eve doğru yola çıktı.', 'Nach dem Konzert machten sich Rana und Emil auf den Heimweg.', 'Inṭalaqat Ranā wa-Imīl ilā al-bayti baʿda intihāʾi al-ḥafl.'),
      sentence('Konsert zali oldida avtobus bekati bor edi, ammo maşinalar yigirma daqiqadan beri zörğa siljiyotgandi.', 'There was a bus stop outside the hall, but traffic had barely moved for twenty minutes.', 'У концертного зала была остановка, но машины уже двадцать минут почти не двигались.', 'كان هناك موقف للحافلات أمام القاعة، لكنّ حركة السير بالكاد تقدّمت منذ عشرين دقيقة.', 'Konser salonunun önünde durak vardı ama trafik yirmi dakikadır neredeyse hiç ilerlemiyordu.', 'Vor der Konzerthalle gab es eine Bushaltestelle, aber der Verkehr kam seit zwanzig Minuten kaum voran.', 'Kāna hunāka mawqifun lil-ḥāfilāti amāma al-qāʿa, lākinna ḥarakata as-sayri bil-kādi taqaddamat mundhu ʿishrīna daqīqa.'),
      sentence('Poyezd tezroq edi, biroq bekatgaça ön daqiqa piyoda yuriş kerak edi.', 'The train was faster, but the station was a ten-minute walk away.', 'Поезд был быстрее, но до станции нужно было идти десять минут.', 'كان القطار أسرع، لكنّ المحطّة كانت على بُعد عشر دقائق سيرًا.', 'Tren daha hızlıydı ama istasyona yürümek on dakika sürüyordu.', 'Der Zug war schneller, aber bis zum Bahnhof waren es zehn Minuten zu Fuß.', 'Kāna al-qiṭāru asraʿa, lākinna al-maḥaṭṭata kānat ʿalā buʿdi ʿashri daqāʾiqa sayran.'),
      sentence('Emil tirbandlikda qolmaslik uçun vokzalgaça piyoda borişni taklif qildi.', 'Emil suggested walking to the station to avoid getting stuck in traffic.', 'Эмиль предложил дойти до станции пешком, чтобы не застрять в пробке.', 'اقترح إميل المشي إلى المحطّة لتجنّب الازدحام.', 'Emil trafikte kalmamak için istasyona yürümeyi önerdi.', 'Emil schlug vor, zum Bahnhof zu laufen, um den Stau zu umgehen.', 'Iqtaraḥa Imīl al-mashya ilā al-maḥaṭṭati litajannubi al-izdiḥām.'),
      sentence('Ular kutganidan ertaroq uyga yetib kelişdi va keyingi safar ham poyezdda ketişga kelişib olişdi.', 'They got home earlier than expected and agreed to take the train next time too.', 'Они добрались домой раньше, чем ожидали, и решили в следующий раз тоже поехать на поезде.', 'وصلا إلى البيت أبكر ممّا توقّعا واتّفقا على ركوب القطار في المرّة القادمة أيضًا.', 'Eve beklediklerinden daha erken vardılar ve bir dahaki sefere de trene binmeye karar verdiler.', 'Sie kamen früher als erwartet nach Hause und beschlossen, beim nächsten Mal wieder den Zug zu nehmen.', 'Waṣalā ilā al-bayti abkara mimmā tawaqqaʿā wattafaqā ʿalā rukūbi al-qiṭāri fī al-marrati al-qādimati ayḍan.')
    ],
    [
      question(
        line('Poyezd bekatigaça piyoda qança vaqt ketardi?', 'How long was the walk to the train station?', 'Сколько нужно было идти до станции?', 'كم كان يستغرق المشي إلى المحطّة؟', 'Tren istasyonuna yürümek ne kadar sürüyordu?', 'Wie lange dauerte der Fußweg zum Bahnhof?'),
        line('Ön daqiqa', 'Ten minutes', 'Десять минут', 'عشر دقائق', 'On dakika', 'Zehn Minuten'),
        line('Yigirma daqiqa', 'Twenty minutes', 'Двадцать минут', 'عشرون دقيقة', 'Yirmi dakika', 'Zwanzig Minuten'),
        line('Yarim soat', 'Half an hour', 'Полчаса', 'نصف ساعة', 'Yarım saat', 'Eine halbe Stunde')),
      question(
        line('Nega Emil piyoda borişni taklif qildi?', 'Why did Emil suggest walking to the station?', 'Почему Эмиль предложил дойти до станции пешком?', 'لماذا اقترح إميل المشي إلى المحطّة؟', 'Emil neden istasyona yürümeyi önerdi?', 'Warum schlug Emil vor, zum Bahnhof zu laufen?'),
        line('U tirbandlikda qolişni istamadi.', 'He wanted to avoid getting stuck in traffic.', 'Он хотел избежать пробки.', 'أراد تجنّب الازدحام.', 'Trafikte kalmak istemedi.', 'Er wollte den Stau umgehen.'),
        line('Avtobus bekati yopiq edi.', 'The bus stop was closed.', 'Остановка была закрыта.', 'كان موقف الحافلات مغلقًا.', 'Otobüs durağı kapalıydı.', 'Die Bushaltestelle war gesperrt.'),
        line('U kurtkasini oliş uçun konsert zaliga qaytmoqçi edi.', 'He wanted to go back to the concert hall for his jacket.', 'Он хотел вернуться в концертный зал за курткой.', 'أراد العودة إلى قاعة الحفل لأخذ سترته.', 'Ceketini almak için konser salonuna dönmek istiyordu.', 'Er wollte seine Jacke aus der Konzerthalle holen.')),
      question(
        line('Nega Ra’no va Emil keyingi safar ham poyezdda ketişga kelişib olişdi?', 'Why did Rana and Emil decide to take the train next time too?', 'Почему Рана и Эмиль решили и в следующий раз поехать на поезде?', 'لماذا اتّفقت رنا وإميل على ركوب القطار في المرّة القادمة أيضًا؟', 'Rana ve Emil neden bir dahaki sefere de trene binmeye karar verdi?', 'Warum beschlossen Rana und Emil, beim nächsten Mal wieder den Zug zu nehmen?'),
        line('Ön daqiqalik piyoda yölga qaramay, poyezd tirbandlikdan tezroq böldi.', 'Even with a ten-minute walk, the train beat the traffic outside.', 'Даже с десятиминутной прогулкой поезд оказался быстрее пробки.', 'حتّى مع المشي عشر دقائق، كان القطار أسرع من الازدحام أمام القاعة.', 'On dakikalık yürüyüşe rağmen tren salon önündeki trafikten hızlıydı.', 'Trotz zehn Minuten Fußweg war der Zug schneller als der Stau vor der Halle.'),
        line('Konsert zali oldidagi avtobus yönalişi kelasi haftadan yopilardi.', 'The bus route outside the concert hall was closing the next week.', 'Автобусный маршрут у концертного зала закрывался со следующей недели.', 'كان خطّ الحافلات أمام قاعة الحفل سيُغلق ابتداءً من الأسبوع التالي.', 'Konser salonunun önündeki otobüs hattı ertesi hafta kapatılacaktı.', 'Die Buslinie vor der Konzerthalle sollte ab der nächsten Woche entfallen.'),
        line('Keçki konsertlardan söng şahar poyezdlari hamma uçun bepul edi.', 'Evening train rides after concerts were free for everyone in town.', 'Вечерние поездки на поезде после концертов были бесплатными для всех.', 'كانت رحلات القطار المسائيّة بعد الحفلات مجّانيّة لجميع سكّان المدينة.', 'Akşam konserlerinden sonra şehir trenleri herkes için ücretsizdi.', 'Abendliche Zugfahrten nach Konzerten waren in der Stadt für alle kostenlos.'),
        'inference')
    ]),
  story('shelf-pilot', 8, 'lilac',
    line('Avval bitta javon', 'One shelf to start', 'Для начала одна полка', 'رفّ واحد في البداية', 'Başlangıç için bir raf', 'Ein Regal für den Anfang'),
    line('Mahalla ahli kitob almaşiş uçun kiçik sinovdan boşlaydi.', 'A neighborhood group starts small with a book exchange.', 'Жители района пробуют организовать обмен книгами в небольшом масштабе.', 'تبدأ مجموعة من سكّان الحيّ بتجربة صغيرة لتبادل الكتب.', 'Mahalle grubu kitap takasına küçük bir denemeyle başlıyor.', 'Eine Nachbarschaftsgruppe beginnt ihren Büchertausch mit einem kleinen Versuch.'),
    [
      sentence('Mahalla aholisi kitob almaşiş uçun joy oçmoqçi edi.', 'The neighborhood group wanted to set up a place to exchange books.', 'Жители района хотели открыть место для обмена книгами.', 'أرادت مجموعة من سكّان الحيّ إنشاء مكان لتبادل الكتب.', 'Mahalle grubu kitap takası için bir yer açmak istiyordu.', 'Die Nachbarschaftsgruppe wollte einen Ort zum Büchertausch einrichten.', 'Arādat majmūʿatun min sukkāni al-ḥayyi inshāʾa makānin litabāduli al-kutub.'),
      sentence('Sofiya böş xonaga javonlar qöyişni taklif qildi, ammo Umar köngillilarning butun xonaga qaraşga vaqti yetmasligidan xavotirlandi.', 'Sofia suggested putting shelves in an empty room, but Omar worried the volunteers wouldn’t have time to look after the whole room.', 'София предложила поставить стеллажи в пустой комнате, но Омар сомневался, что у волонтёров хватит времени следить за всем помещением.', 'اقترحت صوفيا وضع رفوف في غرفة فارغة، لكنّ عمر خشي ألّا يجد المتطوّعون وقتًا للاعتناء بالغرفة كلّها.', 'Sofya boş bir odaya raflar koymayı önerdi ama Ömer gönüllülerin bütün odayla ilgilenmeye vakit bulamayacağından endişeliydi.', 'Sofia schlug vor, Regale in einen leeren Raum zu stellen, doch Omar bezweifelte, dass die Freiwilligen Zeit hätten, sich um den ganzen Raum zu kümmern.', 'Iqtaraḥat Ṣūfiyā waḍʿa rufūfin fī ghurfatin fārigha, lākinna ʿUmara khashiya allā yajida al-mutaṭawwiʿūna waqtan lil-iʿtināʾi bil-ghurfati kullihā.'),
      sentence('Ular kiriş joyi yonida bitta javonni ikki hafta sinab körişga kelişişdi.', 'They agreed to try one shelf by the entrance for two weeks.', 'Они договорились на две недели поставить одну полку у входа.', 'اتّفقوا على تجربة رفّ واحد بجانب المدخل لمدّة أسبوعين.', 'Girişin yanına bir raf koyup iki hafta denemeye karar verdiler.', 'Sie einigten sich darauf, zwei Wochen lang ein Regal am Eingang auszuprobieren.', 'Ittafaqū ʿalā tajribati raffin wāḥidin bijānibi al-madkhali limuddati usbūʿayn.'),
      sentence('Sofiya yozuv tayyorladi, Umar esa javonni har juma tekşirib turdi.', 'Sofia made a sign, and Omar checked the shelf every Friday.', 'София сделала табличку, а Омар проверял полку каждую пятницу.', 'أعدّت صوفيا لافتة، وكان عمر يتفقّد الرفّ كلّ يوم جمعة.', 'Sofya bir tabela hazırladı, Ömer ise rafı her cuma kontrol etti.', 'Sofia machte ein Schild, und Omar schaute jeden Freitag nach dem Regal.', 'Aʿaddat Ṣūfiyā lāfita, wa-kāna ʿUmaru yatafaqqadu ar-raffa kulla yawmi jumʿa.'),
      sentence('Ikki haftadan keyin aksariyat kitoblar yangi öquvçilar qölida edi, javonga qaraş ham köp vaqt olmayotgandi.', 'After two weeks, most books had found new readers and looking after the shelf was taking little time.', 'Через две недели большинство книг нашло новых читателей, а уход за полкой занимал мало времени.', 'بعد أسبوعين، وجدت معظم الكتب قرّاءً جددًا، ولم تستغرق العناية بالرفّ وقتًا طويلًا.', 'İki hafta sonra kitapların çoğu yeni okurlar bulmuştu ve rafla ilgilenmek fazla vakit almıyordu.', 'Nach zwei Wochen hatten die meisten Bücher neue Leser gefunden, und die Betreuung des Regals kostete wenig Zeit.', 'Baʿda usbūʿayn, wajadat muʿẓamu al-kutubi qurrāʾan jududan, wa-lam tastaghriqi al-ʿināyatu bir-raffi waqtan ṭawīlan.'),
      sentence('Şundan keyin mahalla aholisi ikkinçi javonni qöşişga qaror qildi.', 'The group then decided to add a second shelf.', 'После этого жители решили добавить вторую полку.', 'بعد ذلك قرّرت المجموعة إضافة رفّ ثانٍ.', 'Grup bunun üzerine ikinci bir raf eklemeye karar verdi.', 'Daraufhin beschloss die Gruppe, ein zweites Regal hinzuzufügen.', 'Baʿda dhālika qarrarat al-majmūʿatu iḍāfata raffin thānin.')
    ],
    [
      question(
        line('Umar avval nimadan xavotirlandi?', 'What was Omar worried about at first?', 'Что сначала беспокоило Омара?', 'ما الذي أقلق عمر في البداية؟', 'Ömer başta neden endişelendi?', 'Was machte Omar zunächst Sorgen?'),
        line('Köngillilar butun xonaga qaraşga ulgurmasligi mumkin edi.', 'Volunteers might not have time for a whole room.', 'Волонтёрам могло не хватить времени на всё помещение.', 'قد لا يجد المتطوّعون وقتًا للاعتناء بالغرفة كلّها.', 'Gönüllülerin bütün odayla ilgilenmeye vakti yetmeyebilirdi.', 'Den Freiwilligen könnte die Zeit für einen ganzen Raum fehlen.'),
        line('Kiriş joyi yonida javon uçun joy yöq edi.', 'There was no room for a shelf by the entrance.', 'У входа не было места для полки.', 'لم يكن هناك مكان لرفّ بجانب المدخل.', 'Girişin yanında raf için yer yoktu.', 'Am Eingang war kein Platz für ein Regal.'),
        line('Mahalla aholisi kiriş joyidagi yozuvni öqişga qiynalişi mumkin edi.', 'Neighbors might find the sign by the entrance hard to read.', 'Жителям района могло быть трудно прочитать табличку у входа в помещение.', 'قد يصعب على سكّان الحيّ قراءة اللافتة المعلّقة عند المدخل.', 'Mahalle sakinleri girişteki tabelayı okumakta zorlanabilirdi.', 'Die Nachbarn könnten das Schild neben dem Eingang nur schwer lesen.')),
      question(
        line('Sinov davomida Umar nima qildi?', 'What did Omar do during the trial?', 'Что делал Омар во время пробного запуска?', 'ماذا فعل عمر أثناء التجربة؟', 'Ömer deneme sırasında ne yaptı?', 'Was machte Omar während des Versuchs?'),
        line('Javonni har juma tekşirdi.', 'He checked the shelf every Friday.', 'Каждую пятницу проверял полку.', 'كان يتفقّد الرفّ كلّ يوم جمعة.', 'Rafı her cuma kontrol etti.', 'Er schaute jeden Freitag nach dem Regal.'),
        line('Kiriş joyiga yozuv tayyorladi.', 'He made the sign for the entrance.', 'Сделал табличку для входа.', 'أعدّ اللافتة للمدخل.', 'Giriş için tabela hazırladı.', 'Er machte das Schild für den Eingang.'),
        line('Butun xonaga javonlar örnatdi.', 'He put up shelves throughout the room.', 'Поставил стеллажи во всей комнате.', 'ركّب رفوفًا في الغرفة كلّها.', 'Bütün odaya raflar yerleştirdi.', 'Er stellte im ganzen Raum Regale auf.')),
      question(
        line('Ikki haftalik sinov nega guruhni ikkinçi javon qöşişga işontirdi?', 'Why did the two-week trial convince the group to add a second shelf?', 'Почему двухнедельный опыт убедил жителей добавить вторую полку?', 'لماذا أقنعت التجربة التي استمرّت أسبوعين المجموعة بإضافة رفّ ثانٍ؟', 'İki haftalık deneme grubu neden ikinci bir raf eklemeye ikna etti?', 'Warum überzeugte der zweiwöchige Versuch die Gruppe von einem zweiten Regal?'),
        line('Kitoblar öquvçi topdi va Umar xavotirlanganidek köp vaqt ketmadi.', 'Readers used the books while volunteer upkeep stayed manageable.', 'Книги оказались востребованы, а опасения Омара о времени не оправдались.', 'أقبل القرّاء على الكتب من دون أن يستغرق الإشراف وقتًا يرهق المتطوّعين.', 'Kitaplar ilgi gördü ve Ömer’in çekindiği gibi fazla zaman almadı.', 'Die Bücher wurden genutzt, ohne den befürchteten Zeitaufwand zu verursachen.'),
        line('Bitta javonga Sofiya aytgan böş xonadagidek köp kitob siğdi.', 'One shelf already held as many books as Sofia’s empty room.', 'На одной полке поместилось столько же книг, сколько в целой комнате.', 'اتّسع الرفّ الواحد للعدد نفسه من الكتب الذي تتّسع له الغرفة الفارغة.', 'Tek bir raf bile Sofya’nın önerdiği boş oda kadar kitap aldı.', 'Auf das eine Regal passten bereits genauso viele Bücher wie in den Raum.'),
        line('Har juma yangi köngillilar kelib, butun xonada navbatçilik qilişdi.', 'New volunteers arrived every Friday to staff the whole empty room.', 'Каждую пятницу приходили новые волонтёры дежурить во всём помещении.', 'انضمّ متطوّعون جدد كلّ جمعة للإشراف على الغرفة الفارغة طوال اليوم.', 'Her cuma yeni gönüllüler gelerek boş odanın tamamında görev aldı.', 'Jeden Freitag kamen neue Freiwillige, um den gesamten Raum zu betreuen.'),
        'analysis')
    ]),
  story('blue-cup', 1, 'mint',
    line('Kök piyola', 'The blue cup', 'Синяя чашка', 'الكوب الأزرق', 'Mavi fincan', 'Die blaue Tasse'),
    line('Ada uyda kök piyolada çoy içadi.', 'Ada has tea from her blue cup at home.', 'Ада пьёт дома чай из синей чашки.', 'تشرب آدا الشاي في كوبها الأزرق في البيت.', 'Ada evde mavi fincanından çay içiyor.', 'Ada trinkt zu Hause Tee aus ihrer blauen Tasse.'),
    [
      sentence('Ada uyda.', 'Ada is at home.', 'Ада дома.', 'آدا في البيت.', 'Ada evde.', 'Ada ist zu Hause.', 'Ādā fī al-bayt.'),
      sentence('Kök piyola stol ustida.', 'The blue cup is on the table.', 'Синяя чашка на столе.', 'الكوب الأزرق على الطاولة.', 'Mavi fincan masanın üstünde.', 'Die blaue Tasse steht auf dem Tisch.', 'Al-kūbu al-azraqu ʿalā aṭ-ṭāwila.'),
      sentence('Qizil kitob Adaning akasiniki.', 'The red book belongs to Ada’s older brother.', 'Красная книга принадлежит старшему брату Ады.', 'الكتاب الأحمر لأخي آدا الأكبر.', 'Kırmızı kitap Ada’nın ağabeyinin.', 'Das rote Buch gehört Adas älterem Bruder.', 'Al-kitābu al-aḥmaru li-akhī Ādā al-akbar.'),
      sentence('Ada kök piyoladan çoy içadi.', 'Ada drinks tea from the blue cup.', 'Ада пьёт чай из синей чашки.', 'تشرب آدا الشاي من الكوب الأزرق.', 'Ada mavi fincandan çay içiyor.', 'Ada trinkt Tee aus der blauen Tasse.', 'Tashrabu Ādā ash-shāya mina al-kūbi al-azraq.')
    ],
    [
      question(
        line('Piyola qanday rangda?', 'What color is the cup?', 'Какого цвета чашка?', 'ما لون الكوب؟', 'Fincan ne renk?', 'Welche Farbe hat die Tasse?'),
        line('Kök', 'Blue', 'Синяя', 'أزرق', 'Mavi', 'Blau'),
        line('Qizil', 'Red', 'Красная', 'أحمر', 'Kırmızı', 'Rot'),
        line('Oq', 'White', 'Белая', 'أبيض', 'Beyaz', 'Weiß')),
      question(
        line('Piyola qayerda?', 'Where is the cup?', 'Где чашка?', 'أين الكوب؟', 'Fincan nerede?', 'Wo steht die Tasse?'),
        line('Stol ustida', 'On the table', 'На столе', 'على الطاولة', 'Masanın üstünde', 'Auf dem Tisch'),
        line('Sumkada', 'In the bag', 'В сумке', 'في الحقيبة', 'Çantada', 'In der Tasche'),
        line('Deraza yonida', 'By the window', 'У окна', 'بجانب النافذة', 'Pencerenin yanında', 'Am Fenster')),
      question(
        line('Qizil kitob kimniki?', 'Who owns the red book?', 'Чья красная книга?', 'لمن الكتاب الأحمر؟', 'Kırmızı kitap kimin?', 'Wem gehört das rote Buch?'),
        line('Adaning akasiniki', 'Ada’s older brother', 'Старшего брата Ады', 'لأخي آدا الأكبر', 'Ada’nın ağabeyinin', 'Adas älterem Bruder'),
        line('Adaniki', 'Ada', 'Ады', 'لآدا', 'Ada’nın', 'Ada'),
        line('Adaning onasiniki', 'Ada’s mother', 'Мамы Ады', 'لأمّ آدا', 'Ada’nın annesinin', 'Adas Mutter'))
    ]),
  story('riverside', 2, 'sky',
    line('Daryo böyidagi sayr', 'A riverside walk', 'Прогулка у реки', 'نزهة بجانب النهر', 'Nehir kıyısında yürüyüş', 'Ein Spaziergang am Fluss'),
    line('Mira va Ali dam oliş uçun daryo böyiga borişadi.', 'Mira and Ali go to the river for a break.', 'Мира и Али идут к реке отдохнуть.', 'تذهب ميرا مع عليّ إلى النهر للاستراحة.', 'Mira ile Ali biraz dinlenmek için nehir kıyısına gidiyor.', 'Mira und Ali gehen zur Erholung an den Fluss.'),
    [
      sentence('Yakşanba kuni Mira va Ali daryo böyida sayr qilişadi.', 'On Sunday, Mira and Ali take a walk along the river.', 'В воскресенье Мира и Али гуляют вдоль реки.', 'يوم الأحد تتنزّه ميرا مع عليّ على ضفّة النهر.', 'Pazar günü Mira ile Ali nehir kıyısında yürüyor.', 'Am Sonntag gehen Mira und Ali am Fluss spazieren.', 'Yawma al-aḥadi tatanazzahu Mīrā maʿa ʿAlī ʿalā ḍiffati an-nahr.'),
      sentence('Ular daraxt tagidagi skameykaga ötirişadi.', 'They sit on a bench under a tree.', 'Они садятся на скамейку под деревом.', 'يجلسان على مقعد تحت شجرة.', 'Bir ağacın altındaki banka oturuyorlar.', 'Sie setzen sich auf eine Bank unter einem Baum.', 'Yajlisāni ʿalā maqʿadin taḥta shajara.'),
      sentence('Birozdan keyin yomğir boşlanadi.', 'A little later, it starts to rain.', 'Через некоторое время начинается дождь.', 'بعد قليل يبدأ المطر.', 'Biraz sonra yağmur başlıyor.', 'Kurz darauf fängt es an zu regnen.', 'Baʿda qalīlin yabdaʾu al-maṭar.'),
      sentence('Ali soyabonni oçadi va ular uyga qaytişadi.', 'Ali opens the umbrella, and they go home.', 'Али раскрывает зонт, и они возвращаются домой.', 'يفتح عليّ المظلّة ويعودان إلى البيت.', 'Ali şemsiyeyi açıyor ve eve dönüyorlar.', 'Ali spannt den Regenschirm auf, und sie gehen nach Hause.', 'Yaftaḥu ʿAlī al-miẓallata wa-yaʿūdāni ilā al-bayt.')
    ],
    [
      question(
        line('Ular qaysi kuni sayr qilişadi?', 'Which day do they go for a walk?', 'В какой день они идут гулять?', 'في أيّ يوم يتنزّهان؟', 'Hangi gün yürüyüşe çıkıyorlar?', 'An welchem Tag gehen sie spazieren?'),
        line('Yakşanba', 'Sunday', 'Воскресенье', 'الأحد', 'Pazar', 'Sonntag'),
        line('Duşanba', 'Monday', 'Понедельник', 'الاثنين', 'Pazartesi', 'Montag'),
        line('Çorşanba', 'Wednesday', 'Среда', 'الأربعاء', 'Çarşamba', 'Mittwoch')),
      question(
        line('Ular qayerga ötirişadi?', 'Where do they sit?', 'Куда они садятся?', 'أين يجلسان؟', 'Nereye oturuyorlar?', 'Wohin setzen sie sich?'),
        line('Daraxt tagidagi skameykaga', 'On a bench under a tree', 'На скамейку под деревом', 'على مقعد تحت شجرة', 'Ağacın altındaki banka', 'Auf eine Bank unter einem Baum'),
        line('Uy yonidagi zinaga', 'On the steps by the house', 'На ступеньки у дома', 'على الدرج بجانب البيت', 'Evin yanındaki merdivene', 'Auf die Stufen am Haus'),
        line('Köprik yonidagi katta toşga', 'On a big stone by the bridge', 'На большой камень у моста', 'على حجر كبير قرب الجسر', 'Köprünün yanındaki büyük taşa', 'Auf einen großen Stein an der Brücke')),
      question(
        line('Ali nimani oçadi?', 'What does Ali open?', 'Что открывает Али?', 'ماذا يفتح عليّ؟', 'Ali neyi açıyor?', 'Was öffnet Ali?'),
        line('Soyabonni', 'An umbrella', 'Зонт', 'مظلّة', 'Şemsiyeyi', 'Einen Regenschirm'),
        line('Kitobni', 'A book', 'Книгу', 'كتابًا', 'Kitabı', 'Ein Buch'),
        line('Eşikni', 'A door', 'Дверь', 'بابًا', 'Kapıyı', 'Eine Tür'))
    ]),
  story('last-loaf', 3, 'peach',
    line('Oxirgi non', 'The last loaf', 'Последняя буханка', 'الرغيف الأخير', 'Son ekmek', 'Das letzte Brot'),
    line('Nodira nonuşta uçun non olgani boradi.', 'Nodira goes to buy bread for breakfast.', 'Нодира идёт за хлебом к завтраку.', 'تذهب نوديرا لشراء الخبز للفطور.', 'Nodira kahvaltı için ekmek almaya gidiyor.', 'Nodira geht Brot fürs Frühstück kaufen.'),
    [
      sentence('Nodira ertalab nonvoyxonaga bordi.', 'Nodira went to the bakery in the morning.', 'Утром Нодира пошла в пекарню.', 'ذهبت نوديرا إلى المخبز صباحًا.', 'Nodira sabah fırına gitti.', 'Nodira ging am Morgen zur Bäckerei.', 'Dhahabat Nūdīrā ilā al-makhbazi ṣabāḥan.'),
      sentence('Nonvoyning bitta butun donli noni va uçta bageti qolgan edi.', 'The baker had one loaf of whole-grain bread and three baguettes left.', 'У пекаря остались одна буханка цельнозернового хлеба и три багета.', 'بقي لدى الخبّاز رغيف واحد من خبز الحبوب الكاملة وثلاثة أرغفة باغيت.', 'Fırıncıda bir tam tahıllı ekmek ve üç baget kalmıştı.', 'Der Bäcker hatte noch ein Vollkornbrot und drei Baguettes.', 'Baqiya ladā al-khabbāzi raghīfun wāḥidun min khubzi al-ḥubūbi al-kāmilati wa-thalāthatu arghifati bāghīt.'),
      sentence('Nodira butun donli nonni tanladi va uni tilimlab berişni söradi.', 'Nodira chose the whole-grain bread and asked the baker to slice it.', 'Нодира выбрала цельнозерновой хлеб и попросила пекаря нарезать его.', 'اختارت نوديرا خبز الحبوب الكاملة وطلبت من الخبّاز أن يقطّعه إلى شرائح.', 'Nodira tam tahıllı ekmeği seçti ve fırıncıdan onu dilimlemesini istedi.', 'Nodira wählte das Vollkornbrot und bat den Bäcker, es in Scheiben zu schneiden.', 'Ikhtārat Nūdīrā khubza al-ḥubūbi al-kāmilati wa-ṭalabat mina al-khabbāzi an yuqaṭṭiʿahu ilā sharāʾiḥ.'),
      sentence('U nonni uyga olib borib, ukasi bilan nonuşta qildi.', 'She took the bread home and had breakfast with her younger brother.', 'Она принесла хлеб домой и позавтракала с младшим братом.', 'أخذت الخبز إلى البيت وتناولت الفطور مع أخيها الأصغر.', 'Ekmeği eve götürdü ve erkek kardeşiyle kahvaltı yaptı.', 'Sie nahm das Brot mit nach Hause und frühstückte mit ihrem jüngeren Bruder.', 'Akhadhat al-khubza ilā al-bayti wa-tanāwalat al-faṭūra maʿa akhīhā al-aṣghar.')
    ],
    [
      question(
        line('Nodira nonvoyxonaga qaçon bordi?', 'When did Nodira go to the bakery?', 'Когда Нодира пошла в пекарню?', 'متى ذهبت نوديرا إلى المخبز؟', 'Nodira fırına ne zaman gitti?', 'Wann ging Nodira zur Bäckerei?'),
        line('Ertalab', 'In the morning', 'Утром', 'صباحًا', 'Sabah', 'Am Morgen'),
        line('Tuşda', 'At noon', 'В полдень', 'ظهرًا', 'Öğle vakti', 'Mittags'),
        line('Keçqurun', 'In the evening', 'Вечером', 'مساءً', 'Akşam', 'Am Abend')),
      question(
        line('Nodira qaysi nonni tanladi?', 'Which bread did Nodira choose?', 'Какой хлеб выбрала Нодира?', 'أيّ خبز اختارت نوديرا؟', 'Nodira hangi ekmeği seçti?', 'Welches Brot wählte Nodira?'),
        line('Butun donli nonni', 'Whole-grain bread', 'Цельнозерновой хлеб', 'خبز الحبوب الكاملة', 'Tam tahıllı ekmeği', 'Das Vollkornbrot'),
        line('Bagetni', 'A baguette', 'Багет', 'رغيف باغيت', 'Bageti', 'Ein Baguette'),
        line('Buloçkani', 'A bread roll', 'Булочку', 'خبزة صغيرة', 'Küçük ekmeği', 'Ein Brötchen')),
      question(
        line('U nonvoydan nima qilişni söradi?', 'What did she ask the baker to do?', 'О чём она попросила пекаря?', 'ماذا طلبت من الخبّاز أن يفعل؟', 'Fırıncıdan ne yapmasını istedi?', 'Worum bat sie den Bäcker?'),
        line('Nonni tilimlaşni', 'Slice the bread', 'Нарезать хлеб', 'أن يقطّع الخبز إلى شرائح', 'Ekmeği dilimlemesini', 'Das Brot in Scheiben zu schneiden'),
        line('Nonni isitişni', 'Warm the bread', 'Подогреть хлеб', 'أن يسخّن الخبز', 'Ekmeği ısıtmasını', 'Das Brot aufzuwärmen'),
        line('Nonni tortib berişni', 'Weigh the bread', 'Взвесить хлеб', 'أن يزن الخبز', 'Ekmeği tartmasını', 'Das Brot zu wiegen'))
    ]),
  story('library-card', 4, 'sky',
    line('Yangi kutubxona guvohnomasi', 'A new library card', 'Новый читательский билет', 'بطاقة مكتبة جديدة', 'Yeni bir kütüphane kartı', 'Ein neuer Bibliotheksausweis'),
    line('Timur kitob oliş uçun kutubxonaga boradi.', 'Timur visits the library to borrow a book.', 'Тимур идёт в библиотеку за книгой.', 'يذهب تيمور إلى المكتبة ليستعير كتابًا.', 'Timur kitap ödünç almak için kütüphaneye gidiyor.', 'Timur geht in die Bibliothek, um ein Buch auszuleihen.'),
    [
      sentence('Timur yangi kutubxonadan birinçi marta kitob olmoqçi böldi.', 'Timur wanted to borrow a book from the new library for the first time.', 'Тимур хотел впервые взять книгу в новой библиотеке.', 'أراد تيمور أن يستعير كتابًا من المكتبة الجديدة لأوّل مرّة.', 'Timur yeni kütüphaneden ilk kez kitap ödünç almak istedi.', 'Timur wollte zum ersten Mal ein Buch aus der neuen Bibliothek ausleihen.', 'Arāda Tīmūr an yastaʿīra kitāban mina al-maktabati al-jadīdati li-awwali marra.'),
      sentence('Kutubxonaçi undan şaxsini tasdiqlovçi hujjatini söradi va unga kutubxona guvohnomasini berdi.', 'The librarian asked for his ID and gave him a library card.', 'Библиотекарь попросила его показать удостоверение личности и выдала ему читательский билет.', 'طلبت منه أمينة المكتبة هويّته وأعطته بطاقة المكتبة.', 'Kütüphane görevlisi kimliğini istedi ve ona bir kütüphane kartı verdi.', 'Die Bibliothekarin bat ihn um seinen Personalausweis und gab ihm einen Bibliotheksausweis.', 'Ṭalabat minhu amīnatu al-maktabati huwiyyatahu wa-aʿṭathu biṭāqata al-maktaba.'),
      sentence('Timur bittagina kitob olmoqçi edi, lekin ikkinçi qavatdan ikkita qiziqarli kitob topdi.', 'Timur meant to borrow just one book, but he found two interesting books on the second floor.', 'Тимур собирался взять только одну книгу, но на втором этаже нашёл две интересные книги.', 'كان تيمور ينوي استعارة كتاب واحد فقط، لكنّه وجد كتابين ممتعين في الطابق الثاني.', 'Timur yalnızca bir kitap almayı düşünüyordu ama ikinci katta iki ilginç kitap buldu.', 'Timur wollte nur ein Buch ausleihen, fand aber im zweiten Stock zwei interessante Bücher.', 'Kāna Tīmūr yanwī istiʿārata kitābin wāḥidin faqaṭ, lākinnahu wajada kitābayni mumtiʿayni fī aṭ-ṭābiqi ath-thānī.'),
      sentence('U ikkala kitobni ham oldi va ularni kelasi payşanba kuni qaytarişi kerakligini yozib qöydi.', 'He borrowed both books and wrote down that they were due next Thursday.', 'Он взял обе книги и записал, что их нужно вернуть в следующий четверг.', 'استعار الكتابين ودوّن أنّ عليه إعادتهما يوم الخميس المقبل.', 'İki kitabı da ödünç aldı ve onları gelecek perşembe iade etmesi gerektiğini not etti.', 'Er lieh beide Bücher aus und schrieb auf, dass er sie nächsten Donnerstag zurückgeben musste.', 'Istaʿāra al-kitābayni wa-dawwana anna ʿalayhi iʿādatahumā yawma al-khamīsi al-muqbil.')
    ],
    [
      question(
        line('Kutubxonaçi Timurdan nimani söradi?', 'What did the librarian ask Timur for?', 'Что библиотекарь попросила у Тимура?', 'ماذا طلبت أمينة المكتبة من تيمور؟', 'Kütüphane görevlisi Timur’dan ne istedi?', 'Worum bat die Bibliothekarin Timur?'),
        line('Şaxsiy hujjatini', 'His ID', 'Удостоверение личности', 'هويّته', 'Kimliğini', 'Um seinen Personalausweis'),
        line('Mobil telefon raqamini', 'His cell phone number', 'Номер мобильного телефона', 'رقم هاتفه المحمول', 'Cep telefonu numarasını', 'Um seine Handynummer'),
        line('Uy manzilini', 'His home address', 'Домашний адрес', 'عنوان منزله', 'Ev adresini', 'Um seine Wohnadresse')),
      question(
        line('Timurning kutubxonaga borişi u reja qilganidan qanday farq qildi?', 'How did Timur’s visit turn out differently from his initial plan?', 'Чем поход Тимура в библиотеку отличался от его первоначального плана?', 'كيف اختلفت زيارة تيمور للمكتبة عمّا خطّط له في البداية؟', 'Timur’un kütüphane ziyareti ilk planından nasıl farklı sonuçlandı?', 'Wie verlief Timurs Besuch anders, als er ursprünglich vorhatte?'),
        line('U bitta kitob olmoqçi edi, ammo ikkinçi qavatdan ikkitasini oldi.', 'He meant to take one book, but left with two from the second floor.', 'Он шёл за одной книгой, но со второго этажа ушёл сразу с двумя.', 'نوى استعارة كتاب واحد، لكنّه خرج بكتابين من الطابق الثاني.', 'Tek kitap almayı düşünürken ikinci kattan iki kitapla ayrıldı.', 'Er wollte nur ein Buch holen, nahm aber aus dem zweiten Stock zwei mit.'),
        line('U ikkinçi qavatda öqimoqçi edi, lekin guvohnoma ololmadi.', 'He planned to study upstairs, but could not get a library card.', 'Он собирался заниматься наверху, но не смог получить билет.', 'خطّط للدراسة في الطابق الثاني، لكنّه لم يحصل على بطاقة المكتبة.', 'İkinci katta ders çalışmayı planladı ama kütüphane kartı alamadı.', 'Er wollte im zweiten Stock lernen, bekam aber keinen Ausweis.'),
        line('U payşanba kuni kitob qaytarmoqçi edi, ammo ikkinçi qavat yopiq edi.', 'He came to return two books on Thursday, when upstairs was shut.', 'Он пришёл в четверг сдать две книги, когда верхний этаж был закрыт.', 'جاء يوم الخميس لإعادة كتابين، فوجد الطابق الثاني مغلقًا.', 'Perşembe günü iki kitap iade etmeye geldiğinde üst kat kapalıydı.', 'Er kam am Donnerstag zur Rückgabe, doch der zweite Stock war zu.'),
        'inference'),
      question(
        line('Kitoblarni qaçon qaytariş kerak?', 'When are the books due?', 'Когда нужно вернуть книги?', 'متى يجب إعادة الكتب؟', 'Kitaplar ne zaman iade edilmeli?', 'Wann muss er die Bücher zurückgeben?'),
        line('Kelasi payşanba kuni', 'Next Thursday', 'В следующий четверг', 'يوم الخميس المقبل', 'Gelecek perşembe', 'Nächsten Donnerstag'),
        line('Kelasi duşanba kuni', 'Next Monday', 'В следующий понедельник', 'يوم الاثنين المقبل', 'Gelecek pazartesi', 'Nächsten Montag'),
        line('Kelasi şanba kuni', 'Next Saturday', 'В следующую субботу', 'يوم السبت المقبل', 'Gelecek cumartesi', 'Nächsten Samstag'))
    ]),
  story('missed-coach', 5, 'sand',
    line('Keyingi avtobusga ulgurolmaslik', 'The missed connection', 'Пропущенная пересадка', 'الحافلة التي فاتته', 'Kaçan aktarma otobüsü', 'Den Anschluss verpasst'),
    line('Kamol safarini davom ettiriş uçun boşqa qatnov topişi kerak.', 'Kamol needs to find another bus to continue his trip.', 'Камолу нужно найти другой автобус, чтобы продолжить поездку.', 'على كمال أن يجد حافلة أخرى ليواصل رحلته.', 'Kamol yolculuğuna devam etmek için başka bir otobüs bulmalı.', 'Kamol muss einen anderen Bus finden, um weiterzufahren.'),
    [
      sentence('Kamolning birinçi avtobusi yigirma daqiqa keçikdi va u keyingi avtobusga ulgurolmadi.', 'Kamol’s first bus was twenty minutes late, and he missed his connection.', 'Первый автобус Камола опоздал на двадцать минут, и Камол не успел на следующий.', 'تأخّرت حافلة كمال الأولى عشرين دقيقة، ففاتته الحافلة التالية.', 'Kamol’un ilk otobüsü yirmi dakika gecikti ve Kamol aktarma otobüsünü kaçırdı.', 'Kamols erster Bus hatte zwanzig Minuten Verspätung, und er verpasste den Anschluss.', 'Taʾakhkharat ḥāfilatu Kamālin al-ūlā ʿishrīna daqīqa, fa-fātathu al-ḥāfilatu at-tāliya.'),
      sentence('Kassadagi xodim keyingi oddiy avtobus ikki soatdan keyin jönaşini aytdi.', 'The clerk said the next regular bus would leave in two hours.', 'Кассир сказал, что следующий обычный автобус отправится через два часа.', 'قال موظّف شباك التذاكر إنّ الحافلة العاديّة التالية ستنطلق بعد ساعتين.', 'Gişedeki görevli bir sonraki normal otobüsün iki saat sonra kalkacağını söyledi.', 'Der Mitarbeiter am Schalter sagte, dass der nächste reguläre Bus in zwei Stunden abfahren würde.', 'Qāla muwaẓẓafu shubbāki at-tadhākiri inna al-ḥāfilata al-ʿādiyyata at-tāliyata satanṭaliqu baʿda sāʿatayn.'),
      sentence('Biroq yarim soatdan keyin jönaydigan tezkor avtobusda böş örin bor edi.', 'There was a free seat on an express bus leaving in half an hour.', 'Но в экспресс-автобусе, который отправлялся через полчаса, было свободное место.', 'لكن كان هناك مقعد شاغر في حافلة سريعة ستنطلق بعد نصف ساعة.', 'Ama yarım saat sonra kalkacak ekspres otobüste boş bir koltuk vardı.', 'In einem Expressbus, der in einer halben Stunde abfuhr, war aber noch ein Platz frei.', 'Lākin kāna hunāka maqʿadun shāghirun fī ḥāfilatin sarīʿatin satanṭaliqu baʿda niṣfi sāʿa.'),
      sentence('Kamol qöşimça haq töladi va çiptasini tezkor qatnovga almaştirdi.', 'Kamol paid an extra fee and switched to the express bus.', 'Камол доплатил и поменял билет на экспресс.', 'دفع كمال رسومًا إضافيّة وغيّر حجز تذكرته إلى الرحلة السريعة.', 'Kamol ek ücret ödedi ve biletini ekspres sefere aktardı.', 'Kamol zahlte eine Zusatzgebühr und buchte sein Ticket auf den Expressbus um.', 'Dafaʿa Kamālun rusūman iḍāfiyyatan wa-ghayyara ḥajza tadhkiratihi ilā ar-riḥlati as-sarīʿa.')
    ],
    [
      question(
        line('Kamol nega keyingi avtobusga ulgurolmadi?', 'Why did Kamol miss his connection?', 'Почему Камол не успел на следующий автобус?', 'لماذا فاتت كمالًا الحافلة التالية؟', 'Kamol aktarma otobüsünü neden kaçırdı?', 'Warum verpasste Kamol den Anschluss?'),
        line('Birinçi avtobus keçikdi.', 'His first bus was late.', 'Первый автобус опоздал.', 'تأخّرت حافلته الأولى.', 'İlk otobüsü gecikti.', 'Sein erster Bus hatte Verspätung.'),
        line('U çiptasini yöqotdi.', 'He lost his ticket.', 'Он потерял билет.', 'أضاع تذكرته.', 'Biletini kaybetti.', 'Er verlor sein Ticket.'),
        line('U boşqa avtovokzalga bordi.', 'He went to a different station.', 'Он приехал на другой автовокзал.', 'ذهب إلى محطّة أخرى.', 'Başka bir otogara gitti.', 'Er fuhr zu einem anderen Busbahnhof.')),
      question(
        line('Keyingi oddiy avtobus qaçon jönardi?', 'When was the next regular bus leaving?', 'Когда отправлялся следующий обычный автобус?', 'متى كانت الحافلة العاديّة التالية ستنطلق؟', 'Bir sonraki normal otobüs ne zaman kalkacaktı?', 'Wann sollte der nächste reguläre Bus abfahren?'),
        line('Ikki soatdan keyin', 'In two hours', 'Через два часа', 'بعد ساعتين', 'İki saat sonra', 'In zwei Stunden'),
        line('Yarim soatdan keyin', 'In half an hour', 'Через полчаса', 'بعد نصف ساعة', 'Yarım saat sonra', 'In einer halben Stunde'),
        line('Yigirma daqiqadan keyin', 'In twenty minutes', 'Через двадцать минут', 'بعد عشرين دقيقة', 'Yirmi dakika sonra', 'In zwanzig Minuten')),
      question(
        line('Kamol çiptasini almaştiriş uçun nima qildi?', 'What did Kamol do to change his ticket?', 'Что сделал Камол, чтобы поменять билет?', 'ماذا فعل كمال لتبديل تذكرته؟', 'Kamol biletini değiştirmek için ne yaptı?', 'Was tat Kamol, um sein Ticket umzubuchen?'),
        line('Qöşimça haq töladi.', 'He paid an extra fee.', 'Он доплатил.', 'دفع رسومًا إضافيّة.', 'Ek ücret ödedi.', 'Er zahlte eine Zusatzgebühr.'),
        line('U yangi çipta sotib oldi.', 'He bought a new ticket.', 'Он купил новый билет.', 'اشترى تذكرة جديدة.', 'Yeni bir bilet aldı.', 'Er kaufte ein neues Ticket.'),
        line('Haydovçidan ruxsat söradi.', 'He asked the driver for permission.', 'Он попросил разрешения у водителя.', 'طلب الإذن من السائق.', 'Şoförden izin istedi.', 'Er bat den Fahrer um Erlaubnis.'))
    ]),
  story('rain-barrel', 6, 'mint',
    line('Yomğir suvi uçun boçka', 'The rain barrel', 'Бочка для дождевой воды', 'برميل مياه الأمطار', 'Yağmur suyu fıçısı', 'Die Regentonne'),
    line('Qöşnilar quruq kunlarda ham boğni suğoriş yölini topişadi.', 'The neighbors find a way to water their garden on dry days.', 'Соседи находят способ поливать сад в сухие дни.', 'يجد الجيران طريقة لريّ حديقتهم في الأيّام الجافّة.', 'Komşular kurak günlerde de bahçelerini sulamanın bir yolunu buluyor.', 'Die Nachbarn finden einen Weg, ihren Garten auch an trockenen Tagen zu gießen.'),
    [
      sentence('Ötgan yozda mahalla boğidagi tuproq tez qurib qolardi.', 'Last summer, the soil in the community garden dried out quickly.', 'Прошлым летом почва в общественном саду быстро пересыхала.', 'في الصيف الماضي كانت تربة حديقة الحيّ تجفّ بسرعة.', 'Geçen yaz mahalle bahçesindeki toprak çabucak kuruyordu.', 'Letzten Sommer trocknete die Erde im Gemeinschaftsgarten schnell aus.', 'Fī aṣ-ṣayfi al-māḍī kānat turbatu ḥadīqati al-ḥayyi tajiffu bi-surʿa.'),
      sentence('Madina omborxona tomidan oqadigan yomğir suvini yiğişni taklif qildi.', 'Madina suggested collecting rainwater that ran off the shed roof.', 'Мадина предложила собирать дождевую воду, которая стекала с крыши сарая.', 'اقترحت مادينا جمع مياه الأمطار التي تنساب من سطح المخزن.', 'Madina, kulübenin çatısından akan yağmur suyunu toplamayı önerdi.', 'Madina schlug vor, das Regenwasser aufzufangen, das vom Schuppendach ablief.', 'Iqtaraḥat Mādīnā jamʿa miyāhi al-amṭāri allatī tansābu min saṭḥi al-makhzan.'),
      sentence('Qöşnilar suv quvuri tagiga boçka qöyişdi va birinçi yomğirdan keyin u yarmigaça töldi.', 'The neighbors put a barrel under the drainpipe, and it was half full after the first rain.', 'Соседи поставили бочку под водосточную трубу, и после первого дождя она наполнилась наполовину.', 'وضع الجيران برميلًا تحت أنبوب التصريف، فامتلأ نصفه بعد أوّل مطر.', 'Komşular yağmur oluğunun iniş borusunun altına bir fıçı koydu ve ilk yağmurdan sonra fıçı yarıya kadar doldu.', 'Die Nachbarn stellten eine Tonne unter das Fallrohr, und nach dem ersten Regen war sie halb voll.', 'Waḍaʿa al-jīrānu barmīlan taḥta unbūbi at-taṣrīf, fa-mtalaʾa niṣfuhu baʿda awwali maṭar.'),
      sentence('Keyingi hafta yomğir yoğmadi, lekin ular boçkadagi suv bilan köçatlarni suğora olişdi.', 'It didn’t rain the next week, but they could water the seedlings with what was in the barrel.', 'На следующей неделе дождя не было, но соседи смогли полить рассаду водой из бочки.', 'لم تمطر في الأسبوع التالي، لكنّهم استطاعوا ريّ الشتلات بالماء الذي في البرميل.', 'Ertesi hafta yağmur yağmadı ama fıçıdaki suyla fideleri sulayabildiler.', 'In der folgenden Woche regnete es nicht, aber sie konnten die Setzlinge mit dem Wasser aus der Tonne gießen.', 'Lam tumṭir fī al-usbūʿi at-tālī, lākinnahum istaṭāʿū rayya ash-shatalāti bi-l-māʾi alladhī fī al-barmīl.')
    ],
    [
      question(
        line('Ötgan yozda boğda qanday muammo bölgan?', 'What problem did the garden have last summer?', 'Какая проблема была в саду прошлым летом?', 'ما المشكلة التي واجهتها الحديقة في الصيف الماضي؟', 'Geçen yaz bahçede ne sorun vardı?', 'Welches Problem gab es letzten Sommer im Garten?'),
        line('Tuproq tez qurib qolardi.', 'The soil dried out quickly.', 'Почва быстро пересыхала.', 'كانت التربة تجفّ بسرعة.', 'Toprak çabucak kuruyordu.', 'Die Erde trocknete schnell aus.'),
        line('Yerda suv töplanib qolardi.', 'Water collected on the ground.', 'На земле скапливалась вода.', 'كانت المياه تتجمّع على الأرض.', 'Yerde su birikiyordu.', 'Auf dem Boden sammelte sich Wasser.'),
        line('Quşlar uruğlarni yeb ketardi.', 'Birds kept eating the seeds.', 'Птицы склёвывали семена.', 'كانت الطيور تأكل البذور.', 'Kuşlar tohumları yiyordu.', 'Vögel fraßen immer wieder die Samen.')),
      question(
        line('Qöşnilar boçkani qayerga qöyişdi?', 'Where did the neighbors put the barrel?', 'Куда соседи поставили бочку?', 'أين وضع الجيران البرميل؟', 'Komşular fıçıyı nereye koydu?', 'Wohin stellten die Nachbarn die Tonne?'),
        line('Suv quvuri tagiga', 'Under the drainpipe', 'Под водосточную трубу', 'تحت أنبوب التصريف', 'Yağmur oluğunun iniş borusunun altına', 'Unter das Fallrohr'),
        line('Omborxona içiga', 'Inside the shed', 'В сарай', 'داخل المخزن', 'Kulübenin içine', 'In den Schuppen'),
        line('Omborxona tomiga', 'On the shed roof', 'На крышу сарая', 'على سطح المخزن', 'Kulübenin çatısına', 'Auf das Schuppendach')),
      question(
        line('Boçka vaziyatni ötgan yozdagiga nisbatan qanday özgartirdi?', 'How did the barrel change things compared with the previous summer?', 'Как бочка изменила ситуацию по сравнению с прошлым летом?', 'كيف غيّر البرميل الوضع مقارنةً بالصيف الماضي؟', 'Fıçı durumu geçen yaza göre nasıl değiştirdi?', 'Wie veränderte die Tonne die Lage im Vergleich zum Vorjahr?'),
        line('Bir marta yoqqan yomğir quruq haftada ham köçatlarga yetdi.', 'Water saved from one rain kept the seedlings watered in a dry week.', 'Воды после одного дождя хватило рассаде и на сухую неделю.', 'كفى الماء المجموع من مطر واحد لريّ الشتلات خلال أسبوع جافّ.', 'Tek bir yağmurdan biriken su kurak haftada fidelere yetti.', 'Das Wasser eines Regens reichte den Setzlingen in einer trockenen Woche.'),
        line('Omborxona tomi hafta davomida boğga quyoş tuşişini tösib turdi.', 'The shed roof shaded the garden beds from the sun all week long.', 'Крыша сарая всю неделю закрывала грядки сада от яркого солнца.', 'حجب سطح المخزن أشعّة الشمس عن أحواض الحديقة طوال الأسبوع.', 'Kulübenin çatısı hafta boyunca bahçe toprağını güneşten korudu.', 'Das Schuppendach hielt die Sonne die ganze Woche von den Beeten fern.'),
        line('Yomğir yoğmagan haftada qöşnilarning boğga kelişiga hojat qolmadi.', 'Neighbors no longer needed to visit the garden during dry weeks.', 'В сухие недели соседям больше вообще не приходилось ходить в сад.', 'لم يعد الجيران بحاجة إلى زيارة الحديقة إطلاقًا في الأسابيع الجافّة.', 'Yağmursuz haftalarda komşuların bahçeye uğramasına gerek kalmadı.', 'In trockenen Wochen mussten die Nachbarn gar nicht mehr in den Garten.'),
        'inference')
    ]),
  story('leaking-tap', 7, 'sky',
    line('Tomçilayotgan jömrak', 'The dripping faucet', 'Капающий кран', 'الصنبور الذي يقطر', 'Damlatan musluk', 'Der tropfende Wasserhahn'),
    line('Malika ta’mir uçun öziga qulay vaqt topadi.', 'Malika finds a repair time that fits her schedule.', 'Малика договаривается о ремонте на удобное для неё время.', 'تجد ماليكا موعدًا مناسبًا لإصلاح الصنبور.', 'Malika onarım için kendisine uygun bir saat buluyor.', 'Malika findet einen Reparaturtermin, der ihr passt.'),
    [
      sentence('Malika oşxonadagi jömrakni yaxşilab yopdi, ammo undan suv tomçilaşda davom etdi.', 'Malika turned the kitchen faucet off tightly, but it kept dripping.', 'Малика плотно закрыла кухонный кран, но он продолжал капать.', 'أغلقت ماليكا صنبور المطبخ بإحكام، لكنّه ظلّ يقطر.', 'Malika mutfak musluğunu iyice kapattı ama musluk damlatmaya devam etti.', 'Malika drehte den Wasserhahn in der Küche fest zu, aber er tropfte weiter.', 'Aghlaqat Mālīkā ṣunbūra al-maṭbakhi bi-iḥkām, lākinnahu ẓalla yaqṭur.'),
      sentence('U ta’mirlaş xizmatiga qönğiroq qildi. Xodim usta soat ön birda yoki uçda kela olişini aytdi.', 'She called the repair service. The person on the phone said a technician could come at eleven or at three.', 'Она позвонила в службу ремонта. Сотрудник сказал, что мастер может прийти в одиннадцать или в три.', 'اتّصلت بخدمة الصيانة. قال الموظّف إنّ الفنّيّ يستطيع الحضور في الساعة الحادية عشرة أو الثالثة.', 'Onarım servisini aradı. Görevli, teknisyenin saat on birde ya da üçte gelebileceğini söyledi.', 'Sie rief beim Reparaturdienst an. Der Mitarbeiter sagte, ein Techniker könne um elf oder um drei kommen.', 'Ittaṣalat bi-khidmati aṣ-ṣiyāna. Qāla al-muwaẓẓafu inna al-fanniyya yastaṭīʿu al-ḥuḍūra fī as-sāʿati al-ḥādiyata ʿashrata aw ath-thālitha.'),
      sentence('Malikaning tuşdan keyin video uçraşuvi bor edi, şu bois u soat ön birni tanladi.', 'Malika had a video call in the afternoon, so she chose eleven.', 'У Малики после обеда была видеовстреча, поэтому она выбрала одиннадцать.', 'كان لدى ماليكا اجتماع عبر الفيديو بعد الظهر، فاختارت الساعة الحادية عشرة.', 'Malika’nın öğleden sonra görüntülü toplantısı vardı, bu yüzden saat on biri seçti.', 'Malika hatte am Nachmittag eine Videokonferenz, deshalb wählte sie elf Uhr.', 'Kāna ladā Mālīkā ijtimāʿun ʿabra al-fīdiyū baʿda aẓ-ẓuhr, fa-khtārat as-sāʿata al-ḥādiyata ʿashrata.'),
      sentence('Usta mos ehtiyot qismni olib kelişi uçun Malika unga jömrakning suratini yubordi.', 'Malika sent the technician a photo of the faucet so he could bring the right spare part.', 'Малика отправила мастеру фото крана, чтобы он привёз нужную запчасть.', 'أرسلت ماليكا إلى الفنّيّ صورة للصنبور ليُحضر قطعة الغيار المناسبة.', 'Malika, doğru yedek parçayı getirebilmesi için teknisyene musluğun fotoğrafını gönderdi.', 'Malika schickte dem Techniker ein Foto vom Wasserhahn, damit er das passende Ersatzteil mitbringen konnte.', 'Arsalat Mālīkā ilā al-fanniyyi ṣūratan li-ṣ-ṣunbūri li-yuḥḍira qiṭʿata al-ghiyāri al-munāsiba.')
    ],
    [
      question(
        line('Malika qanday muammo haqida xabar berdi?', 'What problem did Malika report?', 'О какой неисправности сообщила Малика?', 'ما العطل الذي أبلغت عنه ماليكا؟', 'Malika hangi arızayı bildirdi?', 'Welchen Defekt meldete Malika?'),
        line('Jömrak yopiq bölsa ham tomçilardi.', 'The faucet dripped even when it was off.', 'Кран капал, даже когда был закрыт.', 'كان الصنبور يقطر رغم إغلاقه.', 'Musluk kapalıyken bile damlatıyordu.', 'Der Wasserhahn tropfte auch, wenn er zugedreht war.'),
        line('Oşxonadagi jömrakdan umuman issiq suv kelmasdi.', 'The kitchen faucet had no hot water at all.', 'Из кухонного крана совсем не шла горячая вода.', 'لم يكن صنبور المطبخ يُخرج ماءً ساخنًا إطلاقًا.', 'Mutfak musluğundan hiç sıcak su gelmiyordu.', 'Aus dem Küchenhahn kam überhaupt kein warmes Wasser.'),
        line('Jömrak umuman oçilmasdi.', 'The faucet wouldn’t turn on at all.', 'Кран совсем не открывался.', 'لم يكن الصنبور يفتح إطلاقًا.', 'Musluk hiç açılmıyordu.', 'Der Wasserhahn ließ sich gar nicht aufdrehen.')),
      question(
        line('Nega u soat ön birni tanladi?', 'Why did she choose eleven?', 'Почему она выбрала одиннадцать?', 'لماذا اختارت الساعة الحادية عشرة؟', 'Neden saat on biri seçti?', 'Warum wählte sie elf Uhr?'),
        line('Tuşdan keyin uçraşuvi bor edi.', 'She had a meeting in the afternoon.', 'После обеда у неё была встреча.', 'كان لديها اجتماع بعد الظهر.', 'Öğleden sonra toplantısı vardı.', 'Sie hatte am Nachmittag eine Besprechung.'),
        line('Ertalab uyda bölmasdi.', 'She wouldn’t be home in the morning.', 'Утром её не было бы дома.', 'لن تكون في البيت صباحًا.', 'Sabah evde olmayacaktı.', 'Sie wäre morgens nicht zu Hause.'),
        line('Ustaning tuşdan keyingi taşrifi qimmatroq edi.', 'The technician’s afternoon visit cost more.', 'Визит мастера после обеда стоил дороже.', 'كانت زيارة الفنّيّ بعد الظهر أعلى تكلفة.', 'Teknisyenin öğleden sonraki ziyareti daha pahalıydı.', 'Der Besuch des Technikers am Nachmittag kostete mehr.')),
      question(
        line('Nega Malika usta kelişidan oldin unga jömrakning suratini yubordi?', 'Why did Malika send the photo before the technician arrived?', 'Зачем Малика заранее отправила мастеру фотографию крана?', 'لماذا أرسلت ماليكا صورة الصنبور قبل حضور الفنّيّ؟', 'Malika teknisyen gelmeden önce neden musluğun fotoğrafını gönderdi?', 'Warum schickte Malika das Foto schon vor dem Besuch des Technikers?'),
        line('Ta’mir ertalabki bitta taşrifda qism izlamasdan tugaşi uçun.', 'So he could arrive with the needed part and finish that morning.', 'Чтобы он сразу приехал с нужной деталью и успел закончить утром.', 'كي يحضر ومعه القطعة المطلوبة وينهي الإصلاح في الزيارة الصباحيّة.', 'Gerekli parçayla gelip onarımı sabahki tek ziyarette bitirebilsin diye.', 'Damit er das passende Teil mitbrachte und vormittags fertig werden konnte.'),
        line('Ta’mirlaş xizmati suratsiz ertalabga navbat yozmasligi sababli.', 'Because the service refused to book morning slots without a photo.', 'Потому что без фотографии служба не записывала на утреннее время.', 'لأنّ خدمة الصيانة كانت ترفض حجز المواعيد الصباحيّة من دون صورة.', 'Onarım servisi fotoğraf olmadan sabah randevusu vermediği için.', 'Weil der Reparaturdienst ohne Foto keinen Vormittagstermin vergab.'),
        line('Usta tuşdan keyingi video uçraşuvda ta’mirni tuşuntirişi uçun.', 'So the technician could explain the fix during her afternoon call.', 'Чтобы мастер объяснил ход ремонта во время дневной видеовстречи.', 'حتّى يشرح لها الفنّيّ طريقة الإصلاح خلال اجتماع الفيديو بعد الظهر.', 'Teknisyen öğleden sonraki görüntülü toplantıda onarımı anlatsın diye.', 'Damit der Techniker die Reparatur in ihrer Videokonferenz erklären konnte.'),
        'inference')
    ]),
  story('meeting-notes', 8, 'lilac',
    line('Uçraşuvdan keyingi xabar', 'After the meeting', 'После совещания', 'بعد الاجتماع', 'Toplantıdan sonra', 'Nach der Besprechung'),
    line('Zarina jamoaga nimalar kelişilgani va qaysi masala oçiq qolganini yozadi.', 'Zarina tells the team what was agreed and what’s still open.', 'Зарина сообщает команде, о чём договорились и какой вопрос остался открытым.', 'تُطلع زارينا الفريق على ما اتُّفق عليه وما بقي عالقًا.', 'Zarina ekibe hangi konularda anlaşıldığını ve neyin hâlâ belirsiz olduğunu yazıyor.', 'Zarina schreibt dem Team, was vereinbart wurde und was noch offen ist.'),
    [
      sentence('Jamoa şaharga keladigan mehmonlar uçun yöl-yöriq tayyorlaş haqida gaplaşdi.', 'The team discussed putting together a guide for visitors coming to the city.', 'Команда обсудила подготовку путеводителя для гостей города.', 'ناقش الفريق إعداد دليل لزوّار المدينة.', 'Ekip şehre gelen ziyaretçiler için bir rehber hazırlamayı görüştü.', 'Das Team besprach, einen Wegweiser für Gäste der Stadt zu erstellen.', 'Nāqasha al-farīqu iʿdāda dalīlin li-zuwwāri al-madīna.'),
      sentence('Yusuf xaritani yöl-yöriqqa qöşişni taklif qildi, lekin undan foydalaniş uçun ruxsat kerakligini aytdi.', 'Yusuf suggested including a map but said they would need permission to use it.', 'Юсуф предложил добавить карту, но сказал, что для её использования нужно разрешение.', 'اقترح يوسف إرفاق خريطة، لكنّه قال إنّهم بحاجة إلى إذن لاستخدامها.', 'Yusuf bir harita eklemeyi önerdi ama haritayı kullanmak için izin gerektiğini söyledi.', 'Yusuf schlug vor, eine Karte beizufügen, sagte aber, dass sie dafür eine Genehmigung bräuchten.', 'Iqtaraḥa Yūsufu irfāqa kharīṭatin, lākinnahu qāla innahum bi-ḥājatin ilā idhnin li-stikhdāmihā.'),
      sentence('Zarina xarita borasida qaror qabul qilinişini kutmay, juma kunigaça yöl-yöriqning dastlabki matnini tayyorlaşni zimmasiga oldi.', 'Zarina agreed to draft the text by Friday while the map decision was pending.', 'Зарина взялась подготовить черновик текста к пятнице, пока вопрос с картой оставался открытым.', 'تولّت زارينا إعداد مسوّدة النصّ بحلول يوم الجمعة ريثما يُبتّ في أمر الخريطة.', 'Zarina, haritayla ilgili karar henüz verilmemişken metnin taslağını cumaya kadar hazırlamayı üstlendi.', 'Zarina übernahm es, bis Freitag einen Textentwurf zu schreiben, während die Entscheidung über die Karte noch ausstand.', 'Tawallat Zārīnā iʿdāda musawwadati an-naṣṣi bi-ḥulūli yawmi al-jumʿati raythamā yubattu fī amri al-kharīṭa.'),
      sentence('Yiğilişdan keyin u jamoaga juma kungi muddatni eslatdi va xarita masalasi hali oçiq ekanini yozdi.', 'After the meeting, she reminded the team of Friday’s deadline and noted that the map was still an open question.', 'После совещания она напомнила команде о сроке в пятницу и отметила, что вопрос с картой ещё открыт.', 'بعد الاجتماع، ذكّرت الفريق بموعد الجمعة وأشارت إلى أنّ مسألة الخريطة لا تزال عالقة.', 'Toplantıdan sonra ekibe son tarihin cuma olduğunu hatırlattı ve harita konusunun hâlâ açık olduğunu belirtti.', 'Nach der Besprechung erinnerte sie das Team an die Freitagsfrist und schrieb, dass die Frage der Karte noch offen war.', 'Baʿda al-ijtimāʿ, dhakkarat al-farīqa bi-mawʿidi al-jumʿati wa-ashārat ilā anna masʾalata al-kharīṭati lā tazālu ʿāliqa.')
    ],
    [
      question(
        line('Yusuf nimani taklif qildi?', 'What did Yusuf propose?', 'Что предложил Юсуф?', 'ماذا اقترح يوسف؟', 'Yusuf ne önerdi?', 'Was schlug Yusuf vor?'),
        line('Yöl-yöriqqa xarita qöşişni', 'Including a map in the guide', 'Добавить карту в путеводитель', 'إرفاق خريطة بالدليل', 'Rehbere bir harita eklemeyi', 'Dem Wegweiser eine Karte beizufügen'),
        line('Muddatni bir hafta uzaytirişni', 'Extending the deadline by a week', 'Продлить срок на неделю', 'تمديد الموعد النهائيّ أسبوعًا', 'Son tarihi bir hafta uzatmayı', 'Die Frist um eine Woche zu verlängern'),
        line('Mehmonlardan fikr söraşni', 'Asking the visitors for feedback', 'Попросить гостей поделиться мнением', 'طلب آراء الزوّار', 'Ziyaretçilerden görüş almayı', 'Die Gäste um Rückmeldung zu bitten')),
      question(
        line('Juma kunigaça nima tayyor bölişi kerak?', 'What’s due by Friday?', 'Что нужно подготовить к пятнице?', 'ما الذي يجب أن يكون جاهزًا بحلول يوم الجمعة؟', 'Cumaya kadar ne hazır olmalı?', 'Was soll bis Freitag fertig sein?'),
        line('Zarinaning dastlabki matni', 'Zarina’s draft text', 'Черновик текста Зарины', 'مسوّدة نصّ زارينا', 'Zarina’nın metin taslağı', 'Zarinas Textentwurf'),
        line('Xaritadan foydalanişga ruxsat', 'Permission to use the map', 'Разрешение на использование карты', 'إذن استخدام الخريطة', 'Haritayı kullanma izni', 'Die Genehmigung zur Nutzung der Karte'),
        line('Bosmadan çiqqan yöl-yöriq', 'The printed guide', 'Напечатанный путеводитель', 'الدليل المطبوع', 'Basılı rehber', 'Der gedruckte Wegweiser')),
      question(
        line('Nega Zarina xabarida matn qoralamasi bilan xarita masalasini alohida körsatdi?', 'Why did Zarina separate the text draft from the map in her note?', 'Почему Зарина разделила черновик текста и вопрос с картой в сообщении?', 'لماذا فصلت زارينا في رسالتها بين مسوّدة النصّ ومسألة الخريطة؟', 'Zarina mesajında metin taslağıyla harita konusunu neden ayırdı?', 'Warum trennte Zarina in ihrer Nachricht Textentwurf und Kartenfrage?'),
        line('Matnni jumagaça yoziş mumkin edi, xarita esa ruxsatga boğliq edi.', 'The text could move ahead for Friday, while the map awaited permission.', 'Текст можно было писать к пятнице, а карта ещё зависела от разрешения.', 'كان بالإمكان كتابة النصّ للجمعة، بينما بقيت الخريطة بانتظار الإذن.', 'Metin cumaya kadar yazılabilirdi, harita ise henüz izne bağlıydı.', 'Der Text konnte bis Freitag entstehen, die Karte hing von der Erlaubnis ab.'),
        line('Jamoa yöl-yöriqni juma kuni umuman xaritasiz çop etişga kelişgandi.', 'The team had decided to publish the visitor guide on Friday with no map.', 'Команда решила выпустить путеводитель в пятницу совсем без карты.', 'كان الفريق قد قرّر نشر دليل الزوّار يوم الجمعة من دون أيّ خريطة.', 'Ekip ziyaretçi rehberini cuma günü haritasız yayımlamaya karar vermişti.', 'Das Team hatte beschlossen, den Wegweiser am Freitag ohne Karte zu drucken.'),
        line('Yusuf ruxsat söraşdan oldin Zarinaning tayyor matnini kutişi kerak edi.', 'Yusuf needed Zarina’s finished text before asking permission for the map.', 'Юсуфу нужен был готовый текст Зарины, прежде чем просить разрешение.', 'كان يوسف يحتاج إلى نصّ زارينا الكامل قبل أن يطلب إذن استخدام الخريطة.', 'Yusuf’un harita izni istemeden önce Zarina’nın bitmiş metnine ihtiyacı vardı.', 'Yusuf brauchte erst Zarinas fertigen Text, um die Genehmigung einzuholen.'),
        'analysis')
    ]),
  story('pharmacy-queue', 4, 'sky',
    line('Köprik yonidagi dorixona', 'The pharmacy by the bridge', 'Аптека у моста', 'الصيدليّة قرب الجسر', 'Köprü yanındaki eczane', 'Die Apotheke an der Brücke'),
    line('Aziza oçiq dorixonani topadi va navbat qanday işlaşini biladi.', 'Aziza finds an open pharmacy and learns how the line works.', 'Азиза находит открытую аптеку и узнаёт, как работает очередь.', 'تجد عزيزة صيدليّة مفتوحة وتتعرّف على نظام الانتظار.', 'Aziza açık bir eczane bulur ve sıranın nasıl işlediğini öğrenir.', 'Aziza findet eine geöffnete Apotheke und lernt, wie die Warteschlange funktioniert.'),
    [
      sentence('Şanba kuni ertalab Azizaga onasi uçun dori kerak böldi.', 'On Saturday morning Aziza needed medicine for her mother.', 'В субботу утром Азизе понадобилось лекарство для мамы.', 'في صباح السبت احتاجت عزيزة إلى دواء لأمّها.', 'Cumartesi sabahı Aziza’nın annesi için ilaca ihtiyacı vardı.', 'Am Samstagmorgen brauchte Aziza ein Medikament für ihre Mutter.', 'Fī ṣabāḥi as-sabti iḥtājat ʿAzīza ilā dawāʾin li-ummihā.'),
      sentence('Uyi yonidagi dorixona duşanbagaça yopiq edi.', 'The pharmacy near her apartment was closed until Monday.', 'Аптека рядом с её домом была закрыта до понедельника.', 'كانت الصيدليّة القريبة من شقّتها مغلقة حتّى يوم الاثنين.', 'Dairesinin yakınındaki eczane pazartesiye kadar kapalıydı.', 'Die Apotheke in der Nähe ihrer Wohnung war bis Montag geschlossen.', 'Kānat aṣ-ṣaydaliyyatu al-qarībatu min shaqqatihā mughlaqatan ḥattā yawmi al-ithnayn.'),
      sentence('Qöşnisi unga köprik yonidagi dorixona soat töqqizda oçilişini aytdi.', 'A neighbor told her that the pharmacy by the bridge opens at nine.', 'Соседка сказала ей, что аптека у моста открывается в девять.', 'أخبرتها جارتها أنّ الصيدليّة قرب الجسر تفتح في الساعة التاسعة.', 'Komşusu ona, köprü yanındaki eczanenin dokuzda açıldığını söyledi.', 'Eine Nachbarin sagte ihr, dass die Apotheke an der Brücke um neun öffnet.', 'Akhbarathā jāratuhā anna aṣ-ṣaydaliyyata qurba al-jisri taftaḥu fī as-sāʿati at-tāsiʿa.'),
      sentence('U avtobusda şahar markaziga bordi va köprikdan piyoda ötdi.', 'She took the bus to the city center and walked across the bridge.', 'Она доехала на автобусе до центра и перешла мост пешком.', 'ركبت الحافلة إلى وسط المدينة وعبرت الجسر مشيًا.', 'Otobüsle şehir merkezine gitti ve köprüden yürüyerek geçti.', 'Sie fuhr mit dem Bus ins Stadtzentrum und ging über die Brücke.', 'Rakibat al-ḥāfilata ilā wasaṭi al-madīnati wa-ʿabarat al-jisra mashyan.'),
      sentence('Xizmat oynasida undan navbat raqamini olib, navbatini kutiş söraldi.', 'At the counter she was asked to take a number and wait her turn.', 'У окна обслуживания её попросили взять талон очереди и подождать.', 'عند شبّاك الخدمة طلبوا منها أخذ رقم وانتظار دورها.', 'Hizmet gişesinde ondan sıra numarası alıp sırasını beklemesi istendi.', 'Am Schalter sollte sie eine Wartenummer ziehen und warten.', 'ʿInda shubbāki al-khidmati ṭalabū minhā akhdha raqmin wa-intiẓāra dawrihā.'),
      sentence('Yigirma daqiqadan keyin uning raqami çaqirildi.', 'Her number was called after twenty minutes.', 'Через двадцать минут назвали её номер.', 'نودي على رقمها بعد عشرين دقيقة.', 'Yirmi dakika sonra numarası okundu.', 'Nach zwanzig Minuten wurde ihre Nummer aufgerufen.', 'Nūdiya ʿalā raqmihā baʿda ʿishrīna daqīqa.'),
      sentence('U dorini sotib oldi va keyingi safar uçun iş vaqtini yozib qöydi.', 'She bought the medicine and wrote down the hours for next time.', 'Она купила лекарство и записала часы работы на следующий раз.', 'اشترت الدواء ودوّنت ساعات العمل للمرّة القادمة.', 'İlacı aldı ve bir dahaki sefer için çalışma saatlerini not etti.', 'Sie kaufte das Medikament und notierte sich die Öffnungszeiten für das nächste Mal.', 'Ishtarat ad-dawāʾa wa-dawwanat sāʿāti al-ʿamali lil-marrati al-qādima.')
    ],
    [
      question(
        line('Nega Aziza birinçi dorixonadan foydalana olmadi?', 'Why could Aziza not use the first pharmacy?', 'Почему Азиза не смогла воспользоваться первой аптекой?', 'لماذا لم تستطع عزيزة استخدام الصيدليّة الأولى؟', 'Aziza ilk eczaneyi neden kullanamadı?', 'Warum konnte Aziza die erste Apotheke nicht nutzen?'),
        line('U duşanbagaça yopiq edi.', 'It was closed until Monday.', 'Она была закрыта до понедельника.', 'كانت مغلقة حتّى يوم الاثنين.', 'Pazartesiye kadar kapalıydı.', 'Sie war bis Montag geschlossen.'),
        line('Unda dori qolmagan edi.', 'It had no medicine left.', 'В ней не осталось лекарств.', 'لم يبق فيها دواء.', 'İlacı kalmamıştı.', 'Dort gab es keine Medikamente mehr.'),
        line('U uyidan juda uzoq edi.', 'It was too far from her apartment.', 'Она была слишком далеко от её дома.', 'كانت بعيدة جدًّا عن شقّتها.', 'Dairesine çok uzaktı.', 'Sie war zu weit von ihrer Wohnung entfernt.')),
      question(
        line('U boşqa dorixonaga qanday bordi?', 'How did she reach the other pharmacy?', 'Как она добралась до другой аптеки?', 'كيف وصلت إلى الصيدليّة الأخرى؟', 'Diğer eczaneye nasıl ulaştı?', 'Wie kam sie zur anderen Apotheke?'),
        line('Avtobusda, keyin piyoda', 'By bus, then on foot', 'На автобусе, потом пешком', 'بالحافلة ثمّ مشيًا', 'Otobüsle, sonra yürüyerek', 'Mit dem Bus, dann zu Fuß'),
        line('Taksida', 'By taxi', 'На такси', 'بسيّارة أجرة', 'Taksiyle', 'Mit dem Taxi'),
        line('Butun yölni piyoda', 'On foot the whole way', 'Всю дорогу пешком', 'مشيًا طوال الطريق', 'Bütün yolu yürüyerek', 'Den ganzen Weg zu Fuß')),
      question(
        line('Xizmat oynasida u nima qilişi kerak edi?', 'What did she have to do at the counter?', 'Что ей нужно было сделать у окна обслуживания?', 'ماذا كان عليها أن تفعل عند شبّاك الخدمة؟', 'Gişede ne yapması gerekiyordu?', 'Was musste sie am Schalter tun?'),
        line('Navbat raqamini olib kutiş', 'Take a number and wait', 'Взять талон очереди и подождать', 'أن تأخذ رقم الانتظار وتنتظر', 'Sıra numarası alıp beklemek', 'Eine Wartenummer ziehen und warten'),
        line('Oldindan yoziliş', 'Make an appointment', 'Записаться заранее', 'أن تحجز موعدًا', 'Randevu almak', 'Einen Termin vereinbaren'),
        line('Manzilini yozib beriş', 'Write down her address', 'Записать свой адрес', 'أن تكتب عنوانها', 'Adresini yazmak', 'Ihre Adresse aufschreiben')),
      question(
        line('Nega Aziza ketişdan oldin dorixonaning iş vaqtini yozib oldi?', 'Why did Aziza write down the pharmacy’s hours before leaving?', 'Зачем Азиза перед уходом записала часы работы аптеки?', 'لماذا دوّنت عزيزة ساعات عمل الصيدليّة قبل مغادرتها؟', 'Aziza ayrılmadan önce eczanenin çalışma saatlerini neden not etti?', 'Warum notierte sich Aziza vor dem Gehen die Öffnungszeiten der Apotheke?'),
        line('Dam oliş kunlari yana dori kerak bölsa, qaçon oçiqligini biliş uçun.', 'So she would know when it was open if they needed weekend medicine again.', 'Чтобы знать, когда она открыта, если лекарство снова понадобится в выходной.', 'لتعرف متى تكون مفتوحة إذا احتاجت أسرتها إلى دواء في عطلة أخرى.', 'Hafta sonu yine ilaç gerekirse ne zaman açık olduğunu bilmek için.', 'Damit sie wusste, wann geöffnet ist, falls am Wochenende wieder etwas fehlt.'),
        line('Xizmat oynasidagi xodim duşanba kungi vaqtni tasdiqlaşni söragani uçun.', 'Because the counter clerk asked every visitor to confirm Monday’s hours.', 'Потому что сотрудник у окна просил всех подтвердить часы работы в понедельник.', 'لأنّ موظّف الشبّاك طلب من كلّ مراجع تأكيد مواعيد عمل يوم الاثنين.', 'Gişedeki görevli herkesten pazartesi saatlerini teyit etmesini istediği için.', 'Weil der Mitarbeiter am Schalter darum bat, die Montagszeiten zu bestätigen.'),
        line('Foydalanilmagan navbat raqamini yopilişdan oldin topşiriş kerakligi uçun.', 'So she could return her queue slip before the bridge pharmacy closed.', 'Чтобы вернуть талон очереди до закрытия аптеки рядом с мостом.', 'كي تعيد رقم الانتظار إلى الشبّاك قبل أن تغلق صيدليّة الجسر أبوابها.', 'Köprü yanındaki eczane kapanmadan önce sıra fişini geri vermek için.', 'Um die Wartenummer noch vor der Schließung der Apotheke zurückzugeben.'),
        'inference')
    ]),
  story('mistake-notebook', 7, 'peach',
    line('Xatolar daftari', 'The mistake notebook', 'Тетрадь ошибок', 'دفتر الأخطاء', 'Hata defteri', 'Das Fehlerheft'),
    line('Bahrom maşqini aynan özi qiladigan xatolarga qaratadi.', 'Bahrom narrows his practice down to the mistakes he actually makes.', 'Бахром сосредотачивает занятия на тех ошибках, которые действительно делает.', 'يركّز بهرام تدريبه على الأخطاء التي يقع فيها فعلًا.', 'Bahrom çalışmasını gerçekten yaptığı hatalara odaklar.', 'Bahrom richtet sein Üben auf die Fehler, die er wirklich macht.'),
    [
      sentence('Bahrom öqiganining deyarli hammasini tuşunardi, lekin gapiriş kerak bölganda tili kalimaga kelmasdi.', 'Bahrom understood almost everything he read, but he froze whenever he had to speak.', 'Бахром понимал почти всё, что читал, но терялся, как только нужно было говорить.', 'كان بهرام يفهم تقريبًا كلّ ما يقرؤه، لكنّه كان يتجمّد كلّما اضطرّ إلى الكلام.', 'Bahrom okuduğu neredeyse her şeyi anlıyordu ama konuşması gerektiğinde donup kalıyordu.', 'Bahrom verstand fast alles, was er las, aber sobald er sprechen musste, erstarrte er.', 'Kāna Bahrām yafhamu taqrīban kulla mā yaqraʾuhu, lākinnahu kāna yatajammadu kullamā iḍṭurra ilā al-kalām.'),
      sentence('U öz nutqida sezgan har bir xatosini yozib borişga qaror qildi.', 'He decided to write down every mistake he noticed in his own speech.', 'Он решил записывать каждую ошибку, которую замечал в своей речи.', 'قرّر أن يدوّن كلّ خطأ يلاحظه في كلامه.', 'Kendi konuşmasında fark ettiği her hatayı not etmeye karar verdi.', 'Er beschloss, jeden Fehler aufzuschreiben, den er in seiner eigenen Rede bemerkte.', 'Qarrara an yudawwina kulla khaṭaʾin yulāḥiẓuhu fī kalāmihi.'),
      sentence('Ikki haftadan keyin daftar öşa uçta qöşimça qayta-qayta takrorlanayotganini körsatdi.', 'After two weeks the notebook showed that the same three endings kept coming back.', 'Через две недели тетрадь показала, что одни и те же три окончания возвращаются снова и снова.', 'بعد أسبوعين أظهر الدفتر أنّ النهايات الثلاث نفسها تتكرّر مرّة بعد مرّة.', 'İki hafta sonra defter, aynı üç ekin tekrar tekrar döndüğünü gösterdi.', 'Nach zwei Wochen zeigte das Heft, dass immer wieder dieselben drei Endungen auftauchten.', 'Baʿda usbūʿayni aẓhara ad-daftaru anna an-nihāyāti ath-thalātha nafsahā tatakarraru marratan baʿda marra.'),
      sentence('Hammasini takrorlaş örniga, u kuniga ön daqiqa faqat öşa uçtasini maşq qildi.', 'Instead of reviewing everything, he practiced only those three for ten minutes a day.', 'Вместо того чтобы повторять всё подряд, он занимался только этими тремя по десять минут в день.', 'وبدل مراجعة كلّ شيء، تدرّب على تلك الثلاث فقط عشر دقائق يوميًّا.', 'Her şeyi tekrar etmek yerine günde on dakika yalnızca o üçünü çalıştı.', 'Statt alles zu wiederholen, übte er täglich zehn Minuten nur diese drei.', 'Wa-badala murājaʿati kulli shayʾin, tadarraba ʿalā tilka ath-thalāthi faqaṭ ʿashra daqāʾiqa yawmiyyan.'),
      sentence('Öqituvçisi uning kamroq taraddudlanayotganini payqadi, garçi boşqa xatolari hali qolgan bölsa ham.', 'His teacher noticed that he hesitated less, although he still made other mistakes.', 'Преподаватель заметил, что он стал меньше запинаться, хотя другие ошибки оставались.', 'لاحظ معلّمه أنّه صار يتردّد أقلّ، رغم أنّه ما زال يرتكب أخطاء أخرى.', 'Öğretmeni, başka hatalar yapmayı sürdürse de daha az duraksadığını fark etti.', 'Seine Lehrerin bemerkte, dass er weniger zögerte, obwohl er weiterhin andere Fehler machte.', 'Lāḥaẓa muʿallimuhu annahu ṣāra yataraddadu aqall, raghma annahu mā zāla yartakibu akhṭāʾan ukhrā.'),
      sentence('Bahrom maqsad xatosiz gapiriş emasligini tuşundi.', 'Bahrom saw that the goal was not to speak without any errors.', 'Бахром понял, что цель — не говорить совсем без ошибок.', 'أدرك بهرام أنّ الهدف ليس الكلام بلا أخطاء.', 'Bahrom, amacın hatasız konuşmak olmadığını gördü.', 'Bahrom erkannte, dass das Ziel nicht fehlerfreies Sprechen war.', 'Adraka Bahrām anna al-hadafa laysa al-kalāma bi-lā akhṭāʾ.'),
      sentence('U yangi maqsad qöydi: fikrini aniq yetkaziş va daftarni davom ettiriş.', 'He set a new goal: to be understood clearly, and to keep the notebook going.', 'Он поставил новую цель: говорить понятно и продолжать вести тетрадь.', 'وضع هدفًا جديدًا: أن يُفهم بوضوح وأن يواصل تدوين الدفتر.', 'Yeni bir hedef koydu: açıkça anlaşılmak ve defteri tutmayı sürdürmek.', 'Er setzte sich ein neues Ziel: klar verstanden zu werden und das Heft weiterzuführen.', 'Waḍaʿa hadafan jadīdan: an yufhama bi-wuḍūḥin wa-an yuwāṣila tadwīna ad-daftar.')
    ],
    [
      question(
        line('Bahromning qiyinçiligi nimada edi?', 'What was Bahrom’s difficulty?', 'В чём была трудность Бахрома?', 'ما الصعوبة التي واجهها بهرام؟', 'Bahrom’un zorluğu neydi?', 'Worin bestand Bahroms Schwierigkeit?'),
        line('Öqiganini tuşunsa ham, gapiriş', 'Speaking, even though he understood what he read', 'Речь, хотя прочитанное он понимал', 'الكلام، رغم فهمه لما يقرأ', 'Okuduğunu anlasa da konuşmak', 'Das Sprechen, obwohl er das Gelesene verstand'),
        line('Uzun matnlarni öqiş', 'Reading long texts', 'Чтение длинных текстов', 'قراءة النصوص الطويلة', 'Uzun metinleri okumak', 'Lange Texte zu lesen'),
        line('Yangi sözlarni eslab qoliş', 'Remembering new words', 'Запоминание новых слов', 'تذكّر الكلمات الجديدة', 'Yeni kelimeleri hatırlamak', 'Sich neue Wörter zu merken')),
      question(
        line('Daftar unga nimani körsatdi?', 'What did the notebook show him?', 'Что показала ему тетрадь?', 'ماذا أظهر له الدفتر؟', 'Defter ona neyi gösterdi?', 'Was zeigte ihm das Heft?'),
        line('Öşa uçta qöşimça takrorlanaverardi.', 'The same three endings kept coming back.', 'Одни и те же три окончания повторялись.', 'تتكرّر النهايات الثلاث نفسها.', 'Aynı üç ek tekrar tekrar dönüyordu.', 'Immer wieder tauchten dieselben drei Endungen auf.'),
        line('U öylaganidan kamroq xato qilarkan.', 'He made fewer mistakes than he thought.', 'Он ошибался реже, чем думал.', 'أنّه يخطئ أقلّ ممّا ظنّ.', 'Sandığından daha az hata yapıyordu.', 'Er machte weniger Fehler als gedacht.'),
        line('Asosiy muammo talaffuz ekan.', 'His pronunciation was the main problem.', 'Главной проблемой было произношение.', 'أنّ النطق هو المشكلة الأساسيّة.', 'Asıl sorun telaffuzdu.', 'Die Aussprache war das Hauptproblem.')),
      question(
        line('U maşqini qanday özgartirdi?', 'How did he change what he practiced?', 'Как он изменил то, что отрабатывал?', 'كيف غيّر ما يتدرّب عليه؟', 'Neyi çalıştığını nasıl değiştirdi?', 'Wie änderte er, was er übte?'),
        line('Kuniga ön daqiqani öşa uç nuqtaga ajratdi.', 'He spent ten minutes a day on those three points.', 'Он уделял этим трём пунктам по десять минут в день.', 'خصّص عشر دقائق يوميًّا لتلك النقاط الثلاث.', 'Günde on dakikayı o üç noktaya ayırdı.', 'Er verwendete täglich zehn Minuten auf diese drei Punkte.'),
        line('Har keçqurun butun daftarni körib çiqdi.', 'He went through the whole notebook each evening.', 'Он каждый вечер просматривал всю тетрадь.', 'راجع الدفتر كلّه كلّ مساء.', 'Her akşam defterin tamamını gözden geçirdi.', 'Er ging jeden Abend das ganze Heft durch.'),
        line('Özini tayyor his qilguniça gapirişni töxtatdi.', 'He stopped speaking until he felt ready.', 'Он перестал говорить, пока не почувствует готовность.', 'توقّف عن الكلام حتّى يشعر بأنّه مستعدّ.', 'Hazır hissedene kadar konuşmayı bıraktı.', 'Er hörte auf zu sprechen, bis er sich bereit fühlte.')),
      question(
        line('Qaysi xulosa hikoyaga mos keladi?', 'Which conclusion matches the story?', 'Какой вывод соответствует рассказу?', 'أيّ استنتاج يوافق القصّة؟', 'Hangi sonuç hikâyeye uyuyor?', 'Welche Schlussfolgerung passt zur Geschichte?'),
        line('Unga xatosiz gapirişdan köra tuşunarli böliş muhimroq edi.', 'Being understood mattered to him more than speaking without errors.', 'Быть понятым было для него важнее, чем говорить без ошибок.', 'كان أن يُفهم أهمّ عنده من الكلام بلا أخطاء.', 'Anlaşılmak, onun için hatasız konuşmaktan önemliydi.', 'Verstanden zu werden war ihm wichtiger als fehlerfreies Sprechen.'),
        line('U xatolar endi umuman ahamiyatsiz deb qaror qildi.', 'He decided that mistakes no longer mattered at all.', 'Он решил, что ошибки больше совсем не важны.', 'قرّر أنّ الأخطاء لم تعد مهمّة إطلاقًا.', 'Hataların artık hiç önemi olmadığına karar verdi.', 'Er beschloss, dass Fehler überhaupt keine Rolle mehr spielen.'),
        line('Öqituvçisi unga daftarni taşlaşni aytdi.', 'His teacher told him to stop using the notebook.', 'Преподаватель велел ему бросить тетрадь.', 'طلب منه معلّمه التوقّف عن استخدام الدفتر.', 'Öğretmeni ona defteri bırakmasını söyledi.', 'Seine Lehrerin sagte ihm, er solle das Heft weglassen.'),
        'inference')
    ])
];

stories.push(...moreStories, ...extendedStories);

export const storyLines = stories.flatMap(story => story.lines);

export function storyPassed(story, score = 0, course = null) {
  return score >= Math.ceil(story.questions.length * 2 / 3) ||
    Boolean(course?.journey?.evidence?.['reading:' + story.id]);
}
