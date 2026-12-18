# ALMA · מערכת הסוכנים

סוכן ראשי (CEO) ו-6 סוכנים. כל בוקר המשימה המתוזמנת "ALMA agents" מריצה את כולם לפי `RUN.md`.
הסוכנים כותבים הצעות לטבלה `agent_tasks` ב-Supabase, וחן מאשר או דוחה אותן בדף `/agents` באתר.

## הכלל
סוכן מכין: מחקר, המלצה, טיוטה, קובץ, קוד בענף נפרד. סוכן **לא**: מוציא כסף, שולח הודעה או מייל לאדם מחוץ לפרויקט, מפרסם ברשתות, משנה מחירים באתר החי, ממזג קוד ל-main. כל אלה מגיעים לחן כמשימה מסוג `action` או `spend`, ואחרי אישור הסוכן מכין את הכל וחן לוחץ על הכפתור האחרון.

## הסוכנים
| id | שם | קובץ |
|---|---|---|
| ceo | סוכן ראשי | `ceo.md` |
| finance | כספים | `finance.md` |
| marketing | שיווק | `marketing.md` |
| procurement | רכש | `procurement.md` |
| development | פיתוח | `development.md` |
| analytics | ניתוח נתונים | `analytics.md` |
| quality | בקרת איכות | `quality.md` |

## מחזור חיים של משימה
`pending` (ממתין לחן) → `approved` / `changes` (חן ביקש שינוי בהערה) / `rejected` → `done` (הסוכן ביצע וכתב `result`).

## התקנה
1. להריץ `supabase/agents.sql` (פעם אחת).
2. להוסיף את האימייל של חן: `insert into agent_admins(email) values ('...')`.
3. חן נכנס ל-`/agents` עם החשבון שלו באתר.
