"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { ALL, CEO, TEAM, byId, KIND_HE, STATUS_HE, type Agent } from "@/lib/agents";

type Task = {
  id: number; agent: string; title: string; summary: string; details: string | null; kind: string;
  cost_ils: number | null; priority: number; status: string; owner_note: string | null; result: string | null;
  files: string[] | null; qa: string | null; created_at: string; decided_at: string | null; done_at: string | null;
};
type Run = { id: number; ran_at: string; brief: string };
type Filter = "pending" | "approved" | "done" | "all";

const FILTERS: { id: Filter; he: string }[] = [
  { id: "pending", he: "ממתינים לך" }, { id: "approved", he: "בביצוע" }, { id: "done", he: "בוצעו" }, { id: "all", he: "הכל" },
];

function Icon({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="ag-ic"><path d={d} /></svg>;
}
const when = (s: string) => new Date(s).toLocaleString("he-IL", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });

export default function Agents() {
  const sb = supabase();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [admin, setAdmin] = useState<boolean | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [run, setRun] = useState<Run | null>(null);
  const [filter, setFilter] = useState<Filter>("pending");
  const [agent, setAgent] = useState<string>("");
  const [open, setOpen] = useState<number | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState<number | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    sb.auth.getUser().then(({ data }) => { setUser(data.user); setReady(true); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  const load = useCallback(async () => {
    if (!sb || !user) return;
    const { data: ok } = await sb.rpc("is_agent_admin");
    setAdmin(!!ok);
    if (!ok) return;
    const [t, r] = await Promise.all([
      sb.from("agent_tasks").select("*").order("priority").order("created_at", { ascending: false }).limit(300),
      sb.from("agent_runs").select("*").order("ran_at", { ascending: false }).limit(1),
    ]);
    if (t.error) setErr("לא הצלחתי לטעון משימות. נסה לרענן.");
    setTasks((t.data as Task[]) || []);
    setRun(((r.data as Run[]) || [])[0] ?? null);
  }, [sb, user]);
  useEffect(() => { load(); }, [load]);

  const pendingBy = useMemo(() => {
    const m: Record<string, number> = {};
    tasks.forEach((t) => { if (t.status === "pending") m[t.agent] = (m[t.agent] || 0) + 1; });
    return m;
  }, [tasks]);

  const shown = tasks.filter((t) =>
    (!agent || t.agent === agent) &&
    (filter === "all" || (filter === "approved" ? t.status === "approved" || t.status === "changes" : t.status === filter)));

  async function decide(t: Task, decision: "approved" | "rejected" | "changes" | "pending") {
    if (!sb) return;
    const note = notes[t.id] || "";
    if (decision === "changes" && !note.trim()) { setErr("כתוב בהערה מה לשנות, והסוכן יתקן."); setOpen(t.id); return; }
    setErr(""); setBusy(t.id);
    const { error } = await sb.rpc("decide_task", { task_id: t.id, decision, note });
    setBusy(null);
    if (error) return setErr("השמירה לא הצליחה. נסה שוב.");
    setTasks((all) => all.map((x) => x.id === t.id ? { ...x, status: decision, owner_note: note || null, decided_at: new Date().toISOString() } : x));
  }

  if (!ready) return <div className="page"><p className="small">טוען...</p></div>;
  if (!user) return (
    <div className="page ag" style={{ maxWidth: 560 }}>
      <h1 className="ag-h1">מערכת הסוכנים</h1>
      <p className="small">האזור הזה פתוח רק לבעלים. צריך להתחבר קודם.</p>
      <Link className="btn pri" href="/account" style={{ marginTop: 20 }}>להתחברות</Link>
    </div>
  );
  if (admin === false) return (
    <div className="page ag" style={{ maxWidth: 560 }}>
      <h1 className="ag-h1">מערכת הסוכנים</h1>
      <p className="small">לחשבון הזה אין גישה למערכת הסוכנים.</p>
    </div>
  );

  const pendingTotal = tasks.filter((t) => t.status === "pending").length;
  const card = (a: Agent) => {
    const n = pendingBy[a.id] || 0;
    return (
      <button key={a.id} className={`ag-card${agent === a.id ? " on" : ""}`} onClick={() => setAgent(agent === a.id ? "" : a.id)} aria-pressed={agent === a.id}>
        <Icon d={a.icon} />
        <b dir="ltr">{a.name}</b>
        <span>{n ? `${n} ממתינים לך` : "מוכן"}</span>
      </button>
    );
  };

  return (
    <div className="page ag">
      <span className="eyebrow">AI AGENTS</span>
      <h1 className="ag-h1">מערכת הסוכנים של ALMA</h1>
      <p className="small" style={{ maxWidth: 620 }}>
        כל סוכן אחראי על תחום אחד. הסוכנים מכינים מחקרים, המלצות וטיוטות, אבל לא מוציאים כסף ולא מפרסמים כלום בלי האישור שלך.
      </p>

      <section className="ag-org" aria-label="מבנה הצוות">
        <div className="ag-owner">
          <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
          <b dir="ltr">CHEN · OWNER</b><span>שליטה ואישור החלטות</span>
        </div>
        <div className="ag-arrow" aria-hidden="true">↓</div>
        <div className="ag-ceo">
          <Icon d={CEO.icon} />
          <b dir="ltr">{CEO.name}</b><span>{CEO.job}</span>
        </div>
        <div className="ag-lines" aria-hidden="true" />
        <div className="ag-team">{TEAM.map(card)}</div>
      </section>

      {run && (
        <section className="ag-brief">
          <div className="row"><h2 className="ag-h2">הסיכום של הסוכן הראשי</h2><span className="small">{when(run.ran_at)}</span></div>
          <div className="ag-md">{run.brief}</div>
        </section>
      )}

      <section aria-label="מרכז אישורים">
        <div className="row" style={{ marginTop: 40, flexWrap: "wrap" }}>
          <h2 className="ag-h2">APPROVAL CENTER <span className="small">· {pendingTotal} ממתינים לאישור שלך</span></h2>
          {agent && <button className="btn" style={{ minHeight: 40 }} onClick={() => setAgent("")}>כל הסוכנים</button>}
        </div>
        <div className="ag-filters" role="tablist">
          {FILTERS.map((f) => <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}>{f.he}</button>)}
        </div>
        <p className="err" role="alert">{err}</p>

        {shown.length === 0 ? (
          <p className="small" style={{ padding: "24px 0" }}>
            {filter === "pending" ? "אין כרגע משימות שממתינות לך. הסוכנים מכינים משימות חדשות כל בוקר." : "אין כאן משימות."}
          </p>
        ) : (
          <div className="ag-list">
            {shown.map((t) => {
              const a = byId(t.agent);
              const isOpen = open === t.id;
              return (
                <article key={t.id} className={`ag-task p${t.priority} s-${t.status}`}>
                  <div className="ag-meta">
                    <span className="ag-chip">{a?.he ?? t.agent}</span>
                    <span className="ag-chip ghost">{KIND_HE[t.kind] ?? t.kind}</span>
                    {t.cost_ils ? <span className="ag-chip warn">₪{t.cost_ils.toLocaleString("he-IL")}</span> : null}
                    {t.priority === 1 && <span className="ag-chip warn">דחוף</span>}
                    <span className="small" style={{ marginInlineStart: "auto" }}>{when(t.created_at)} · {STATUS_HE[t.status] ?? t.status}</span>
                  </div>
                  <h3>{t.title}</h3>
                  <p className="ag-sum">{t.summary}</p>
                  {(t.details || t.qa || t.result || t.owner_note) && (
                    <button className="ag-more" onClick={() => setOpen(isOpen ? null : t.id)} aria-expanded={isOpen}>
                      {isOpen ? "להסתיר פרטים" : "לקרוא הכל"}
                    </button>
                  )}
                  {isOpen && (
                    <div className="ag-open">
                      {t.details && <div className="ag-md">{t.details}</div>}
                      {t.qa && <p className="ag-qa"><b>בקרת איכות:</b> {t.qa}</p>}
                      {t.owner_note && <p className="ag-qa"><b>ההערה שלך:</b> {t.owner_note}</p>}
                      {t.result && <div className="ag-md ag-res"><b>מה בוצע:</b>{"\n"}{t.result}</div>}
                      {t.files && t.files.length > 0 && <p className="small" dir="ltr" style={{ textAlign: "right" }}>{t.files.join(" · ")}</p>}
                    </div>
                  )}
                  {t.status === "pending" && (
                    <div className="ag-act">
                      <textarea aria-label="הערה לסוכן" placeholder="הערה לסוכן (לא חובה, חובה כשמבקשים שינוי)"
                        value={notes[t.id] || ""} onChange={(e) => setNotes({ ...notes, [t.id]: e.target.value })} />
                      <div className="ag-btns">
                        <button className="btn pri" disabled={busy === t.id} onClick={() => decide(t, "approved")}>לאשר</button>
                        <button className="btn" disabled={busy === t.id} onClick={() => decide(t, "changes")}>לבקש שינוי</button>
                        <button className="btn ghost" disabled={busy === t.id} onClick={() => decide(t, "rejected")}>לדחות</button>
                      </div>
                    </div>
                  )}
                  {(t.status === "approved" || t.status === "changes" || t.status === "rejected") && (
                    <button className="ag-more" disabled={busy === t.id} onClick={() => decide(t, "pending")}>לבטל את ההחלטה</button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
      <p className="small" style={{ marginTop: 40 }}>{ALL.length} סוכנים · הסוכנים עובדים כל בוקר ומעדכנים כאן.</p>
    </div>
  );
}
