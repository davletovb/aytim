// Aytim has two looks. Bright (bright.css), the default, applies under
// <html data-theme="bright">; Calm, the original look in styles.css, applies
// without the attribute. The choice is saved with progress, so it follows the
// learner to every signed-in device.
export const themes = ['bright', 'calm'];
export const defaultTheme = 'bright';

// A copy of a Calm choice kept outside the progress save. index.html starts in
// Bright and reads it before anything is drawn, so a Calm learner does not see
// Bright flash while the app loads. The saved progress stays the source of truth.
export const themeHintKey = 'aytim.theme';

// The browser's own interface (address bar, task switcher) follows the page.
export const themeColors = {
  calm: { light: '#f6f7f1', dark: '#10211c' },
  bright: { light: '#ffffff', dark: '#0c1920' }
};

export const markFiles = { calm: './mark.svg', bright: './mark-bright.svg' };

// Bright sets its text in Nunito, cut into subsets by script (bright.css), so a page
// downloads only what it shows. index.html preloads the subsets this device's learner
// needs, read from this hint, instead of finding them once their text is laid out,
// which first shows it in a fallback font and then reflows it. Every page shows Latin;
// Uzbek's ğ and ş, like Turkish, are in the extended Latin subset.
export const fontHintKey = 'aytim.fonts';
const scriptFonts = { uz: 'latin-ext', ru: 'cyrillic', tr: 'latin-ext' };

export function fontSubsets(languages) {
  return ['latin', 'latin-ext', 'cyrillic'].filter(font =>
    font === 'latin' || languages.some(code => scriptFonts[code] === font));
}

// Called on every render with the pair on screen; writes only when it changes.
export function rememberFonts(languages, storage) {
  try {
    const store = storage === undefined ? globalThis.localStorage : storage;
    const fonts = fontSubsets(languages).join(' ');
    if (store && store.getItem(fontHintKey) !== fonts) store.setItem(fontHintKey, fonts);
  } catch { /* Without storage, the next visit fetches each subset as its text appears. */ }
}

export function themeOf(state) {
  return themes.includes(state?.theme) ? state.theme : defaultTheme;
}

// Applies a theme to the page: the attribute the stylesheets key on, the
// browser color, every logo marked data-mark, the favicon and the early hint.
// Without a storage argument it uses localStorage, looked up inside the guard
// below: where the browser blocks storage, merely reading it throws.
export function applyTheme(theme, doc = globalThis.document, storage) {
  const chosen = themes.includes(theme) ? theme : defaultTheme;
  const root = doc.documentElement;
  if (chosen === 'bright') root.setAttribute('data-theme', 'bright');
  else root.removeAttribute('data-theme');
  for (const meta of doc.querySelectorAll('meta[name="theme-color"]')) {
    const scheme = (meta.getAttribute('media') ?? '').includes('dark') ? 'dark' : 'light';
    meta.setAttribute('content', themeColors[chosen][scheme]);
  }
  for (const image of doc.querySelectorAll('img[data-mark]')) {
    if (image.getAttribute('src') !== markFiles[chosen]) image.setAttribute('src', markFiles[chosen]);
  }
  const favicon = doc.querySelector('link[rel="icon"]');
  if (favicon && favicon.getAttribute('href') !== markFiles[chosen]) favicon.setAttribute('href', markFiles[chosen]);
  try {
    const store = storage === undefined ? globalThis.localStorage : storage;
    if (chosen === 'calm') store?.setItem(themeHintKey, 'calm');
    else store?.removeItem(themeHintKey);
  } catch { /* Without storage, the next visit paints Bright until the app loads. */ }
  return chosen;
}
