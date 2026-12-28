// Fills an empty database with demo content: npm run seed
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDb } from './config/db.js';
import { MONGODB_URI } from './config/env.js';
import { updateRecipeRating } from './controllers/reviewController.js';
import { Comment } from './models/Comment.js';
import { Recipe } from './models/Recipe.js';
import { Review } from './models/Review.js';
import { User } from './models/User.js';

const DEMO_PASSWORD = 'demo1234';

const ingredient = (name, quantity, unit) => ({ name, quantity, unit });

const recipes = [
  {
    title: 'שקשוקה',
    description: 'ביצים ברוטב עגבניות ופלפלים, ישר מהמחבת לשולחן.',
    category: 'מנה עיקרית', cuisine: 'ישראלי', prepMinutes: 35,
    ingredients: [
      ingredient('עגבניות', 6, 'יחידה'), ingredient('פלפל אדום', 2, 'יחידה'),
      ingredient('ביצים', 5, 'יחידה'), ingredient('שמן זית', 3, 'כף'), ingredient('פפריקה', 1, 'כפית'),
    ],
    steps: [
      'קוצצים את העגבניות והפלפלים.',
      'מטגנים את הפלפלים בשמן הזית עד שהם מתרככים.',
      'מוסיפים עגבניות ופפריקה ומבשלים 20 דקות על אש נמוכה.',
      'שוברים פנימה את הביצים, מכסים ומבשלים עד שהחלבון מתייצב.',
    ],
  },
  {
    title: 'פסטה ברוטב עגבניות ובזיליקום',
    description: 'רוטב קצר וטרי שמוכן בזמן שהפסטה מתבשלת.',
    category: 'מנה עיקרית', cuisine: 'איטלקי', prepMinutes: 20,
    ingredients: [
      ingredient('ספגטי', 500, 'גרם'), ingredient('עגבניות שרי', 400, 'גרם'),
      ingredient('שום', 3, 'יחידה'), ingredient('בזיליקום', 1, 'כוס'), ingredient('שמן זית', 4, 'כף'),
    ],
    steps: [
      'מבשלים את הספגטי במים רותחים עם מלח לפי הוראות היצרן.',
      'מטגנים קלות שום פרוס בשמן זית, מוסיפים עגבניות חצויות ומבשלים 8 דקות.',
      'מערבבים את הפסטה עם הרוטב ומפזרים בזיליקום.',
    ],
  },
  {
    title: 'מרק עדשים כתומות',
    description: 'מרק סמיך ומחמם בסיר אחד, בלי השריה מראש.',
    category: 'מרק', cuisine: 'מזרח תיכוני', prepMinutes: 45,
    ingredients: [
      ingredient('עדשים כתומות', 2, 'כוס'), ingredient('בצל', 1, 'יחידה'), ingredient('גזר', 2, 'יחידה'),
      ingredient('כמון', 1, 'כפית'), ingredient('מים', 1.5, 'ליטר'),
    ],
    steps: [
      'מטגנים בצל קצוץ עד שהוא מזהיב.',
      'מוסיפים גזר חתוך, כמון ועדשים שטופות ומערבבים דקה.',
      'מוסיפים את המים, מביאים לרתיחה ומבשלים 30 דקות.',
      'טוחנים חלקית ומתקנים תיבול.',
    ],
  },
  {
    title: 'סלט ירקות קצוץ',
    description: 'סלט יומיומי עם הרבה לימון ושמן זית.',
    category: 'סלט', cuisine: 'ישראלי', prepMinutes: 10,
    ingredients: [
      ingredient('מלפפונים', 4, 'יחידה'), ingredient('עגבניות', 3, 'יחידה'),
      ingredient('מיץ לימון', 2, 'כף'), ingredient('שמן זית', 2, 'כף'), ingredient('מלח', 1, 'קורט'),
    ],
    steps: ['קוצצים את הירקות לקוביות קטנות.', 'מתבלים ומגישים מיד.'],
  },
  {
    title: 'עוגת שוקולד בקערה אחת',
    description: 'עוגה רכה שמערבבים ביד, בלי מיקסר.',
    category: 'קינוח', cuisine: 'אמריקאי', prepMinutes: 55,
    ingredients: [
      ingredient('קמח', 1.5, 'כוס'), ingredient('סוכר', 1, 'כוס'), ingredient('קקאו', 0.5, 'כוס'),
      ingredient('ביצים', 2, 'יחידה'), ingredient('שמן', 0.5, 'כוס'), ingredient('חלב', 1, 'כוס'),
      ingredient('אבקת אפייה', 2, 'כפית'),
    ],
    steps: [
      'מחממים תנור ל־170 מעלות ומשמנים תבנית.',
      'מערבבים את החומרים היבשים, מוסיפים את הרטובים ומערבבים עד שהתערובת אחידה.',
      'אופים 35 עד 40 דקות, עד שקיסם יוצא כמעט יבש.',
    ],
  },
  {
    title: 'אורז מוקפץ עם ירקות',
    description: 'דרך טובה לנצל אורז מאתמול וירקות מהמקרר.',
    category: 'תוספת', cuisine: 'אסייתי', prepMinutes: 15,
    ingredients: [
      ingredient('אורז מבושל', 3, 'כוס'), ingredient('גזר', 1, 'יחידה'), ingredient('אפונה', 0.5, 'כוס'),
      ingredient('ביצים', 2, 'יחידה'), ingredient('רוטב סויה', 3, 'כף'),
    ],
    steps: [
      'מקפיצים את הירקות על אש גבוהה 3 דקות.',
      'מזיזים הצידה, מקשקשים את הביצים באותה מחבת ומערבבים.',
      'מוסיפים אורז ורוטב סויה ומקפיצים עוד 3 דקות.',
    ],
  },
];

await connectDb(MONGODB_URI);
try {
  if (await User.exists({})) {
    console.log('The database already has users, so nothing was added.');
  } else {
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
    const [maya, amit] = await User.create([
      { name: 'מאיה', email: 'maya@example.com', passwordHash },
      { name: 'עמית', email: 'amit@example.com', passwordHash },
    ], { ordered: true });

    const other = (user) => (user === maya ? amit : maya);
    const ratings = [5, 4, 5, null, 5, 3];
    for (const [i, values] of recipes.entries()) {
      const author = i % 2 ? amit : maya;
      const recipe = await Recipe.create({ ...values, authorId: author._id });
      if (ratings[i]) {
        await Review.create({ recipeId: recipe._id, userId: other(author)._id, rating: ratings[i], text: 'הכנתי ויצא טעים.' });
        await updateRecipeRating(recipe._id);
      }
      if (i === 0) {
        await Comment.create({ recipeId: recipe._id, userId: amit._id, text: 'אפשר להכין את הרוטב יום מראש?' });
      }
    }
    console.log(`Added ${recipes.length} recipes. Log in as maya@example.com or amit@example.com, password ${DEMO_PASSWORD}`);
  }
} finally {
  await mongoose.disconnect();
}
