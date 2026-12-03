// Every visible string, in Hebrew and English. A change to one language is made to the other in the same edit.
export type Lang = 'he' | 'en';

export const ui = {
  he: {
    dir: 'rtl',
    siteTitle: 'Yarin Taberi | שמלות ערב וכלה בתפירה אישית',
    description: 'שמלות ערב וכלה בתפירה אישית.',
    nav: { home: 'דף הבית', collection: 'הקולקציה', bespoke: 'תפירה אישית', atelier: 'האטלייה', appointment: 'קביעת פגישה' },
    book: 'קביעת פגישה',
    menuOpen: 'פתיחת תפריט', menuClose: 'סגירת תפריט', menu: 'תפריט', homeLabel: 'Yarin Taberi, לדף הבית',
    other: { label: 'ENGLISH', lang: 'en' },
    footCta: 'פגישה פרטית באטלייה', footGo: 'קביעת פגישה',
    accessibility: 'הצהרת נגישות', privacy: 'מדיניות פרטיות',
    fwd: '←', back: '→',
    pause: 'עצירת החלפת התמונות', play: 'המשך החלפת התמונות',
    hero: {
      alts: ['שמלת ערב שחורה רקומה חרוזים, באור חלון', 'שמלת סטרפלס עם חצאית שקופה רקומה', 'שמלת ערב בגוון קורל', 'גב חשוף בשמלת הולטר רקומה'],
      label: 'פתיחה',
    },
    statement: 'שמלות ערב וכלה בתפירה אישית, נבנות על הגוף שלך. כל שמלה מתחילה בשיחה ונגמרת במדידה האחרונה, כך שאין שתי שמלות זהות.',
    collectionTitle: 'הקולקציה',
    soon: { kicker: 'הקולקציה הבאה', line: 'קולקציית כלות. בקרוב.' },
    tease: { kicker: 'הקולקציה החדשה', go: 'לקולקציה', line: (n: number) => `${n} שמלות. רק מבט ראשון.` },
    cat: { bridal: 'כלה', evening: 'ערב' } as Record<string, string>,
    turn: { label: 'השמלה מלפנים ומאחור', front: 'מלפנים', back: 'מאחור', text: 'רקמת חרוזים שחורה על טול בגוון עור, נבנית שורה אחר שורה.', go: 'לשמלה', altFront: 'השמלה מלפנים', altBack: 'אותה שמלה מאחור, גב חשוף' },
    craft: {
      title: 'הפרטים הקטנים הם השמלה.', sub: 'כל פרט נתפר ביד, באטלייה.',
      items: [
        { he: 'רקמת חרוזים בעבודת יד', alt: 'רקמת חרוזים בחזית השמלה' },
        { he: 'שולי תחרה בגב', alt: 'שולי תחרה בגב השמלה' },
        { he: 'טול ופרחים תפורים', alt: 'חצאית טול עם פרחים תפורים' },
        { he: 'צווארון תחרה', alt: 'צווארון הולטר מתחרה' },
        { he: 'מחוך מובנה', alt: 'מחוך שחור מובנה' },
      ],
    },
    words: { label: 'הכלות שלנו', quote: '[ציטוט אמיתי של כלה או לקוחה, משפט או שניים]', cite: '[שם הכלה]' },
    invite: { label: 'פגישה', title: 'פגישה פרטית באטלייה', button: 'קביעת פגישה', alt: 'שמלת ערב בגוון קורל' },
    col: {
      title: 'הקולקציה', count: (n: number) => `${n} שמלות`, sub: '[משפט קצר על הקולקציה: ההשראה, החומרים, התחושה]',
      all: 'הכל', filter: 'סינון לפי סוג', view: 'לצפייה', label: 'שמלות', description: 'הקולקציה של Yarin Taberi: שמלות ערב וכלה בתפירה אישית.',
    },
    dress: { back: 'חזרה לקולקציה', next: 'השמלה הבאה', open: 'הגדלת התמונה', close: 'סגירה', photo: (name: string, i: number) => `${name}, תמונה ${i}` },
    form: {
      title: 'פגישה פרטית באטלייה', intro: 'הפגישות באטלייה בתיאום מראש בלבד. השאירי פרטים ונחזור אלייך לתיאום.',
      name: 'שם מלא', phone: 'טלפון', date: 'תאריך האירוע', type: 'מה את מחפשת', types: ['שמלת כלה', 'שמלת ערב', 'עוד לא יודעת'], send: 'שליחה',
      missing: 'נא למלא שם וטלפון.', soon: 'הטופס עוד לא מחובר. בקרוב.', about: 'בקשה לפגישה על השמלה ',
    },
    bespoke: {
      title: 'שמלה שנבנית סביבך', intro: 'כל שמלה מתחילה בשיחה ונגמרת במדידה האחרונה. בדים נבחרים, רקמות בעבודת יד וגזרה שנבנית במיוחד עבורך.',
      alt: 'גב חשוף בשמלת הולטר רקומה', steps: 'הדרך לשמלה שלך',
      list: [
        ['פגישת היכרות', 'נכיר, נדבר על האירוע, על הסגנון שלך ועל מה שאת מדמיינת.'],
        ['סקיצה ובדים', 'עיצוב אישי, בחירת בדים, תחרות ורקמות.'],
        ['מדידות', 'השמלה נבנית ומתדייקת על הגוף שלך, מדידה אחר מדידה.'],
        ['מסירה', 'השמלה מוכנה, ואת מוכנה לרגע שלך.'],
      ],
    },
    atelier: {
      title: 'האטלייה', alt: 'חלון קשתי ואור על קיר טיח באטלייה',
      p1: '[פסקה על Yarin: הסיפור, ההכשרה, מה מוביל אותה בעיצוב]', p2: '[מה מבדיל את האטלייה, במשפט אחד]',
    },
    legal: {
      accessibility: '[טיוטה. לפני הפרסום צריך להשלים את הצהרת הנגישות לפי תקנות שוויון זכויות לאנשים עם מוגבלות ותקן ישראלי 5568, כולל פרטי רכז/ת נגישות ודרך ליצירת קשר.]',
      privacy: '[טיוטה. מדיניות הפרטיות תכתב לפני הפרסום: איזה מידע נאסף בטופס הפגישה, למה הוא משמש ואיך אפשר לבקש למחוק אותו.]',
    },
  },
  en: {
    dir: 'ltr',
    siteTitle: 'Yarin Taberi | Evening & Bridal Couture',
    description: 'Made-to-measure evening and bridal gowns.',
    nav: { home: 'Home', collection: 'Collection', bespoke: 'Bespoke', atelier: 'The Atelier', appointment: 'Appointments' },
    book: 'Book an appointment',
    menuOpen: 'Open menu', menuClose: 'Close menu', menu: 'Menu', homeLabel: 'Yarin Taberi, home',
    other: { label: 'עברית', lang: 'he' },
    footCta: 'A private appointment at the atelier', footGo: 'Book an appointment',
    accessibility: 'Accessibility', privacy: 'Privacy',
    fwd: '→', back: '←',
    pause: 'Pause the slideshow', play: 'Play the slideshow',
    hero: {
      alts: ['Black beaded evening gown in window light', 'Strapless gown with a sheer embroidered skirt', 'Coral evening gown', 'Open back of an embroidered halter gown'],
      label: 'Opening',
    },
    statement: 'Evening and bridal gowns, made to measure and built on your body. Every gown begins with a conversation and ends at the final fitting, so no two are ever alike.',
    collectionTitle: 'The Collection',
    soon: { kicker: 'The next collection', line: 'A bridal collection. Coming soon.' },
    tease: { kicker: 'The new collection', go: 'View the collection', line: (n: number) => `${n} pieces. Only a first glance.` },
    cat: { bridal: 'Bridal', evening: 'Evening' } as Record<string, string>,
    turn: { label: 'The gown from front to back', front: 'Front', back: 'Back', text: 'Black beading on nude tulle, built row by row.', go: 'View the gown', altFront: 'The gown from the front', altBack: 'The same gown from the back, open back' },
    craft: {
      title: 'The details are the gown.', sub: 'Every detail is sewn by hand, at the atelier.',
      items: [
        { he: 'Hand beading', alt: 'Beading on the front of the gown' },
        { he: 'Lace edge at the back', alt: 'Lace edge at the back of the gown' },
        { he: 'Tulle and sewn florals', alt: 'Tulle skirt with sewn flowers' },
        { he: 'Lace collar', alt: 'Lace halter neck' },
        { he: 'Structured bodice', alt: 'Black structured bodice' },
      ],
    },
    words: { label: 'Our brides', quote: '[A real quote from a bride or client, one or two sentences]', cite: "[Bride's name]" },
    invite: { label: 'Appointments', title: 'A private appointment at the atelier', button: 'Book an appointment', alt: 'Coral evening gown' },
    col: {
      title: 'The Collection', count: (n: number) => `${n} pieces`, sub: '[A short line about the collection: the inspiration, the materials, the feeling]',
      all: 'All', filter: 'Filter by type', view: 'View', label: 'Gowns', description: 'The Yarin Taberi collection: made-to-measure evening and bridal gowns.',
    },
    dress: { back: 'Back to the collection', next: 'Next piece', open: 'Enlarge photo', close: 'Close', photo: (name: string, i: number) => `${name}, photo ${i}` },
    form: {
      title: 'A private appointment at the atelier', intro: 'Appointments at the atelier are by arrangement only. Leave your details and we will be in touch.',
      name: 'Full name', phone: 'Phone', date: 'Event date', type: 'You are looking for', types: ['A bridal gown', 'An evening gown', 'Not sure yet'], send: 'Send',
      missing: 'Please fill in your name and phone.', soon: 'The form is not connected yet. Coming soon.', about: 'Appointment request for ',
    },
    bespoke: {
      title: 'A gown built around you', intro: 'Every gown begins with a conversation and ends at the final fitting. Chosen fabrics, hand embroidery and a cut made for you alone.',
      alt: 'Open back of an embroidered halter gown', steps: 'The way to your gown',
      list: [
        ['First meeting', 'We get to know you, your event, your style and what you imagine.'],
        ['Sketch and fabrics', 'A personal design, with fabrics, lace and embroidery chosen together.'],
        ['Fittings', 'The gown is built and refined on your body, fitting by fitting.'],
        ['Delivery', 'The gown is ready, and so are you.'],
      ],
    },
    atelier: {
      title: 'The Atelier', alt: 'Arched window and light on a plaster wall at the atelier',
      p1: '[A paragraph about Yarin: the story, the training, what drives her designs]', p2: '[What sets the atelier apart, in one sentence]',
    },
    legal: {
      accessibility: '[Draft. The accessibility statement will be completed before launch, following Israeli Standard 5568, with contact details for accessibility requests.]',
      privacy: '[Draft. The privacy policy will be written before launch: what the appointment form collects, how it is used and how to ask for it to be deleted.]',
    },
  },
};

/** Site-relative link for a page in the given language: link('en', 'collections/') -> /en/collections/ */
export function link(lang: Lang, path = '') {
  return (lang === 'en' ? '/en/' : '/') + path.replace(/^\//, '');
}

export const pad = (n: number) => String(n).padStart(2, '0');
/** Dress number in the form 01/26: its place in the collection, then the collection year */
export const dressNo = (order: number, year: number) => `${pad(order)}/${String(year).slice(-2)}`;
