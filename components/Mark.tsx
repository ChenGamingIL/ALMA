export function MarkDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <g id="m">
          <polygon points="0,57 12,57 28,1 16,1" />
          <polygon points="22,57 34,57 50,1 38,1" />
          <path transform="translate(56,7) scale(1.9)" d="M12 21s-7.5-4.6-10-9.3C0.3 8.5 2 4 6 4c2.4 0 4.2 1.4 6 3.5C13.8 5.4 15.6 4 18 4c4 0 5.7 4.5 4 7.7C19.5 16.4 12 21 12 21z" />
        </g>
      </defs>
    </svg>
  );
}
export function Mark({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 102 58" style={style} aria-hidden="true">
      <use href="#m" />
    </svg>
  );
}
