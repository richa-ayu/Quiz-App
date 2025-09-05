import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "./QuestionCard.js";
import QuestionCard from "./QuestionCard.jsx";
import ProgressBar from "./ProgressBar.jsx";

const PER_QUESTION_SECONDS = 30;

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]); // user's selections (can be null)
  const [timeLeft, setTimeLeft] = useState(PER_QUESTION_SECONDS);

  const navigate = useNavigate();
  const total = questions.length;

  // countdown for each question
  useEffect(() => {
    setTimeLeft(PER_QUESTION_SECONDS);
  }, [current]);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      commitAndAdvance(selected); // will be null if nothing selected
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const commitAndAdvance = (answer) => {
    const correct = questions[current].answer;
    const isCorrect = answer === correct;
    const nextScore = score + (isCorrect ? 1 : 0);
    const nextAnswers = [...answers, answer];

    if (current + 1 < total) {
      setScore(nextScore);
      setAnswers(nextAnswers);
      setCurrent((c) => c + 1);
      setSelected(null);
      setTimeLeft(PER_QUESTION_SECONDS);
    } else {
      // finished – go to results with all data
      navigate("/results", {
        replace: true,
        state: {
          score: nextScore,
          total,
          questions,
          userAnswers: nextAnswers,
        },
      });
    }
  };

  const handleNext = () => {
    if (selected === null) return;
    commitAndAdvance(selected);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Quiz App</h1>
        <div className="timer" aria-live="polite">
          ⏱ {timeLeft}s
        </div>
      </header>

      <ProgressBar current={current} total={total} />

      <QuestionCard
        question={questions[current].question}
        options={questions[current].options}
        selected={selected}
        onSelect={setSelected}
      />

      <div className="actions">
        <button
          className="btn"
          disabled={selected === null}
          onClick={handleNext}
        >
          {current === total - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
