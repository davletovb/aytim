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
  'yes-no-questions-5': {
    ru: ['Сейчас начинается занятие?']
  },
  'countries-and-languages-4': {
    en: ['I speak Uzbek at home.'],
    ru: ['Я дома говорю по-узбекски.'],
    ar: ['في البيت أتكلّم الأوزبكية.'],
    de: ['Ich spreche zu Hause Usbekisch.']
  },
  'counting-and-prices-6': {
    de: ['Zusammen macht das hundertzwanzig Euro.']
  },
  'days-and-dates-5': {
    en: ['On Friday I’m free.'],
    uz: ['Men juma kuni boşman.'],
    ru: ['У меня в пятницу есть время.'],
    ar: ['يوم الجمعة عندي وقت.'],
    de: ['Ich habe am Freitag Zeit.']
  },
  'seasons-and-weather-3': {
    en: ['In autumn it often rains.'],
    ru: ['Осенью дождь идёт часто.'],
    ar: ['في الخريف تمطر كثيرًا.']
  },
  'talking-with-friends-2': {
    en: ['Right now I’m reading a book at home.'],
    ru: ['Сейчас я читаю книгу дома.'],
    ar: ['الآن أقرأ كتابًا في البيت.'],
    de: ['Gerade lese ich zu Hause ein Buch.']
  },
  'meals-of-the-day-3': {
    en: ['For dinner I often have soup.'],
    ar: ['في العشاء أتناول الحساء كثيرًا.'],
    de: ['Ich esse zum Abendessen oft Suppe.']
  },
  'city-transport-5': {
    ru: ['На следующей остановке я выхожу.'],
    ar: ['في المحطّة التالية سأنزل.'],
    de: ['An der nächsten Haltestelle steige ich aus.']
  },
  'invitations-and-replies-6': {
    en: ['Later I’ll send you a message.'],
    uz: ['Keyinroq men sizga xabar yozaman.'],
    ru: ['Позже я напишу вам.'],
    ar: ['لاحقًا سأرسل إليك رسالة.'],
    tr: ['Daha sonra size mesaj yazacağım.'],
    de: ['Später schreibe ich Ihnen eine Nachricht.']
  },
  'symptoms-and-pain-2': {
    ru: ['Уже два дня я кашляю.'],
    ar: ['منذ يومين أسعل.'],
    de: ['Seit zwei Tagen huste ich.']
  },
  'doctor-visit-4': {
    en: ['When you get your test results, make an appointment.'],
    ru: ['Когда получите результат, запишитесь на приём.'],
    ar: ['عندما تحصل على النتيجة، احجز موعدًا.'],
    de: ['Wenn das Ergebnis da ist, vereinbaren Sie einen Termin.']
  },
  'at-the-pharmacy-5': {
    en: ['Explain it one more time, please.'],
    uz: ['Buni yana bir marta tuşuntirib bering, iltimos.'],
    ru: ['Объясните это, пожалуйста, ещё раз.'],
    ar: ['من فضلك، اشرح ذلك مرّة أخرى.'],
    tr: ['Bunu bir kez daha açıklayın, lütfen.'],
    de: ['Bitte erklären Sie mir das noch einmal.']
  },
  'emergencies-and-help-2': {
    en: ['Call an ambulance, please.'],
    ru: ['Пожалуйста, вызовите скорую помощь.'],
    ar: ['من فضلك، اتّصل بالإسعاف.'],
    tr: ['Ambulans çağırın, lütfen.'],
    de: ['Bitte rufen Sie einen Krankenwagen.']
  },
  'healthy-habits-3': {
    en: ['After lunch I walk for ten minutes.'],
    ru: ['Я хожу пешком десять минут после обеда.'],
    ar: ['بعد الغداء أمشي عشر دقائق.'],
    de: ['Ich gehe nach dem Mittagessen zehn Minuten zu Fuß.']
  }
};
