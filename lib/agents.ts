export type AgentId = "ceo" | "finance" | "marketing" | "procurement" | "development" | "analytics" | "quality";

export type Agent = { id: AgentId; name: string; he: string; job: string; icon: string };

// icon = SVG path data drawn on a 24x24 stroke grid
export const CEO: Agent = {
  id: "ceo", name: "CEO AGENT", he: "סוכן ראשי", job: "ניהול משימות ותעדוף עסקי",
  icon: "M8 8h8a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3zM12 8V5M9.5 13h.01M14.5 13h.01",
};

export const TEAM: Agent[] = [
  { id: "finance", name: "Finance", he: "כספים", job: "תזרים, מחירים, רווח לכל מוצר",
    icon: "M4 7h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7l11-3v3M16 13h.01" },
  { id: "marketing", name: "Marketing", he: "שיווק", job: "פוסטים, רילס, משפיענים, מבצעים",
    icon: "M4 10v4h3l8 4V6L7 10zM18 9a4 4 0 0 1 0 6" },
  { id: "procurement", name: "Procurement", he: "רכש", job: "ספקים, הצעות מחיר, דגימות, מלאי",
    icon: "M4 20V8l5 4V8l5 4V5h6v15zM8 16h1M12 16h1M16 16h1" },
  { id: "development", name: "Development", he: "פיתוח", job: "האתר, באגים, פיצ'רים חדשים",
    icon: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" },
  { id: "analytics", name: "Analytics", he: "ניתוח נתונים", job: "הזמנות, רשימת המתנה, ביצועי תוכן",
    icon: "M5 5h14v14H5zM8 15l3-3 2 2 3-4" },
  { id: "quality", name: "Quality", he: "בקרת איכות", job: "בודק כל טיוטה לפני שהיא מגיעה אליך",
    icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4" },
];

export const ALL: Agent[] = [CEO, ...TEAM];
export const byId = (id: string) => ALL.find((a) => a.id === id);

export const STATUS_HE: Record<string, string> = {
  pending: "ממתין לאישור", approved: "אושר, בביצוע", rejected: "נדחה", changes: "ביקשת שינויים", done: "בוצע",
};
export const KIND_HE: Record<string, string> = {
  draft: "טיוטה", research: "מחקר", action: "פעולה", spend: "הוצאת כסף",
};
