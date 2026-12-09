import { codes, units } from '../dist/content.mjs';
import { feminineForms } from '../dist/speaker-forms.mjs';
import { alternativeOrders, ordersWithSuggestion } from '../dist/word-orders.mjs';
import { reviewedWritingPhrases, tileWords, wordBankAlternatives } from '../dist/word-bank.mjs';

const target = process.argv[2];
if (target && !codes.includes(target)) {
  console.error('Choose a target language from ' + codes.join(', '));
  process.exit(1);
}

const row = columns => process.stdout.write(columns
  .map(value => String(value).replace(/[\t\r\n]/g, ' ')).join('\t') + '\n');
row(['Language', 'Level', 'Lesson', 'Phrase', 'Speaker form', 'English reference', 'Target reference',
  'Accepted alternatives', 'Writing prompt', 'Decision', 'Notes', 'Accepted with suggested reference']);

const lessons = [...units].sort((first, second) => first.level - second.level);
for (const code of target ? [target] : codes) {
  for (const unit of lessons) {
    const pool = reviewedWritingPhrases(unit.phrases, code);
    for (const entry of unit.phrases) {
      const orders = alternativeOrders[entry.id]?.[code] ?? [];
      const suggestions = ordersWithSuggestion[entry.id]?.[code] ?? [];
      if (!pool.includes(entry) && !orders.length) continue;
      const feminine = feminineForms[entry.id]?.[code];
      const forms = feminine
        ? [['masculine', entry.text[code]], ['feminine', feminine]]
        : [['', entry.text[code]]];
      const prompt = entry === pool[0] ? 'Established' : pool.includes(entry) ? 'Stage 2' : '';
      for (const [form, reference] of forms) {
        const variant = { ...entry, text: { ...entry.text, [code]: reference } };
        const accepted = new Set(wordBankAlternatives(variant, code).map(order => JSON.stringify(order)));
        const fitsTiles = order => accepted.has(JSON.stringify(tileWords(order, code)));
        row([code, unit.level, unit.id, entry.id, form, entry.text.en, reference,
          orders.filter(fitsTiles).join(' | '), prompt, '', '', suggestions.filter(fitsTiles).join(' | ')]);
      }
    }
  }
}
