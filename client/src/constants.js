// Keep in sync with server/src/config/recipeOptions.js.
export const CATEGORIES = ['מנה ראשונה', 'מנה עיקרית', 'תוספת', 'סלט', 'מרק', 'מאפה', 'קינוח', 'משקה'];
export const CUISINES = ['ישראלי', 'איטלקי', 'אסייתי', 'מזרח תיכוני', 'צרפתי', 'מקסיקני', 'הודי', 'אמריקאי', 'אחר'];
export const UNITS = ['יחידה', 'גרם', 'קילוגרם', 'מיליליטר', 'ליטר', 'כפית', 'כף', 'כוס', 'קורט'];

export const SORTS = [
  { value: 'newest', label: 'החדשים ביותר' },
  { value: 'rating', label: 'הדירוג הגבוה ביותר' },
  { value: 'quickest', label: 'המהירים ביותר' },
];

export const TIME_LIMITS = [
  { value: '15', label: 'עד 15 דקות' },
  { value: '30', label: 'עד 30 דקות' },
  { value: '60', label: 'עד שעה' },
  { value: '120', label: 'עד שעתיים' },
];
