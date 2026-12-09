import { homeRows } from './home-copy.mjs';
import { pageRows } from './pages-copy.mjs';
import { codes } from './content.mjs';
import { extraRows } from './expansion-copy.mjs';
import { cloudRows } from './cloud-copy.mjs';
import { authRows } from './auth-copy.mjs';
import { vocabularyRows } from './vocabulary-copy.mjs';
import { skillRows } from './skills-copy.mjs';
import { lessonRows } from './lesson-copy.mjs';

const rows = [
  ['skip', 'Asosiy qismga ötiş', 'Skip to content', 'К основному содержимому', 'انتقل إلى المحتوى', 'İçeriğe geç', 'Zum Inhalt'],
  ['navigation', 'Asosiy menyu', 'Main navigation', 'Главное меню', 'القائمة الرئيسية', 'Ana menü', 'Hauptnavigation'],
  ['tagline', 'Til örganiş studiyasi', 'Language studio', 'Языковая студия', 'استوديو اللغات', 'Dil stüdyosu', 'Sprachstudio'],
  ['learn', 'Darslar', 'Learn', 'Учиться', 'تعلّم', 'Öğren', 'Lernen'],
  ['review', 'Takrorlaş', 'Review', 'Повторение', 'مراجعة', 'Tekrar', 'Wiederholen'],
  ['phrasebook', 'Iboralar', 'Phrasebook', 'Разговорник', 'دليل العبارات', 'İfade defteri', 'Sprachführer'],
  ['settings', 'Sozlamalar', 'Settings', 'Настройки', 'الإعدادات', 'Ayarlar', 'Einstellungen'],
  ['localUnavailable', 'Brauzer xotirasi işlamayapti. Natijalar şu sahifa oçiq turgunça saqlanadi.', 'Browser storage is unavailable. Progress lasts until you close or reload this page.', 'Хранилище браузера недоступно. Прогресс сохранится до закрытия или перезагрузки страницы.', 'تخزين المتصفح غير متاح. يبقى تقدّمك حتى تغلق هذه الصفحة أو تعيد تحميلها.', 'Tarayıcı depolaması kullanılamıyor. İlerlemen bu sayfayı kapatana veya yenileyene kadar kalır.', 'Der Browserspeicher ist nicht verfügbar. Dein Fortschritt bleibt bis zum Schließen oder Neuladen dieser Seite erhalten.'],
  ['pairCount', '6 til', '6 languages', '6 языков', '6 لغات', '6 dil', '6 Sprachen'],
  ['base', 'Tayanç til', 'Base language', 'Язык объяснений', 'لغة الشرح', 'Temel dil', 'Ausgangssprache'],
  ['target', 'Örganiladigan til', 'Target language', 'Изучаемый язык', 'اللغة التي تتعلّمها', 'Hedef dil', 'Zielsprache'],
  ['baseLead', 'Menyu, izoh va tarjimalar şu tilda böladi. Har bir til juftligining natijalari alohida saqlanadi.', 'Menus, explanations and translations use this language. Each language pair keeps its own progress.', 'Меню, объяснения и переводы будут на этом языке. Прогресс каждой языковой пары хранится отдельно.', 'تظهر القوائم والشروح والترجمات بهذه اللغة. لكل زوج من اللغات تقدّمه الخاص.', 'Menüler, açıklamalar ve çeviriler bu dilde olur. Her dil çiftinin ilerlemesi ayrı tutulur.', 'Menüs, Erklärungen und Übersetzungen erscheinen in dieser Sprache. Jedes Sprachpaar hat seinen eigenen Fortschritt.'],
  ['targetLead', 'Har bir tilning natijalari alohida saqlanadi.', 'Each language keeps its own progress.', 'Прогресс по каждому языку сохраняется отдельно.', 'يُحفظ تقدّم كل لغة على حدة.', 'Her dilin ilerlemesi ayrı tutulur.', 'Jede Sprache behält ihren eigenen Fortschritt.'],
  ['cancel', 'Bekor qiliş', 'Cancel', 'Отмена', 'إلغاء', 'Vazgeç', 'Abbrechen'],
  ['today', 'Bugungi maşğulot', 'Today’s practice', 'Практика на сегодня', 'تدريب اليوم', 'Bugünün çalışması', 'Heute üben'],
  ['aboutMinutes', 'Taxminan {n} daq.', 'About {n} min', 'Около {n} мин.', 'نحو {n} د', 'Yaklaşık {n} dk.', 'Etwa {n} Min.'],
  ['path', 'Örganiş yöli', 'Learning path', 'Путь обучения', 'مسار التعلّم', 'Öğrenme yolu', 'Dein Lernpfad'],
  ['cardsDue', 'Takrorlanadigan söz va iboralar ({n})', 'Words and phrases due for review ({n})', 'Слов и фраз к проверке: {n}', 'كلمات وعبارات للمراجعة ({n})', 'Tekrar edilecek kelime ve ifadeler ({n})', 'Wörter und Sätze zur Wiederholung ({n})'],
  ['complete', 'Tugallandi', 'Complete', 'Пройдено', 'مكتمل', 'Tamamlandı', 'Abgeschlossen'],
  ['due', 'Takrorlaş vaqti keldi', 'Ready to review', 'Пора повторить', 'حان وقت المراجعة', 'Tekrar zamanı', 'Bereit zur Wiederholung'],
  ['reviewCaughtUp', 'Hozir takrorlaş uçun ibora yöq.', 'You’re all caught up for now.', 'На сегодня всё повторено.', 'لقد راجعت كل العبارات المستحقة الآن.', 'Şimdilik tekrarın tamam.', 'Du bist mit deinen Wiederholungen auf dem Laufenden.'],
  ['startReview', 'Takrorlaşni boşlaş', 'Start review', 'Начать повторение', 'ابدأ المراجعة', 'Tekrara başla', 'Wiederholung starten'],
  ['reviewDone', 'Takrorlaş yakunlandi', 'Review complete', 'Повторение завершено', 'اكتملت المراجعة', 'Tekrar tamamlandı', 'Wiederholung abgeschlossen'],
  ['reviewDoneLead', 'Keyingi takrorlaş vaqti javoblaringizga qarab belgilandi.', 'Your answers set the timing for the next review.', 'Следующее повторение запланировано с учётом ваших ответов.', 'تحدّد إجاباتك موعد المراجعة التالية.', 'Cevapların bir sonraki tekrar zamanını belirledi.', 'Deine Antworten bestimmen, wann die Sätze wieder drankommen.'],
  ['check', 'Qisqa daraja sinovi', 'Quick level check', 'Быстрая проверка уровня', 'اختبار مستوى سريع', 'Kısa seviye testi', 'Kurzer Einstufungscheck'],
  ['checkLead', 'Bu tilda biroz gaplaşasizmi? 16 ta savol sizga mos darslarni tavsiya qilişga yordam beradi.', 'Already know a little? Sixteen questions help recommend where to begin.', 'Уже немного знаете язык? Шестнадцать вопросов помогут выбрать, с чего начать.', 'هل تعرف بعض اللغة؟ تساعد ستة عشر سؤالًا في اقتراح نقطة بداية مناسبة.', 'Biraz biliyor musun? On altı soru nereden başlamanın uygun olacağını gösterir.', 'Du kannst schon etwas? Sechzehn Fragen helfen, einen passenden Einstieg zu finden.'],
  ['startCheck', 'Sinovni boşlaş', 'Take the check', 'Начать проверку', 'ابدأ الاختبار', 'Teste başla', 'Check starten'],
  ['checkDone', 'Sinov yakunlandi', 'Level check complete', 'Проверка завершена', 'اكتمل اختبار المستوى', 'Seviye testi tamamlandı', 'Einstufungscheck abgeschlossen'],
  ['recommended', 'Tavsiya', 'Recommended', 'Рекомендуем', 'موصى به', 'Önerilen', 'Empfohlen'],
  ['backPath', 'Darslarga qaytiş', 'Back to learning path', 'Назад к урокам', 'عُد إلى مسار التعلّم', 'Öğrenme yoluna dön', 'Zurück zum Lernpfad'],
  ['backReview', 'Takrorlaşga qaytiş', 'Back to review', 'К повторению', 'عُد إلى المراجعة', 'Tekrara dön', 'Zurück zur Wiederholung'],
  ['lesson', 'Dars', 'Lesson', 'Урок', 'الدرس', 'Ders', 'Lektion'],
  ['meaning', 'Bu iboraning ma’nosi nima?', 'What does this phrase mean?', 'Что означает эта фраза?', 'ما معنى هذه العبارة؟', 'Bu ifade ne anlama geliyor?', 'Was bedeutet dieser Satz?'],
  ['translate', 'Bu ibora qanday aytiladi?', 'How would you say this?', 'Как сказать эту фразу?', 'كيف تقول هذه العبارة؟', 'Bu ifadeyi nasıl söylersin?', 'Wie würdest du das sagen?'],
  ['question', 'Savol', 'Question', 'Вопрос', 'السؤال', 'Soru', 'Frage'],
  ['correct', 'Töğri!', 'Correct!', 'Верно!', 'صحيح!', 'Doğru!', 'Richtig!'],
  ['correctAnswer', 'Töğri javob', 'Correct answer', 'Правильный ответ', 'الإجابة الصحيحة', 'Doğru cevap', 'Richtige Antwort'],
  ['moreNaturalWording', 'Tabiiyroq ifoda', 'More natural wording', 'Более естественная формулировка', 'صياغة أكثر سلاسة', 'Daha doğal ifade', 'Natürlichere Formulierung'],
  ['next', 'Keyingi savol', 'Next question', 'Следующий вопрос', 'السؤال التالي', 'Sonraki soru', 'Nächste Frage'],
  ['results', 'Natijani köriş', 'See results', 'Посмотреть результат', 'اعرض النتيجة', 'Sonucu gör', 'Ergebnis ansehen'],
  ['lessonDone', 'Dars tugallandi!', 'Lesson complete!', 'Урок пройден!', 'اكتمل الدرس!', 'Ders tamamlandı!', 'Lektion abgeschlossen!'],
  ['tryAgain', 'Yana bir bor maşq qiling', 'Give it another try', 'Попробуйте ещё раз', 'حاول مرة أخرى', 'Bir kez daha dene', 'Versuch es noch einmal'],
  ['retry', 'Qayta uriniş', 'Try again', 'Попробовать ещё раз', 'حاول مجددًا', 'Tekrar dene', 'Erneut versuchen'],
  ['score', 'töğri javob', 'correct answers', 'правильных ответов', 'إجابات صحيحة', 'doğru cevap', 'richtige Antworten'],
  ['search', 'Ibora qidiriş', 'Search phrases', 'Поиск фраз', 'ابحث عن عبارة', 'İfade ara', 'Sätze suchen'],
  ['all', 'Barça mavzular', 'All topics', 'Все темы', 'كل المواضيع', 'Tüm konular', 'Alle Themen'],
  ['topic', 'Mavzu', 'Topic', 'Тема', 'الموضوع', 'Konu', 'Thema'],
  ['noPhrases', 'Mos ibora topilmadi.', 'No matching phrases.', 'Подходящих фраз нет.', 'لا توجد عبارات مطابقة.', 'Eşleşen ifade yok.', 'Keine passenden Sätze gefunden.'],
  ['listen', 'Tinglaş', 'Listen', 'Прослушать', 'استمع', 'Dinle', 'Anhören'],
  ['noVoice', 'Bu til uçun ovoz qurilmangizda mavjud emas.', 'A voice for this language is unavailable on this device.', 'На этом устройстве нет голоса для этого языка.', 'لا يتوفّر صوت لهذه اللغة على هذا الجهاز.', 'Bu cihazda bu dil için ses yok.', 'Für diese Sprache ist auf diesem Gerät keine Stimme verfügbar.'],
  ['settingsLead', 'Til juftligi va maşq usulini tanlang.', 'Set your languages and how you want to practice.', 'Выберите языки и способ практики.', 'اضبط لغاتك وطريقة التدريب التي تفضّلها.', 'Dillerini ve çalışma biçimini ayarla.', 'Lege deine Sprachen und deine Übungsweise fest.'],
  ['scriptHelp', 'Lotin yozuvidagi öqiş yordami', 'Latin reading aid', 'Подсказка латиницей', 'مساعدة القراءة بالحروف اللاتينية', 'Latin harfli okuma yardımı', 'Lesehilfe in lateinischer Schrift'],
  ['scriptLead', 'Arabça va rusça matn ostida uning lotin yozuvidagi öqilişini körsatiş.', 'Show how Arabic and Russian text reads in Latin letters.', 'Показывать чтение арабского и русского текста латинскими буквами.', 'اعرض قراءة النصّ العربي والروسي بالحروف اللاتينية.', 'Arapça ve Rusça metnin Latin harfleriyle okunuşunu göster.', 'Zeige, wie arabischer und russischer Text in lateinischer Schrift gelesen wird.'],
  ['arabicNote', 'Arabça misollar adabiy arab tilida. Ayrim murojaat şakllari tinglovçining jinsiga qarab özgaradi.', 'Arabic examples use Modern Standard Arabic. Some forms of address change with the listener’s gender.', 'Арабские примеры даны на современном литературном арабском. Некоторые формы обращения зависят от пола собеседника.', 'الأمثلة بالفصحى المعاصرة. تختلف بعض صيغ المخاطبة باختلاف جنس المخاطَب.', 'Arapça örnekler Modern Standart Arapçadır. Bazı hitap biçimleri dinleyenin cinsiyetine göre değişir.', 'Die arabischen Beispiele stehen im modernen Hocharabisch. Manche Anredeformen hängen vom Geschlecht des Gegenübers ab.'],
  ['russianNote', 'Rusça öqiş yordamida ma’lum urğular unli ustidagi belgi bilan körsatiladi.', 'In the Russian reading aid, an acute accent marks stress where the reading is known.', 'В подсказке латиницей знак над гласной отмечает известное ударение.', 'في مساعدة القراءة الروسية تُوضع علامة فوق الحركة حيث يُعرف موضع النبر.', 'Rusça okuma yardımında bilinen vurgu, ünlünün üzerindeki işaretle gösterilir.', 'In der russischen Lesehilfe zeigt ein Akut die Betonung an, wo sie bekannt ist.'],
  ['genderNote', 'Rus, arab va nemis tillarida sözlovçining jinsiga boğliq iboralar Sozlamalarda tanlangan şaklda beriladi.', 'Where a Russian, Arabic or German phrase marks the speaker’s gender, it uses the form chosen in Settings.', 'Если форма фразы на русском, арабском или немецком зависит от пола говорящего, используется форма, выбранная в настройках.', 'عندما تحدّد العبارة الروسية أو العربية أو الألمانية جنس المتكلّم، تُستخدم الصيغة المختارة في الإعدادات.', 'Rusça, Arapça veya Almanca bir ifade konuşanın cinsiyetine göre değişiyorsa Ayarlar’da seçilen biçim kullanılır.', 'Wenn ein russischer, arabischer oder deutscher Satz das Geschlecht der sprechenden Person zeigt, wird die in den Einstellungen gewählte Form verwendet.'],
  ['speakerForm', 'Sözlovçi şakli', 'Speaker form', 'Форма говорящего', 'صيغة المتكلّم', 'Konuşan biçimi', 'Sprecherform'],
  ['speakerFormLead', 'Rus, arab va nemis tilidagi iboralarda özingiz haqingizda gapirganda qaysi şakl işlatilsin.', 'Which form Russian, Arabic and German phrases use when you talk about yourself.', 'Какую форму использовать во фразах на русском, арабском и немецком, когда вы говорите о себе.', 'الصيغة التي تُستخدم في العبارات الروسية والعربية والألمانية عندما تتحدّث عن نفسك.', 'Kendinden bahsederken Rusça, Arapça ve Almanca ifadelerde hangi biçimin kullanılacağı.', 'Welche Form russische, arabische und deutsche Sätze verwenden, wenn du über dich sprichst.'],
  ['speakerMasculine', 'Erkak şakli', 'Masculine', 'Мужской род', 'المذكّر', 'Eril', 'Maskulin'],
  ['speakerFeminine', 'Ayol şakli', 'Feminine', 'Женский род', 'المؤنّث', 'Dişil', 'Feminin'],
  ['appearance', 'Köriniş', 'Appearance', 'Оформление', 'المظهر', 'Görünüm', 'Darstellung'],
  ['appearanceLead', 'Yorqin mavzu jonli ranglar, bosiladigan tugmalar va yumaloq harflardan foydalanadi. Sokin mavzu odatiy körinişni saqlaydi.', 'Bright uses vivid colors, pressable buttons and rounded letters. Calm keeps the original look.', 'Яркая тема — насыщенные цвета, объёмные кнопки и округлый шрифт. Спокойная сохраняет прежний вид.', 'يستخدم المظهر المشرق ألوانًا زاهية وأزرارًا بارزة وخطًّا مستديرًا، ويحافظ المظهر الهادئ على الشكل الأصلي.', 'Canlı tema parlak renkler, basılabilir düğmeler ve yuvarlak harfler kullanır. Sakin tema özgün görünümü korur.', 'Leuchtend nutzt kräftige Farben, drückbare Schaltflächen und eine runde Schrift. Ruhig behält das bisherige Aussehen.'],
  ['themeCalm', 'Sokin', 'Calm', 'Спокойная', 'هادئ', 'Sakin', 'Ruhig'],
  ['themeBright', 'Yorqin', 'Bright', 'Яркая', 'مشرق', 'Canlı', 'Leuchtend'],
];

export const copy = Object.fromEntries(codes.map((code, index) => [
  code,
  Object.fromEntries([...rows, ...extraRows, ...homeRows, ...pageRows, ...cloudRows, ...authRows, ...vocabularyRows, ...skillRows, ...lessonRows].map(([key, ...versions]) => [key, versions[index]]))
]));
