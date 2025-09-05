import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getHighScore, saveHighScore } from "./storage.js";

export default function Results() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [best, setBest] = useState(null);

  // if user refreshes or lands here directly, send them to /quiz
  if (!state) {
    navigate("/quiz", { replace: true });
    return null;
  }

  const { score, total, questions, userAnswers } = state;
  const percent = Math.round((score / total) * 100);

  useEffect(() => {
    const prev = getHighScore() ?? 0;
    const next = Math.max(prev, percent);
    if (next !== prev) saveHighScore(next);
    setBest(next);
  }, [percent]);

  const restart = () => navigate("/quiz", { replace: true });

  return (
    <div className="results">
      <h1>Quiz Finished!</h1>
      <h2>
        You scored {score} / {total} ({percent}%)
      </h2>
      {best !== null && <p>🏆 High Score: {best}%</p>}

      <ul className="summary">
        {questions.map((q, i) => {
          const your = userAnswers[i];
          const correct = q.answer;
          const ok = your === correct;
          return (
            <li key={i} className={ok ? "ok" : "bad"}>
              <strong>{q.question}</strong>
              <div>Your Answer: {your ?? "— (no answer)"}</div>
              <div>Correct Answer: {correct}</div>
            </li>
          );
        })}
      </ul>

      <button className="btn" onClick={restart}>Restart Quiz</button>
    </div>
  );
}
