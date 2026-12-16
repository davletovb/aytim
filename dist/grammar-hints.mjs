import { text } from './catalog.mjs';

// Keep each example in the target language and share it across translations.
function withExample(example, ...explanations) {
  return text(...explanations.map(explanation => explanation + ' ' + example));
}

// The level numbers refer to the approved twenty-level map.
export const levelGrammarNotes = {
  uz: {
    1: withExample(
      'Men talabaman. Qalaysiz? Tayyormisiz?',
      'Ot-kesimga şaxs qöşimçasini qöşing. Hurmat uçun -siz, ha-yöq savolida -mi işlatiladi.',
      'Attach person endings to nominal predicates. Use -siz for polite address and -mi to ask yes–no questions.',
      'К именному сказуемому присоединяется личное окончание. Форма -siz выражает вежливость, а -mi образует общий вопрос.',
      'ألحق علامة الشخص بالخبر الاسمي. استعمل -siz للمخاطبة المهذّبة و-mi في سؤال نعم أو لا.',
      'İsim yüklemine kişi eki getirin. Kibar hitapta -siz, evet-hayır sorusunda -mi kullanın.',
      'Hänge die Personenendung an das Prädikatsnomen. -siz dient der höflichen Anrede, -mi einer Ja-Nein-Frage.'
    ),
    2: withExample(
      'Kitobim stol ustida. Kitobni oçing.',
      'Egalikni -im, joyni -da bildiradi. Körsatmadagi -ing hurmat şaklidir.',
      'Use -im for possession and -da for location. The command ends in polite -ing.',
      'Суффикс -im обозначает принадлежность, -da — место. В указании -ing выражает вежливость.',
      'تدلّ -im على الملكية و-da على المكان. وينتهي فعل الأمر المهذّب بـ-ing.',
      'İyelik için -im, bulunma için -da kullanın. Yönergenin kibar biçimi -ing ile biter.',
      '-im drückt Besitz aus, -da einen Ort. Der höfliche Imperativ endet auf -ing.'
    ),
    3: withExample(
      'Yigirma bir kitob. Ming söm. Soat uç. Havo sovuq.',
      'Sanoq sondan keyin ot birlikda qoladi. Soat va ob-havoni bildirişda ot-kesim işlatiladi.',
      'Keep the noun singular after a cardinal number. Use nominal predicates to tell the time and describe the weather.',
      'После количественного числительного существительное остаётся в единственном числе. Время и погоду можно описывать именным сказуемым.',
      'يبقى الاسم مفردًا بعد العدد الأصلي. استعمل الخبر الاسمي لذكر الساعة ووصف الطقس.',
      'Sayı sıfatından sonra isim tekil kalır. Saati ve havayı isim cümlesiyle bildirin.',
      'Nach Grundzahlen bleibt das Nomen im Singular. Nominalsätze geben Uhrzeit und Wetter an.'
    ),
    4: withExample(
      'Sen uydamisan? Men uyda emasman. Kitoblar.',
      'Yaqinlarga sen deb murojaat qiling. Ot-kesimni emas bilan inkor qiling va köplik uçun -lar qöşing.',
      'Use sen with familiar people. Negate a nominal predicate with emas and form the plural with -lar.',
      'С близкими употребляйте sen. Именное сказуемое отрицается с emas, множественное число образуется с -lar.',
      'خاطب المقرّبين بـsen. استعمل emas لنفي الخبر الاسمي و-lar لتكوين الجمع.',
      'Yakınlara sen diye hitap edin. İsim yüklemini emas ile olumsuz yapın, çoğulu -lar ile kurun.',
      'Verwende sen bei Vertrauten. Emas verneint Nominalprädikate und -lar bildet den Plural.'
    ),
    5: withExample(
      'Odatda uyda nonuşta qilaman, lekin bugun vaqtim yöq.',
      'Odatni odatda yoki har kuni kabi ravişlar bildiradi. Qarama-qarşi holatni lekin bilan boğlang.',
      'Mark habits with adverbs such as odatda or har kuni. Use lekin to introduce a contrasting state.',
      'Привычку обозначают наречия odatda и har kuni. Противоположную ситуацию вводит lekin.',
      'بيّن العادة بظرف مثل odatda أو har kuni. استعمل lekin لربطها بحالٍ مغايرة.',
      'Alışkanlığı odatda ya da har kuni gibi zarflarla belirtin. Karşıt bir durumu lekin ile bağlayın.',
      'Adverbien wie odatda und har kuni kennzeichnen Gewohnheiten. Lekin leitet einen Gegensatz ein.'
    ),
    6: withExample(
      'Bir kilo olma bering. Olmani yuving.',
      'Miqdorni ölçov bilan ayting. Ma’lum töldiruvçiga -ni qöşing va hurmatli buyruqda -ing ni işlating.',
      'Use a measure for quantity. Mark a specific object with -ni and a polite command with -ing.',
      'Количество выражайте мерой. Конкретное дополнение получает -ni, вежливый императив — -ing.',
      'اذكر الكمية بوحدة قياس. ألحق -ni بالمفعول المحدّد و-ing بفعل الأمر المهذّب.',
      'Miktarı ölçüyle belirtin. Belirli nesneye -ni, kibar emre -ing getirin.',
      'Gib die Menge mit einem Maß an. -ni markiert ein bestimmtes Objekt, -ing die höfliche Aufforderung.'
    ),
    7: withExample(
      'Çoy bersangiz, iltimos. Şakarsiz bölsin.',
      'Iltimosni -sangiz bilan yumşating. Tarkibda biror narsa bölmasligini -siz qöşimçasi bildiradi.',
      'Soften a request with -sangiz. Add -siz to an ingredient to ask for something without it.',
      'Смягчайте просьбу формой на -sangiz. Суффикс -siz после названия ингредиента означает его отсутствие.',
      'لطّف الطلب باستعمال -sangiz. وألحق -siz باسم المكوّن لطلب شيء خالٍ منه.',
      'Ricayı -sangiz ile yumuşatın. Bir malzemenin olmamasını -siz ile belirtin.',
      'Formuliere Bitten höflich mit -sangiz. -siz an einer Zutat drückt „ohne“ aus.'
    ),
    8: withExample(
      'Birinçi bekatga boring. Ikkinçi bekatda tuşing. Qaysi bekatdan avtobus ketadi?',
      'Jönaliş, joy va çiqiş uçun -ga, -da va -dan ni tanlang. Tartib sonni -(i)nçi bilan yasang va qaysi bilan sörang.',
      'Choose -ga for a destination, -da for a location, and -dan for an origin. Build ordinals with -(i)nçi and ask which with qaysi.',
      'Суффиксы -ga, -da и -dan обозначают направление, место и исходную точку. Для порядковых числительных служит -(i)nçi, для вопроса «который» — qaysi.',
      'استعمل -ga للوجهة و-da للمكان و-dan للمنطلق. كوّن العدد الترتيبي بـ-(i)nçi واسأل عن الاختيار بـqaysi.',
      'Hedef için -ga, yer için -da ve çıkış noktası için -dan kullanın. Sıra sayısını -(i)nçi ile yapın, qaysi ile sorun.',
      'Das Ziel erhält -ga, der Ort -da und der Ausgangspunkt -dan. -(i)nçi bildet Ordnungszahlen, qaysi fragt „welcher“.'
    ),
    9: withExample(
      'Ertaga sizga qönğiroq qilaman, çunki bugun bandman. Uyga kel. Uyga keling.',
      'Ertaga kabi payt sözlari kelajakdagi rejani bildiradi. Oluvçiga -ga qöşing, sababni çunki bilan ayting.',
      'A time word like ertaga locates a plan in the future. Use -ga for the recipient and çunki for the reason.',
      'Слова вроде ertaga относят план к будущему. Получатель получает -ga, причина вводится с çunki.',
      'تحدّد كلمة زمن مثل ertaga أنّ الخطة مستقبلية. دلّ على المتلقّي بـ-ga وعلى السبب بـçunki.',
      'Ertaga gibi bir zaman sözcüğü planı geleceğe yerleştirir. Alıcı için -ga, gerekçe için çunki kullanın.',
      'Ein Zeitwort wie ertaga verankert den Plan in der Zukunft. -ga markiert den Empfänger, çunki den Grund.'
    ),
    10: withExample(
      'Ikki kundan beri boşim oğriyapti. Uçraşuvga yoziliş kerak. Keç qolmang.',
      'Davomiylikni -dan beri bilan ayting. Tana a’zosi egalik qöşimçasini oladi. Kerak va -mang zarurat hamda taqiqni bildiradi.',
      'Use -dan beri for duration and a possessive ending for the body part. Kerak expresses necessity, and -mang makes a polite prohibition.',
      'Длительность выражается с -dan beri, а часть тела получает суффикс принадлежности. Kerak обозначает необходимость, -mang — вежливый запрет.',
      'استعمل -dan beri للمدّة ولاحقة ملكية لعضو الجسد. تفيد kerak اللزوم و-mang النهي المهذّب.',
      'Süre için -dan beri, vücut bölümü için iyelik eki kullanın. Kerak gerekliliği, -mang kibar yasağı bildirir.',
      '-dan beri drückt Dauer aus, die Possessivendung den betroffenen Körperteil. Kerak zeigt Notwendigkeit, -mang ein höfliches Verbot.'
    ),
    11: withExample(
      'Bu arzonroqmi? Işlamasa, qaytariş uçun nima qilişim kerak?',
      'Qiyosda -roq, şartda -sa va maqsadda -iş uçun ni qöllang.',
      'Use -roq for comparisons, -sa for a condition, and -iş uçun to state a purpose.',
      'Для сравнения используйте -roq, для условия — -sa, для цели — -iş uçun.',
      'استعمل -roq للمقارنة و-sa للشرط و-iş uçun لبيان الغرض.',
      'Karşılaştırmada -roq, koşulda -sa ve amaç bildirmede -iş uçun kullanın.',
      '-roq bildet Vergleiche, -sa Bedingungen und -iş uçun drückt einen Zweck aus.'
    ),
    12: withExample(
      'Reys bekor qilindi. Agar keyingi reys keçiksa, qayerga borişimni ayting.',
      'E’londa majhul nisbatni qöllang. Şartni -sa bilan, bilvosita savolni -işimni kabi şakl bilan tuzing.',
      'Use a passive in announcements. Form the condition with -sa and the embedded question with a form such as -işimni.',
      'В объявлениях используйте страдательную форму. Условие выражайте с -sa, косвенный вопрос — формой вроде -işimni.',
      'استعمل المبني للمجهول في الإعلان. كوّن الشرط بـ-sa والسؤال غير المباشر بصيغة مثل -işimni.',
      'Duyuruda edilgeni kullanın. Koşulu -sa, dolaylı soruyu -işimni gibi bir biçimle kurun.',
      'Verwende im Hinweis das Passiv. -sa drückt die Bedingung aus, eine Form wie -işimni die indirekte Frage.'
    ),
    13: withExample(
      'Kutib turganimda yomğir yoğa boşladi. Har yoz qişloqqa borardik. Dökon yopilib bölgan edi.',
      'Davom etgan fonni -ganimda, eski odatni -ardik va oldin tugagan işni -gan edi bilan ifodalang.',
      'Use -ganimda for the ongoing background, -ardik for a past habit, and -gan edi for an event already completed.',
      'Форма -ganimda задаёт фон, -ardik выражает прошлую привычку, а -gan edi отмечает уже завершившееся событие.',
      'استعمل -ganimda لخلفية الحدث المستمرّة و-ardik لعادة ماضية و-gan edi لحدث تمّ من قبل.',
      'Süren arka planı -ganimda, geçmiş alışkanlığı -ardik, önceden biten işi -gan edi ile anlatın.',
      '-ganimda gibt den laufenden Hintergrund an, -ardik eine frühere Gewohnheit und -gan edi ein bereits abgeschlossenes Ereignis.'
    ),
    14: withExample(
      'Jönatma yetkazilgan. Agar topilmasa, boşqa nusxasini yubora olasizmi?',
      'Natijani majhul -ilgan bilan ayting. Şartni agar ... -sa bilan, iltimosni -a olasizmi bilan bildiring.',
      'Use a passive result in -ilgan. State the problem with agar ... -sa and make the request with -a olasizmi.',
      'Результат передаёт страдательная форма на -ilgan. Условие задаётся с agar ... -sa, просьба — через -a olasizmi.',
      'عبّر عن النتيجة بصيغة المجهول المنتهية بـ-ilgan. اذكر الشرط بـagar ... -sa والطلب بـ-a olasizmi.',
      'Sonucu -ilgan edilgen biçimiyle anlatın. Sorunu agar ... -sa ile koşula bağlayın, ricayı -a olasizmi ile yapın.',
      'Verwende -ilgan für das Ergebnis im Passiv. Agar ... -sa setzt die Bedingung, -a olasizmi formuliert die Bitte.'
    ),
    15: withExample(
      'Xabarga köra, quriliş tugagan. Matnni tuşunsam ham, gapiriş qiyin. Qançalik köp maşq qilsam, şunçalik osonlaşadi.',
      'Manbani -ga köra bilan, tösiqqa qaramay yuz bergan holatni -sa ham bilan va boğliq özgarişni qançalik ... şunçalik bilan ayting.',
      'Attribute a claim with -ga köra, express a concession with -sa ham, and show two linked changes with qançalik ... şunçalik.',
      'Источник обозначайте с -ga köra, уступку — с -sa ham, взаимное изменение — с qançalik ... şunçalik.',
      'انسب القول إلى مصدره بـ-ga köra، وعبّر عن التنازل بـ-sa ham وعن التغيّرين المتلازمين بـqançalik ... şunçalik.',
      'Kaynağı -ga köra, ödünlemeyi -sa ham, birbiriyle bağlantılı değişimi qançalik ... şunçalik ile bildirin.',
      '-ga köra verweist auf die Quelle, -sa ham räumt einen Einwand ein, qançalik ... şunçalik verbindet zwei Veränderungen.'
    ),
    16: withExample(
      'Menimça, ertaroq çiqqanimiz ma’qul. Vaqtim köp bölsa, buni tanlardim. Blankni töldirgaç, yuboring.',
      'Fikrni menimça bilan boşlang. Farazda -sa va -ardi ni, işlar ketma-ketligida -gaç ni qöllang.',
      'Frame an opinion with menimça. Pair -sa with -ardi for a hypothetical result, and use -gaç to show sequence.',
      'Мнение вводится с menimça. Пара -sa и -ardi выражает гипотетический результат, -gaç — последовательность действий.',
      'مهّد لرأيك بـmenimça. اجمع -sa مع -ardi للنتيجة الافتراضية واستعمل -gaç لترتيب الأفعال.',
      'Görüşü menimça ile açın. Varsayımsal sonuç için -sa ve -ardi, işlem sırası için -gaç kullanın.',
      'Menimça leitet eine Meinung ein. -sa und -ardi bilden eine hypothetische Folge, -gaç macht die Reihenfolge deutlich.'
    ),
    17: withExample(
      'Kelişilgan sanagaça ilova qilingan nusxani yuborişingizni sörayman.',
      'Rasmiy xatda -gan bilan otni aniqlang. Oxirgi muddatni -gaça bilan, iltimosni -işingizni sörayman bilan bildiring.',
      'In formal correspondence, modify the noun with -gan, set the deadline with -gaça, and request action with -işingizni sörayman.',
      'В деловом письме форма на -gan определяет существительное, -gaça задаёт срок, а -işingizni sörayman формулирует просьбу.',
      'في المراسلة الرسمية صف الاسم بـ-gan، وحدّد الموعد النهائي بـ-gaça، وصغ الطلب بـ-işingizni sörayman.',
      'Resmî yazıda ismi -gan ile niteleyin. Son tarihi -gaça, isteği -işingizni sörayman ile belirtin.',
      'Im formellen Brief beschreibt -gan das Nomen. -gaça setzt die Frist, -işingizni sörayman formuliert die Bitte.'
    ),
    18: withExample(
      'Aniq misol qöşsak, matnni tuşuniş osonroq bölardi. Avval sinab körsak-çi? Har safar qayta işga tuşirganimizda bir xil xato çiqadi.',
      'Tanqidni -sa va -ardi bilan yumşating, taklifni -sak-çi bilan ayting va takrorlanuvçi şartni har safar ... -ganimizda bilan belgilang.',
      'Soften feedback with -sa and -ardi, propose a step with -sak-çi, and identify a recurring trigger with har safar ... -ganimizda.',
      'Смягчайте замечание сочетанием -sa и -ardi, предлагайте действие с -sak-çi, а повторяющееся условие задавайте через har safar ... -ganimizda.',
      'لطّف الملاحظة بـ-sa و-ardi، واقترح خطوة بـ-sak-çi، وبيّن السبب المتكرّر بـhar safar ... -ganimizda.',
      'Eleştiriyi -sa ve -ardi ile yumuşatın, -sak-çi ile öneri yapın, tekrar eden tetikleyiciyi har safar ... -ganimizda ile belirtin.',
      '-sa und -ardi mildern Rückmeldungen, -sak-çi macht einen Vorschlag, har safar ... -ganimizda beschreibt einen wiederkehrenden Auslöser.'
    ),
    19: withExample(
      'Natijalar barça aholi fikrini aks ettirmasligi mumkin. Körsatkiç uç foizga ösdi. Qöşimça vaqt berilişi şarti bilan roziman.',
      'Ehtimolni mumkin bilan bildiring. Özgariş miqdorini -ga bilan, kelişuvni şarti bilan ifodasi yordamida ayting.',
      'Qualify a claim with mumkin, quantify the amount of change with -ga, and give a condition for agreement with şarti bilan.',
      'Осторожная оценка выражается с mumkin, величина изменения — с -ga, условие согласия — с şarti bilan.',
      'خفّف الجزم بـmumkin، واذكر مقدار التغيّر بـ-ga، وحدّد شرط الموافقة بـşarti bilan.',
      'İddiaya mumkin ile ihtiyat katın. Değişimin miktarını -ga, anlaşma koşulunu şarti bilan ile belirtin.',
      'Mumkin schränkt eine Aussage ein, -ga markiert die Größe einer Veränderung, şarti bilan eine Bedingung für Zustimmung.'
    ),
    20: withExample(
      'Yordam ber. Yordam bera olasizmi? Yordam berişingizni sörayman. Fikringizni tuşunaman, ammo bu xulosaga töliq qöşila olmayman. Ikki hisobot xulosani qöllab-quvvatlaydi, ammo asoslari farq qiladi.',
      'Bir neçta manbadagi dalillarni birlaştiring. Buyruq, yumşoq iltimos va rasmiy murojaat orasida vaziyatga qarab tanlang.',
      'Combine claims from multiple sources. Choose a direct command, a softened request, or formal wording to suit the situation.',
      'Объединяйте данные из нескольких источников. Подбирайте прямое обращение, мягкую просьбу или официальную формулу по ситуации.',
      'اجمع المعطيات من أكثر من مصدر. اختر بين الأمر المباشر والطلب الملطّف والصيغة الرسمية بحسب الموقف.',
      'Birden çok kaynaktaki bilgiyi birleştirin. Duruma göre doğrudan emir, yumuşak rica veya resmî ifade seçin.',
      'Führe Aussagen aus mehreren Quellen zusammen. Wähle je nach Situation eine direkte Anweisung, eine höfliche Bitte oder eine formelle Formulierung.'
    )
  },
  en: {
    1: withExample(
      'I’m a student. Are you ready? Where are you from?',
      'Özingizni taniştirişda be fe’lini işlating. Savolda be egadan oldin keladi. You turli murojaatlarda bir xil.',
      'Use be to introduce yourself. Move it before the subject in yes–no and where questions. You works in polite and familiar address.',
      'При знакомстве употребляйте be. В общем вопросе и вопросе с where ставьте его перед подлежащим. You подходит для вежливого и дружеского обращения.',
      'استعمل be للتعريف بنفسك. قدّمه على الفاعل في سؤال نعم أو لا وفي السؤال بـwhere. تصلح you في الخطاب المهذّب والودّي.',
      'Kendinizi tanıtırken be kullanın. Evet-hayır sorusunda ve where sorusunda be öznenin önüne geçer. You hem kibar hem samimi hitapta kullanılır.',
      'Verwende be bei der Vorstellung. In Ja-Nein-Fragen und Fragen mit where rückt es vor das Subjekt. You passt zur höflichen und vertrauten Anrede.'
    ),
    2: withExample(
      'Open your book. Put it on the desk. There is a pen by the book.',
      'Yangi birlikdagi sanaladigan ot bilan a yoki an, ma’lum ot bilan the ni qöllang. Your egalikni bildiradi. Buyruq gapni fe’lning asosiy şakli bilan boşlang.',
      'Use a or an for a new singular count noun and the for an identifiable one. Your marks possession. Start a command with the plain verb.',
      'С новым исчисляемым существительным в единственном числе берите a или an, с уже известным — the. Your обозначает принадлежность. Команда начинается с начальной формы глагола.',
      'استعمل a أو an لاسم مفرد معدود يُذكر لأول مرّة وthe لشيء محدّد. تدلّ your على الملكية. ابدأ الأمر بالفعل في صيغته الأساسية.',
      'Yeni bir tekil sayılabilir isimle a veya an, belirli bir isimle the kullanın. Your iyelik bildirir. Emre fiilin yalın biçimiyle başlayın.',
      'A oder an führt ein zählbares Nomen im Singular ein, the bezeichnet Bekanntes. Your drückt Besitz aus. Der Imperativ beginnt mit der Grundform.'
    ),
    3: withExample(
      'Twenty-one books. A thousand dollars. It’s three o’clock. It’s cold.',
      'Birdan katta sondan keyin sanaladigan otni köplikda ayting. Soat va ob-havo gaplarida it ega vazifasini bajaradi.',
      'Form compound numbers such as twenty-one and add a plural count noun. Use it as the subject in time and weather expressions.',
      'После составного числительного вроде twenty-one ставьте исчисляемое существительное во множественном числе. В выражениях времени и погоды используйте подлежащее it.',
      'كوّن العدد المركّب مثل twenty-one واستعمل معه اسمًا معدودًا في الجمع. اجعل it فاعلًا في تعبيرات الوقت والطقس.',
      'Twenty-one gibi bileşik sayılardan sonra sayılabilir ismi çoğul yapın. Saat ve hava ifadelerinde özne olarak it kullanın.',
      'Nach zusammengesetzten Zahlen wie twenty-one steht ein zählbares Nomen im Plural. Bei Uhrzeit und Wetter ist it das Subjekt.'
    ),
    4: withExample(
      'Are you home? I don’t live here. I’m not busy. Books and children.',
      'Yaqinlar bilan you va qisqartma şakllar tabiiy. Inkor uçun don’t yoki be + not kerak. Köplikda books va children kabi şakllarni farqlang.',
      'Use you and contractions in familiar speech. Negate a regular present verb with don’t or doesn’t, and be with not. Learn irregular plurals alongside -s.',
      'В дружеской речи употребляйте you и сокращения. Смысловой глагол отрицается с don’t или doesn’t, а be — с not. Учите неправильное множественное число вместе с -s.',
      'استعمل you والصيغ المختصرة في الحديث الودّي. انفِ الفعل العادي بـdon’t أو doesn’t والفعل be بـnot. تعلّم صيغ الجمع الشاذة إلى جانب -s.',
      'Samimi konuşmada you ve kısaltmalar kullanılır. Asıl fiili don’t ya da doesn’t ile, be fiilini not ile olumsuz yapın. Düzensiz çoğulları -s ile birlikte öğrenin.',
      'You und Kurzformen passen zur vertrauten Rede. Vollverben werden mit don’t oder doesn’t verneint, be mit not. Lerne unregelmäßige Plurale neben -s.'
    ),
    5: withExample(
      'I usually walk, but I’m tired today. I’m often hungry after work.',
      'Odatlar uçun oddiy hozirgi zamonni qöllang. Takroriylik ravişi asosiy fe’ldan oldin, be dan keyin keladi. Holat va odatlarni and, but yoki because bilan boğlang.',
      'Use the simple present for routines. Place a frequency adverb before a main verb or after be. Link states and habits with and, but, or because.',
      'Для привычек используйте простое настоящее. Наречие частоты ставится перед смысловым глаголом или после be. Для связи подходят and, but и because.',
      'استعمل المضارع البسيط لوصف العادات. ضع ظرف التكرار قبل الفعل الرئيسي أو بعد be. اربط الجمل بـand أو but أو because.',
      'Alışkanlıkta geniş zaman kullanın. Sıklık zarfı asıl fiilden önce, be fiilinden sonra gelir. Cümleleri and, but veya because ile bağlayın.',
      'Das Simple Present drückt Routinen aus. Häufigkeitsadverbien stehen vor dem Vollverb oder nach be. And, but und because verbinden Aussagen.'
    ),
    6: withExample(
      'Two apples and some flour. Please wash the apples.',
      'Sanaladigan narsani son bilan, modda miqdorini some yoki ölçov bilan ayting. Iltimos please va buyruq fe’li bilan tuziladi.',
      'Count apples and measure flour. Use some with mass nouns and plural count nouns. Please can soften an imperative.',
      'Яблоки считайте, а муку измеряйте. Some подходит к неисчисляемым и к исчисляемым существительным во множественном числе. Please смягчает императив.',
      'عُدّ التفّاح وقِس الدقيق. استعمل some مع الاسم غير المعدود أو الجمع المعدود. تلطف please فعل الأمر.',
      'Elmayı sayın, unu ölçün. Some sayılamayan veya çoğul sayılabilir isimle kullanılır. Please emri yumuşatır.',
      'Äpfel kannst du zählen, Mehl abmessen. Some steht bei Stoffnamen oder zählbaren Nomen im Plural. Please mildert die Aufforderung.'
    ),
    7: withExample(
      'Could I have some tea without sugar? I’d like a slice of bread.',
      'Could I va I’d like bilan muloyim buyurtma bering. Without tarkibni, a slice of miqdorni aniqlaydi.',
      'Use could I or I’d like for a polite order. Without excludes an ingredient. A slice of measures an otherwise uncountable food.',
      'Для вежливого заказа используйте could I или I’d like. Without исключает ингредиент. A slice of задаёт порцию неисчисляемого продукта.',
      'استعمل could I أو I’d like للطلب المهذّب. تستثني without مكوّنًا، وتحدّد a slice of مقدارًا من طعام غير معدود.',
      'Kibar siparişte could I veya I’d like kullanın. Without bir malzemeyi çıkarır. A slice of sayılamayan yiyeceğin porsiyonunu belirtir.',
      'Could I und I’d like helfen bei höflichen Bestellungen. Without schließt eine Zutat aus. A slice of gibt eine Portion an.'
    ),
    8: withExample(
      'Which bus goes to the station? Get off at the third stop. The bus leaves from here.',
      'Jönalişni to, joyni at, çiqiş nuqtasini from bilan ifodalang. Bekat tartibini third kabi son, tanlovni which bildiradi.',
      'Use to for the destination, at for a point, and from for the origin. Use an ordinal for a numbered stop and which to ask among options.',
      'To обозначает направление, at — точку, from — исходное место. Номер остановки передавайте порядковым числительным, выбор — вопросом с which.',
      'استعمل to للوجهة وat للموقع وfrom للمنطلق. استعمل عددًا ترتيبيًا لترقيم المحطّة وwhich للسؤال عن خيار.',
      'Hedef için to, konum için at, çıkış noktası için from kullanın. Durak sırasını sıra sayısıyla belirtin, seçenekler arasından which ile sorun.',
      'To bezeichnet das Ziel, at einen Ort und from den Ausgangspunkt. Ordnungszahlen benennen die Haltestelle, which fragt nach der Auswahl.'
    ),
    9: withExample(
      'I’ll give you a call tomorrow because I’m busy today. Want to come? Would you like to come?',
      'Rejani will bilan, sababni because bilan ayting. Give dan keyin oluvçi kelişi mumkin. Taklifni would you like bilan yumşating.',
      'State a plan with will and a reason with because. A recipient can follow give directly. Use would you like for an invitation.',
      'План выражайте с will, причину — с because. Получатель может стоять сразу после give. Для приглашения употребляйте would you like.',
      'بيّن الخطّة بـwill والسبب بـbecause. يمكن أن يأتي المتلقّي مباشرة بعد give. استعمل would you like للدعوة.',
      'Plan için will, gerekçe için because kullanın. Alıcı give fiilinin hemen ardından gelebilir. Daveti would you like ile yapın.',
      'Will drückt einen Plan aus, because den Grund. Der Empfänger kann direkt auf give folgen. Would you like leitet eine Einladung ein.'
    ),
    10: withExample(
      'My back has hurt for two days. You must check in first. Please don’t be late.',
      'For davomiylikni, since boşlaniş vaqtini bildiradi. Must zaruratni, don’t buyruq inkorini ifodalaydi.',
      'Use for with a duration and since with a starting point. Must states an obligation, and don’t makes a negative instruction.',
      'For вводит длительность, since — начальную точку. Must выражает обязанность, don’t образует отрицательное указание.',
      'استعمل for للمدّة وsince لنقطة بدايتها. تفيد must الإلزام، وتكوّن don’t الأمر المنفي.',
      'Süreyle for, başlangıç noktasıyla since kullanın. Must zorunluluk, don’t olumsuz yönerge bildirir.',
      'For steht bei einer Dauer, since bei einem Anfangspunkt. Must drückt eine Pflicht aus, don’t eine verneinte Anweisung.'
    ),
    11: withExample(
      'Do you have a smaller one? If it doesn’t work, can I return it? I’m calling to ask about a refund.',
      'Qiyosda smaller yoki more expensive kabi şaklni qöllang. Şartni if, maqsadni to bilan tuzing.',
      'Use forms such as smaller or more expensive to compare. An if-clause sets a condition, and to plus the verb can state a purpose.',
      'Сравнивайте формами вроде smaller или more expensive. If вводит условие, а to с глаголом может выражать цель.',
      'استعمل صيغة مثل smaller أو more expensive في المقارنة. قدّم الشرط بـif وبيّن الغرض باستعمال to مع الفعل.',
      'Karşılaştırmada smaller veya more expensive gibi biçimleri kullanın. If koşul, to ile fiil amaç bildirebilir.',
      'Vergleiche mit Formen wie smaller oder more expensive. If leitet die Bedingung ein, to mit dem Verb kann einen Zweck ausdrücken.'
    ),
    12: withExample(
      'My train was canceled. If the next train is delayed, tell me where I can wait.',
      'E’lonlarda be va ötgan zamon sifatdoşidan majhul nisbat yasang. Kelajakda yuz berişi mumkin bölgan şart if bilan aytilsa, şart gapida hozirgi zamonni qöllang. Bilvosita savolda darak gap tartibini saqlang.',
      'Use be plus the past participle for announcements. Use a present form in a real future if-clause, and statement order in an embedded question.',
      'Объявления используют be с причастием прошедшего времени. В реальном условии на будущее ставьте настоящее, в косвенном вопросе сохраняйте порядок утверждения.',
      'كوّن المبني للمجهول بـbe واسم المفعول. استعمل المضارع في الشرط المستقبلي الممكن وترتيب الجملة الخبرية في السؤال غير المباشر.',
      'Duyuruda be ve geçmiş zaman ortacıyla edilgen kurun. Gerçek gelecek koşulunda şimdiki biçimi, dolaylı soruda düz cümle sırasını kullanın.',
      'Be mit Partizip Perfekt bildet das Passiv. Im realen Zukunftssatz mit if steht eine Präsensform, in indirekten Fragen die Aussagewortfolge.'
    ),
    13: withExample(
      'While I was waiting, it started to rain. We used to walk home. The shop had closed by then.',
      'While bilan davom etgan holatni, used to bilan eski odatni va had bilan oldin tugagan voqeani ayting.',
      'Use the past progressive for the background, used to for an old habit, and had plus the participle for an earlier past event.',
      'Прошедшее длительное время задаёт фон, used to — прежнюю привычку, had с причастием — более раннее действие.',
      'استعمل الماضي المستمرّ للخلفية وused to لعادة سابقة وhad مع اسم المفعول لحدث وقع قبل غيره في الماضي.',
      'Arka planda geçmiş süreklilik, eski alışkanlıkta used to, daha önceki olayda had ile ortaç kullanın.',
      'Das Past Progressive gibt den Hintergrund an, used to eine frühere Gewohnheit und had mit Partizip ein davor abgeschlossenes Ereignis.'
    ),
    14: withExample(
      'The package has been delivered. If you can’t find it, could you send a replacement?',
      'Natijani has been va sifatdoş bilan ayting. Could you bilan şartli iltimosni yumşating.',
      'Use the present perfect passive to report a current result. Use if and could you to escalate a problem politely.',
      'Актуальный результат передавайте страдательной формой Present Perfect. Условие с if и просьба с could you помогают вежливо обратиться за решением.',
      'اذكر النتيجة الحالية بالمضارع التامّ المبني للمجهول. استعمل if وcould you للانتقال إلى طلب حلّ بلباقة.',
      'Güncel sonucu Present Perfect edilgeniyle bildirin. Sorun için çözüm isterken if ve could you kullanın.',
      'Das Present Perfect im Passiv meldet ein aktuelles Ergebnis. If und could you helfen bei einer höflichen Bitte um Abhilfe.'
    ),
    15: withExample(
      'According to the report, construction is finished. Although I understand the text, speaking is hard. The more I practice, the easier it gets.',
      'Manbani according to bilan, zid holatni although bilan va birga özgaradigan darajalarni the more ... the easier kabi tuzilma bilan bildiring.',
      'Attribute a claim with according to, concede a point with although, and link two changes with the more ... the easier.',
      'Источник вводится через according to, уступка — через although, связанные изменения — через the more ... the easier.',
      'انسب القول إلى مصدره بـaccording to. قدّم التنازل بـalthough واربط تغيّرين بصيغة the more ... the easier.',
      'Kaynağı according to, ödünlemeyi although, birlikte değişen iki durumu the more ... the easier ile belirtin.',
      'According to nennt die Quelle, although räumt einen Gegensatz ein und the more ... the easier verbindet zwei Entwicklungen.'
    ),
    16: withExample(
      'In my opinion, this works. I would choose it if I had more time. Once you’ve filled out the form, send it.',
      'Fikrni in my opinion bilan bildiring. Would va if li ötgan zamon faraz yasaydi. Once ketma-ketlikni belgilaydi.',
      'Use in my opinion for stance, would with a past if-clause for a hypothesis, and once or before for a sequence.',
      'In my opinion выражает позицию. Would с прошедшим временем после if задаёт гипотезу. Once и before указывают порядок действий.',
      'استعمل in my opinion لإبداء الرأي وwould مع جملة if بصيغة الماضي للافتراض. بيّن ترتيب الأفعال بـonce أو before.',
      'Görüş için in my opinion, varsayım için would ve geçmiş biçimli if cümlesi, sıralama için once ya da before kullanın.',
      'In my opinion markiert die Haltung, would mit einem if-Satz in der Vergangenheit eine Hypothese. Once und before ordnen Schritte.'
    ),
    17: withExample(
      'I am writing to request a reply by Friday. Please return the attached form.',
      'Rasmiy xatni I am writing to bilan boşlaş mumkin. Attached kabi sifatdoş otni aniqlaydi. By oxirgi muddatni bildiradi.',
      'Open a formal message with I am writing to. A participle such as attached can modify a noun. By sets a deadline.',
      'Деловое письмо можно начать с I am writing to. Причастие вроде attached определяет существительное. By обозначает крайний срок.',
      'ابدأ الرسالة الرسمية بـI am writing to. يمكن لاسم المفعول مثل attached أن يصف الاسم. تحدّد by آخر موعد.',
      'Resmî iletiye I am writing to ile başlayın. Attached gibi bir ortaç ismi niteler. By son tarihi gösterir.',
      'I am writing to eröffnet eine formelle Nachricht. Ein Partizip wie attached beschreibt ein Nomen. By setzt eine Frist.'
    ),
    18: withExample(
      'It would be easier if we added an example. What if we test it first? Whenever I restart it, the same error appears.',
      'Fikrni would ... if bilan yumşating. What if taklifni, whenever har safar takrorlanadigan şartni bildiradi.',
      'Soften feedback with would ... if, invite a proposal with what if, and describe a reproducible trigger with whenever.',
      'Смягчайте отзыв через would ... if, предлагайте вариант с what if, повторяющееся условие описывайте с whenever.',
      'لطّف الملاحظة بـwould ... if. اطرح اقتراحًا بـwhat if وبيّن السبب المتكرّر بـwhenever.',
      'Geri bildirimi would ... if ile yumuşatın. What if ile öneri, whenever ile tekrar eden tetikleyici belirtin.',
      'Would ... if mildert Rückmeldungen. What if schlägt eine Möglichkeit vor, whenever benennt einen reproduzierbaren Auslöser.'
    ),
    19: withExample(
      'The results may not represent everyone. The figure rose by 3%. I can agree provided that we have more time.',
      'May not xulosani ehtiyotkor aytişga, provided that şart qöyişga xizmat qiladi. By özgariş miqdorini, to yakuniy darajani bildiradi.',
      'Hedge a claim with may not, state a condition with provided that, and distinguish rose by an amount from rose to a new level.',
      'Ограничивайте уверенность через may not, указывайте условие через provided that. Rose by обозначает величину роста, rose to — достигнутый уровень.',
      'خفّف الجزم بـmay not وحدّد الشرط بـprovided that. تدلّ rose by على مقدار الزيادة وتدلّ rose to على المستوى الجديد.',
      'İddiayı may not ile sınırlandırın, koşulu provided that ile belirtin. Rose by artış miktarını, rose to ulaşılan düzeyi gösterir.',
      'May not schränkt die Aussage ein, provided that setzt eine Bedingung. Rose by nennt die Zunahme, rose to das erreichte Niveau.'
    ),
    20: withExample(
      'Help me out. Could you help? I would appreciate your assistance. I see your point. I’m not sure the evidence supports that conclusion. Both reports support the proposal, although they differ on timing.',
      'Bir iltimosni yaqin, hamkasb yoki rasmiy suhbatga moslang. Manbalarning umumiy fikri va farqlarini tabiiy birikmalar bilan ifodalang.',
      'Rephrase a request for a friend, colleague, or formal audience. Use established expressions to present where sources agree and where they differ.',
      'Переформулируйте просьбу для друга, коллеги или официального адресата. Устойчивые сочетания помогают выразить сходство и расхождение источников.',
      'أعد صياغة الطلب لصديق أو زميل أو مخاطَب رسمي. استعمل تعبيرات مألوفة لبيان مواضع اتّفاق المصادر واختلافها.',
      'Ricayı arkadaşa, meslektaşa veya resmî muhataba göre yeniden kurun. Kaynakların nerede uzlaştığını ve ayrıldığını yerleşik ifadelerle anlatın.',
      'Passe die Bitte an Freundeskreis, Kollegium oder formelle Adressaten an. Geläufige Wendungen zeigen Übereinstimmungen und Unterschiede zwischen Quellen.'
    )
  },
  ru: {
    1: withExample(
      'Я студент. Вы студент? Кто вы?',
      'Hozirgi zamondagi ot-kesim odatda boğlamasiz keladi. Hurmatli suhbatda вы ni qöllang. Кто bilan söroq yasang.',
      'A present-tense nominal sentence can omit the copula. Use вы for polite address, intonation for a yes–no question, and кто to ask who.',
      'В настоящем времени именное сказуемое обычно обходится без связки. Вежливое обращение — вы. Общий вопрос отличает интонация, а вопрос о человеке начинается с кто.',
      'يأتي الخبر الاسمي في الحاضر غالبًا دون فعل رابط. استعمل вы للمخاطبة المهذّبة والتنغيم في سؤال نعم أو لا وкто للسؤال عن الشخص.',
      'Şimdiki zamandaki isim cümlesinde bağ fiili genellikle düşer. Kibar hitapta вы, evet-hayır sorusunda tonlama, kişi sorusunda кто kullanın.',
      'Im Präsens kommt ein Nominalprädikat oft ohne Kopula aus. Verwende вы zur höflichen Anrede. Intonation kennzeichnet Ja-Nein-Fragen, кто fragt nach einer Person.'
    ),
    2: withExample(
      'Моя книга на столе. Откройте книгу.',
      'Qaysi narsa nazarda tutilganini kontekst bildiradi. Моя otga moslaşadi, на столе joyni, книгу töldiruvçini bildiradi.',
      'Context supplies definiteness. Match the possessive to its noun. Use the prepositional case for a location with на and the accusative for книгу.',
      'Определённость понятна из контекста. Притяжательное местоимение согласуется с существительным. Место обозначает на с предложным падежом, а книгу стоит в винительном.',
      'يفيد السياق التعريف. يطابق ضمير الملكية الاسم. يدلّ на مع حالة حرف الجر على المكان، وتأتي книгу في حالة النصب.',
      'Belirliliği bağlam verir. İyelik zamiri isme uyar. Yer için на ile bulunma biçimi, книгу nesnesi için belirtme biçimi kullanılır.',
      'Der Kontext zeigt die Bestimmtheit. Das Possessivpronomen richtet sich nach dem Nomen. На mit Präpositiv gibt den Ort an, книгу steht im Akkusativ.'
    ),
    3: withExample(
      'Двадцать один час. Двадцать два часа. Одиннадцать часов. Тысяча рублей. Сейчас три часа. Холодно.',
      'Sanoq sonning oxiri ot şaklini belgilaydi. 11–14 alohida qoida bilan keladi. Холодно kabi ob-havo gapi egasiz tuziladi.',
      'In basic counting forms, the end of the number guides the noun form, with 11–14 as exceptions. Use a subjectless predicate such as холодно for weather.',
      'В обычном счёте форма существительного зависит от конца числительного. Числа с 11–14 на конце образуют исключение. Погоду можно описать без подлежащего.',
      'في العدّ المعتاد تحدّد نهاية العدد صيغة الاسم، وتستثنى الأعداد المنتهية بـ11–14. يمكن وصف الطقس بخبر بلا فاعل مثل холодно.',
      'Temel sayımda ismin biçimini sayının sonu belirler. Sonu 11–14 olanlar istisnadır. Hava için холодно gibi öznesiz bir yüklem kullanılabilir.',
      'Beim Zählen bestimmt das Ende der Zahl die Nomenform, mit Ausnahmen bei 11–14. Ein subjektloses Prädikat wie холодно beschreibt das Wetter.'
    ),
    4: withExample(
      'Ты дома? Я не дома. Столы и друзья.',
      'Yaqinlarga ты deb murojaat qiling. Не ni inkor qilinadigan bölim oldiga qöying. Köplikda otning asosi ham özgarişi mumkin.',
      'Use ты with someone familiar. Put не before the part you negate. Some plural forms, such as друзья, change the noun stem as well as the ending.',
      'С близким человеком используйте ты. Не ставится перед тем, что отрицается. У некоторых слов во множественном числе меняется и основа, например друзья.',
      'خاطب المقرّب بـты. ضع не قبل الجزء المنفيّ. قد يتغيّر جذر الاسم إلى جانب نهايته في بعض صيغ الجمع مثل друзья.',
      'Yakınlara ты diye hitap edin. Не olumsuzlanan bölümden önce gelir. Друзья gibi bazı çoğullarda sözcüğün gövdesi de değişir.',
      'Ты passt zur vertrauten Anrede. Не steht vor dem verneinten Teil. Bei Pluralen wie друзья ändert sich auch der Stamm.'
    ),
    5: withExample(
      'Я обычно хожу пешком, но сегодня мне трудно идти.',
      'Takrorlanadigan iş uçun tugallanmagan vidning hozirgi zamonini qöllang. Обычно kabi ravişni fe’lga yaqin qöying. Holatni мне трудно kabi jönaliş şakli bilan aytiş mumkin.',
      'Use the imperfective present for a habit. Place a word like обычно near the verb. A state can use the dative experiencer мне.',
      'Привычку передаёт настоящее время несовершенного вида. Обычно ставится рядом с глаголом. Состояние может выражаться конструкцией с дательным мне.',
      'استعمل المضارع من الجانب غير التامّ للعادة، وضع обычно قرب الفعل. يمكن التعبير عن الحال باستعمال мне في حالة المجرور غير المباشر.',
      'Alışkanlık için bitmemiş görünüşün şimdiki zamanını kullanın. Обычно fiile yakın durur. Durumu yönelme hâlindeki мне ile anlatabilirsiniz.',
      'Für Gewohnheiten eignet sich das Präsens des imperfektiven Aspekts. Обычно steht beim Verb. Ein Zustand kann den Dativ мне verwenden.'
    ),
    6: withExample(
      'Два яблока и немного муки. Помойте яблоки.',
      'Ikki bilan ot qaratqiçning birlik şaklida, немного bilan modda nomi qaratqiçda keladi. -те hurmatli buyruqni bildiradi.',
      'Use the genitive singular after два in basic counting and the genitive after немного. A polite command takes -те.',
      'При простом счёте после два стоит родительный единственного числа. Немного также требует родительного падежа. Вежливый императив получает -те.',
      'عند العدّ البسيط يأتي الاسم بعد два في المفرد المضاف إليه. وتطلب немного حالة الإضافة أيضًا. يأخذ الأمر المهذّب -те.',
      'Temel sayımda два sonrasında tamlayan hâlinin tekili gelir. Немного da tamlayan hâli ister. Kibar emre -те getirilir.',
      'Beim einfachen Zählen steht nach два der Genitiv Singular. Немного verlangt ebenfalls den Genitiv. -те kennzeichnet die höfliche Aufforderung.'
    ),
    7: withExample(
      'Можно немного чая без сахара?',
      'Можно bilan ruxsatni muloyim sörang. Miqdor bildiruvçi немного va istisno bildiruvçi без qaratqiç kelişigini talab qiladi.',
      'Use можно to ask permission politely. Both немного for a portion and без for an omitted ingredient take the genitive.',
      'Можно вводит вежливую просьбу о разрешении. И немного для количества, и без для исключения требуют родительного падежа.',
      'اسأل عن الإذن بلباقة باستعمال можно. يأتي الاسم في حالة الإضافة بعد немного للدلالة على المقدار وبعد без لاستثناء مكوّن.',
      'Kibarca izin isterken можно kullanın. Miktar belirten немного ve hariç tutan без tamlayan hâli ister.',
      'Можно fragt höflich um Erlaubnis. Немного für eine Menge und без für eine Zutat, die entfallen soll, verlangen den Genitiv.'
    ),
    8: withExample(
      'В центр, в центре, из центра. Какой автобус идёт в центр? Выйдите на третьей остановке.',
      'В bilan jönalişda tuşum kelişigini, joyda predlogli kelişikni tanlang. Из qaratqiçni, tartib son esa otga mos şaklni talab qiladi.',
      'Use accusative after в for motion, prepositional after в for location, and genitive after из for origin. Ordinals agree with their nouns.',
      'После в направление требует винительного, место — предложного. После из для исходной точки ставится родительный. Порядковые числительные согласуются с существительным.',
      'استعمل النصب بعد в للاتّجاه وحالة حرف الجر بعده للمكان والإضافة بعد из للمنطلق. طابق العدد الترتيبي مع الاسم.',
      'В yön bildirirken belirtme, yer bildirirken bulunma biçimi alır. Из tamlayan hâli ister. Sıra sayısı isme uyar.',
      'В verlangt bei Bewegung den Akkusativ, beim Ort den Präpositiv. Из verlangt den Genitiv. Ordnungszahlen werden wie Adjektive angepasst.'
    ),
    9: withExample(
      'Завтра я вам позвоню, потому что сегодня занят. Зайдёшь? Не хотите зайти?',
      'Позвоню kabi tugallangan vid fe’li kelajakni bildiradi. Вам oluvçini, потому что sababni, не хотите esa muloyim taklifni bildiradi.',
      'A perfective form such as позвоню can express a future action. Вам marks the recipient. Use потому что for a reason and не хотите for a polite invitation.',
      'Форма совершенного вида позвоню выражает будущее. Вам обозначает адресата. Потому что вводит причину, не хотите — вежливое приглашение.',
      'تدلّ صيغة الجانب التامّ مثل позвоню على فعل مستقبلي. تشير вам إلى المتلقّي. استعمل потому что للسبب وне хотите لدعوة مهذّبة.',
      'Позвоню gibi bitmiş görünüş biçimi geleceği anlatabilir. Вам alıcıyı gösterir. Gerekçe için потому что, kibar davet için не хотите kullanın.',
      'Die perfektive Form позвоню drückt Zukunft aus. Вам steht für den Empfänger, потому что für den Grund und не хотите für eine höfliche Einladung.'
    ),
    10: withExample(
      'У меня уже два дня болит спина. Нужно записаться. Не опаздывайте.',
      'Tana holatini у меня va болит bilan ayting. Уже va muddat davomiylikni bildiradi. Нужно zaruratni, не va buyruq şakli taqiqni beradi.',
      'Use у меня and болит to describe pain. Уже with a time span marks duration. Нужно expresses necessity, while не plus the imperative prohibits an action.',
      'Боль выражается через у меня и болит. Уже с отрезком времени передаёт длительность. Нужно обозначает необходимость, а не с императивом — запрет.',
      'صِف الألم باستعمال у меня وболит. تعبّر уже مع المدّة عن الاستمرار. تدلّ нужно على اللزوم وне مع الأمر على النهي.',
      'Ağrıyı у меня ve болит ile anlatın. Уже ile süre bir araya gelerek devamlılık bildirir. Нужно gereklilik, не ile emir yasak bildirir.',
      'У меня und болит beschreiben Schmerzen. Уже mit einer Zeitspanne gibt die Dauer an. Нужно drückt Notwendigkeit aus, не mit Imperativ ein Verbot.'
    ),
    11: withExample(
      'Есть модель дешевле? Если она не работает, можно её вернуть? Пишу, чтобы узнать о возврате.',
      'Дешевле otga qarab özgarmaydi. Şartni если bilan, maqsadni чтобы bilan bildiring.',
      'A simple comparative such as дешевле keeps one form. Use если for the condition and чтобы plus an infinitive for the same subject’s purpose.',
      'Простая сравнительная форма дешевле не изменяется. Если вводит условие, чтобы с инфинитивом — цель того же лица.',
      'تبقى صيغة المقارنة البسيطة дешевле ثابتة. استعمل если للشرط وчтобы مع المصدر لبيان غرض الشخص نفسه.',
      'Дешевле gibi yalın karşılaştırma değişmez. Если koşulu, чтобы ile mastar aynı öznenin amacını bildirir.',
      'Ein einfacher Komparativ wie дешевле bleibt unverändert. Если leitet die Bedingung ein, чтобы mit Infinitiv den Zweck desselben Subjekts.'
    ),
    12: withExample(
      'Рейс отменён. Поезд отменили. Если следующий поезд опоздает, скажите, где ждать.',
      'E’londa qisqa majhul sifatdoş yoki egasi aytilmagan köplik fe’li işlatiladi. Если bilan şartni, где bilan bilvosita savolni tuzing.',
      'Announcements can use a short passive participle or an impersonal third-person plural. Если introduces a future condition and где introduces an embedded question.',
      'В объявлениях употребляют краткое страдательное причастие или неопределённо-личную форму третьего лица множественного числа. Если вводит условие, где — косвенный вопрос.',
      'يمكن في الإعلانات استعمال اسم المفعول القصير أو فعل بصيغة الجمع في الغائب من غير ذكر الفاعل. استعمل если للشرط وгде للسؤال غير المباشر.',
      'Duyuruda kısa edilgen ortaç veya öznesi belirtilmeyen üçüncü çoğul biçimi kullanılabilir. Если koşulu, где dolaylı soruyu bildirir.',
      'Hinweise nutzen ein kurzes Passivpartizip oder die unbestimmt-persönliche dritte Person Plural. Если leitet eine Bedingung ein, где eine indirekte Frage.'
    ),
    13: withExample(
      'Пока я ждал, начался дождь. В детстве мы часто ходили пешком. К моему приходу магазин уже закрылся.',
      'Tugallanmagan vid davom etgan fon va odatni beradi. Tugallangan vid voqeani bildiradi. Уже va kontekst voqeaning oldin tugaganini körsatadi.',
      'Use imperfective past for background or habits and perfective past for a bounded event. Уже and a reference time show an earlier completion.',
      'Несовершенный вид в прошедшем времени передаёт фон и привычки, совершенный — отдельное событие. Уже и точка отсчёта показывают, что действие завершилось раньше.',
      'استعمل الماضي من الجانب غير التامّ للخلفية والعادات ومن الجانب التامّ للحدث المحدّد. بيّن الاكتمال السابق بـуже ومرجع زمني.',
      'Arka plan ve alışkanlıkta bitmemiş, bütün olarak görülen olayda bitmiş görünüş kullanın. Уже ve bir zaman noktası daha önceki tamamlanmayı gösterir.',
      'Der imperfektive Aspekt erzählt Hintergrund oder Gewohnheiten, der perfektive ein abgeschlossenes Ereignis. Уже und der Bezugszeitpunkt zeigen ein früheres Ende.'
    ),
    14: withExample(
      'Посылка доставлена. Если её не удастся найти, не могли бы вы выслать замену?',
      'Yetkazilgan natijani qisqa majhul sifatdoş bilan ifodalang. Если va не могли бы вы muammoni aytiş va yeçim söraşga yordam beradi.',
      'Use a short passive participle to report the resulting state. State the condition with если and soften the request with не могли бы вы.',
      'Краткое страдательное причастие сообщает о результате. Если вводит условие, не могли бы вы смягчает просьбу.',
      'اذكر الحالة الناتجة باسم المفعول القصير. صغ الشرط بـесли ولطّف الطلب بـне могли бы вы.',
      'Sonuç durumunu kısa edilgen ortaçla bildirin. Koşulu если ile, kibar ricayı не могли бы вы ile kurun.',
      'Das kurze Passivpartizip meldet den Zustand. Если leitet die Bedingung ein. Не могли бы вы mildert die Bitte.'
    ),
    15: withExample(
      'Согласно сообщению, строительство завершено. Хотя я понимаю текст, говорить трудно. Чем больше я практикуюсь, тем легче говорить.',
      'Manbani согласно сообщению bilan, zid holatni хотя bilan va darajalarning boğliqligini чем ... тем bilan ayting.',
      'Identify the source with согласно сообщению, concede a point with хотя, and link two degrees with чем ... тем.',
      '«Согласно сообщению» указывает на источник, «хотя» вводит уступку. «Чем ... тем» связывает изменения двух величин.',
      'انسب الخبر إلى مصدره بـсогласно сообщению، وبيّن التنازل بـхотя واربط درجتين بـчем ... тем.',
      'Kaynağı согласно сообщению, ödünlemeyi хотя, birlikte değişen iki dereceyi чем ... тем ile belirtin.',
      'Согласно сообщению führt die Quelle an, хотя einen Gegensatz, чем ... тем die Veränderung zweier Größen.'
    ),
    16: withExample(
      'По-моему, лучше выехать раньше. Я бы выбрал это, если бы у меня было больше времени. Заполнив бланк, отправьте его.',
      'По-моему fikrni bildiradi. Было бы kabi şakllar farazni, Заполнив kabi ravişdoş esa ayni odamning oldingi işini ifodalaydi.',
      'Frame a stance with по-моему and use бы for a hypothetical. A verbal adverb such as заполнив sets an earlier step done by the same person.',
      'По-моему передаёт мнение, бы — гипотетическую ситуацию. Деепричастие заполнив задаёт предшествующее действие того же лица.',
      'أبدِ الرأي بـпо-моему واستعمل бы للافتراض. تدلّ الصيغة الظرفية заполнив على خطوة سابقة يقوم بها الشخص نفسه.',
      'Görüşü по-моему, varsayımı бы ile kurun. Заполнив gibi bir zarf-fiil aynı kişinin önce yaptığı işi gösterir.',
      'По-моему drückt eine Meinung aus, бы eine Hypothese. Ein Adverbialpartizip wie заполнив nennt einen früheren Schritt derselben Person.'
    ),
    17: withExample(
      'Прошу прислать заполненный бланк к согласованной дате.',
      'Прошу rasmiy iltimosni bildiradi. Sifatdoş otga moslaşadi. К va jönaliş kelişigi yakuniy muddatni belgilaydi.',
      'Use прошу for a formal request. Participles agree with their nouns, and к with the dative sets the agreed deadline.',
      'Прошу открывает официальную просьбу. Причастие согласуется с существительным. К с дательным падежом указывает согласованный срок.',
      'استعمل прошу للطلب الرسمي. طابق اسم المفعول مع الاسم. حدّد الموعد المتّفق عليه باستعمال к مع حالة المجرور غير المباشر.',
      'Resmî ricayı прошу ile başlatın. Ortaç isme uyar. К ve yönelme hâli kararlaştırılmış son tarihi belirtir.',
      'Прошу eröffnet die formelle Bitte. Partizipien stimmen mit ihrem Nomen überein. К mit Dativ gibt die vereinbarte Frist an.'
    ),
    18: withExample(
      'Было бы понятнее, если бы мы добавили пример. Что, если сначала проверить? Каждый раз, когда я перезапускаю программу, появляется одна и та же ошибка.',
      'Taklif va mulohazani бы bilan yumşating. Каждый раз, когда qayta yuz beradigan şartni körsatadi.',
      'Soften feedback with было бы ... если бы and suggest a step with что, если. Use каждый раз, когда to describe a repeatable trigger.',
      'Было бы ... если бы смягчает отзыв, что, если предлагает шаг. Каждый раз, когда описывает повторяемое условие.',
      'لطّف الملاحظة بـбыло бы ... если бы واقترح خطوة بـчто, если. صِف السبب المتكرّر بـкаждый раз, когда.',
      'Geri bildirimi было бы ... если бы ile yumuşatın, что, если ile öneri getirin. Tekrarlanan koşulu каждый раз, когда ile anlatın.',
      'Было бы ... если бы mildert Rückmeldungen, что, если schlägt einen Schritt vor. Каждый раз, когда beschreibt ein wiederkehrendes Ereignis.'
    ),
    19: withExample(
      'Выборка может не отражать мнение всех жителей. Показатель вырос на три процента. Мы согласны при условии, что нам дадут больше времени.',
      'Может xulosani ehtiyotkor ifodalaydi. На miqdorni, до yakuniy darajani, при условии, что esa kelişuv şartini bildiradi.',
      'Hedge with может and set a condition with при условии, что. На states the amount of a change and до its endpoint.',
      'Может снижает категоричность, при условии, что вводит условие согласия. На обозначает величину изменения, до — предельный уровень.',
      'استعمل может لتخفيف الجزم وпри условии, что لوضع شرط. تدلّ на على مقدار التغيّر وдо على نهايته.',
      'Может ile ihtiyat, при условии, что ile koşul belirtin. На değişimin miktarını, до ulaşılan düzeyi gösterir.',
      'Может schränkt eine Behauptung ein, при условии, что setzt eine Bedingung. На gibt die Größe der Änderung an, до ihren Endpunkt.'
    ),
    20: withExample(
      'Помоги, пожалуйста. Не могли бы вы помочь? Прошу вас оказать содействие. Понимаю вашу позицию, но вывод требует уточнения. Оба отчёта подтверждают вывод, хотя расходятся в объяснениях.',
      'Ты bilan buyruqni, вы bilan muloyim savolni va rasmiy iltimosni vaziyatga moslang. Manbalardagi umumiy xulosa va tafovutni birga bayon qiling.',
      'Switch among a familiar imperative, a polite вы question, and a formal formula. Present a shared conclusion and differences in explanation.',
      'Выбирайте между дружеским императивом, вежливым вопросом на вы и официальной формулой. Соединяйте общий вывод и различия в объяснениях.',
      'اختر بين الأمر الودّي والسؤال المهذّب بصيغة вы والتعبير الرسمي. اجمع النتيجة المشتركة مع اختلاف تفسير المصادر لها.',
      'Samimi emir, вы biçiminde kibar soru ve resmî kalıp arasında geçiş yapın. Ortak sonucu ve açıklamalardaki ayrılıkları birlikte sunun.',
      'Wechsle zwischen vertrautem Imperativ, höflicher вы-Frage und formeller Wendung. Fasse gemeinsame Schlüsse und unterschiedliche Erklärungen zusammen.'
    )
  },
  ar: {
    1: withExample(
      'أنا طالب. هل أنتَ طالب؟ أين أنتِ؟',
      'Ot-kesim hozirgi zamonda boğlamasiz keladi. Ha-yöq savoli هل bilan, joy savoli أين bilan tuziladi. أنتَ va أنتِ birlikdagi murojaat şakllari.',
      'Use a nominal sentence in the present. Ask a yes–no question with هل and a where question with أين. Choose أنتَ or أنتِ for one listener.',
      'В настоящем времени употребляйте именное предложение. Для общего вопроса служит هل, для вопроса о месте — أين. К одному собеседнику обращайтесь أنتَ или أنتِ.',
      'استعمل الجملة الاسمية في الحاضر. اسأل بـهل في السؤال المغلق وبأين عن المكان. اختر أنتَ أو أنتِ لمخاطَب واحد.',
      'Şimdiki zamanda isim cümlesi kurun. Evet-hayır sorusunda هل, yer sorusunda أين kullanın. Tek kişiye أنتَ ya da أنتِ diye hitap edin.',
      'Verwende im Präsens einen Nominalsatz. هل leitet eine Ja-Nein-Frage ein, أين fragt nach einem Ort. أنتَ und أنتِ sprechen je eine Person an.'
    ),
    2: withExample(
      'كتابٌ، الكتابُ، كتابي. افتح الكتابَ. الكتابُ على الطاولةِ.',
      'Ma’lum otga الـ ni qöşing. -ي egalikni, على joyni bildiradi. Buyruq fe’li körsatmani boşlaydi.',
      'Attach الـ to a definite noun and -ي for my. A preposition such as على marks location. An imperative starts the instruction.',
      'Определённый артикль الـ пишется слитно, -ي выражает «мой». Предлог على обозначает место. Императив начинает указание.',
      'ألحق الـ بالاسم المعرّف وياء المتكلّم بالاسم المملوك. يدلّ على على المكان، ويأتي فعل الأمر في مستهلّ التوجيه.',
      'Belirli isme الـ, birinci tekil iyelik için -ي ekleyin. على yeri belirtir. Yönergeye emirle başlayın.',
      'الـ wird an das bestimmte Nomen geschrieben, -ي drückt „mein“ aus. على bezeichnet einen Ort. Die Anweisung beginnt mit dem Imperativ.'
    ),
    3: withExample(
      'ثلاثة كتب. واحد وعشرون كتابًا. ألف كتاب. الساعة الثالثة. الجوّ بارد.',
      '3–10 sonlarida ot köplikda, son esa birlikdagi otga teskari jins şaklida keladi. 21–99 dan keyin ot birlikda. Soatni tartib son bildiradi.',
      'For 3–10, use a plural counted noun and choose the numeral form opposite to the noun’s singular gender. With 21–99, the counted noun is singular. Use an ordinal for the hour.',
      'При числах от 3 до 10 существительное стоит во множественном числе, а род формы числа противоположен роду его единственного числа. После 21–99 ставится единственное число. Час обозначается порядковым числительным.',
      'مع الأعداد من ٣ إلى ١٠ يأتي المعدود جمعًا، ويخالف العدد جنس مفرده. ويأتي المعدود مفردًا بعد الأعداد من ٢١ إلى ٩٩. استعمل العدد الترتيبي لذكر الساعة.',
      '3–10 ile sayılan isim çoğul olur, sayının cinsiyet biçimi ismin tekil cinsiyetine ters düşer. 21–99 ile isim tekil kalır. Saat için sıra sayısı kullanın.',
      'Bei 3 bis 10 steht das gezählte Nomen im Plural. Die Zahl hat das Gegen-Genus zur Singularform des Nomens. Bei 21 bis 99 steht das Nomen im Singular. Für die Stunde steht eine Ordnungszahl.'
    ),
    4: withExample(
      'أنتَ، أنتِ. لا أذهب. معلّمون، كتب.',
      'Yaqinlarga ham tinglovçining jinsiga mos birlik şaklida murojaat qiling. Hozirgi fe’lni لا bilan inkor qiling. Köplik qöşimça yoki içki şakl özgarişi bilan tuziladi.',
      'Casual singular address still distinguishes gender. Use لا with a present-tense verb. Compare a suffix plural with a broken plural.',
      'В дружеском обращении к одному человеку сохраняется различие по роду. Настоящее время отрицается с لا. Сравните множественное число с окончанием и ломаное множественное.',
      'يبقى التمييز بين المذكّر والمؤنّث في خطاب الصديق المفرد. انفِ المضارع بـلا. قارن جمعًا باللاحقة مثل معلّمون بجمع التكسير مثل كتب.',
      'Samimi tekil hitapta da cinsiyet ayrımı vardır. Şimdiki fiili لا ile olumsuz yapın. Ekli çoğulu kırık çoğulla karşılaştırın.',
      'Auch vertraute Anrede im Singular unterscheidet das Genus. Verneine Präsensverben mit لا. Vergleiche einen Suffixplural mit einem gebrochenen Plural.'
    ),
    5: withExample(
      'أمشي عادةً إلى العمل، لكنّني متعب اليوم.',
      'Odatni hozirgi fe’l va عادةً ravişi bilan bildiring. Holatni ot-kesimda, zid fikrni لكنّ bilan ayting.',
      'Use a present verb with عادةً for a routine. Express a state with a nominal predicate and introduce a contrast with لكنّ.',
      'Привычку выражайте глаголом в настоящем времени с عادةً. Состояние передавайте именным сказуемым, противопоставление — с لكنّ.',
      'استعمل المضارع مع عادةً لوصف الروتين. عبّر عن الحال بخبر اسمي واستدرك باستعمال لكنّ.',
      'Alışkanlığı şimdiki fiil ve عادةً ile belirtin. Durumu isim yüklemiyle, karşıtlığı لكنّ ile ifade edin.',
      'Präsens mit عادةً bezeichnet eine Routine. Ein Nominalprädikat beschreibt einen Zustand, لكنّ führt einen Gegensatz ein.'
    ),
    6: withExample(
      'كيلوغرامًا من التفّاح، من فضلك. اغسل التفّاح.',
      'Modda yoki jamoaviy otning miqdorini ölçov va من bilan ayting. Muloyim buyruqqa من فضلك ni qöşing.',
      'Use a measure with من for a mass or collective noun. Add من فضلك to soften an imperative to one person.',
      'Количество вещества или собирательного имени выражайте мерой с من. من فضلك смягчает императив при обращении к одному человеку.',
      'اذكر مقدار اسم المادة أو اسم الجمع بوحدة قياس مع من. أضف من فضلك لتلطيف الأمر الموجّه إلى شخص واحد.',
      'Madde veya topluluk adı için ölçüyle من kullanın. Tekil emri من فضلك ile yumuşatın.',
      'Eine Maßangabe mit من beziffert einen Stoff- oder Sammelnamen. من فضلك mildert einen Imperativ an eine Person.'
    ),
    7: withExample(
      'هل يمكنني طلب بعض الشاي من دون سكّر؟',
      'Muloyim iltimosda هل يمكنني yoki أودّ ni işlating. بعض miqdorni, من دون tarkibning yöqligini bildiradi.',
      'Use هل يمكنني or أودّ for a polite request. بعض gives a portion and من دون excludes an ingredient.',
      'Вежливая просьба начинается с هل يمكنني или أودّ. بعض обозначает часть, من دون — отсутствие ингредиента.',
      'استعمل هل يمكنني أو أودّ للطلب المهذّب. تدلّ بعض على جزء، وتستبعد من دون مكوّنًا.',
      'Kibar ricada هل يمكنني veya أودّ kullanın. بعض miktar, من دون bir malzemenin olmamasını bildirir.',
      'هل يمكنني oder أودّ leitet eine höfliche Bitte ein. بعض bezeichnet eine Teilmenge, من دون schließt eine Zutat aus.'
    ),
    8: withExample(
      'أيّ حافلة تذهب إلى المركز؟ انزل في المحطّة الثالثة. من أين تنطلق؟',
      'إلى jönalişni, في joyni va من çiqiş nuqtasini bildiradi. أيّ bilan tanlovni sörang va tartib sonni otga moslang.',
      'Use إلى for a destination, في for location, and من for origin. Ask which with أيّ and match the ordinal to the noun’s gender.',
      'إلى обозначает направление, في — место, من — исходную точку. Для вопроса «который» служит أيّ. Порядковое числительное согласуйте в роде.',
      'استعمل إلى للوجهة وفي للمكان ومن للمنطلق. اسأل عن الاختيار بـأيّ وطابق العدد الترتيبي مع جنس الاسم.',
      'Hedef için إلى, yer için في, çıkış için من kullanın. أيّ ile seçeneği sorun ve sıra sayısını ismin cinsiyetine uydurun.',
      'إلى gibt das Ziel an, في den Ort und من den Ausgangspunkt. أيّ fragt nach der Auswahl. Ordnungszahlen passen zum Genus des Nomens.'
    ),
    9: withExample(
      'سأتّصل بك غدًا لأنّني مشغول اليوم. هل تأتي؟ هل تودّ أن تأتي؟',
      'Kelajak rejasiga سـ ni, sababga لأنّ ni qöllang. Tinglovçi olmoşi بك kabi predlogga qöşiladi.',
      'Prefix سـ to express a future plan and use لأنّ for the reason. The listener pronoun can attach to a preposition, as in بك.',
      'Префикс سـ выражает план на будущее, لأنّ вводит причину. Местоимение адресата может присоединяться к предлогу, как в بك.',
      'ألصق السين بالمضارع لبيان الخطّة المستقبلية واستعمل لأنّ للتعليل. يتّصل ضمير المخاطَب بحرف الجرّ كما في بك.',
      'Gelecek planı için سـ önekini, gerekçe için لأنّ kullanın. Muhatap zamiri بك örneğinde olduğu gibi edata eklenebilir.',
      'Das Präfix سـ verankert den Plan in der Zukunft, لأنّ nennt den Grund. Das Pronomen kann wie in بك an die Präposition treten.'
    ),
    10: withExample(
      'ظهري يؤلمني منذ يومين. يجب أن تحجز موعدًا. لا تتأخّرْ.',
      'منذ davomiylikni, egalik qöşimçasi tana a’zosini bildiradi. يجب أن bilan zaruratni, لا va fe’l bilan taqiqni ayting.',
      'Use منذ with a duration and possessive endings with body parts. يجب أن gives an obligation, and prohibitive لا is followed by the jussive.',
      'منذ вводит длительность, притяжательный суффикс обозначает часть тела. يجب أن выражает обязанность. Запретительное لا требует усечённой формы глагола.',
      'استعمل منذ للمدّة وياء المتكلّم مع عضو الجسد. تفيد يجب أن الإلزام، وتدخل لا الناهية على المضارع المجزوم.',
      'Süre için منذ, vücut bölümü için iyelik eki kullanın. يجب أن zorunluluk bildirir. Yasaklayan لا, cezimli fiille kullanılır.',
      'منذ gibt eine Dauer an, Possessivendungen den Körperteil. يجب أن drückt eine Pflicht aus. Nach prohibitivem لا steht der Jussiv.'
    ),
    11: withExample(
      'هل لديك طراز أرخص؟ إذا لم يعمل، فهل يمكنني إعادته؟ أكتب للاستفسار عن الاسترداد.',
      'Qiyosda أرخص kabi şaklni, şartda إذا ni, maqsadda لِـ ni qöllang. Şartdan keyingi savol فـ bilan boğlanadi.',
      'Use an elative such as أرخص to compare, إذا for a condition, and لِـ for purpose. فـ links the resulting question to its condition.',
      'Сравнение выражает форма вроде أرخص, условие — إذا, цель — لِـ. Частица فـ связывает вопрос-следствие с условием.',
      'استعمل اسم التفضيل مثل أرخص للمقارنة، وإذا للشرط، ولام التعليل للغرض. تصل الفاء السؤال الواقع جوابًا بشرطه.',
      'Karşılaştırmada أرخص gibi üstünlük biçimi, koşulda إذا, amaçta لِـ kullanın. فـ sonuç sorusunu koşula bağlar.',
      'Ein Elativ wie أرخص bildet den Vergleich. إذا leitet die Bedingung ein, لِـ den Zweck. فـ verbindet die folgende Frage mit der Bedingung.'
    ),
    12: withExample(
      'أُلغي القطار. إذا تأخّر القطار التالي، فأخبرني أين أنتظر.',
      'أُلغي da fe’l içidagi unlilar majhul nisbatni bildiradi. إذا bilan ehtimoliy şartni, أين bilan bilvosita savolni tuzing.',
      'The internal vowels of أُلغي mark a passive announcement. Use إذا for a real condition and أين to embed a where question.',
      'В أُلغي внутренние гласные обозначают страдательный залог. Реальное условие выражается с إذا, косвенный вопрос о месте — с أين.',
      'تدلّ حركات أُلغي الداخلية على البناء للمجهول. استعمل إذا للشرط الممكن وأين لإدراج سؤال عن المكان في الجملة.',
      'أُلغي sözcüğünün iç ünlüleri edilgenliği gösterir. Gerçek koşulu إذا, dolaylı yer sorusunu أين ile kurun.',
      'Die Binnenvokale von أُلغي zeigen das Passiv. إذا leitet eine reale Bedingung ein, أين eine eingebettete Ortsfrage.'
    ),
    13: withExample(
      'بينما كنت أنتظر، بدأ المطر يهطل. كنّا نزور القرية كلّ صيف. كان المتجر قد أغلق.',
      'بينما davom etgan fonni, كان va hozirgi fe’l eski odatni, كان قد oldin tugagan voqeani bildiradi.',
      'Use بينما for an ongoing background, كان plus an imperfect verb for a past habit, and كان قد for an earlier completed event.',
      'بينما вводит длительный фон. كان с формой настоящего передаёт прежнюю привычку, а كان قد — действие, завершившееся ещё раньше.',
      'استعمل بينما للخلفية المستمرّة، وكان مع المضارع لعادة ماضية، وكان قد لحدث اكتمل قبل غيره.',
      'بينما süren arka planı, كان ile muzari geçmiş alışkanlığı, كان قد daha önce bitmiş olayı anlatır.',
      'بينما gibt den laufenden Hintergrund an, كان mit Imperfekt eine frühere Gewohnheit und كان قد ein bereits abgeschlossenes Ereignis.'
    ),
    14: withExample(
      'تمّ تسليم الطرد. إذا لم تجده، فهل يمكنك إرسال بديل؟',
      'تمّ bilan harakat nomi tugagan natijani bildiradi. إذا لم muammoni, فهل يمكنك muloyim yeçim söraşni ifodalaydi.',
      'Use تمّ plus a verbal noun to report completion. Introduce the problem with إذا لم and request a solution politely with فهل يمكنك.',
      'تمّ с отглагольным именем сообщает о завершённом действии. إذا لم задаёт условие, فهل يمكنك вводит вежливую просьбу о решении.',
      'أبلغ عن اكتمال الإجراء باستعمال تمّ والمصدر. اذكر المشكلة بـإذا لم واطلب حلًّا بلباقة بـفهل يمكنك.',
      'Tamamlanan işi تمّ ve mastarla bildirin. إذا لم ile sorunu koşula bağlayın, فهل يمكنك ile kibarca çözüm isteyin.',
      'تمّ mit einem Verbalnomen meldet den Abschluss. إذا لم setzt die Bedingung, فهل يمكنك leitet eine höfliche Bitte um Abhilfe ein.'
    ),
    15: withExample(
      'بحسب التقرير، انتهى البناء. رغم أنّني أفهم النصّ، يصعب عليّ التحدّث. كلّما تدرّبت أكثر، أصبح التحدّث أسهل.',
      'Manbaga بحسب bilan işora qiling. رغم أنّ yon berişni, كلّما boğliq özgarişlarni bildiradi.',
      'Use بحسب to attribute a claim, رغم أنّ for a concession, and كلّما to link repeated changes.',
      'بحسب вводит источник, رغم أنّ — уступку, كلّما связывает повторяющиеся изменения.',
      'انسب القول إلى مصدره بـبحسب، وقدّم التنازل بـرغم أنّ، واربط التغيّرات المتكرّرة بـكلّما.',
      'Kaynak için بحسب, ödünleme için رغم أنّ, birlikte tekrarlanan değişimler için كلّما kullanın.',
      'بحسب nennt die Quelle, رغم أنّ räumt einen Gegensatz ein, كلّما verbindet wiederkehrende Veränderungen.'
    ),
    16: withExample(
      'في رأيي، الأفضل أن نغادر مبكّرًا. لو كان لديّ وقت أطول، لَاخترتُ هذا. بعد ملء الاستمارة، أرسلها.',
      'Fikrni في رأيي bilan, farazni لو va javobdagi لَـ bilan ayting. بعد va harakat nomi keyingi bosqiçni belgilaydi.',
      'Use في رأيي for stance and لو with response لَـ for a hypothetical. After a step, use بعد with a verbal noun.',
      'في رأيي выражает позицию, لو с لَـ в следствии — гипотезу. بعد с отглагольным именем задаёт следующий шаг.',
      'أبدِ الرأي بـفي رأيي، وصغ الافتراض بـلو واللام في الجواب. استعمل بعد مع المصدر لبيان ترتيب الخطوات.',
      'Görüş için في رأيي, varsayım için لو ve sonuçta لَـ kullanın. Sonraki adımı بعد ile mastarla belirtin.',
      'في رأيي leitet die Haltung ein, لو mit لَـ im Folgesatz eine Hypothese. بعد mit Verbalnomen legt die Abfolge fest.'
    ),
    17: withExample(
      'أرجو إرسال النسخة المرفقة في موعد أقصاه يوم الجمعة.',
      'Rasmiy iltimosda أرجو ni qöllang. المرفقة ot bilan aniqlik va jinsda mos. في موعد أقصاه yakuniy muddatni bildiradi.',
      'Use أرجو for a formal request. The participial modifier المرفقة agrees with its noun. في موعد أقصاه sets the latest date.',
      'أرجو вводит деловую просьбу. Причастное определение المرفقة согласуется с существительным. في موعد أقصاه обозначает крайний срок.',
      'صغ الطلب الرسمي بـأرجو. تطابق الصفة المشتقّة المرفقة اسمها في التعريف والجنس. تحدّد في موعد أقصاه آخر موعد.',
      'Resmî isteği أرجو ile yapın. Ortaç olan المرفقة isme uyar. في موعد أقصاه en geç tarihi bildirir.',
      'أرجو eröffnet eine formelle Bitte. Das Partizip المرفقة stimmt mit seinem Nomen überein. في موعد أقصاه gibt den spätesten Termin an.'
    ),
    18: withExample(
      'لو أضفنا مثالًا لكان أوضح. ما رأيكم أن نختبره أولًا؟ كلّما أعدت تشغيله، ظهر الخطأ نفسه.',
      'لو bilan mulohazani yumşating, ما رأيكم bilan birgalikdagi taklifni ayting. كلّما takrorlanuvçi holatni körsatadi.',
      'Soften feedback with لو and make a collaborative proposal with ما رأيكم. Use كلّما to describe the same error recurring after a trigger.',
      'Смягчайте замечание с لو, а совместное решение предлагайте с ما رأيكم. كلّما описывает ошибку, повторяющуюся при одном условии.',
      'لطّف الملاحظة بـلو واقترح خطوة مشتركة بـما رأيكم. استعمل كلّما لوصف ظهور الخطأ نفسه عند تكرّر السبب.',
      'Geri bildirimi لو ile yumuşatın, ortak öneriyi ما رأيكم ile getirin. كلّما her tetiklemede yinelenen hatayı anlatır.',
      'لو mildert Rückmeldungen, ما رأيكم eröffnet einen gemeinsamen Vorschlag. كلّما beschreibt einen Fehler, der bei demselben Auslöser wiederkehrt.'
    ),
    19: withExample(
      'قد لا تمثّل النتائج الجميع. ارتفعت النسبة بثلاث نقاط مئوية. أوافق بشرط تمديد المهلة.',
      'قد لا ehtiyotkor xulosani, بشرط kelişuv şartini bildiradi. بـ özgariş miqdoriga, إلى yakuniy darajaga işora qiladi.',
      'Qualify a claim with قد لا, state a condition with بشرط, and distinguish the amount marked by بـ from the endpoint marked by إلى.',
      'قد لا выражает осторожную оценку, بشرط вводит условие. بـ обозначает величину изменения, إلى — достигнутый уровень.',
      'استعمل قد لا لتخفيف الجزم وبشرط لوضع قيد على الموافقة. تدلّ الباء على مقدار التغيّر وتدلّ إلى على المستوى الذي بلغه.',
      'İddiayı قد لا ile yumuşatın, koşulu بشرط ile verin. بـ değişimin miktarını, إلى ulaşılan düzeyi bildirir.',
      'قد لا schränkt eine Behauptung ein, بشرط setzt eine Bedingung. بـ markiert die Höhe der Änderung, إلى den erreichten Wert.'
    ),
    20: withExample(
      'ساعدني، من فضلك. هل يمكنك مساعدتي؟ أرجو منكم التكرّم بتقديم المساعدة. أتفهّم وجهة نظركم، ولعلّنا نعيد النظر في هذه النقطة. يتّفق التقريران على النتيجة ويختلفان في تفسيرها.',
      'Yaqin suhbat, hamkasbga iltimos va idoraga rasmiy murojaatda ohangni moslang. يتّفق على va يختلف في kabi birikmalar manbalarni taqqoslaydi.',
      'Adapt the request to a friend, a colleague, or a formal institution. Use expressions like يتّفق على and يختلف في to synthesize sources.',
      'Подбирайте формулировку для друга, коллеги или официального учреждения. Для сопоставления источников подойдут сочетания يتّفق على и يختلف في.',
      'كيّف الطلب لصديق أو زميل أو جهة رسمية. استعمل تراكيب مثل يتّفق على ويختلف في للجمع بين معطيات المصادر.',
      'Ricayı arkadaşa, meslektaşa veya resmî kuruma göre uyarlayın. Kaynakları birleştirirken يتّفق على ve يختلف في gibi kalıplar kullanın.',
      'Passe die Bitte an Freundeskreis, Kollegium oder eine Institution an. Wendungen wie يتّفق على und يختلف في helfen beim Zusammenführen von Quellen.'
    )
  },
  tr: {
    1: withExample(
      'Öğrenciyim. Öğrenci misiniz? Nerelisiniz?',
      'Ot-kesimga şaxs qöşimçasini qöşing. Mi alohida yoziladi va savolda hurmat şakli -siniz ni oladi.',
      'Attach a person ending to a nominal predicate. Write the yes–no particle mi separately and put the polite person ending on it.',
      'К именному сказуемому присоединяется личное окончание. Вопросительная частица mi пишется отдельно и принимает вежливое личное окончание.',
      'ألحق علامة الشخص بالخبر الاسمي. اكتب أداة السؤال mi منفصلة وألحق بها علامة المخاطبة المهذّبة.',
      'İsim yüklemine kişi eki getirin. Soru parçacığı mi ayrı yazılır ve kibar kişi ekini alır.',
      'Hänge die Personenendung an das Prädikatsnomen. Die Fragepartikel mi steht getrennt und trägt in der Frage die höfliche Personenendung.'
    ),
    2: withExample(
      'Bir kitap. Kitabım masada. Kitabı açın.',
      'Bir noaniq otni, -ım egalikni va -da joyni bildiradi. Kitabı açın da aniqlik va hurmat qöşimçalariga e’tibor bering.',
      'Bir can introduce an indefinite noun. -ım marks possession, -da marks location, and açın is a polite command.',
      'Bir может вводить неопределённое существительное. -ım выражает принадлежность, -da — местонахождение, açın — вежливое указание.',
      'يمكن أن تقدّم bir اسمًا غير محدّد. تدلّ -ım على الملكية و-da على المكان، وaçın فعل أمر مهذّب.',
      'Bir belirsiz bir ismi sunabilir. -ım iyeliği, -da yeri, açın ise kibar emri bildirir.',
      'Bir kann ein unbestimmtes Nomen einführen. -ım drückt Besitz aus, -da einen Ort, açın einen höflichen Imperativ.'
    ),
    3: withExample(
      'Yirmi bir kitap. Bin lira. Saat üç. Hava soğuk.',
      'Sanoq son bilan ot birlikda qoladi. Soat va ob-havoni ot-kesimli gaplar bilan ifodalang.',
      'Keep the noun singular after a numeral. Use nominal sentences to say the time and describe the weather.',
      'После числительного существительное остаётся в единственном числе. Время и погода выражаются именными предложениями.',
      'يبقى الاسم مفردًا بعد العدد. استعمل الجملة الاسمية لذكر الساعة ووصف الطقس.',
      'Sayıdan sonra isim tekil kalır. Saat ve havayı isim cümlesiyle bildirin.',
      'Nach einer Zahl bleibt das Nomen im Singular. Nominalsätze geben Uhrzeit und Wetter an.'
    ),
    4: withExample(
      'Sen evde misin? Evde değilim. Kitaplar, evler.',
      'Yaqinlarga sen deb ayting. Ot-kesimni değil bilan inkor qiling. Köplikda -lar yoki -ler ni oxirgi unliga moslang.',
      'Use sen with familiar people. Negate a nominal predicate with değil. Vowel harmony selects -lar or -ler for the plural.',
      'С близкими употребляйте sen. Именное сказуемое отрицается с değil. Сингармонизм определяет выбор -lar или -ler.',
      'خاطب المقرّب بـsen. انفِ الخبر الاسمي بـdeğil. واختر -lar أو -ler للجمع وفق الانسجام الصوتي.',
      'Yakınlara sen diye hitap edin. İsim yüklemini değil ile olumsuz yapın. Çoğulda -lar veya -ler ünlü uyumuna göre seçilir.',
      'Sen dient der vertrauten Anrede. Değil verneint ein Nominalprädikat. Die Vokalharmonie bestimmt im Plural -lar oder -ler.'
    ),
    5: withExample(
      'Genellikle yürürüm ama bugün yorgunum.',
      'Takroriy odat uçun geniş zaman va genellikle ravişini qöllang. Ama zid holatni boğlaydi.',
      'Use the aorist (geniş zaman) and a word like genellikle for a habit. Ama introduces a contrasting state.',
      'Для привычного действия используйте широкое настоящее (geniş zaman) и наречие вроде genellikle. Ama вводит противоположную ситуацию.',
      'استعمل الزمن العام geniş zaman وظرفًا مثل genellikle للعادة. تفيد ama الاستدراك.',
      'Alışkanlık için geniş zaman ve genellikle gibi bir zarf kullanın. Ama karşıt bir durumu bağlar.',
      'Der Aorist geniş zaman und genellikle drücken Gewohnheiten aus. Ama führt einen Gegensatz ein.'
    ),
    6: withExample(
      'Bir kilo elma verin. Elmayı yıkayın.',
      'Miqdor oldida ot birlikda qoladi. Ma’lum töldiruvçiga unliga mos -(y)I, muloyim buyruqqa -(y)In qöşing.',
      'Use a singular noun with a measure. Mark a specific object with vowel-harmonic -(y)I and form a polite command with -(y)In.',
      'После меры ставьте существительное в единственном числе. Конкретное дополнение получает -(y)I по сингармонизму, вежливый императив — -(y)In.',
      'استعمل اسمًا مفردًا مع وحدة القياس. ألحق -(y)I بالمفعول المحدّد وفق الانسجام الصوتي و-(y)In بصيغة الأمر المهذّب.',
      'Ölçüyle ismi tekil kullanın. Belirli nesneye ünlü uyumuna göre -(y)I, kibar emre -(y)In ekleyin.',
      'Nach einer Maßangabe bleibt das Nomen im Singular. -(y)I markiert das spezifische Objekt nach der Vokalharmonie, -(y)In die höfliche Bitte.'
    ),
    7: withExample(
      'Biraz çay alabilir miyim? Şekersiz olsun.',
      '-Abil va mi muloyim iltimosni, biraz miqdorni, -sIz istisno qilinadigan masalliqni bildiradi.',
      'Use the ability suffix -Abil with the question particle to order politely. Biraz gives a portion and -sIz asks for something without an ingredient.',
      'Для вежливого заказа соединяйте -Abil с вопросительной частицей. Biraz обозначает небольшое количество, -sIz — отсутствие ингредиента.',
      'استعمل لاحقة الاستطاعة -Abil مع أداة السؤال للطلب المهذّب. تعطي biraz مقدارًا، وتدلّ -sIz على خلوّ الشيء من مكوّن.',
      '-Abil ile soru parçacığını birleştirerek kibarca sipariş verin. Biraz miktarı, -sIz bir malzemenin yokluğunu bildirir.',
      '-Abil mit Fragepartikel formuliert eine höfliche Bestellung. Biraz bezeichnet eine kleine Menge, -sIz drückt „ohne“ aus.'
    ),
    8: withExample(
      'Hangi otobüs merkeze gider? Üçüncü durakta inin. Otobüs buradan kalkar.',
      'Jönalişga -(y)A, joyga -DA va çiqişga -DAn ni qöllang. Hangi tanlovni bildiradi, -(I)ncI tartib sonni yasaydi.',
      'Use -(y)A for a destination, -DA for a location, and -DAn for an origin. Ask which with hangi and form ordinals with -(I)ncI.',
      'Направление обозначается -(y)A, место — -DA, исходная точка — -DAn. Hangi спрашивает о выборе, -(I)ncI образует порядковое числительное.',
      'استعمل -(y)A للوجهة و-DA للمكان و-DAn للمنطلق. اسأل عن الاختيار بـhangi وكوّن العدد الترتيبي بـ-(I)ncI.',
      'Yönelmede -(y)A, bulunmada -DA, ayrılmada -DAn kullanın. Hangi ile seçim sorun, -(I)ncI ile sıra sayısı yapın.',
      '-(y)A bezeichnet das Ziel, -DA den Ort und -DAn den Ausgangspunkt. Hangi fragt nach der Auswahl, -(I)ncI bildet Ordnungszahlen.'
    ),
    9: withExample(
      'Yarın sizi arayacağım çünkü bugün meşgulüm. Bize gelir misin? Bize gelir misiniz?',
      'Kelajak rejasini -(y)AcAk va sababni çünkü bilan bildiring. Telefon gapida sizi, taklifda bize şakliga e’tibor bering.',
      'Use -(y)AcAk for a future plan and çünkü for the reason. Notice accusative sizi after aramak and dative bize for the invitation’s destination.',
      'План на будущее выражайте с -(y)AcAk, причину — через çünkü. После aramak стоит винительное sizi, направление приглашения отмечает дательное bize.',
      'استعمل -(y)AcAk للخطة المستقبلية وçünkü للسبب. لاحظ sizi في حالة النصب مع aramak وbize في حالة الاتّجاه في الدعوة.',
      'Gelecek planında -(y)AcAk, gerekçede çünkü kullanın. Aramak fiili sizi belirtme hâlinde alır, davette bize yönelme hâlindedir.',
      '-(y)AcAk bezeichnet einen Zukunftsplan, çünkü den Grund. Aramak nimmt sizi im Akkusativ, die Richtung der Einladung steht mit bize im Dativ.'
    ),
    10: withExample(
      'İki gündür sırtım ağrıyor. Randevu almanız gerek. Geç kalmayın.',
      'Davomiylikni -DIr bilan, tana a’zosini egalik bilan ifodalang. Gerek zaruratni, -mayın muloyim taqiqni bildiradi.',
      'Use -DIr with a time span and a possessive suffix with the body part. Gerek signals an obligation, and -mayın forms a polite prohibition.',
      'С отрезком времени используйте -DIr, с частью тела — притяжательный суффикс. Gerek выражает необходимость, -mayın — вежливый запрет.',
      'استعمل -DIr مع المدّة الزمنية ولاحقة الملكية مع عضو الجسد. تدلّ gerek على اللزوم و-mayın على النهي المهذّب.',
      'Süreyle -DIr, vücut bölümüyle iyelik eki kullanın. Gerek zorunluluğu, -mayın kibar yasağı bildirir.',
      '-DIr steht bei der Zeitspanne, eine Possessivendung beim Körperteil. Gerek drückt eine Pflicht aus, -mayın ein höfliches Verbot.'
    ),
    11: withExample(
      'Daha küçüğü var mı? Çalışmazsa iade edebilir miyim? İade etmek için geldim.',
      'Qiyosda daha, şartda -sA, maqsadda mastar va için ni qöllang.',
      'Use daha for a comparison, -sA for a condition, and an infinitive with için to state a purpose.',
      'Daha образует сравнение, -sA обозначает условие, а инфинитив с için выражает цель.',
      'استعمل daha للمقارنة و-sA للشرط والمصدر مع için للغرض.',
      'Karşılaştırmada daha, koşulda -sA, amaç bildirmede mastar ve için kullanın.',
      'Daha bildet einen Vergleich, -sA eine Bedingung und der Infinitiv mit için einen Zweck.'
    ),
    12: withExample(
      'Tren iptal edildi. Bir sonraki tren gecikirse nerede bekleyeceğimi söyleyin.',
      'E’londa -Il kabi majhul qöşimçasini qöllang. -sA şartni, egalik va kelişik qöşimçali -(y)AcAk bilvosita savolni bildiradi.',
      'Use a passive suffix such as -Il in announcements. -sA marks the condition. A form such as bekleyeceğimi embeds a question with possessive and case endings.',
      'В объявлениях используйте страдательный суффикс вроде -Il. -sA обозначает условие. В косвенном вопросе форма bekleyeceğimi получает притяжательное и падежное окончания.',
      'استعمل لاحقة للمجهول مثل -Il في الإعلان. تدلّ -sA على الشرط. تدمج صيغة مثل bekleyeceğimi السؤال بلاحقتي الملكية والحالة.',
      'Duyuruda -Il gibi bir edilgenlik eki kullanın. -sA koşulu gösterir. Bekleyeceğimi gibi bir dolaylı soru biçimi iyelik ve hâl eki alır.',
      'Ein Suffix wie -Il bildet das Passiv im Hinweis. -sA leitet die Bedingung ein. Eine Form wie bekleyeceğimi bettet die Frage mit Possessiv- und Kasusendung ein.'
    ),
    13: withExample(
      'Beklerken yağmur yağmaya başladı. Her yaz köye giderdik. Mağaza çoktan kapanmıştı.',
      '-ken davom etgan fonni, -rdi eski odatni va -mıştı oldin tugagan voqeani bildiradi.',
      'Use -ken for the ongoing background, -rdi for a past habit, and -mıştı for an earlier completed event.',
      '-ken задаёт длительный фон, -rdi выражает привычку в прошлом, -mıştı — ещё более раннее завершённое событие.',
      'استعمل -ken للخلفية المستمرّة و-rdi لعادة ماضية و-mıştı لحدث اكتمل قبل غيره.',
      '-ken süren arka planı, -rdi geçmişteki alışkanlığı, -mıştı daha önce tamamlanmış olayı gösterir.',
      '-ken gibt den laufenden Hintergrund an, -rdi die frühere Gewohnheit und -mıştı ein bereits abgeschlossenes Ereignis.'
    ),
    14: withExample(
      'Paket teslim edilmiş. Bulamazsanız yenisini gönderebilir misiniz?',
      'Yetkazilgan natijani majhul fe’l va -miş bilan xabar qiling. -sanız şarti ortidan muloyim savol orqali yeçim sörang.',
      'Report a result with the passive and -miş when it is learned or inferred. State the problem with -sanız and ask for a solution politely.',
      'Страдательная форма с -miş передаёт известный со слов других или по признакам результат. -sanız вводит условие перед вежливой просьбой о решении.',
      'اذكر النتيجة المنقولة أو المستدلّ عليها بالمجهول و-miş. ضع الشرط بـ-sanız ثم اطلب حلًّا بلباقة.',
      'Öğrenilen ya da çıkarılan sonucu edilgen fiil ve -miş ile bildirin. -sanız ile koşulu söyleyip kibarca çözüm isteyin.',
      'Das Passiv mit -miş meldet ein erfahrenes oder erschlossenes Ergebnis. -sanız gibt die Bedingung an, danach folgt die höfliche Bitte.'
    ),
    15: withExample(
      'Habere göre inşaat bitti. Metni anlasam da konuşmak zor. Ne kadar çok çalışırsam o kadar kolaylaşıyor.',
      'Manbani -e göre, yon berişni -sA da va ikki darajaning boğliqligini ne kadar ... o kadar bilan ifodalang.',
      'Use -e göre to attribute a source, -sA da for a concession, and ne kadar ... o kadar to link two degrees.',
      'Источник выражайте с -e göre, уступку — с -sA da, связь двух степеней — с ne kadar ... o kadar.',
      'انسب الخبر إلى مصدره بـ-e göre، وبيّن التنازل بـ-sA da، واربط درجتين بـne kadar ... o kadar.',
      'Kaynağı -e göre, ödünlemeyi -sA da, iki derecenin birlikte değişmesini ne kadar ... o kadar ile anlatın.',
      '-e göre nennt die Quelle, -sA da räumt einen Gegensatz ein, ne kadar ... o kadar verbindet zwei Abstufungen.'
    ),
    16: withExample(
      'Bence erken çıkmak daha iyi. Daha çok vaktim olsa bunu seçerdim. Formu doldurduktan sonra gönderin.',
      'Fikrni bence bilan, farazni -sA va -rdi bilan, ketma-ketlikni -DIktAn sonra bilan bildiring.',
      'Use bence to frame an opinion, -sA and -rdi for a hypothetical result, and -DIktAn sonra to sequence two steps.',
      'Bence вводит мнение, -sA и -rdi — гипотетическое следствие, -DIktAn sonra — порядок двух действий.',
      'استعمل bence لإبداء الرأي و-sA مع -rdi للنتيجة الافتراضية و-DIktAn sonra لترتيب الخطوات.',
      'Görüşü bence, varsayımsal sonucu -sA ve -rdi, iki adımın sırasını -DIktAn sonra ile belirtin.',
      'Bence leitet eine Meinung ein, -sA mit -rdi eine hypothetische Folge. -DIktAn sonra verbindet Schritte in zeitlicher Reihenfolge.'
    ),
    17: withExample(
      'Ekli formu kararlaştırılan tarihe kadar göndermenizi rica ederim.',
      'Rasmiy iltimosda rica ederim ni qöllang. Kararlaştırılan otni aniqlaydi, -e kadar eng oxirgi sanani bildiradi.',
      'Use rica ederim for a formal request. A participle such as kararlaştırılan describes the date, and -e kadar sets the deadline.',
      'Официальная просьба выражается с rica ederim. Причастие kararlaştırılan определяет дату, -e kadar обозначает последний срок.',
      'استعمل rica ederim للطلب الرسمي. يصف kararlaştırılan الموعد بصفة مشتقّة، وتحدّد -e kadar آخر موعد.',
      'Resmî istekte rica ederim kullanın. Kararlaştırılan gibi ortaç ismi niteler, -e kadar son tarihi bildirir.',
      'Rica ederim formuliert eine formelle Bitte. Das Partizip kararlaştırılan beschreibt den Termin, -e kadar setzt die Frist.'
    ),
    18: withExample(
      'Bir örnek eklesek daha anlaşılır olurdu. Önce denesek nasıl olur? Her yeniden başlattığımda aynı hata çıkıyor.',
      'Mulohazani -sek va olurdu bilan yumşating. Nasıl olur taklifni, her ... -dığımda takrorlanuvçi holatni bildiradi.',
      'Soften feedback with -sek and olurdu and suggest a step with nasıl olur. Use her ... -dığımda to explain a repeatable trigger.',
      '-sek и olurdu смягчают замечание, nasıl olur вводит предложение. Her ... -dığımda описывает повторяемое условие.',
      'لطّف الملاحظة بـ-sek وolurdu واقترح خطوة بـnasıl olur. استعمل her ... -dığımda لوصف السبب المتكرّر.',
      'Geri bildirimi -sek ve olurdu ile yumuşatın, nasıl olur ile öneri yapın. Tekrar eden tetikleyiciyi her ... -dığımda ile açıklayın.',
      '-sek und olurdu mildern Rückmeldungen, nasıl olur macht einen Vorschlag. Her ... -dığımda erklärt einen wiederkehrenden Auslöser.'
    ),
    19: withExample(
      'Sonuçlar herkesi temsil etmeyebilir. Oran yüzde üç arttı. Ek süre verilmesi koşuluyla kabul ederim.',
      '-mayabilir xulosani ehtiyotkor qiladi. Yüzde üç arttı miqdorni, yüzde üçe çıktı yakuniy darajani aytadi. Koşuluyla şartni bildiradi.',
      'Use a form like -mayabilir to hedge a claim. Contrast a rise by a percentage with a rise to a percentage. Koşuluyla introduces a condition.',
      '-mayabilir смягчает вывод. Yüzde üç arttı обозначает величину роста, yüzde üçe çıktı — новый уровень. Koşuluyla вводит условие.',
      'خفّف الجزم بصيغة مثل -mayabilir. ميّز بين مقدار الزيادة في yüzde üç arttı والمستوى الجديد في yüzde üçe çıktı. قدّم الشرط بـkoşuluyla.',
      '-mayabilir ile iddiaya ihtiyat katın. Yüzde üç arttı artış miktarını, yüzde üçe çıktı yeni düzeyi bildirir. Koşuluyla bir koşul koyar.',
      '-mayabilir schränkt eine Behauptung ein. Yüzde üç arttı gibt den Zuwachs an, yüzde üçe çıktı das erreichte Niveau. Koşuluyla nennt eine Bedingung.'
    ),
    20: withExample(
      'Yardım et. Yardım edebilir misiniz? Yardımınızı rica ederim. Ne demek istediğinizi anlıyorum, ancak bu sonuçtan emin değilim. İki rapor da sonucu destekliyor, ancak gerekçeleri farklı.',
      'Yaqin buyruq, muloyim savol va rasmiy iltimosni suhbatga moslang. İki rapor da va ancak bilan manbalarni umumlaştiring.',
      'Adapt a familiar command, a polite question, and a formal request to the audience. Use iki rapor da and ancak to synthesize sources.',
      'Выбирайте дружеский императив, вежливый вопрос или официальную просьбу по адресату. İki rapor da и ancak помогают обобщать источники.',
      'كيّف الأمر الودّي والسؤال المهذّب والطلب الرسمي بحسب المخاطَب. استعمل iki rapor da وancak للجمع بين المصادر.',
      'Samimi emri, kibar soruyu ve resmî ricayı muhataba göre seçin. Kaynakları birleştirirken iki rapor da ve ancak gibi ifadeler kullanın.',
      'Passe den vertrauten Imperativ, die höfliche Frage und die formelle Bitte an die Adressaten an. İki rapor da und ancak helfen beim Zusammenführen von Quellen.'
    )
  },
  de: {
    1: withExample(
      'Ich bin Student. Sind Sie Student? Woher kommen Sie?',
      'Taniştirişda sein fe’lini qöllang. Ha-yöq savolida fe’l birinçi keladi. Woher manbani söraydi, Sie esa hurmatni bildiradi.',
      'Use sein to introduce yourself. Put the finite verb first in a yes–no question and after woher in an origin question. Use Sie for polite address.',
      'При знакомстве используйте sein. В общем вопросе глагол стоит первым, в вопросе об исходном месте — после woher. Sie служит для вежливого обращения.',
      'استعمل sein للتعريف بنفسك. قدّم الفعل المصرّف في سؤال نعم أو لا وضعه بعد woher للسؤال عن المنشأ. استعمل Sie للمخاطبة المهذّبة.',
      'Kendinizi tanıtırken sein kullanın. Evet-hayır sorusunda çekimli fiil başa, köken sorusunda woher sonrasına gelir. Kibar hitapta Sie kullanılır.',
      'Verwende sein zur Vorstellung. In Ja-Nein-Fragen steht das finite Verb vorn, in Herkunftsfragen folgt es auf woher. Sie ist die höfliche Anrede.'
    ),
    2: withExample(
      'Ein Buch, das Buch, mein Buch. Öffnen Sie das Buch. Es liegt auf dem Tisch.',
      'Artikl va egalik otning jinsi hamda kelişigiga moslaşadi. Joyda auf dan keyin dativ, hurmatli buyruqda fe’ldan keyin Sie keladi.',
      'Choose an article or possessive that fits the noun’s gender and case. A location with auf takes dative. The polite imperative has the verb followed by Sie.',
      'Артикль или притяжательная форма согласуется с родом и падежом существительного. Место с auf требует дательного. В вежливом императиве Sie стоит после глагола.',
      'اختر أداة أو صيغة ملكية توافق جنس الاسم وحالته. يأخذ auf حالة المجرور غير المباشر في وصف المكان. تأتي Sie بعد فعل الأمر المهذّب.',
      'Tanımlık veya iyelik biçimini ismin cinsiyet ve hâline uydurun. Yer bildiren auf yönelme hâli alır. Kibar emirde fiilden sonra Sie gelir.',
      'Artikel und Possessivformen richten sich nach Genus und Kasus. Beim Ort verlangt auf den Dativ. Im höflichen Imperativ folgt Sie auf das Verb.'
    ),
    3: withExample(
      'Einundzwanzig Bücher. Tausend Euro. Es ist drei Uhr. Es ist kalt.',
      'Qoşma sonda birlik und bilan önlikdan oldin keladi. Soat va ob-havo gaplarida es egadir.',
      'In numbers such as einundzwanzig, say the unit before the tens with und. Use the subject es for time and weather.',
      'В числах вроде einundzwanzig единицы стоят перед десятками и соединяются с ними und. Подлежащее es используется для времени и погоды.',
      'في الأعداد مثل einundzwanzig يسبق الآحاد العشرات، وتربطهما und. استعمل es فاعلًا في تعبيرات الوقت والطقس.',
      'Einundzwanzig gibi sayılarda birler und ile onlardan önce gelir. Saat ve hava ifadelerinde özne es olur.',
      'Bei Zahlen wie einundzwanzig steht der Einer mit und vor dem Zehner. Uhrzeit und Wetter verwenden es als Subjekt.'
    ),
    4: withExample(
      'Bist du zu Hause? Ich wohne nicht hier. Ein Buch, Bücher. Ein Tisch, Tische.',
      'Yaqinlarga du deb ayting. Fe’l yoki gapni nicht bilan inkor qiling. Köplikda turli qöşimçalar va umlaut işlatiladi.',
      'Use du with someone familiar. Nicht negates a verb or part of a clause. Learn plural endings and stem changes with each noun.',
      'С близкими употребляйте du. Nicht отрицает глагол или часть предложения. Запоминайте окончания множественного числа и изменения основы вместе с существительным.',
      'خاطب المقرّب بـdu. تستعمل nicht لنفي الفعل أو جزء من الجملة. تعلّم نهاية الجمع وتغيّر الجذر مع كلّ اسم.',
      'Yakınlara du diye hitap edin. Nicht fiili ya da cümlenin bir bölümünü olumsuzlar. Çoğul ekini ve kök değişimini isimle birlikte öğrenin.',
      'Du passt zur vertrauten Anrede. Nicht verneint ein Verb oder einen Satzteil. Lerne Pluralendung und Stammänderung mit dem Nomen.'
    ),
    5: withExample(
      'Ich gehe meistens zu Fuß, aber heute bin ich müde.',
      'Odatni Präsens va meistens bilan ayting. Aber dan keyin heute birinçi örinda, bin ikkinçi örinda keladi.',
      'Use the present and a frequency word for a routine. After aber, heute takes the first position and the finite verb bin the second.',
      'Привычка выражается настоящим временем и наречием частоты. После aber heute занимает первую позицию, спрягаемое bin — вторую.',
      'استعمل المضارع وظرف التكرار للعادة. بعد aber يأتي heute في الموضع الأول ويأتي الفعل المصرّف bin في الموضع الثاني.',
      'Alışkanlık için şimdiki biçimi ve sıklık zarfını kullanın. Aber sonrasında heute birinci, çekimli bin ikinci sıradadır.',
      'Eine Gewohnheit steht im Präsens mit einem Häufigkeitsadverb. Nach aber besetzt heute die erste Position, das finite bin die zweite.'
    ),
    6: withExample(
      'Ein Kilo Äpfel, bitte. Nehmen Sie den Teig.',
      'Miqdorni ölçov birikmasi bilan bildiring. Erkak jinsdagi töldiruvçida der artikli den şakliga ötadi. Muloyim buyruqda Sie ni qöying.',
      'Give a measure for food quantities. The masculine article changes from der to den for the direct object. Use verb plus Sie for a polite command.',
      'Количество продуктов обозначайте мерой. У прямого дополнения мужского рода der меняется на den. В вежливом указании после глагола ставится Sie.',
      'اذكر مقدار الطعام بوحدة قياس. تتحوّل der إلى den مع المفعول المباشر المذكّر. ضع Sie بعد الفعل في الأمر المهذّب.',
      'Yiyecek miktarını ölçüyle verin. Eril doğrudan nesnede der, den olur. Kibar emirde fiilden sonra Sie getirin.',
      'Eine Maßangabe beziffert die Lebensmittelmenge. Beim direkten maskulinen Objekt wird der zu den. Im höflichen Imperativ folgt Sie auf das Verb.'
    ),
    7: withExample(
      'Könnte ich etwas Tee ohne Zucker haben? Ich hätte gern ein Stück Brot.',
      'Könnte yoki hätte gern bilan iltimosni yumşating. Etwas va ein Stück miqdorni, ohne tarkibning yöqligini bildiradi.',
      'Soften an order with könnte or hätte gern. Use etwas or ein Stück for a portion and ohne to exclude an ingredient.',
      'Смягчайте заказ с könnte или hätte gern. Etwas и ein Stück обозначают порцию, ohne — отсутствие ингредиента.',
      'لطّف الطلب بـkönnte أو hätte gern. استعمل etwas أو ein Stück للمقدار وohne لاستثناء مكوّن.',
      'Siparişi könnte veya hätte gern ile yumuşatın. Etwas ve ein Stück miktar, ohne bir malzemenin olmamasını bildirir.',
      'Könnte und hätte gern mildern die Bestellung. Etwas und ein Stück nennen eine Menge, ohne schließt eine Zutat aus.'
    ),
    8: withExample(
      'Welcher Bus fährt ins Zentrum? Steigen Sie an der dritten Haltestelle aus. Der Bus kommt aus der Stadt.',
      'In bilan jönalişda akkuzativ, joyda dativ keladi. Aus çiqiş joyida dativni oladi. Welcher va tartib son otga moslaşadi.',
      'With in, use accusative for a destination and dative for location. Aus takes dative for origin. Welcher and ordinals agree with the noun.',
      'После in направление требует винительного, место — дательного. Aus для исходной точки требует дательного. Welcher и порядковые числительные согласуются с существительным.',
      'استعمل النصب مع in للوجهة والمجرور غير المباشر للمكان. تأخذ aus هذه الحالة للمنطلق. طابق welcher والعدد الترتيبي مع الاسم.',
      'In hedef bildirirken belirtme, yer bildirirken yönelme hâli alır. Aus çıkış noktasında yönelme hâli ister. Welcher ve sıra sayısı isme uyar.',
      'In verlangt beim Ziel den Akkusativ, beim Ort den Dativ. Aus verlangt den Dativ. Welcher und Ordnungszahlen richten sich nach dem Nomen.'
    ),
    9: withExample(
      'Ich rufe Sie morgen an, weil ich heute beschäftigt bin. Ich schicke Ihnen eine Nachricht. Kommst du am Sonntag? Möchten Sie am Sonntag kommen?',
      'Morgen hozirgi zamondagi rejani kelajakka boğlaydi. Weil bilan tuslangan fe’l ergaş gap oxiriga ötadi. Ihnen oluvçini bildiradi.',
      'A future time word can accompany the present for a plan. After weil, move the finite verb to the end. Ihnen is the polite dative recipient.',
      'Слово времени позволяет обозначить будущий план настоящим временем. После weil спрягаемый глагол уходит в конец. Ihnen — вежливая форма получателя в дательном падеже.',
      'يمكن ذكر الخطّة المستقبلية بالمضارع مع ظرف زمن. ضع الفعل المصرّف في آخر جملة weil. تدلّ Ihnen على المتلقّي في المخاطبة المهذّبة.',
      'Gelecek zaman sözcüğü planı şimdiki biçimle anlatmaya yarar. Weil yan cümlesinde çekimli fiil sona gider. Ihnen kibar alıcı biçimidir.',
      'Ein Zeitwort kann eine Planung im Präsens ausdrücken. Im weil-Satz steht das finite Verb am Ende. Ihnen ist der höfliche Dativ für den Empfänger.'
    ),
    10: withExample(
      'Seit zwei Tagen tut mir der Rücken weh. Sie müssen einen Termin vereinbaren. Kommen Sie nicht zu spät.',
      'Davom etayotgan holatni seit va Präsens bilan ayting. Mir oğriqni his qilayotgan odamga işora qiladi. Müssen zaruratni bildiradi, nicht esa buyruqni inkor qiladi.',
      'Use seit and the present for an ongoing symptom. Mir is the dative experiencer. Müssen expresses an obligation and nicht can negate a command.',
      'Продолжающийся симптом выражайте настоящим временем с seit. Mir — дательный того, кто испытывает боль. Müssen выражает обязанность, nicht отрицает указание.',
      'استعمل seit والمضارع للعرض المستمرّ. تدلّ mir على من يشعر بالألم. تعبّر müssen عن الإلزام ويمكن لـnicht نفي الأمر.',
      'Süren belirti için seit ve şimdiki biçimi kullanın. Mir ağrıyı hisseden kişiyi gösterir. Müssen gereklilik bildirir, nicht emri olumsuz yapabilir.',
      'Seit mit Präsens beschreibt eine andauernde Beschwerde. Mir ist der Dativ der betroffenen Person. Müssen drückt eine Pflicht aus, nicht verneint eine Anweisung.'
    ),
    11: withExample(
      'Haben Sie ein kleineres Gerät? Wenn es nicht funktioniert, kann ich es zurückgeben? Ich bin hier, um es umzutauschen.',
      'Qiyosiy sifat ham otga moslaşadi. Wenn bilan şartni, um ... zu bilan maqsadni bildiring.',
      'Give a comparative adjective its usual ending before a noun. Use wenn for the condition and um ... zu to state the purpose.',
      'Сравнительное прилагательное перед существительным получает обычное окончание. Wenn вводит условие, um ... zu — цель.',
      'أعطِ صفة المقارنة نهايتها المعتادة قبل الاسم. استعمل wenn للشرط وum ... zu للغرض.',
      'İsim önündeki karşılaştırma sıfatına olağan sıfat ekini getirin. Wenn koşul, um ... zu amaç bildirir.',
      'Auch ein Komparativ vor dem Nomen bekommt die Adjektivendung. Wenn leitet die Bedingung ein, um ... zu den Zweck.'
    ),
    12: withExample(
      'Der Zug wurde gestrichen. Wenn sich der nächste Zug verspätet, sagen Sie mir, wo ich warten kann.',
      'E’londa werden va sifatdoşdan majhul nisbat yasang. Wenn şartni, wo bilvosita savolni bildiradi. Ergaş gapda tuslangan fe’l oxirda keladi.',
      'Use werden plus a past participle for a passive announcement. Use wenn for a real condition and put the finite verb at the end of the embedded wo question.',
      'Для объявления используйте пассив с werden и причастием. Wenn вводит реальное условие. В косвенном вопросе с wo спрягаемый глагол стоит в конце.',
      'استعمل werden مع اسم المفعول لبناء المبني للمجهول في الإعلان. ضع الشرط الممكن بـwenn والفعل المصرّف في آخر السؤال غير المباشر بـwo.',
      'Duyuruda werden ve geçmiş zaman ortacıyla edilgen kurun. Gerçek koşulu wenn ile, dolaylı wo sorusunu fiil sonda olacak biçimde verin.',
      'Werden mit Partizip Perfekt bildet das Vorgangspassiv. Wenn leitet eine reale Bedingung ein. In der indirekten Frage mit wo steht das finite Verb am Ende.'
    ),
    13: withExample(
      'Während ich wartete, fing es an zu regnen. Früher gingen wir zu Fuß. Das Geschäft hatte schon geschlossen.',
      'Während fonni, früher avvalgi odatni bildiradi. Hatte yoki war va sifatdoş undan oldin tugagan işni aytadi.',
      'Use während for the background and früher for an old habit. Form an earlier completed event with hatte or war plus the participle.',
      'Während задаёт фон, früher — прежнюю привычку. Для ещё более раннего завершённого события используйте hatte или war с причастием.',
      'استعمل während للخلفية وfrüher للعادة السابقة. عبّر عن الحدث الأسبق المكتمل بـhatte أو war مع اسم المفعول.',
      'Arka plan için während, eski alışkanlık için früher kullanın. Önceden tamamlanmış olayı hatte veya war ile ortaç kurarak anlatın.',
      'Während gibt den Hintergrund an, früher die ehemalige Gewohnheit. Hatte oder war mit Partizip Perfekt bezeichnet das davor abgeschlossene Ereignis.'
    ),
    14: withExample(
      'Das Paket ist zugestellt. Wenn Sie es nicht finden, könnten Sie Ersatz schicken?',
      'Sein va sifatdoş tugagan natijani bildiradi. Wenn şartdan keyin könnten Sie yeçim uçun muloyim iltimos tuzadi.',
      'Use sein plus a participle for a resulting state. State the problem with wenn and request a solution with könnten Sie.',
      'Sein с причастием сообщает о результате. Wenn вводит условие, könnten Sie смягчает просьбу о решении.',
      'اذكر الحالة الناتجة باستعمال sein مع اسم المفعول. اذكر المشكلة بـwenn واطلب حلًّا بـkönnten Sie.',
      'Tamamlanmış durumu sein ve ortaçla belirtin. Wenn ile sorunu koşula bağlayın, könnten Sie ile kibarca çözüm isteyin.',
      'Sein mit Partizip bildet das Zustandspassiv. Wenn leitet die Bedingung ein, könnten Sie eine höfliche Bitte um Abhilfe.'
    ),
    15: withExample(
      'Laut dem Bericht sind die Arbeiten abgeschlossen. Obwohl ich den Text verstehe, fällt mir das Sprechen schwer. Je mehr ich übe, desto leichter wird es.',
      'Laut manbaga işora qiladi, obwohl zid holatni beradi. Je ... desto birga özgaradigan darajalarni boğlaydi.',
      'Attribute a claim with laut, concede a point with obwohl, and link changes with je ... desto.',
      'Laut вводит источник, obwohl — уступку, je ... desto связывает изменения.',
      'انسب القول إلى مصدره بـlaut، وبيّن التنازل بـobwohl، واربط التغيّرات بـje ... desto.',
      'Kaynağı laut, ödünlemeyi obwohl, bağlantılı değişimleri je ... desto ile verin.',
      'Laut nennt die Quelle, obwohl räumt einen Gegensatz ein und je ... desto verbindet Veränderungen.'
    ),
    16: withExample(
      'Meiner Meinung nach sollten wir früher losfahren. Ich würde das wählen, wenn ich mehr Zeit hätte. Sobald Sie das Formular ausgefüllt haben, schicken Sie es ab.',
      'Meiner Meinung nach fikrni, würde va hätte farazni bildiradi. Qadamlar ketma-ketligini sobald yoki bevor bilan ifodalang.',
      'State a view with meiner Meinung nach. Use würde and hätte for a hypothetical, and sobald or bevor for the sequence of steps.',
      'Выражайте мнение с meiner Meinung nach. Würde и hätte задают гипотезу, sobald и bevor — порядок действий.',
      'أبدِ الرأي بـmeiner Meinung nach. استعمل würde وhätte للافتراض وsobald أو bevor لترتيب الخطوات.',
      'Görüş için meiner Meinung nach, varsayım için würde ve hätte, adımların sırası için sobald veya bevor kullanın.',
      'Meiner Meinung nach leitet die Haltung ein. Würde und hätte bilden den Konjunktiv II für eine Hypothese. Sobald und bevor ordnen die Schritte.'
    ),
    17: withExample(
      'Ich bitte Sie, das beigefügte Formular bis Freitag zurückzusenden.',
      'Ich bitte Sie rasmiy iltimosni bildiradi. Beigefügte otga mos sifatdoş, bis oxirgi muddatdir.',
      'Use ich bitte Sie for a formal request. A participle such as beigefügte takes an adjective ending, and bis gives the deadline.',
      'Для официальной просьбы подходит ich bitte Sie. Причастие beigefügte получает окончание прилагательного. Bis обозначает крайний срок.',
      'استعمل ich bitte Sie للطلب الرسمي. يأخذ اسم المفعول مثل beigefügte نهاية الصفة. وتحدّد bis آخر موعد.',
      'Resmî isteği ich bitte Sie ile kurun. Beigefügte gibi ortaç sıfat eki alır. Bis son tarihi gösterir.',
      'Ich bitte Sie eröffnet eine formelle Bitte. Ein Partizip wie beigefügte bekommt eine Adjektivendung. Bis setzt die Frist.'
    ),
    18: withExample(
      'Mit einem Beispiel wäre es verständlicher. Wie wäre es, wenn wir es zuerst testen? Immer wenn ich es neu starte, tritt derselbe Fehler auf.',
      'Wäre bilan mulohazani yumşating. Wie wäre es, wenn taklifni, immer wenn qayta yuz beradigan xatoni bayon qiladi.',
      'Soften feedback with wäre and propose a step with wie wäre es, wenn. Use immer wenn to report a reproducible error.',
      'Wäre смягчает замечание, wie wäre es, wenn формулирует предложение. Immer wenn описывает условие воспроизводимой ошибки.',
      'لطّف الملاحظة بـwäre واقترح خطوة بـwie wäre es, wenn. استعمل immer wenn لوصف خطأ يتكرّر عند سبب محدّد.',
      'Geri bildirimi wäre ile yumuşatın ve wie wäre es, wenn ile öneri yapın. Immer wenn yinelenebilen hatanın koşulunu bildirir.',
      'Wäre mildert Rückmeldungen, wie wäre es, wenn macht einen Vorschlag. Immer wenn beschreibt einen reproduzierbaren Fehler.'
    ),
    19: withExample(
      'Die Ergebnisse spiegeln möglicherweise nicht alle Meinungen wider. Der Anteil stieg um drei Prozentpunkte. Ich stimme zu, sofern wir mehr Zeit bekommen.',
      'Möglicherweise xulosani ehtiyotkor qiladi. Um miqdorni, auf yakuniy darajani, sofern kelişuv şartini bildiradi.',
      'Qualify a claim with möglicherweise and a commitment with sofern. Um gives the size of a change and auf its endpoint.',
      'Смягчайте утверждение с möglicherweise, а согласие оговаривайте через sofern. Um обозначает величину изменения, auf — достигнутый уровень.',
      'خفّف الجزم بـmöglicherweise واربط الموافقة بشرط بـsofern. تدلّ um على مقدار التغيّر وauf على نهايته.',
      'İddiayı möglicherweise ile sınırlandırın, taahhüdü sofern ile koşula bağlayın. Um değişimin miktarını, auf ulaşılan düzeyi bildirir.',
      'Möglicherweise schränkt die Aussage ein, sofern die Zusage. Um bezeichnet die Größe der Änderung, auf den erreichten Wert.'
    ),
    20: withExample(
      'Hilf mir bitte. Könnten Sie mir helfen? Ich bitte Sie um Unterstützung. Ich verstehe Ihren Standpunkt. Vielleicht lässt sich das auch anders deuten. Beide Berichte stützen das Ergebnis, obwohl ihre Begründungen voneinander abweichen.',
      'Du, muloyim Sie va rasmiy sörov şakllarini vaziyatga moslang. Stützen va voneinander abweichen manbalarni umumlaştirişga yordam beradi.',
      'Adapt a du request, a polite Sie question, and a formal formula to the audience. Stützen and voneinander abweichen help relate findings from different sources.',
      'Подбирайте просьбу на du, вежливый вопрос на Sie или официальную формулу по адресату. Stützen и voneinander abweichen связывают выводы разных источников.',
      'كيّف الطلب بصيغة du والسؤال بصيغة Sie والعبارة الرسمية بحسب المخاطَب. تساعد stützen وvoneinander abweichen في الجمع بين نتائج المصادر.',
      'Du ile samimi istek, Sie ile kibar soru ve resmî kalıp arasından seçim yapın. Stützen ve voneinander abweichen kaynak sonuçlarını birleştirmeye yarar.',
      'Passe du-Bitte, höfliche Sie-Frage und formelle Wendung an die Situation an. Stützen und voneinander abweichen helfen, verschiedene Berichte zusammenzuführen.'
    )
  }
};

// Phrase IDs refer to the catalog. These hints are separate from entry.usage.
export const phraseGrammarHints = {
  'greetings-1': {
    uz: text(
      'Salom! kundalik salomlaşuvdir. Şu darsdagi Qalaysiz? esa -siz bilan hurmatni bildiradi.',
      'Salom! is an everyday greeting. The same lesson follows it with Qalaysiz?, whose -siz addresses the listener politely.',
      'Salom! — повседневное приветствие. В том же уроке Qalaysiz? содержит вежливое обращение на -siz.',
      'Salom! تحيّة يومية. وتدلّ -siz في Qalaysiz? في الدرس نفسه على مخاطبة مهذّبة.',
      'Salom! gündelik bir selamdır. Aynı dersteki Qalaysiz? ifadesinde -siz kibar hitabı gösterir.',
      'Salom! ist ein alltäglicher Gruß. Das -siz in Qalaysiz? aus derselben Lektion drückt eine höfliche Anrede aus.'
    ),
    ru: text(
      'Привет! yaqinlar orasidagi salomlaşuv. Как у вас дела? dagi вас hurmat bilan murojaat qilişga mos.',
      'Привет! is a familiar greeting. Вас in Как у вас дела? fits polite address to someone you know less well.',
      'Привет! уместно в неформальном общении. Вас в вопросе Как у вас дела? подходит для вежливого обращения к малознакомому человеку.',
      'Привет! تحيّة غير رسمية. وتناسب вас في Как у вас дела? مخاطبة شخص لا تعرفه عن قرب بلباقة.',
      'Привет! samimi bir selamdır. Как у вас дела? ifadesindeki вас, daha az tanıdığınız kişiye kibarca hitap etmeye uygundur.',
      'Привет! ist ein vertrauter Gruß. Вас in Как у вас дела? eignet sich zur höflichen Anrede einer weniger vertrauten Person.'
    ),
    de: text(
      'Hallo! kundalik salomlaşuvda keng tarqalgan. Wie geht es Ihnen? dagi Ihnen hurmatli Sie ning dativ şaklidir.',
      'Hallo! is an everyday greeting. Ihnen in Wie geht es Ihnen? is the dative form of polite Sie.',
      'Hallo! — повседневное приветствие. Ihnen в Wie geht es Ihnen? — дательный падеж вежливого Sie.',
      'Hallo! تحيّة يومية. وIhnen في Wie geht es Ihnen? صيغة Sie المهذّبة في حالة المجرور غير المباشر.',
      'Hallo! gündelik bir selamdır. Wie geht es Ihnen? ifadesindeki Ihnen, kibar Sie zamirinin yönelme hâlidir.',
      'Hallo! ist ein alltäglicher Gruß. Ihnen in Wie geht es Ihnen? ist der Dativ der höflichen Anrede Sie.'
    )
  },
  'greetings-3': {
    en: text(
      'You yaqin va rasmiy suhbatda bir xil. Hol-ahvolni bu yerda How va egadan oldingi are bilan söraysiz.',
      'You serves both familiar and formal address. Ask about someone’s condition with how and put are before you.',
      'You подходит для дружеского и официального обращения. В вопросе о самочувствии после how глагол are стоит перед you.',
      'تصلح you في الخطاب الودّي والرسمي. اسأل عن الحال بـhow وضع are قبل you.',
      'You hem samimi hem resmî hitapta kullanılır. Hâl hatır sorarken how ile başlayın, are fiilini you önüne alın.',
      'You passt zur vertrauten und formellen Anrede. Die Frage nach dem Befinden beginnt mit how, gefolgt von are vor you.'
    ),
    ar: withExample(
      'كَيْفَ حَالُكَ؟ كَيْفَ حَالُكِ؟',
      'Bitta suhbatdoşga hol-ahvol söraganda حال sözining oxiridagi -ka erkakka, -ki ayolga qaratiladi.',
      'Ask one person how they are. The suffix on حال is -ka for a man and -ki for a woman.',
      'При обращении к одному человеку суффикс у حال будет -ka для мужчины и -ki для женщины.',
      'اسأل شخصًا واحدًا عن حاله. تأتي الكاف في حالُكَ مفتوحة للمذكّر وفي حالُكِ مكسورة للمؤنّث.',
      'Tek kişiye hâl hatır sorarsınız. حال sonundaki ek erkeğe -ka, kadına -ki olur.',
      'Die Frage richtet sich an eine Person. Das Suffix an حال lautet -ka für einen Mann und -ki für eine Frau.'
    ),
    tr: text(
      'Merhaba! hammaga mos salom. Nasılsınız? dagi -sınız bir kişiga hurmat bilan yoki bir neça kişiga murojaatni bildiradi.',
      'Merhaba! is a general greeting. The -sınız in Nasılsınız? addresses one person politely or several people.',
      'Merhaba! — универсальное приветствие. Окончание -sınız в Nasılsınız? служит для вежливого обращения к одному человеку или обращения к нескольким.',
      'Merhaba! تحيّة عامّة. وتدلّ -sınız في Nasılsınız? على خطاب شخص واحد بلباقة أو خطاب عدّة أشخاص.',
      'Merhaba! genel bir selamdır. Nasılsınız? ifadesindeki -sınız tek kişiye kibarca veya birden çok kişiye hitap eder.',
      'Merhaba! ist ein allgemeiner Gruß. -sınız in Nasılsınız? spricht eine Person höflich oder mehrere Personen an.'
    )
  },
  'introductions-5': {
    en: text(
      'I’m — I am ning qisqa şakli. Student sanaladigan birlik ot bölgani uçun a artiklini oladi.',
      'I’m contracts I am. Use a because student is a singular count noun naming a role.',
      'I’m — сокращение I am. С артиклем a употребляется исчисляемое существительное student в единственном числе.',
      'I’m اختصار لـI am. استعمل a مع student لأنّه اسم مفرد معدود يدلّ على صفة الشخص.',
      'I’m, I am ifadesinin kısaltmasıdır. Student tekil sayılabilir bir isim olduğu için a kullanılır.',
      'I’m ist die Kurzform von I am. Das zählbare Nomen student steht hier im Singular mit a.'
    ),
    ar: withExample(
      'أنا طالب. أنا طالبة.',
      'Hozirgi zamonda أنا bilan ot-kesim be fe’lisiz keladi. Gapiruvçiga qarab طالب yoki طالبة tanlanadi.',
      'The present-tense nominal sentence joins أنا directly to the predicate. Choose طالب or طالبة according to the speaker.',
      'В настоящем времени أنا непосредственно сочетается с именным сказуемым. Выбор طالب или طالبة зависит от говорящего.',
      'يرتبط أنا بخبر اسمي في الحاضر. اختر طالب أو طالبة بحسب جنس المتكلّم.',
      'Şimdiki isim cümlesinde أنا doğrudan yükleme bağlanır. Konuşana göre طالب veya طالبة seçilir.',
      'أنا verbindet sich im Präsens direkt mit dem Prädikatsnomen. Wähle طالب oder طالبة passend zur sprechenden Person.'
    ),
    tr: text(
      'Öğrenciyim = öğrenci + -yim. Ot-kesimdagi -yim birinçi şaxsni bildiradi, -y- ikki unlini ajratadi.',
      'Öğrenciyim combines öğrenci with the first-person ending -yim. The buffer y follows the vowel at the end of öğrenci.',
      'В öğrenciyim к öğrenci добавлено личное окончание -yim. Соединительное y появляется после гласного в конце öğrenci.',
      'تجمع öğrenciyim بين öğrenci ولاحقة المتكلّم -yim. تدخل y بعد الحركة التي ينتهي بها öğrenci.',
      'Öğrenciyim, öğrenci ve birinci tekil kişi eki -yim ile kurulur. Araya y girmesinin nedeni öğrenci sözcüğünün ünlüyle bitmesidir.',
      'Öğrenciyim verbindet öğrenci mit der Endung -yim für die erste Person Singular. Das y steht nach dem Endvokal von öğrenci.'
    )
  },
  'numbers-5': {
    uz: text(
      'Raqamni sözidagi -ni suhbatda allaqaçon ma’lum bölgan raqamni töldiruvçi sifatida belgilaydi.',
      'The -ni in raqamni marks the particular number the speakers are already discussing as the direct object.',
      'Суффикс -ni в raqamni отмечает конкретный номер, о котором уже говорят, как прямое дополнение.',
      'تدلّ -ni في raqamni على أنّ الرقم المحدّد في الحديث مفعول به مباشر.',
      'Raqamni sözcüğündeki -ni, konuşmada belirli olan numarayı doğrudan nesne olarak işaretler.',
      'Das -ni in raqamni kennzeichnet die bereits besprochene Nummer als direktes Objekt.'
    ),
    tr: text(
      'Numarayı = numara + -(y)I. Oxirgi a tuşum qöşimçasida ı ni tanlaydi. Y ikki unlini ajratadi.',
      'Numarayı is numara plus the specific-object suffix -(y)I. The last a selects ı and y separates the two vowels.',
      'В numarayı к numara добавлен показатель конкретного дополнения -(y)I. Последнее a выбирает ı, а y разделяет гласные.',
      'تجمع numarayı بين numara ولاحقة المفعول المحدّد -(y)I. تقتضي a الأخيرة الصيغة ı، وتفصل y بين الحركتين.',
      'Numarayı, numara ile belirtme eki -(y)I birleşimidir. Son a, ı biçimini seçer. y iki ünlüyü ayırır.',
      'Numarayı verbindet numara mit der Objektsendung -(y)I. Das letzte a verlangt ı, und y trennt die Vokale.'
    )
  },
  'numbers-6': {
    ar: text(
      'اكتب fe’li ك–ت–ب ildizidan tuzilgan. Oxiridagi ـه oldin tilga olingan الرقم ga qaytadi.',
      'اكتب is an imperative from the root ك–ت–ب. The attached ـه refers back to the previously mentioned الرقم.',
      'Императив اكتب образован от корня ك–ت–ب. Суффикс ـه указывает на ранее упомянутое الرقم.',
      'اكتب فعل أمر من الجذر ك–ت–ب. وتعود الهاء المتّصلة على الرقم المذكور من قبل.',
      'اكتب, ك–ت–ب kökünden bir emirdir. Sondaki ـه daha önce söylenen الرقم sözcüğüne döner.',
      'اكتب ist ein Imperativ aus der Wurzel ك–ت–ب. Das angehängte ـه verweist auf die zuvor genannte Nummer الرقم.'
    ),
    de: text(
      'Birinçi Sie hurmatli suhbatdoş. Kiçik harfli sie die Nummer ga qaytadi. Aufschreiben ajraladigan fe’l, şuning uçun auf oxirda turadi.',
      'Capitalized Sie addresses the listener politely. Lowercase sie refers to die Nummer. Auf is the separable part of aufschreiben and stands at the end.',
      'Sie с прописной буквы — вежливое обращение. Строчное sie отсылает к die Nummer. Приставка auf отделяется от aufschreiben и стоит в конце.',
      'تخاطب Sie المكتوبة بحرف كبير المستمع بلباقة. وتعود sie الصغيرة على die Nummer. ينفصل auf عن aufschreiben ويأتي في الآخر.',
      'Büyük harfli Sie kibar hitaptır. Küçük sie, die Nummer sözcüğüne döner. Auf, aufschreiben fiilinin ayrılabilen parçası olarak sonda yer alır.',
      'Sie mit Großbuchstaben spricht die Person höflich an. Das kleingeschriebene sie bezieht sich auf die Nummer. Auf ist der abtrennbare Teil von aufschreiben und steht am Ende.'
    )
  },
  'where-things-are-2': {
    uz: text(
      'Stol ostida birikmasida ost sözi -i egalik va -da örin-payt qöşimçalarini oladi.',
      'In stol ostida, ost takes the possessive ending -i and then the location ending -da.',
      'В stol ostida к ost добавляются притяжательный суффикс -i и затем местный суффикс -da.',
      'في stol ostida يأخذ ost لاحقة الملكية -i ثمّ لاحقة المكان -da.',
      'Stol ostida ifadesinde ost, önce iyelik eki -i, ardından bulunma eki -da alır.',
      'In stol ostida erhält ost erst die Possessivendung -i und dann die Ortsendung -da.'
    ),
    ru: text(
      'Под столом turgan joyni bildiradi. Столом творительный kelişigida. Harakat jönalişi под стол bilan aytiladi.',
      'Под столом describes a fixed location and uses the instrumental. Под стол with the accusative describes movement to that position.',
      'Под столом обозначает место и требует творительного падежа. Под стол с винительным обозначает направление движения.',
      'يدلّ под столом على موقع ثابت ويستعمل حالة الآلة. ويدلّ под стол مع النصب على الحركة نحو ذلك الموقع.',
      'Под столом sabit yeri belirtir ve araç hâlini alır. Belirtme hâlindeki под стол o konuma doğru hareketi anlatır.',
      'Под столом beschreibt einen festen Ort und steht im Instrumental. Под стол im Akkusativ bezeichnet eine Bewegung dorthin.'
    ),
    tr: text(
      'Masanın qaratqiç şaklida. Altında da -ı egalikni, -da joyni bildiradi. Ularni -n- boğlaydi.',
      'Masanın is genitive. In altında, alt takes possessive -ı, then the connecting n and the locative -da.',
      'Masanın стоит в родительном падеже. В altında к alt добавляются притяжательное -ı, соединительное n и местное -da.',
      'تأتي masanın في حالة الإضافة. ويأخذ alt في altında لاحقة الملكية -ı ثمّ n الواصلة ولاحقة المكان -da.',
      'Masanın tamlayan hâlindedir. Altında sözcüğünde alt, iyelik -ı, kaynaştırma n ve bulunma -da eklerini alır.',
      'Masanın steht im Genitiv. In altında erhält alt das Possessivsuffix -ı, danach das verbindende n und die Ortsendung -da.'
    ),
    de: text(
      'Unter dem Tisch joyni bildiradi va dativni oladi. Stol ostiga harakatni unter den Tisch bilan ayting.',
      'Unter dem Tisch describes location and takes the dative. Unter den Tisch takes the accusative for movement into that position.',
      'Unter dem Tisch обозначает место и требует дательного. Unter den Tisch с винительным выражает движение под стол.',
      'يدلّ unter dem Tisch على المكان ويأخذ حالة المجرور غير المباشر. ويأخذ unter den Tisch النصب للحركة إلى ذلك الموضع.',
      'Unter dem Tisch sabit yeri bildirir ve yönelme hâlini alır. Unter den Tisch belirtme hâliyle o konuma hareketi anlatır.',
      'Unter dem Tisch beschreibt einen Ort und steht im Dativ. Unter den Tisch steht bei einer Bewegung dorthin im Akkusativ.'
    )
  },
  'home-chores-1': {
    ar: text(
      'الأطباق — طبق ning içki şakli özgarib yasalgan köpligi. كلّ يوم işning har kuni takrorlanişini bildiradi.',
      'الأطباق is the broken plural of طبق, with a change inside the word. كلّ يوم makes the action a daily routine.',
      'الأطباق — ломаное множественное число от طبق с изменением внутри слова. كلّ يوم указывает на ежедневную привычку.',
      'الأطباق جمع تكسير لـطبق، إذ يتغيّر بناء الكلمة من الداخل. وتشير كلّ يوم إلى عادة يومية.',
      'الأطباق, طبق sözcüğünün iç yapısı değişmiş kırık çoğuludur. كلّ يوم eylemin her gün yapıldığını belirtir.',
      'الأطباق ist der gebrochene Plural von طبق mit veränderter Wortform. كلّ يوم macht daraus eine tägliche Gewohnheit.'
    )
  },
  'apartment-4': {
    ar: text(
      'كرسيّان “ikkita stul” degan ikkilik şakl. Bu gapda -ان, tuşum yoki qaratqiçda -ين keladi.',
      'كرسيّان is the nominative dual for two chairs. The dual ending changes to -ين in accusative or genitive contexts.',
      'كرسيّان — именительный двойственного числа «два стула». В винительном и родительном двойственное число получает -ين.',
      'كرسيّان مثنّى مرفوع بالألف. ويصبح كرسيّين بالياء في حالتي النصب والجرّ.',
      'كرسيّان iki sandalyeyi belirten yalın ikil biçimdir. Belirtme ve tamlayan durumlarında ikil eki -ين olur.',
      'كرسيّان ist der Nominativ Dual für zwei Stühle. Im Akkusativ oder Genitiv steht die Dualendung -ين.'
    ),
    tr: text(
      'İki sandalye birikmasida sandalye sondan keyin birlikda qoladi. Var stullarning borligini bildiradi.',
      'Sandalye stays singular after iki. Var states that the chairs are there.',
      'После iki существительное sandalye остаётся в единственном числе. Var сообщает о наличии стульев.',
      'يبقى sandalye مفردًا بعد iki. وتفيد var وجود الكرسيّين.',
      'İki sonrasında sandalye tekil kalır. Var, sandalyelerin orada bulunduğunu bildirir.',
      'Sandalye bleibt nach iki im Singular. Var drückt aus, dass die Stühle vorhanden sind.'
    )
  },
  'market-1': {
    ar: text(
      'Kilogramm miqdori التفّاح bilan من orqali boğlanadi. من فضلك bozordagi iltimosni xuşmuomala qiladi.',
      'من connects the measure كيلوغرامًا to التفّاح. من فضلك makes the market request courteous.',
      'من связывает меру كيلوغرامًا с التفّاح. من فضلك делает просьбу на рынке вежливой.',
      'تصل من مقدار كيلوغرامًا بالتفّاح. وتلطّف من فضلك الطلب في السوق.',
      'من, كيلوغرامًا ölçüsünü التفّاح sözcüğüne bağlar. من فضلك pazardaki ricayı yumuşatır.',
      'من verbindet die Maßangabe كيلوغرامًا mit التفّاح. من فضلك macht die Bitte auf dem Markt höflich.'
    )
  },
  'meal-5': {
    ar: text(
      'ملعقتين ikkita qoşiqni bildiradi. إحضار dan keyin ikkilikning -ين şakli keladi. ملعقتان ega vazifasida kelişi mumkin.',
      'ملعقتين means two spoons. It takes the dual ending -ين after إحضار here. ملعقتان can be used as a nominative subject.',
      'ملعقتين означает «две ложки». После إحضار здесь используется двойственное окончание -ين. ملعقتان может быть подлежащим в именительном падеже.',
      'ملعقتين تدلّ على ملعقتين اثنتين، وتأتي بالياء هنا بعد إحضار. أمّا ملعقتان فهي الصيغة المرفوعة التي يمكن استعمالها مبتدأً.',
      'ملعقتين iki kaşık demektir. Burada إحضار sonrasında ikil -ين biçimi kullanılır. ملعقتان yalın özne olarak kullanılabilir.',
      'ملعقتين bedeutet „zwei Löffel“. Hier steht nach إحضار die Dualendung -ين. ملعقتان kann im Nominativ als Subjekt stehen.'
    ),
    ru: text(
      'Ложка ayol jinsda, şuning uçun две keladi. Ложки bu yerda qaratqiç kelişigidagi birlik şakli.',
      'Ложка is feminine, so use две. Here ложки is the genitive singular after that numeral.',
      'Ложка женского рода, поэтому употребляется две. Ложки после этого числительного — форма родительного единственного числа.',
      'Ложка اسم مؤنّث، لذلك تأتي معه две. وصيغة ложки هنا مفردة في حالة الإضافة بعد العدد.',
      'Ложка dişil olduğu için две kullanılır. Bu sayıdan sonra ложки tamlayan hâlinin tekil biçimidir.',
      'Ложка ist feminin und nimmt daher две. Ложки steht nach dieser Zahl im Genitiv Singular.'
    )
  },
  'hosting-meal-1': {
    ar: withExample(
      'تعالَ، تعالَيْ، تعالَوْا.',
      'تعالَ bir erkakka aytiladigan buyruq şakli. Keçki ovqatga taklif ohangni yumşatadi. Bir ayolga تعالَيْ, guruhga تعالَوْا deyiladi.',
      'تعالَ addresses one man. The dinner invitation makes the imperative hospitable. Use تعالَيْ for one woman and تعالَوْا for a group.',
      'تعالَ обращено к одному мужчине. В приглашении на ужин императив звучит гостеприимно. К одной женщине обращаются تعالَيْ, к группе — تعالَوْا.',
      'تعالَ أمر للمذكّر المفرد. تجعل دعوة العشاء الأمر ودّيًا. خاطب امرأة واحدة بـتعالَيْ وجماعة بـتعالَوْا.',
      'تعالَ bir erkeğe yönelik emirdir. Akşam yemeği daveti bu buyruğa konuksever bir ton verir. Bir kadına تعالَيْ, gruba تعالَوْا denir.',
      'تعالَ spricht einen Mann an. Durch die Einladung zum Essen wirkt der Imperativ gastfreundlich. Für eine Frau steht تعالَيْ, für eine Gruppe تعالَوْا.'
    ),
    uz: text(
      'Keling — kel fe’lining hurmatli buyruq şakli. Ovqatga dagi -ga taklif qilinayotgan tadbirni bildiradi.',
      'Keling is the polite imperative of kel. The -ga on ovqatga identifies the meal as the invitation’s destination.',
      'Keling — вежливый императив от kel. Суффикс -ga в ovqatga указывает, что приглашают на ужин.',
      'Keling أمر مهذّب من kel. وتدلّ -ga في ovqatga على وجهة الدعوة، وهي وجبة العشاء.',
      'Keling, kel fiilinin kibar emir biçimidir. Ovqatga sözcüğündeki -ga, davetin hedefinin yemek olduğunu gösterir.',
      'Keling ist der höfliche Imperativ von kel. Das -ga in ovqatga nennt das Essen als Ziel der Einladung.'
    )
  },
  'routine-6': {
    de: text(
      'Heute gapning birinçi örnini oladi. Tuslangan gehe ikkinçi örinda, ich esa undan keyin turadi.',
      'Heute occupies the first position. The finite verb gehe is second, followed by the subject ich.',
      'Heute занимает первую позицию. Спрягаемый глагол gehe стоит на второй позиции, а подлежащее ich следует за ним.',
      'يحتلّ Heute الموضع الأول، ويأتي الفعل المصرّف gehe ثانيًا ثمّ الفاعل ich.',
      'Heute birinci konumdadır. Çekimli gehe ikinci sırada, özne ich onun ardından gelir.',
      'Heute besetzt die erste Position. Das finite gehe steht an zweiter Stelle, danach folgt das Subjekt ich.'
    )
  },
  'directions-2': {
    uz: text(
      'Çapga dagi -ga jönalişni bildiradi. Turgan joyni Şu yerda kabi -da şakli bilan ayting.',
      'The -ga in Çapga gives the direction of movement. A form in -da, such as Şu yerda, identifies a location.',
      'Суффикс -ga в Çapga указывает направление движения. Форма на -da, например Şu yerda, обозначает место.',
      'تدلّ -ga في Çapga على اتّجاه الحركة. وتحدّد -da في صيغة مثل Şu yerda المكان.',
      'Çapga sözcüğündeki -ga hareketin yönünü gösterir. Şu yerda gibi -da alan bir biçim konumu bildirir.',
      'Das -ga in Çapga gibt die Bewegungsrichtung an. Eine Form mit -da wie Şu yerda bezeichnet den Ort.'
    ),
    tr: text(
      'Sola = sol + -a. Oxirgi o unlisi jönaliş qöşimçasining -a şaklini tanlaydi.',
      'Sola is sol with the dative ending -a. The last vowel o triggers the back-vowel form of the ending.',
      'Sola — это sol с дательным окончанием -a. Последнее o определяет заднерядную форму окончания.',
      'تجمع Sola بين sol ولاحقة الاتّجاه -a. تقتضي الحركة الأخيرة o صيغة اللاحقة الخلفية.',
      'Sola, sol ve yönelme eki -a ile yapılır. Son ünlü o kalın ünlülü eki seçtirir.',
      'Sola besteht aus sol und der Dativendung -a. Der letzte Vokal o bestimmt die hintere Vokalform.'
    )
  },
  'directions-5': {
    ru: text(
      'В центр jönaliş va tuşum kelişigini bildiradi. В центре esa joyni predlogli kelişikda bildiradi.',
      'В центр uses the accusative for a destination. В центре uses the prepositional case for a location.',
      'В центр с винительным обозначает направление. В центре с предложным обозначает местонахождение.',
      'يأخذ в центр حالة النصب للدلالة على الوجهة. ويأخذ в центре حالة حرف الجر للدلالة على المكان.',
      'В центр belirtme hâliyle hedefi, в центре bulunma biçimiyle konumu gösterir.',
      'В центр bezeichnet mit Akkusativ das Ziel. В центре bezeichnet mit Präpositiv den Ort.'
    ),
    de: text(
      'Ins — in das ning qisqa şakli. Markazga harakat akkuzativda, markazda joylaşuv im Stadtzentrum bilan ifodalanadi.',
      'Ins contracts in das. Movement into the city center takes the accusative. A location there is im Stadtzentrum.',
      'Ins — сокращение in das. Движение в центр требует винительного падежа. Место в центре выражается im Stadtzentrum.',
      'Ins اختصار in das. يأخذ الاتّجاه إلى وسط المدينة النصب. أمّا الموقع هناك فيُعبّر عنه بـim Stadtzentrum.',
      'Ins, in das biçiminin birleşimidir. Merkeze doğru hareket belirtme hâlini alır. Merkezdeki konum im Stadtzentrum olur.',
      'Ins ist die Kurzform von in das. Die Bewegung ins Zentrum verlangt den Akkusativ. Ein Ort dort lautet im Stadtzentrum.'
    )
  },
  'directions-6': {
    uz: text(
      'Şu yerda dagi -da töxtaş joyini körsatadi. Töxtang dagi -ng unlidan keyin keladigan muloyim buyruq qöşimçasidir.',
      'The -da in Şu yerda marks the place to stop. The -ng in töxtang is the polite imperative ending after a vowel.',
      'Суффикс -da в Şu yerda обозначает место остановки. -ng в töxtang — вежливое окончание императива после гласного.',
      'تدلّ -da في Şu yerda على مكان التوقّف. و-ng في töxtang لاحقة الأمر المهذّب بعد الحركة.',
      'Şu yerda sözcüğündeki -da durma yerini belirtir. Töxtang sonundaki -ng, ünlüden sonra gelen kibar emir ekidir.',
      'Das -da in Şu yerda markiert den Ort zum Anhalten. Das -ng in töxtang ist die höfliche Imperativendung nach einem Vokal.'
    )
  },
  'phone-call-5': {
    uz: text(
      'Eşit-yap-man birinçi şaxsdagi hozir davom etayotgan holatni bildiradi. Sizni — siz olmoşining tuşum kelişigi.',
      'Eşit-yap-man describes hearing in progress for the first person. Sizni is the accusative form of the polite pronoun siz.',
      'Eşit-yap-man описывает текущее восприятие от первого лица. Sizni — винительный падеж вежливого местоимения siz.',
      'يدلّ eşit-yap-man على السماع الآن في صيغة المتكلّم. وsizni صيغة النصب للضمير المهذّب siz.',
      'Eşit-yap-man birinci kişinin o anda duyduğunu bildirir. Sizni, kibar siz zamirinin belirtme hâlidir.',
      'Eşit-yap-man beschreibt das momentane Hören in der ersten Person. Sizni ist der Akkusativ des höflichen Pronomens siz.'
    ),
    tr: text(
      'Duyabiliyorum da -abil- qobiliyatni, -iyor- hozir davom etayotgan holatni va -um birinçi şaxsni bildiradi.',
      'In duyabiliyorum, -abil- expresses ability, -iyor- situates the hearing now, and -um identifies the first-person speaker.',
      'В duyabiliyorum элемент -abil- выражает возможность, -iyor- — происходящее сейчас, -um — первое лицо.',
      'في duyabiliyorum تدلّ -abil- على الاستطاعة و-iyor- على الحال الراهنة و-um على المتكلّم.',
      'Duyabiliyorum sözcüğünde -abil- yeterliği, -iyor- şimdiki durumu, -um birinci tekil kişiyi bildirir.',
      'In duyabiliyorum bezeichnet -abil- die Fähigkeit, -iyor- den laufenden Vorgang und -um die erste Person.'
    )
  },
  'story-2': {
    en: text(
      'Was waiting davom etgan fon. Started qisqa, yakunlangan voqeani bildiradi.',
      'Was waiting sets a scene already in progress. Started in the simple past introduces the event that happened during it.',
      'Was waiting описывает уже происходившее действие. Простое прошедшее started вводит событие, произошедшее на этом фоне.',
      'تحدّد was waiting خلفية مستمرّة، ويقدّم الماضي البسيط started الحدث الذي وقع خلالها.',
      'Was waiting süren arka planı kurar. Basit geçmiş started o sırada gerçekleşen olayı başlatır.',
      'Was waiting beschreibt den laufenden Hintergrund. Started im Simple Past führt das Ereignis darin ein.'
    ),
    ru: text(
      'Ждал tugallanmagan vidda davom etgan fonni bildiradi. Начался tugallangan vidda yomğirning boşlanişini bitta voqea sifatida aytadi.',
      'Ждал is imperfective and supplies the ongoing background. Начался is perfective and presents the start of rain as one event.',
      'Ждал — несовершенный вид для длительного фона. Начался — совершенный вид, представляющий начало дождя как отдельное событие.',
      'تصف ждал من الجانب غير التامّ الخلفية المستمرّة. وتعرض начался من الجانب التامّ بدء المطر بوصفه حدثًا واحدًا.',
      'Ждал bitmemiş görünüşle süren arka planı verir. Начался bitmiş görünüşle yağmurun başlamasını tek olay olarak sunar.',
      'Ждал ist imperfektiv und gibt den laufenden Hintergrund an. Начался ist perfektiv und fasst den Beginn des Regens als Ereignis auf.'
    ),
    tr: text(
      'Beklerken dagi -ken ikki iş bir paytda bölganini bildiradi. Başladı yomğirning boşlanişini bitta voqea sifatida aytadi.',
      'The -ken in beklerken makes the waiting simultaneous with the start of the rain. Başladı presents that start as an event.',
      '-ken в beklerken показывает одновременность ожидания и начала дождя. Başladı представляет начало как событие.',
      'تدلّ -ken في beklerken على تزامن الانتظار مع بدء المطر. وتعرض başladı ذلك البدء كحدث.',
      'Beklerken içindeki -ken, bekleme ile yağmurun başlangıcının aynı zamana denk geldiğini gösterir. Başladı başlangıcı tek olay olarak verir.',
      'Das -ken in beklerken setzt das Warten zeitlich mit dem Beginn des Regens zusammen. Başladı stellt den Beginn als Ereignis dar.'
    ),
    de: text(
      'Während ergaş gapidagi wartete oxirda turadi. Butun ergaş gap birinçi örinda, boş gapdagi fing esa ikkinçi örinda keladi.',
      'Wartete ends the während clause. That entire clause occupies the first position, so the main clause starts with the finite verb fing.',
      'Wartete стоит в конце придаточного с während. Всё придаточное занимает первую позицию, поэтому главное начинается со спрягаемого fing.',
      'يأتي wartete في آخر جملة während. وتحتلّ الجملة الفرعية كلّها الموضع الأول، فتبدأ الجملة الرئيسية بالفعل المصرّف fing.',
      'Wartete, während yan cümlesinin sonundadır. Yan cümlenin tamamı birinci konumu doldurur, ana cümle çekimli fing ile başlar.',
      'Wartete steht am Ende des während-Satzes. Der gesamte Nebensatz besetzt das Vorfeld, danach folgt das finite fing.'
    )
  },
  'story-4': {
    en: text(
      'Had closed dökon kelganingizdan oldin yopilganini bildiradi. Arrived hikoyadagi asosiy vaqt nuqtasidir.',
      'Had closed marks the closing as earlier than arrived, the past reference point.',
      'Had closed показывает, что магазин закрылся до прибытия, которое служит точкой отсчёта в прошлом.',
      'يدلّ had closed على أنّ إغلاق المتجر سبق arrived، وهي النقطة المرجعية في الماضي.',
      'Had closed, dükkânın kapanışını geçmişteki referans noktası arrived olayından daha önceye yerleştirir.',
      'Had closed setzt die Schließung vor arrived, den Bezugspunkt in der Vergangenheit.'
    ),
    ar: text(
      'كان ... قد أغلق dökon oldin yopilib bölganini bildiradi. عندما وصلت yopiliş taqqoslanadigan vaqtni belgilaydi.',
      'كان ... قد أغلق places the closing before another past event. عندما وصلت supplies the reference time.',
      'كان ... قد أغلق относит закрытие магазина к более раннему моменту. عندما وصلت задаёт точку отсчёта.',
      'يضع تركيب كان ... قد أغلق الإغلاق قبل حدث آخر في الماضي. وتحدّد عندما وصلت زمن المقارنة.',
      'كان ... قد أغلق kapanışı başka bir geçmiş olaydan önceye yerleştirir. عندما وصلت referans zamanını verir.',
      'كان ... قد أغلق setzt die Schließung vor ein anderes vergangenes Ereignis. عندما وصلت gibt den Bezugspunkt an.'
    )
  },
  'compare-4': {
    uz: text(
      'Bölsa dagi -sa faraziy şartni bildiradi. Tanlardingiz dagi -ardi ehtimoliy natijani, -ngiz hurmatni ifodalaydi.',
      'The -sa in bölsa establishes the hypothetical condition. In tanlardingiz, -ardi expresses the imagined result and -ngiz marks polite address.',
      'Суффикс -sa в bölsa вводит гипотетическое условие. В tanlardingiz -ardi передаёт предполагаемый результат, -ngiz — вежливое обращение.',
      'تحدّد -sa في bölsa الشرط الافتراضي. وتدلّ -ardi في tanlardingiz على النتيجة المتخيّلة و-ngiz على المخاطبة المهذّبة.',
      'Bölsa içindeki -sa varsayımsal koşulu kurar. Tanlardingiz içindeki -ardi varsayılan sonucu, -ngiz kibar hitabı gösterir.',
      'Das -sa in bölsa setzt die hypothetische Bedingung. In tanlardingiz bezeichnet -ardi die gedachte Folge und -ngiz die höfliche Anrede.'
    ),
    ru: text(
      'Faraziy savolda бы tanlov va şartga qöşiladi. Выбрали dagi -ли вы bilan mos va bitta kişiga hurmat bilan aytiladi.',
      'Бы marks a hypothetical choice and also occurs in если бы. Выбрали agrees with polite вы in the plural form.',
      'Бы обозначает гипотетический выбор и входит в если бы. Форма выбрали согласуется с вежливым вы во множественном числе.',
      'تدلّ бы على اختيار افتراضي وتظهر أيضًا في если бы. وتطابق выбрали صيغة вы المهذّبة في الجمع.',
      'Бы varsayımsal seçimi gösterir ve если бы içinde de bulunur. Выбрали biçimi kibar вы ile çoğulda uyumludur.',
      'Бы markiert die hypothetische Wahl und steht auch in если бы. Выбрали stimmt in der Pluralform mit dem höflichen вы überein.'
    ),
    de: text(
      'Würden ... wählen faraziy tanlovni bildiradi. Wenn ergaş gapidagi hätten oxiriga ötadi.',
      'Würden ... wählen frames an imagined choice. Hätten, also in the subjunctive, ends the wenn clause.',
      'Würden ... wählen выражает предполагаемый выбор. Сослагательное hätten стоит в конце придаточного с wenn.',
      'يعبّر würden ... wählen عن اختيار افتراضي. وتأتي hätten في الصيغة الشرطية في آخر جملة wenn.',
      'Würden ... wählen varsayımsal bir seçimi kurar. Dilek biçimindeki hätten, wenn cümlesinin sonunda yer alır.',
      'Würden ... wählen formuliert die gedachte Wahl. Hätten im Konjunktiv II steht am Ende des wenn-Satzes.'
    )
  },
  'formal-requests-1': {
    de: text(
      'Ich schreibe Ihnen rasmiy xatni boşlaydi. Weil bilan yordamçi ist oxirda, sifatdoş eingetroffen undan oldin keladi.',
      'Ich schreibe Ihnen is a formal opening. In the weil clause, the finite auxiliary ist follows the participle eingetroffen at the end.',
      'Ich schreibe Ihnen открывает деловое письмо. В придаточном с weil спрягаемое ist стоит в конце после причастия eingetroffen.',
      'تستهلّ Ich schreibe Ihnen رسالة رسمية. وفي جملة weil يأتي الفعل المساعد المصرّف ist أخيرًا بعد eingetroffen.',
      'Ich schreibe Ihnen resmî bir başlangıçtır. Weil yan cümlesinde çekimli yardımcı ist, eingetroffen ortacından sonra sonda yer alır.',
      'Ich schreibe Ihnen eröffnet ein formelles Schreiben. Im weil-Satz steht das finite Hilfsverb ist am Ende nach dem Partizip eingetroffen.'
    )
  },
  'evaluating-evidence-1': {
    en: text(
      'May not represent all deganda barça aholi vakilligi kafolatlanmaganini ehtiyotkor ifodalaysiz.',
      'May not represent all leaves open the possibility that some residents are missing from the survey’s coverage.',
      'May not represent all оставляет открытой возможность того, что опрос не охватил часть жителей.',
      'تترك may not represent all احتمال أن يكون بعض السكّان خارج نطاق الاستطلاع قائمًا.',
      'May not represent all, ankette bazı sakinlerin temsil edilmemiş olabileceğini açık bırakır.',
      'May not represent all lässt offen, ob manche Einwohnerinnen und Einwohner von der Befragung nicht erfasst sind.'
    ),
    ar: text(
      'قد لا xulosani ehtiyotkor qiladi. تمثّل dagi ayol jins birlik şakli odamni bildirmaydigan köplikdagi نتائج bilan mos keladi.',
      'قد لا hedges the claim. The feminine singular form تمثّل agrees with the nonhuman plural نتائج in this sentence.',
      'قد لا смягчает вывод. Форма женского рода единственного числа تمثّل согласуется в этой фразе с неодушевлённым множественным نتائج.',
      'تخفّف قد لا الجزم بالنتيجة. وتطابق تمثّل بالتأنيث والإفراد جمع غير العاقل نتائج في هذه الجملة.',
      'قد لا iddiayı yumuşatır. Dişil tekil تمثّل bu cümlede insan dışı çoğul نتائج ile uyumludur.',
      'قد لا schränkt die Behauptung ein. Das feminine Singularverb تمثّل stimmt hier mit dem nichtmenschlichen Plural نتائج überein.'
    )
  },
  'symptoms-and-pain-1': {
    uz: text(
      'Keçadan beri davom etayotgan holatning boşlaniş vaqtini bildiradi. Tomoğim sözidagi -im egalik qöşimçasi tana a’zosini egaga boğlaydi.',
      'Keçadan beri marks the starting point of an ongoing symptom. In tomoğim, -im attaches first-person possession to the body part.',
      'Keçadan beri указывает момент начала длящегося симптома. Суффикс -im в tomoğim выражает принадлежность части тела говорящему.',
      'تحدّد keçadan beri بداية العَرَض المستمرّ. وتربط لاحقة الملكية -im في tomoğim عضو الجسد بالمتكلّم.',
      'Keçadan beri süren belirtinin başlangıcını gösterir. Tomoğim sözcüğündeki -im vücut bölümüne iyelik katar.',
      'Keçadan beri nennt den Beginn eines anhaltenden Symptoms. Das -im in tomoğim drückt Besitz am Körperteil aus.'
    ),
    en: text(
      'Have had va since yesterday keça boşlanib, hali ham davom etayotgan alomatni bildiradi.',
      'Have had with since yesterday describes a symptom that started yesterday and still continues now.',
      'Have had с since yesterday описывает симптом, начавшийся вчера и продолжающийся до сих пор.',
      'تعبّر have had مع since yesterday عن عَرَض بدأ أمس وما زال مستمرًّا الآن.',
      'Since yesterday ile birlikte have had, dün başlayıp hâlâ süren bir belirtiyi anlatır.',
      'Have had mit since yesterday beschreibt ein Symptom, das gestern begann und noch anhält.'
    ),
    de: text(
      'Seit gestern bilan hozirgi zamon işlatiladi. Weh tun fe’li mir bilan dativda keladi, der Hals esa gapning egasidir.',
      'German uses the present tense with seit gestern. The separable verb weh tun takes dative mir, while der Hals is the subject.',
      'С seit gestern используется настоящее время. Глагол weh tun требует дательного mir, а der Hals — подлежащее.',
      'تستعمل الألمانية المضارع مع seit gestern. يأخذ الفعل المنفصل weh tun الضمير mir في حالة المجرور، وder Hals هو الفاعل.',
      'Seit gestern ile şimdiki zaman kullanılır. Ayrılabilen weh tun fiili yönelme hâlinde mir alır, der Hals öznedir.',
      'Mit seit gestern steht das Präsens. Das trennbare Verb weh tun verlangt den Dativ mir, während der Hals das Subjekt ist.'
    )
  },
  'returns-and-exchanges-4': {
    tr: text(
      'Kendi kutusunda birikmasi buyumning öz qutisini bildiradi. On dört gün içinde esa ruxsat etilgan muddatni çeklaydi.',
      'Kendi kutusunda refers back to the item’s own box. On dört gün içinde sets the fourteen-day return window.',
      'Kendi kutusunda отсылает к родной коробке товара. On dört gün içinde задаёт четырнадцатидневный срок возврата.',
      'تشير kendi kutusunda إلى علبة السلعة نفسها. وتحدّد on dört gün içinde مهلة الإرجاع البالغة أربعة عشر يومًا.',
      'Kendi kutusunda ürünün kendi kutusuna gönderme yapar. On dört gün içinde iade süresini sınırlar.',
      'Kendi kutusunda verweist auf die eigene Schachtel des Artikels. On dört gün içinde nennt die vierzehntägige Frist.'
    ),
    de: text(
      'Innerhalb von dativni talab qiladi, şuning uçun vierzehn Tagen şakli keladi. Können ... zurückgeben qavs tuzilmasini hosil qiladi.',
      'Innerhalb von takes the dative, giving vierzehn Tagen. Können and zurückgeben frame the rest of the clause.',
      'После innerhalb von требуется дательный падеж, поэтому vierzehn Tagen. Können и zurückgeben образуют глагольную рамку.',
      'يأخذ innerhalb von حالة الجرّ فتأتي vierzehn Tagen. وتحيط können وzurückgeben بباقي عناصر الجملة.',
      'Innerhalb von yönelme hâli ister, bu yüzden vierzehn Tagen olur. Können ve zurückgeben cümle çerçevesini kurar.',
      'Innerhalb von verlangt den Dativ, daher vierzehn Tagen. Können und zurückgeben bilden die Satzklammer.'
    )
  },
  'airport-help-4': {
    ru: text(
      'Из-за predlogi qaratqiç kelişigini talab qiladi: задержки первого рейса.',
      'The preposition из-за requires the genitive case for the cause: задержки первого рейса.',
      'Предлог из-за требует родительного падежа для причины: задержки первого рейса.',
      'يقتضي حرف الجرّ из-за حالة الإضافة للسبب: задержки первого рейса.',
      'Из-за edatı neden bildiren ögede tamlayan hâlini ister: задержки первого рейса.',
      'Die Präposition из-за verlangt für den Grund den Genitiv: задержки первого рейса.'
    ),
    de: text(
      'Wegen qaratqiç kelişigini oladi: der Verspätung des ersten Fluges. Bu birikma birinçi örinda turgani uçun habe ikkinçi öringa ötadi.',
      'Wegen takes the genitive in der Verspätung des ersten Fluges. Because that phrase opens the sentence, habe stands second.',
      'Wegen требует родительного падежа: der Verspätung des ersten Fluges. Поскольку оборот стоит в начале, habe занимает вторую позицию.',
      'تأخذ wegen حالة الإضافة في der Verspätung des ersten Fluges. وبما أنّ العبارة تبدأ الجملة يأتي habe ثانيًا.',
      'Wegen tamlayan hâlini alır: der Verspätung des ersten Fluges. Bu öbek başta olduğu için habe ikinci sırada yer alır.',
      'Wegen steht mit dem Genitiv in der Verspätung des ersten Fluges. Da die Angabe im Vorfeld steht, folgt habe an zweiter Stelle.'
    )
  },
  'renting-an-apartment-1': {
    uz: text(
      'Kiritilgan majhul sifatdoş sifatida suv va isitiş ijara haqiga qöşilganini bildiradi, -mi esa umumiy savol yasaydi.',
      'Kiritilgan is a passive participle meaning included, and -mi turns the sentence into a yes–no question.',
      'Страдательное причастие kiritilgan означает «включены», а частица -mi образует общий вопрос.',
      'تفيد صيغة المفعول kiritilgan معنى «مشمول»، وتحوّل اللاحقة -mi الجملة إلى سؤال نعم أو لا.',
      'Edilgen ortaç kiritilgan dâhil olma durumunu bildirir, -mi eki ise evet-hayır sorusu kurar.',
      'Das Passivpartizip kiritilgan bedeutet „enthalten“, und -mi macht die Aussage zu einer Ja-Nein-Frage.'
    ),
    ar: text(
      'الماء والتدفئة ikkita narsa bölgani uçun xabar ikkilik şaklida مشمولان deb moslaşadi.',
      'Because الماء والتدفئة names two items, the predicate takes the masculine dual ending -ان in مشمولان.',
      'Поскольку الماء والتدفئة называет два предмета, сказуемое مشمولان получает окончание двойственного числа -ان.',
      'لأنّ الماء والتدفئة اثنان، يطابقهما الخبر مشمولان في التثنية بالألف والنون.',
      'الماء والتدفئة iki ögeyi belirttiği için yüklem مشمولان ikil -ان ekini alır.',
      'Da الماء والتدفئة zwei Dinge nennt, steht das Prädikat مشمولان mit der Dualendung -ان.'
    )
  },
  'cultural-traditions-3': {
    uz: text(
      'Qança köp ... sari va şunça boğlanmasi ikki jarayon birga ösişini bildiradi.',
      'The paired pattern qança köp ... sari, şunça ... links two changes that grow together.',
      'Парная конструкция qança köp ... sari, şunça ... связывает два одновременно растущих изменения.',
      'يربط التركيب المزدوج qança köp ... sari, şunça ... بين تغيّرين يزدادان معًا.',
      'Qança köp ... sari, şunça ... kalıbı birlikte artan iki değişimi birbirine bağlar.',
      'Das Paar qança köp ... sari, şunça ... verbindet zwei Veränderungen, die gemeinsam zunehmen.'
    ),
    ar: text(
      'كلّما takrorlanuvçi şartni boşlaydi va ikkinçi qismdagi صار natijaning tobora ortişini körsatadi.',
      'كلّما introduces a proportional condition, and صار in the main clause states the resulting change.',
      'كلّما вводит соотносительное условие, а глагол صار в главном предложении выражает результат.',
      'تفتتح كلّما شرطًا متلازمًا، ويبيّن الفعل صار في جواب الشرط النتيجة المترتّبة عليه.',
      'كلّما orantılı koşulu başlatır, ana cümledeki صار ise ortaya çıkan değişimi bildirir.',
      'كلّما leitet eine proportionale Bedingung ein, und صار im Hauptsatz nennt die daraus folgende Veränderung.'
    ),
    de: text(
      'Je ... desto tuzilmasida je qismidagi fe’l oxirida (erfährt), desto qismidagi qiyosiy sifatdan keyin esa tuslangan fe’l (fühlt) keladi.',
      'In je ... desto, the verb stands at the end of the je clause (erfährt), while the finite verb (fühlt) follows desto plus the comparative.',
      'В конструкции je ... desto глагол в части с je стоит в конце (erfährt), а после desto со сравнительной степенью сразу идёт спрягаемый глагол (fühlt).',
      'في تركيب je ... desto يأتي الفعل في آخر جملة je وهو erfährt، ويتبع desto وصيغة التفضيل الفعل المصرّف fühlt.',
      'Je ... desto yapısında je yan cümlesinde fiil sondadır (erfährt), desto ve karşılaştırmadan hemen sonra çekimli fiil (fühlt) gelir.',
      'Bei je ... desto steht das Verb im je-Satz am Ende (erfährt); nach desto plus Komparativ folgt sofort das finite Verb (fühlt).'
    )
  },
  'technical-troubleshooting-4': {
    en: text(
      'Would be easier va if you sent ikkinçi şart gapida taklifni muloyim va ehtiyotkor qiladi.',
      'Would be easier paired with if you sent uses the second conditional to frame the request politely.',
      'Сочетание would be easier с if you sent оформляет просьбу вежливо через второе условное наклонение.',
      'يجمع تركيب would be easier مع if you sent الشرط الافتراضي لتلطيف الطلب.',
      'If you sent ile eşleşen would be easier, ikinci koşul yapısıyla ricayı yumuşatır.',
      'Would be easier zusammen mit if you sent nutzt den zweiten Konditional für eine höfliche Bitte.'
    ),
    de: text(
      'Ließe sich finden “topiş osonroq bölardi” ma’nosidagi yumşoq majhul ifodadir; wenn qismida würden + infinitiv oxirida keladi.',
      'Ließe sich finden is a polite subjunctive passive substitute; in the wenn clause, schicken würden stands at the end.',
      'Ließe sich finden — вежливая сослагательная замена пассива; в придаточном с wenn сочетание schicken würden стоит в конце.',
      'تعبّر ließe sich finden عن مبني للمجهول لطيف في الصيغة الشرطية، وتأتي schicken würden في آخر جملة wenn.',
      'Ließe sich finden kibar bir dilek edilgen yapısıdır; wenn yan cümlesinde schicken würden sonda yer alır.',
      'Ließe sich finden ist eine höfliche Konjunktiv-II-Passivumschreibung; im wenn-Satz steht schicken würden am Ende.'
    )
  },
  'diplomatic-disagreement-1': {
    uz: text(
      'Ekanini bilvosita fikrni tuşunaman fe’liga boğlaydi, biroq esa qarşi dalilni yumşoq kiritadi.',
      'Ekanini turns the embedded why-clause into the object of tuşunaman, while biroq introduces the reservation diplomatically.',
      'Форма ekanini связывает придаточный вопрос с глаголом tuşunaman, а biroq мягко вводит оговорку.',
      'تربط صيغة ekanini الجملة الفرعية بالفعل tuşunaman، وتقدّم biroq التحفّظ بأسلوب دبلوماسيّ.',
      'Ekanini yan cümleyi tuşunaman fiiline bağlar, biroq ise çekinceyi yumuşak biçimde açar.',
      'Ekanini bindet den indirekten Nebensatz an tuşunaman an, während biroq den Vorbehalt behutsam einleitet.'
    ),
    ru: text(
      'Привлекателен — qisqa sifat kesim vazifasida keladi, чем esa jozibadorlik sababini bildiradi; но qarşi mulohazani yumşoq qöşadi.',
      'Привлекателен is a short-form predicate adjective with instrumental чем, and но introduces the counterpoint after acknowledging the idea.',
      'Краткое прилагательное привлекателен служит сказуемым с творительным чем, а союз но вводит оговорку после признания идеи.',
      'تأتي الصفة القصيرة привлекателен خبرًا مع чем، ويقدّم الحرف но التحفّظ بعد الاعتراف بقيمة الفكرة.',
      'Kısa sıfat привлекателен yüklem görevindedir ve чем ile bağlanır; но ise fikri anladıktan sonra çekinceyi ekler.',
      'Das Kurzadjektiv привлекателен steht prädikativ mit dem Instrumental чем, und но leitet nach der Zustimmung den Einwand ein.'
    )
  },
  'register-switching-3': {
    ar: text(
      'Rasmiy xatda bir kişiga ham hurmat bilan إليكم köplik şakli işlatiladi, لطلب إعادة جدولة esa masdar zanjiri bilan maqsadni bildiradi.',
      'Formal correspondence can address even one recipient with plural إليكم, followed by the verbal-noun chain لطلب إعادة جدولة.',
      'В деловом письме к одному адресату обращаются вежливым множественным إليكم, а цель выражается цепочкой масдаров لطلب إعادة جدولة.',
      'يمكن في المراسلة الرسمية مخاطبة فرد واحد بصيغة الجمع إليكم احترامًا، مع بيان الغرض بسلسلة المصادر لطلب إعادة جدولة.',
      'Resmî yazışmada tek bir muhataba bile saygı için çoğul إليكم kullanılır; amaç لطلب إعادة جدولة mastar zinciriyle verilir.',
      'In formellen Schreiben kann selbst eine Einzelperson mit dem Plural إليكم angeredet werden; لطلب إعادة جدولة nennt den Zweck als Substantivkette.'
    ),
    tr: text(
      'Ertelenmesini rica etmek rasmiy iltimos qolipidir: harakat otga aylanib, rica etmek fe’liga tuşum kelişigida boğlanadi.',
      'Ertelenmesini rica etmek is a formal request frame: the passive verb is nominalized and marked accusative before rica etmek.',
      'Ertelenmesini rica etmek — официальная формула просьбы: страдательный глагол субстантивируется в винительном падеже перед rica etmek.',
      'يمثّل ertelenmesini rica etmek قالبًا رسميًا للطلب؛ إذ يتحوّل الفعل المبني للمجهول إلى اسم منصوب قبل rica etmek.',
      'Ertelenmesini rica etmek resmî bir rica kalıbıdır: edilgen fiil isimleşerek belirtme hâliyle rica etmek fiiline bağlanır.',
      'Ertelenmesini rica etmek ist eine formelle Bitte: Das Passivverb wird nominalisiert und steht im Akkusativ vor rica etmek.'
    )
  }
};

// Each pair is written in the base language. Reversing a pair changes the
// likely transfer error and therefore the guidance.
export const pairGrammarNotes = {
  'uz>en': [
    'Oddiy inglizça gapda fe’l töldiruvçidan oldin keladi. Men kitob öqiyman iborasini I read a book tartibida ayting. Özbekçada ega qöşimçadan ma’lum bölsa ham, inglizçada I ni ayting.',
    'Yangi tilga olingan birlikdagi sanaladigan narsada a yoki an ni, suhbatdoşga ma’lum narsada the ni tanlang. A book suhbatga kitob kiritadi, the book öşa kitobga qaytadi.'
  ],
  'uz>ru': [
    'Maktabga rusçada в школу, maktabda esa в школе böladi. В bilan jönalişda tuşum, joyda predlogli kelişikni tanlang.',
    'Davom etgan kitob öqişni читать книгу, kitobni oxirigaça öqib çiqişni прочитать книгу bilan ayting. Rusça fe’l vidi işga qanday nazar solayotganingizni bildiradi.'
  ],
  'uz>ar': [
    'Arabçada الـ otga qöşib yoziladi. Suhbatga endi kiritilgan kitob كتاب, ma’lum kitob الكتاب. Aniqlik الكتاب الجديد birikmasidagi sifatda ham körinadi.',
    'Özbekça maktab arabçada مدرسة. مكتب iş xonasi, idora yoki yozuv stolini bildiradi. Bir erkak yoki ayolga muloyim murojaatda من فضلك ning -ka yoki -ki oxirini tanlang.'
  ],
  'uz>tr': [
    'Özbekça pul turkçada para. Turkça pul poçta markasini ham bildiradi. Turkça boy odamning böyini, özbekça boy esa uning badavlatligini ayta oladi.',
    'Qilyapman kabi davom etayotgan işni yapıyorum bilan ayting. Turkçadagi kitabı va defteri tuşum qöşimçasining turli unli şakllarini körsatadi.'
  ],
  'uz>de': [
    'Nemisça darak gapda tuslangan fe’l ikkinçi örinda turadi. Bugun uyda işlayman gapini Heute arbeite ich zu Hause tartibida tuzing.',
    'Otni artikli bilan yodlang. Der Tisch gapning egasi böla oladi, den Tisch töldiruvçi, auf dem Tisch esa joyni bildiradi.'
  ],
  'en>uz': [
    'Put the object before the verb in a neutral Uzbek statement. Men kitobni öqiyman follows the order I, book, read. A clear person ending can carry the subject.',
    'In Uzbek, context establishes definiteness. Kitob öqiyman leaves the reading material general, while kitobni öqiyman identifies a specific book. Use siz when addressing someone politely.'
  ],
  'en>ru': [
    'Russian uses case endings and context where English uses articles and a stricter subject–verb–object order. Compare книга as a subject with книгу in Я вижу книгу.',
    'Learn verbs in aspect pairs where appropriate. Читать presents reading as an activity, and прочитать presents reading through to completion. English magazine corresponds to журнал. A магазин is a shop.'
  ],
  'en>ar': [
    'A present-tense MSA nominal sentence can join the pronoun and predicate directly. I am a student is أنا طالب for a man or أنا طالبة for a woman.',
    'Attach الـ to a definite noun and repeat it on a definite attributive adjective. A new book is كتاب جديد, and the new book is الكتاب الجديد.'
  ],
  'en>tr': [
    'Place the object before the verb in a neutral statement. Kitabı okuyorum keeps the book before the verb and expresses the subject in -um.',
    'Bir can introduce an indefinite noun. The vowel-harmonic accusative marks a specific direct object, as in kitabı okuyorum. Use siz for polite address and sen with people you know well.'
  ],
  'en>de': [
    'A time phrase can fill the first position of a German main clause. Heute arbeite ich follows time, finite verb, subject. In a weil clause, the finite verb moves to the end.',
    'Learn the noun with its article and the article’s case forms. Der Tisch becomes den Tisch as a direct object. English become is werden, while bekommen means to get or receive.'
  ],
  'ru>uz': [
    'Узбекские суффиксы различают направление и место. В школу — maktabga, в школе — maktabda. Суффикс -dan обозначает исходную точку.',
    'В нейтральной фразе дополнение обычно стоит перед глаголом. В Men kitobni öqiyman суффикс -ni отмечает конкретную книгу. При вежливом обращении выбирайте siz.'
  ],
  'ru>en': [
    'При первом упоминании одного предмета используйте a или an, при указании на известный предмет — the. Сравните I saw a dog и The dog was small.',
    'В обычной фразе подлежащее стоит перед глаголом, а дополнение после него. Магазин — shop или store. Английское magazine означает журнал.'
  ],
  'ru>ar': [
    'В арабском определённость видна по الـ. Сравните كتاب جديد для новой книги и الكتاب الجديد для новой книги, о которой уже говорят. Артикль повторяется на определении.',
    'Род знакомого слова может различаться. Книга в русском женского рода, а كتاب в арабском мужского. К одному человеку можно обратиться вежливо с أنتَ или أنتِ, выбирая форму по роду собеседника.'
  ],
  'ru>tr': [
    'В школу соответствует okula, в школе — okulda. Окончание выбирается по функции и гармонии гласных, как в evde и okulda.',
    'Турецкое прилагательное перед существительным сохраняет форму. Сравните yeni kitap и yeni masa. Конкретное прямое дополнение получает -(y)I, как kitabı в Kitabı okuyorum.'
  ],
  'ru>de': [
    'Заучивайте артикль с немецким существительным. Русское книга женского рода, немецкое das Buch среднего. Сравните также der Tisch, den Tisch и dem Tisch в разных падежах.',
    'В Heute arbeite ich после начального обстоятельства сразу идёт спрягаемый глагол. Familie означает семью. Для фамилии используйте Nachname.'
  ],
  'ar>uz': [
    'تعبّر الأوزبكية عن الوجهة والمكان والمنطلق بلواحق الاسم. إلى المدرسة maktabga، وفي المدرسة maktabda، ومن المدرسة maktabdan.',
    'تعني maktab بالأوزبكية المدرسة. يقابلها بالعربية مدرسة، في حين يدلّ مكتب على مكان العمل أو طاولة الكتابة. وتصلح siz لمخاطبة شخص واحد بلباقة.'
  ],
  'ar>en': [
    'استعمل be في الجملة الاسمية الإنجليزية. أنا طالب تصبح I’m a student، ويأخذ student أداة التنكير لأنه اسم مفرد معدود.',
    'استعمل a أو an عند تقديم شيء مفرد معدود وthe عند الإشارة إلى شيء معروف. في السؤال Are you ready? يأتي الفعل المساعد قبل الفاعل.'
  ],
  'ar>ru': [
    'يُفهم التعريف في الروسية من السياق. طابق الصفة مع الاسم في الجنس والعدد والحالة. كتاب مذكّر في العربية، بينما книга مؤنّث في الروسية.',
    'استعمل вы لمخاطبة شخص واحد بلباقة وты مع المقرّبين. من أمثلة تغيّر الحالة новая книга وу новой книги.'
  ],
  'ar>tr': [
    'تأتي المفاعيل قبل الفعل عادةً في الجملة التركية المحايدة. في Kitabı gördüm تدلّ لاحقة -ı على المفعول المحدّد ويظهر المتكلّم في نهاية الفعل.',
    'تشترك kitap مع كتاب في الأصل. وتعني mektep المدرسة في استعمال تركي أقدم. ويدلّ مكتب بالعربية على غرفة العمل أو طاولة الكتابة. والكلمة الشائعة للمدرسة في التركية اليوم هي okul.'
  ],
  'ar>de': [
    'تُكتب أدوات التعريف الألمانية كلمات منفصلة وتتغيّر مع الجنس والحالة. قارن der Tisch في حالة الرفع وden Tisch للمفعول المباشر.',
    'احتفظ بالفعل المصرّف في الموضع الثاني في الجملة الرئيسية، كما في Heute arbeite ich. استعمل Sie في الخطاب المهذّب للشخص الواحد.'
  ],
  'tr>uz': [
    'Türkçedeki pul posta markasıdır. Özbekçede pul para anlamına gelir. Türkçe boy uzunluk, Özbekçe boy ise zengin anlamında kullanılabilir.',
    'Şu anda yapılan bir iş için yapıyorum biçimini qilyapman ile karşılayın. Kitabı örneğindeki ünlü uyumlu belirtme ekinin karşılığı Özbekçede kitobni örneğindeki -ni olur.'
  ],
  'tr>en': [
    'İngilizce nötr cümlede özne ve fiil nesneden önce gelir. Kitabı okuyorum, özne açıkça yazılarak I’m reading the book biçimini alır.',
    'Yeni bir tekil sayılabilir isim için a ya da an, bilinen bir kişi veya nesne için the kullanın. Türkçe siz ve sen İngilizcede you olur, rica could ile yumuşatılabilir.'
  ],
  'tr>ru': [
    'Okula, в школу ile, okulda, в школе ile karşılanır. Hareket ve yer için Rusçada aynı edat farklı hâller alabilir.',
    'Rusça sıfat ismin cinsiyetine ve hâline uyar. Yeni masa Rusçada новый стол, yeni kitap ise новая книга olur. Я читал ve я читала geçmişte konuşanın cinsiyetini ayırır.'
  ],
  'tr>ar': [
    'Arapçada belirli ismin önüne الـ getirin ve onu niteleyen sıfatta da kullanın. Kitap için كتاب جديد ve الكتاب الجديد ayrımına bakın.',
    'Türkçe mektep okul anlamındaki eski bir alıntıdır. Arapça مكتب bir büro ya da çalışma masası, مدرسة ise okuldur. Bir kişiye kibar hitapta أنتَ veya أنتِ tekil biçimini seçin.'
  ],
  'tr>de': [
    'Almanca ana cümlede çekimli fiil ikinci sıradadır. Bugün evde çalışıyorum, Heute arbeite ich zu Hause biçimini alır. Weil ile kurulan yan cümlede çekimli fiil sona gider.',
    'İsmi der, die veya das ile öğrenin. Masanın üstünde gibi sabit konum auf dem Tisch ile, masanın üstüne hareket auf den Tisch ile anlatılır.'
  ],
  'de>uz': [
    'Im neutralen usbekischen Satz steht das Verb gewöhnlich nach dem Objekt. Ich lese das Buch entspricht Men kitobni öqiyman, mit -ni am bestimmten Objekt.',
    'Endungen übernehmen Aufgaben deutscher Präpositionen. Zur Schule heißt maktabga, in der Schule maktabda. Für die höfliche Anrede eignet sich siz.'
  ],
  'de>en': [
    'Nach einer Zeitangabe bleibt im englischen Aussagesatz das Subjekt vor dem Verb. Heute bin ich zu Hause wird zu Today I’m at home.',
    'Bekommen bedeutet auf Englisch get oder receive. Become heißt auf Deutsch werden. Wähle a oder an bei neu eingeführten zählbaren Dingen und the bei bekannten.'
  ],
  'de>ru': [
    'Russische Bestimmtheit ergibt sich aus dem Kontext. Kasus und Genus zeigen sich an Nomen und Adjektiv. Vergleiche новая книга als Subjekt und новую книгу als Objekt.',
    'Das russische термин bezeichnet einen Ausdruck oder Fachbegriff. Einen vereinbarten Termin kannst du je nach Situation als встреча oder запись ausdrücken.'
  ],
  'de>ar': [
    'Der bestimmte arabische Artikel الـ steht direkt am Nomen und auch an seinem attributiven Adjektiv. Ein neues Buch heißt كتاب جديد, das neue Buch الكتاب الجديد.',
    'Ein arabischer Nominalsatz im Präsens lautet etwa أنا طالب. Die Anrede einer Person unterscheidet zwischen أنتَ und أنتِ, auch bei höflichen Bitten.'
  ],
  'de>tr': [
    'Das Verb folgt in einem neutralen türkischen Satz meist auf das Objekt. Kitabı okuyorum entspricht Ich lese das Buch. Das Objekt erhält eine Endung nach der Vokalharmonie.',
    'Bir kann ein unbestimmtes Nomen einführen. Kitap masada heißt „Das Buch liegt auf dem Tisch“. In Kitabı masaya koyun bezeichnet masaya das Ziel.'
  ]
};
