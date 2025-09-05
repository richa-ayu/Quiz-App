import { Routes, Route, Navigate } from "react-router-dom";
import Quiz from "./Quiz.jsx";
import Result from "./Result.jsx";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/quiz" replace />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/results" element={<Result />} />
      <Route path="*" element={<Navigate to="/quiz" replace />} />
    </Routes>
  );
}
