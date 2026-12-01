export default function Marquee({ dark }: { dark?: boolean }) {
  const item = ["TWO LINES. ONE HEART.", "//♥", "שני קווים. לב אחד.", "//♥", "100% COTTON", "//♥", "DROP 01", "//♥"];
  const row = [...item, ...item, ...item];
  return (
    <div className={`marquee${dark ? " dark" : ""}`} aria-hidden="true">
      <div className="mq">{row.map((t, i) => <span key={i}>{t}</span>)}</div>
      <div className="mq">{row.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}
