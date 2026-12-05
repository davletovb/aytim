// Uzbek in the Latin alphabet as revised by Law O‘RQ-1184 (signed 21 October
// 2026, in force from 22 April 2027): Ö, Ğ, Ş and Ç replace O‘, G‘, Sh and Ch.
// Ng is still written with two letters, and the apostrophe (tutuq belgisi, ’)
// is unchanged. Aytim writes all of its Uzbek in the revised alphabet.
//
// The earlier spelling is still everywhere: keyboards without the new letters,
// speech recognizers, and the learner's own habits. Anything that compares what
// a learner typed or said with Aytim's Uzbek therefore reads both spellings.

// The marks people type for the sign in o‘ and g‘.
const signs = "ʻʼʹ‘’'`´";
const letterSign = new RegExp(`([OoGg])[${signs}]`, 'gu');
const single = { O: 'Ö', o: 'ö', G: 'Ğ', g: 'ğ' };

// Earlier spelling to the revised alphabet. Text already in it is left as it is.
// S and h that belong to different syllables are written with the apostrophe
// between them (Is’hoq), so every remaining sh is the single sound.
export function uzbekSpelling(text) {
  return String(text ?? '').normalize('NFC')
    .replace(letterSign, (_, letter) => single[letter])
    .replace(/S[Hh]/g, 'Ş').replace(/sh/g, 'ş')
    .replace(/C[Hh]/g, 'Ç').replace(/ch/g, 'ç');
}

const earlier = { ö: 'o‘', Ö: 'O‘', ğ: 'g‘', Ğ: 'G‘', ş: 'sh', Ş: 'Sh', ç: 'ch', Ç: 'Ch' };

// The revised alphabet back to the earlier spelling, for speech engines whose
// Uzbek voices were trained on it. The sign is the ‘ Aytim wrote before, so the
// text a voice reads, and the recordings cached for it, stay as they were.
export function earlierUzbekSpelling(text) {
  return String(text ?? '')
    .replace(/([ŞÇ])(?=\p{Lu})/gu, (_, letter) => letter === 'Ş' ? 'SH' : 'CH')
    .replace(/[öÖğĞşŞçÇ]/g, letter => earlier[letter]);
}
