import { phrases } from './content.mjs';
import { checkpointTransferEntries } from './checkpoint-transfer.mjs';

// Lesson phrases and checkpoint transfer sentences whose Russian, Arabic or German
// wording depends on the speaker's gender. The catalog stores the masculine form;
// these are the feminine forms (with the Arabic reading aid where the Arabic changes).
export const speakerForms = ['m', 'f'];

export const feminineForms = {
  'introductions-5': { ru: 'Я студентка.', ar: 'أنا طالبة.', romanization: 'Anā ṭāliba.', de: 'Ich bin Studentin.' },
  'cafe-1': { ru: 'Я хотела бы чай.' },
  'story-1': { ru: 'Вчера я опоздала на автобус.' },
  'story-2': { ru: 'Пока я ждала, начался дождь.' },
  'story-3': { ru: 'В конце концов я взяла такси.' },
  'story-5': { ru: 'Сначала я не знала, что делать.' },
  'opinions-2': { ru: 'В этом я с вами согласна.' },
  'problems-2': { ru: 'Я просила номер с двумя кроватями.' },
  'reflection-2': { ru: 'Я хотела бы говорить увереннее.' },
  'reflection-5': { ru: 'Раньше я боялась ошибаться.' },
  'messages-1': { ar: 'آسفة على التأخّر في الردّ.', romanization: 'Āsifa ʿalā at-taʾakhkhuri fī ar-radd.' },
  'messages-3': { ru: 'Вам удалось открыть файл, который я отправила?' },
  'hotel-5': { ru: 'В номере, который я забронировала, есть балкон.' },
  'compare-2': { ru: 'Я предпочла бы выехать пораньше, чтобы избежать пробок.' },
  'compare-6': { ru: 'Оба варианта удобны, но я бы выбрала поезд.' },
  'decisions-4': { ru: 'Я готова поддержать это, если мы договоримся, кто отвечает за каждый шаг.' },
  'post-office-1': { ru: 'Я хотела бы отправить эту посылку в Германию.' },
  'describing-change-1': { ru: 'Когда я только переехала сюда, я никого не знала.' },
  'describing-change-4': { ru: 'С тех пор я стала ездить на работу на автобусе.' },
  'describing-change-6': { ru: 'Оглядываясь назад, я рада, что переехала.' },
  'delivery-problem-3': { ru: 'Я уже спросила соседей, но никто из них не получал посылку.' },
  'feedback-5': { ru: 'Я бы оставила заключение и сократила вступление.' },
  'coach-trip-2': { ru: 'Первый автобус опоздал, и я не успела на пересадку.' },
  'home-chores-5': { ru: 'Я полила цветы.' },
  'wellbeing-2': { ru: 'Я немного устала.', ar: 'أنا متعبة قليلًا.', romanization: 'Anā mutʿabatun qalīlan.' },
  'wellbeing-3': { ar: 'أنا عطشى.', romanization: 'Anā ʿaṭshā.' },
  'wellbeing-6': { ru: 'Я хотела бы немного отдохнуть.' },
  'airport-help-4': { ru: 'Я опоздала на пересадку из-за задержки первого рейса.' },
  'memories-1': { ar: 'عندما كنت طفلةً، كنّا نزور القرية كلّ صيف.', romanization: 'ʿIndamā kuntu ṭiflatan, kunnā nazūru al-qaryata kulla ṣayf.' },
  'memories-3': { ru: 'С тех пор как я уехала, район сильно изменился.' },
  'memories-6': { ru: 'В следующий приезд я хотела бы увидеть старых друзей.' },
  'news-reports-3': { ru: 'Я хотела бы знать, откуда эта информация.' },
  'apologising-3': { ru: 'Я не хотела, чтобы так вышло.' },
  'yes-no-questions-2': { ru: 'Да, я готова.', ar: 'نعم، أنا مستعدّة.', romanization: 'Naʿam, anā mustaʿidda.' },
  'restaurant-problems-1': { ru: 'Извините, я просила суп.' },
  'restaurant-problems-5': { ru: 'Я просила салат без лука.' },
  'at-the-pharmacy-4': { ru: 'Я не поняла эту надпись.' },
  'internet-and-devices-4': { ru: 'Можете прислать веб-адрес на электронную почту, чтобы я открыла сайт?' },
  'personal-milestones-1': { ru: 'Пока я училась в университете, я подрабатывала в книжном магазине.' },
  'personal-milestones-2': { ru: 'После окончания учёбы я переехала в новый город ради первой работы.' },
  'weighing-pros-and-cons-2': { ru: 'Я бы предпочла гибкий тариф, если бы ежемесячная плата была чуть ниже.' },
  'interviews-and-experience-2': { ru: 'На прежней должности я координировала графики трёх небольших команд.' },
  'interviews-and-experience-5': { ru: 'Всякий раз, когда срок сдвигался, я заранее предупреждала команду, чтобы все успели перестроиться.' },
  'diplomatic-disagreement-5': { ru: 'Я бы не спешила брать обязательства по этому сроку до завершения технической проверки.' },
  'transfer-4-4': { ru: 'Сегодня я полила цветы, и теперь мы можем отдохнуть.' },
  'transfer-5-2': {
    ru: 'После работы я немного устала, поэтому выпью стакан воды и отдохну.',
    ar: 'أنا متعبة قليلًا بعد العمل، لذلك سأشرب كوب ماء وأستريح.',
    romanization: 'Anā mutʿabatun qalīlan baʿda al-ʿamal, li-dhālika sa-ashrabu kūba māʾin wa-astarīḥ.'
  },
  'transfer-6-2': { ru: 'В пекарне я взяла два круассана и полбагета в бумажном пакете.' },
  'transfer-7-1': { ru: 'Я не ем мясо, поэтому заказала овощной суп и чай без сахара.' },
  'transfer-7-3': { ru: 'Я попросила салат без лука и соус отдельно.' },
  'transfer-7-4': { ru: 'Я взяла полпорции риса с собой и оплатила картой.' },
  'transfer-9-3': { ru: 'Миры сейчас нет на месте, поэтому я оставила ей короткое сообщение.' },
  'transfer-11-2': { ru: 'Я разменяла крупную купюру и оплатила почтовую пересылку картой.' },
  'transfer-11-3': { ru: 'Я отправила посылку в Германию и сохранила номер отслеживания в электронной почте.' },
  'transfer-11-4': { ru: 'Батарея ноутбука почти разрядилась, поэтому я подключила зарядное устройство у окна.' },
  'transfer-12-2': { ru: 'Из-за задержки первого рейса я опоздала на пересадку и получила новый посадочный талон.' },
  'transfer-12-3': { ru: 'Я забронировала в отеле номер с балконом на две ночи, и завтрак включён в стоимость.' },
  'transfer-12-4': { ru: 'Поскольку поезд отменили, я обменяла билет на следующий рейс и напишу, когда приеду.' },
  'transfer-13-2': { ru: 'Пока я училась в университете, мы каждое лето ездили в деревню и отдыхали у бабушки.' },
  'transfer-13-3': { ru: 'С тех пор как я переехала в этот район, жизнь стала спокойнее, и я быстро привыкла к новому распорядку.' },
  'transfer-13-4': { ru: 'Сначала мой коллега казался застенчивым, но потом я поняла, какой он дружелюбный.' },
  'transfer-16-2': { ru: 'Если бы ежемесячная плата была чуть ниже, я бы выбрала гибкий тариф.' },
  'transfer-17-2': { ru: 'Прошу прощения за поздний ответ, я приложила копию подтверждения оплаты.' },
  'transfer-18-1': { ru: 'Всякий раз, когда я открываю общий файл, появляется та же ошибка, поэтому я отправила снимок экрана.' },
  'transfer-18-3': { ru: 'На прежней должности, когда сдвигались сроки, я согласовывала графики и заранее предупреждала команду.' }
};

const masculine = new Map();

// Switches every listed phrase to the chosen speaker form. Phrase objects are
// shared by lessons, practice, vocabulary and audio, so all of them follow.
export function applySpeakerForms(form = 'm') {
  const feminine = form === 'f';
  for (const entry of [...phrases, ...checkpointTransferEntries]) {
    const forms = feminineForms[entry.id];
    if (!forms) continue;
    if (!masculine.has(entry.id)) masculine.set(entry.id, { text: { ...entry.text }, romanization: entry.romanization });
    const original = masculine.get(entry.id);
    for (const code of Object.keys(forms)) {
      if (code === 'romanization') entry.romanization = feminine ? forms.romanization : original.romanization;
      else entry.text[code] = feminine ? forms[code] : original.text[code];
    }
  }
  return feminine ? 'f' : 'm';
}
