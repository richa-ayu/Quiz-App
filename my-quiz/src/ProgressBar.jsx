export default function ProgressBar({ current, total }) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div style={{ maxWidth: 700, margin: "16px auto" }}>
      <div
        aria-label={`Progress: ${pct}%`}
        style={{
          height: 10,
          background: "#2b2b2b",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${pct}%`, height: "100%", background: "#22c55e" }} />
      </div>
      <p style={{ textAlign: "center", marginTop: 8 }}>
        Question {current + 1} of {total}
      </p>
    </div>
  );
}
