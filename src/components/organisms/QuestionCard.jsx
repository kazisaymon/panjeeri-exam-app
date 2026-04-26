import { useSelector } from "react-redux";
import { useTranslation } from "../../translations";
import QuestionOption from "../molecules/QuestionOption";

const QuestionCard = ({ question, questionNumber, totalQuestions, selectedAnswer, showResult, onSelectAnswer }) => {
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  return (
    <div style={{
      background: "var(--card-bg)", borderRadius: "16px", padding: "24px",
      border: "1px solid var(--border)", boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      animation: "fadeUp 0.3s ease forwards",
      transition: "background 0.3s",
    }}>
      {/* Progress bar */}
      <div style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600" }}>
            {tr.question} {questionNumber} / {totalQuestions}
          </span>
          <span style={{ fontSize: "12px", color: "var(--purple-main)", fontWeight: "600" }}>
            {Math.round((questionNumber / totalQuestions) * 100)}%
          </span>
        </div>
        <div style={{ height: "4px", background: "var(--border)", borderRadius: "999px", overflow: "hidden" }}>
          <div style={{
            height: "100%", borderRadius: "999px",
            background: "linear-gradient(90deg, var(--purple-main), var(--purple-mid))",
            width: `${(questionNumber / totalQuestions) * 100}%`,
            transition: "width 0.4s ease",
          }} />
        </div>
      </div>

      {/* Question */}
      <h2 style={{
        fontSize: "17px", fontWeight: "700", color: "var(--text-primary)",
        lineHeight: "1.6", marginBottom: "20px",
      }}>
        {questionNumber}. {question.question}
      </h2>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {question.options.map((option, i) => (
          <QuestionOption
            key={i} index={i} text={option}
            isSelected={selectedAnswer === i}
            isCorrect={showResult && i === question.correct}
            isWrong={showResult && selectedAnswer === i && i !== question.correct}
            showResult={showResult}
            onClick={() => onSelectAnswer(i)}
            disabled={selectedAnswer !== null && selectedAnswer !== undefined}
          />
        ))}
      </div>
    </div>
  );
};
export default QuestionCard;
