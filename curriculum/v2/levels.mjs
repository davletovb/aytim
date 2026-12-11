import { text } from '../../dist/catalog.mjs';

// The complete approved order also determines the destinations of legacy IDs.
// Stage 4 supplies the first ten rows; the remaining new entries arrive in Stage 5.
export const levelPlan = [
  [['greetings', 'polite-requests', 'yes-no-questions', 'introductions', 'countries-and-languages'], ['chairs', 'new-classmate']],
  [['classroom-phrases', 'belongings', 'colors', 'where-things-are', 'everyday-actions'], ['blue-cup', 'red-notebook']],
  [['numbers', 'counting-and-prices', 'telling-time', 'days-and-dates', 'seasons-and-weather'], ['morning-train-time', 'ticket-prices']],
  [['family', 'talking-with-friends', 'apartment', 'home-chores', 'helping-at-home'], ['quiet-evening', 'saturday-at-home']],
  [['routine', 'meals-of-the-day', 'free-time', 'outdoors', 'wellbeing'], ['walk', 'riverside']],
  [['market', 'fruits-and-vegetables', 'bakery', 'cooking', 'hosting-meal'], ['gift', 'last-loaf', 'shared-dinner']],
  [['cafe', 'meal', 'dietary-needs', 'takeaway', 'restaurant-problems'], ['rain', 'soup']],
  [['directions', 'city-transport', 'inside-a-building', 'city-services', 'library-visit'], ['library-card', 'pharmacy-queue']],
  [['plans', 'phone-call', 'appointment', 'changing-plans', 'invitations-and-replies'], ['new-meeting-time', 'missed-call-plan']],
  [['symptoms-and-pain', 'doctor-visit', 'at-the-pharmacy', 'emergencies-and-help', 'healthy-habits'], ['clinic-checkup', 'pharmacy-instructions']],
  [['shopping', 'paying-for-things', 'returns-and-exchanges', 'post-office', 'internet-and-devices'], ['receipt-and-exchange', 'wifi-at-the-cafe']],
  [['travel-options', 'coach-trip', 'hotel', 'airport-help', 'travel'], ['platform', 'missed-coach', 'baggage-report']],
  [['story', 'memories', 'describing-change', 'describing-people', 'personal-milestones'], ['keys', 'old-photo']],
  [['renting-an-apartment', 'maintenance', 'delivery-problem', 'banking-and-bills', 'neighborhood-life'], ['leaking-tap', 'missing-delivery']],
  [['community-garden', 'news-reports', 'cultural-traditions', 'reflection', 'learning-strategies'], ['rain-barrel', 'mistake-notebook']],
  [['opinions', 'compare', 'weighing-pros-and-cons', 'instructions', 'problems'], ['route-home', 'clinic-route']],
  [['work', 'messages', 'short-update', 'apologising', 'formal-requests'], ['team', 'clear-request']],
  [['meeting-summary', 'feedback', 'decisions', 'interviews-and-experience', 'technical-troubleshooting'], ['meeting-notes', 'shelf-pilot']],
  [['evaluating-evidence', 'trends-and-data', 'negotiating-priorities', 'assessing-risk', 'policy-and-community-debate'], ['survey-decision', 'library-hours-pilot']],
  [['register-switching', 'diplomatic-disagreement', 'idiomatic-expressions', 'synthesizing-viewpoints', 'making-a-case'], ['three-ways-to-ask', 'two-reports-one-recommendation']]
].map(([lessons, stories], index) => ({ level: index + 1, lessons, stories }));

export const stepDescriptions = [
  text('Salomlaşiş, tanişiş va oddiy savollar beriş.', 'Greet people, introduce yourself, and ask simple questions.', 'Здоровайтесь, знакомьтесь и задавайте простые вопросы.', 'تبادل التحية وعرّف بنفسك واطرح أسئلة بسيطة.', 'Selamlaş, kendini tanıt ve basit sorular sor.', 'Begrüße andere, stelle dich vor und stelle einfache Fragen.'),
  text('Darsdagi buyumlarni atang va ularning joyini ayting.', 'Name classroom objects and say where they are.', 'Называйте предметы в классе и говорите, где они находятся.', 'سمِّ أدوات الصفّ واذكر أماكنها.', 'Sınıftaki eşyaları adlandır ve nerede olduklarını söyle.', 'Benenne Gegenstände im Kursraum und sage, wo sie sind.'),
  text('Minggaça sanang, narx, vaqt va ob-havoni ayting.', 'Count to a thousand and talk about prices, time, and weather.', 'Считайте до тысячи, говорите о ценах, времени и погоде.', 'عدّ إلى ألف وتحدّث عن الأسعار والوقت والطقس.', 'Bine kadar say, fiyatları, saati ve havayı anlat.', 'Zähle bis tausend und sprich über Preise, Uhrzeiten und das Wetter.'),
  text('Oila va uy haqida döstona ohangda gaplaşing.', 'Talk casually about family and home.', 'Говорите с близкими о семье и доме.', 'تحدّث مع المقرّبين عن الأسرة والمنزل.', 'Aile ve ev hakkında samimi bir dille konuş.', 'Sprich im vertrauten Ton über Familie und Zuhause.'),
  text('Odatlar, ovqatlaniş va özingizni qanday his qilayotganingizni ayting.', 'Talk about habits, meals, hobbies, and how you feel.', 'Рассказывайте о привычках, еде, увлечениях и самочувствии.', 'تحدّث عن العادات والوجبات والهوايات وكيف تشعر.', 'Alışkanlıklarını, öğünlerini, hobilerini ve nasıl hissettiğini anlat.', 'Sprich über Gewohnheiten, Mahlzeiten, Hobbys und dein Befinden.'),
  text('Bozorda xarid qiling, miqdorni ayting va mehmon kuting.', 'Shop at a market, specify quantities, and welcome guests.', 'Делайте покупки на рынке, называйте количество и принимайте гостей.', 'تسوّق في السوق وحدّد الكميات ورحّب بالضيوف.', 'Pazarda alışveriş yap, miktar belirt ve misafir ağırla.', 'Kaufe auf dem Markt ein, nenne Mengen und empfange Gäste.'),
  text('Ovqat buyurtma qiling, tarkibini sörang va muammoni tuşuntiring.', 'Order food, ask about ingredients, and explain a problem.', 'Заказывайте еду, уточняйте состав и объясняйте проблему.', 'اطلب الطعام واسأل عن المكوّنات واشرح أيّ مشكلة.', 'Yemek siparişi ver, içeriğini sor ve bir sorunu açıkla.', 'Bestelle Essen, frage nach Zutaten und erkläre ein Problem.'),
  text('Şaharda yöl toping, transport va xizmatlardan foydalaning.', 'Find your way around town and use transport and public services.', 'Ориентируйтесь в городе, пользуйтесь транспортом и городскими услугами.', 'اهتدِ إلى طريقك في المدينة واستخدم وسائل النقل والخدمات العامة.', 'Şehirde yolunu bul, toplu taşımayı ve kamu hizmetlerini kullan.', 'Finde dich in der Stadt zurecht und nutze Verkehrsmittel und öffentliche Angebote.'),
  text('Reja tuzing, qönğiroq qiling va taklifga javob bering.', 'Make plans, call someone, and respond to invitations.', 'Стройте планы, звоните и отвечайте на приглашения.', 'ضع خططًا واتصل بالآخرين وردّ على الدعوات.', 'Plan yap, telefon et ve davetlere yanıt ver.', 'Mache Pläne, telefoniere und antworte auf Einladungen.'),
  text('Alomatlarni tuşuntiring, yördam sörang va körsatmalarni anglang.', 'Describe symptoms, ask for help, and understand instructions.', 'Описывайте симптомы, просите о помощи и понимайте инструкции.', 'صف الأعراض واطلب المساعدة وافهم التعليمات.', 'Belirtileri anlat, yardım iste ve yönergeleri anla.', 'Beschreibe Beschwerden, bitte um Hilfe und verstehe Anweisungen.'),
  text('Xarid, tölov, qaytariş va qurilmalar haqida gaplaşing.', 'Handle shopping, payments, returns, and devices.', 'Покупайте, оплачивайте, возвращайте товары и пользуйтесь устройствами.', 'تسوّق وادفع وأعد المشتريات واستخدم الأجهزة.', 'Alışveriş yap, ödeme ve iade işlemlerini hallet, cihazları kullan.', 'Kaufe ein, bezahle, gib Waren zurück und nutze Geräte.'),
  text('Safar variantlarini soliştiring va rejadagi özgarişlarni hal qiling.', 'Compare travel options and handle changes along the way.', 'Сравнивайте варианты поездки и справляйтесь с изменениями в пути.', 'قارن خيارات السفر وتعامل مع التغييرات أثناء الرحلة.', 'Seyahat seçeneklerini karşılaştır ve yolculuktaki değişiklikleri yönet.', 'Vergleiche Reiseoptionen und reagiere auf Änderungen unterwegs.'),
  text('Xotira va muhim voqealarni ketma-ket aytib bering.', 'Tell stories about memories and milestones in order.', 'Последовательно рассказывайте о воспоминаниях и важных событиях.', 'اسرد ذكرياتك ومحطّات حياتك بترتيبها.', 'Anılarını ve dönüm noktalarını sırayla anlat.', 'Erzähle Erinnerungen und wichtige Ereignisse in ihrer Reihenfolge.'),
  text('Turar joy, ta’mir, yetkaziş va hisoblar haqida gaplaşing.', 'Discuss housing, repairs, deliveries, and bills.', 'Обсуждайте жильё, ремонт, доставку и счета.', 'ناقش السكن والإصلاحات والتوصيل والفواتير.', 'Konut, onarım, teslimat ve faturalar hakkında konuş.', 'Sprich über Wohnen, Reparaturen, Lieferungen und Rechnungen.'),
  text('Mahalla, xabar, an’ana va öqiş odatlarini muhokama qiling.', 'Discuss community, news, traditions, and study habits.', 'Обсуждайте жизнь сообщества, новости, традиции и учёбу.', 'ناقش شؤون المجتمع والأخبار والتقاليد وعادات الدراسة.', 'Topluluk, haberler, gelenekler ve çalışma alışkanlıkları üzerine konuş.', 'Sprich über Gemeinschaft, Nachrichten, Traditionen und Lerngewohnheiten.'),
  text('Fikr bildiring, variantlarni çamalang va körsatma bering.', 'Give opinions, weigh options, and explain a sequence of steps.', 'Высказывайте мнение, взвешивайте варианты и объясняйте порядок действий.', 'أبدِ رأيك ووازن بين الخيارات واشرح ترتيب الخطوات.', 'Görüş bildir, seçenekleri tart ve adımların sırasını açıkla.', 'Äußere deine Meinung, wäge Optionen ab und erkläre die Reihenfolge von Schritten.'),
  text('Işdagi vazifalarni aniqlang va rasmiy murojaat yozing.', 'Clarify work tasks, give updates, and write formal requests.', 'Уточняйте рабочие задачи, сообщайте о ходе дел и пишите официальные запросы.', 'وضّح مهام العمل وقدّم المستجدّات واكتب طلبات رسمية.', 'İş görevlerini netleştir, gelişmeleri aktar ve resmî talepler yaz.', 'Kläre Arbeitsaufgaben, melde Fortschritte und formuliere formelle Anfragen.'),
  text('Yiğiliş, mulohaza, suhbat va texnik muammolarni olib boring.', 'Handle meetings, feedback, interviews, and technical problems.', 'Ведите обсуждения, давайте обратную связь, проходите собеседования и разбирайте технические проблемы.', 'أدِر الاجتماعات وقدّم الملاحظات وتعامل مع المقابلات والمشكلات التقنية.', 'Toplantıları, geri bildirimi, görüşmeleri ve teknik sorunları ele al.', 'Bewältige Besprechungen, Feedback, Gespräche und technische Probleme.'),
  text('Dalil, moyillik va xavfni baholang, şartlarni kelişing.', 'Evaluate evidence, trends, and risk, and negotiate terms.', 'Оценивайте данные, тенденции и риски и согласовывайте условия.', 'قيّم الأدلة والاتجاهات والمخاطر وتفاوض على الشروط.', 'Kanıtları, eğilimleri ve riskleri değerlendir, koşulları müzakere et.', 'Bewerte Belege, Trends und Risiken und verhandle Bedingungen.'),
  text('Ohangni vaziyatga moslang va bir neçta manbadan xulosa çiqaring.', 'Adapt your register and build an argument across sources.', 'Выбирайте уместный стиль и стройте аргумент по нескольким источникам.', 'كيّف أسلوبك وابنِ حجّة تجمع بين عدّة مصادر.', 'Üslubunu duruma uyarla ve birden çok kaynaktan bir gerekçe oluştur.', 'Passe dein Sprachregister an und begründe eine Empfehlung mit mehreren Quellen.')
];

export const morphology = [
  'Copula and nominal predicates, yes–no and wh questions, polite address',
  'Articles and definiteness, possessives, imperatives, spatial locatives',
  'Compound cardinals, number agreement, time, impersonal weather',
  'Familiar second person, present negation, regular and broken plurals',
  'Habitual present, frequency adverbs, coordinators and state predicates',
  'Count and mass quantities, direct-object marking, polite imperatives',
  'Polite request modals, ingredient negation, partitives',
  'Direction versus location, ordinals, and questions with which',
  'Future intention, causal clauses, invitation register, indirect objects',
  'Duration, obligation and prohibition, bodily expressions',
  'Comparatives, conditional requests, purpose clauses',
  'Passive announcements, future conditions, embedded questions',
  'Narrative and background aspect, past habits, anterior sequence',
  'Resultative passives, contractual conditions, polite escalation',
  'Reported claims, source attribution, concession, correlated comparisons',
  'Hypothetical conditions, temporal subordinators, stance framing',
  'Formal correspondence, participial and relative modifiers, deadlines',
  'Softened criticism, collaborative proposals, recurring technical conditions',
  'Epistemic hedging, conditional concessions, trend quantification',
  'Register switching, indirect disagreement, collocations, synthesis'
];
