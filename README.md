# מתכונט

מערכת לניהול ושיתוף מתכונים. משתמשים רשומים מפרסמים מתכונים, מחפשים ומסננים מתכונים של אחרים, מדרגים ומגיבים.

פרויקט גמר Fullstack: ‏Express ו־MongoDB בצד השרת, React בצד הלקוח.

## מה אפשר לעשות

- להירשם, להתחבר ולהתנתק. ה־JWT נשמר בקוקי מסוג `httpOnly`.
- לפרסם מתכון עם רכיבים ושלבים, ולערוך או למחוק רק מתכונים שלך.
- לחפש לפי שם או רכיב, לסנן לפי קטגוריה, סוג אוכל וזמן הכנה, ולמיין לפי תאריך, דירוג או זמן.
- לכתוב ביקורת אחת על כל מתכון של מישהו אחר. הדירוג הממוצע מחושב מחדש בכל שינוי.
- להגיב למתכונים, ולערוך או למחוק תגובות שלך.

## הפעלה

דרישות: Node.js בגרסה 22.12 ומעלה, ו־MongoDB (מותקן מקומית, דרך Docker או ב־MongoDB Atlas).

1. מתקינים את החבילות:

   ```bash
   npm run install:all
   ```

2. יוצרים קובץ הגדרות ומגדירים בו `JWT_SECRET`, מחרוזת אקראית ארוכה:

   ```bash
   cp server/.env.example server/.env
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   ב־Windows, בחלון cmd, הפקודה הראשונה היא `copy server\.env.example server\.env`.

   את הפלט של הפקודה השנייה מדביקים בקובץ אחרי `JWT_SECRET=`. מי שעובד עם Atlas מחליף גם את `MONGODB_URI`.

3. מפעילים MongoDB. עם Docker:

   ```bash
   docker compose up -d
   ```

4. לא חובה: ממלאים מסד נתונים ריק במתכונים לדוגמה:

   ```bash
   npm run seed
   ```

   אפשר להתחבר עם `maya@example.com` או `amit@example.com`, והסיסמה היא `demo1234`.

   במסד שכבר יש בו נתונים, `npm run seed:more` מוסיף רק את ששת המתכונים החדשים יותר, בלי לשנות או למחוק דבר. מתכון שכבר קיים באותו שם לא נוסף שוב.

5. מפעילים את השרת והלקוח יחד:

   ```bash
   npm run dev
   ```

   האפליקציה נפתחת ב־http://localhost:5173, והשרת רץ בפורט 4000.

## בדיקות

הבדיקות מפעילות את השרת האמיתי מול מסד נתונים נפרד בשם `recipes-test`, ולכן MongoDB צריך לרוץ. **הן מוחקות את תוכן המסד הזה.** אפשר לבחור מסד אחר עם `MONGODB_TEST_URI`.

```bash
npm test
```

## מבנה הפרויקט

```
server/
  src/
    config/       הגדרות סביבה, חיבור למסד ורשימות קבועות
    models/       סכמות Mongoose
    middleware/   אימות, בדיקת בעלות, ולידציה וטיפול בשגיאות
    routes/       נתיבים וכללי ולידציה
    controllers/  הלוגיקה של כל נתיב
  test/           בדיקות API
client/
  src/
    assets/       תמונות האוכל
    context/      AuthContext, המשתמש המחובר
    hooks/        טעינת נתונים וכותרת העמוד
    components/   קומפוננטות משותפות
    pages/        מסכי האפליקציה
```

## בסיס הנתונים

| קולקציה | תוכן | קשרים |
| --- | --- | --- |
| `users` | שם, אימייל וסיסמה מוצפנת ב־hash | |
| `recipes` | פרטי המתכון, רכיבים, שלבים ודירוג ממוצע | `authorId` אל `users` |
| `reviews` | דירוג 1 עד 5 וטקסט | `recipeId` אל `recipes`, ‏`userId` אל `users` |
| `comments` | טקסט | `recipeId` אל `recipes`, ‏`userId` אל `users` |

מחיקת מתכון מוחקת גם את הביקורות והתגובות שלו.

## API

| נתיב | פעולות | גישה |
| --- | --- | --- |
| `/api/auth/register`, `/api/auth/login`, `/api/auth/logout` | POST | פתוח |
| `/api/auth/me` | GET | מחוברים |
| `/api/recipes` | GET, POST | קריאה פתוחה, יצירה למחוברים |
| `/api/recipes/:id` | GET, PUT, DELETE | קריאה פתוחה, שינוי לבעלי המתכון |
| `/api/recipes/:id/reviews` | GET, POST | קריאה פתוחה, כתיבה למחוברים שאינם בעלי המתכון |
| `/api/reviews/:id` | PUT, DELETE | מי שכתב את הביקורת |
| `/api/recipes/:id/comments` | GET, POST | קריאה פתוחה, כתיבה למחוברים |
| `/api/comments/:id` | PUT, DELETE | מי שכתב את התגובה |

פרמטרים לחיפוש ב־`GET /api/recipes`: ‏`q`, `category`, `cuisine`, `maxMinutes`, `author`, `sort` (`newest`, `rating`, `quickest`) ו־`page`.

## תמונות

תמונות האוכל שמורות בפרויקט, ורובן מ־Unsplash. שמות הצלמים נמצאים ב־[CREDITS.md](client/src/assets/photos/CREDITS.md). כל מתכון מקבל תמונה לפי השם או הקטגוריה שלו (`client/src/photos.js`).
