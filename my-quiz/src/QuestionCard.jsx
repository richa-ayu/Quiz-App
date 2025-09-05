export default function QuestionCard({
  question,
  options,
  selected,
  onSelect,
  locked = false,
}) {
  return (
    <div style={{ maxWidth: 700, margin: "32px auto", padding: "0 16px" }}>
      <h2 style={{ fontSize: 28, marginBottom: 24 }}>{question}</h2>
      <div>
        {options.map((opt, i) => {
          const isSelected = selected === opt;
          return (
            <button
              key={i}
              onClick={() => !locked && onSelect(opt)}
              aria-pressed={isSelected}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "12px 16px",
                borderRadius: 12,
                marginBottom: 12,
                border: isSelected ? "2px solid #0ea5e9" : "1px solid #444",
                background: isSelected ? "#0ea5e9" : "#1f1f1f",
                color: isSelected ? "white" : "#eee",
                cursor: locked ? "not-allowed" : "pointer",
                outline: "none",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
