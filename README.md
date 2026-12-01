# ALMA · אתר החנות

//♥ TWO LINES. ONE HEART.

אתר Next.js עם קולקציה, דפי מוצר, סל, הרשמה והתחברות, וסיום הזמנה. ההזמנות נשמרות ב-Supabase ונשלחות לוואטסאפ של העסק. התשלום בביט או פייבוקס, וסליקה באשראי מתחברים בהמשך.

## העלאה לאוויר (פעם אחת, בערך 15 דקות)

### 1. Supabase (מסד נתונים + משתמשים, חינם)
1. נרשמים ב-https://supabase.com ולוחצים New project (אזור: Frankfurt).
2. בתפריט: SQL Editor > New query. מדביקים את כל הקובץ `supabase/schema.sql` ולוחצים Run.
3. בתפריט: Project Settings > API. מעתיקים את **Project URL** ואת **anon public key**.
4. Authentication > URL Configuration: ב-Site URL שמים את כתובת האתר (אחרי שלב 2).

### 2. Vercel (אחסון, חינם)
1. נרשמים ב-https://vercel.com עם חשבון ה-GitHub.
2. Add New > Project > בוחרים את `alma-store` > Import.
3. ב-Environment Variables מוסיפים (הערכים מ-`.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_WHATSAPP` (למשל 972501234567)
   - `NEXT_PUBLIC_LAUNCH_DATE` (למשל 2026-12-24)
4. Deploy. אחרי דקה יש כתובת כמו alma-store.vercel.app.

### 3. דומיין (לא חובה)
ב-Vercel: Settings > Domains > מוסיפים דומיין שקניתם.

## איפה רואים הזמנות
ב-Supabase: Table Editor > orders. משנים את `status` ל-paid / shipped / done, והלקוח רואה את זה ב"החשבון שלי".

## שינויים נפוצים
- מוצרים ומחירים: `lib/products.ts` (וגם רשימת המחירים בפונקציה `place_order` ב-`supabase/schema.sql`)
- תמונות: `public/img/`
- טקסטים בדף הבית: `app/page.tsx`

## פיתוח מקומי
```
npm install
cp .env.example .env.local   # ממלאים ערכים
npm run dev
```
בלי משתני Supabase האתר עדיין עובד, וההזמנות נשלחות רק בוואטסאפ.
