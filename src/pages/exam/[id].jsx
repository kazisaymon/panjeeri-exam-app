import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { submitExamResult } from "../../store/examSlice";
import { useTranslation } from "../../translations";
import MainTemplate from "../../components/templates/MainTemplate";
import QuestionCard from "../../components/organisms/QuestionCard";
import Button from "../../components/atoms/Button";

export default function ExamPage() {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const { isAuthenticated, currentUser } = useSelector((s) => s.auth);
  const { exams } = useSelector((s) => s.exam);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);
  const exam = exams.find((e) => e.id === Number(id));

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => { if (!isAuthenticated) router.replace("/login"); }, [isAuthenticated]);
  useEffect(() => { if (exam) setTimeLeft(exam.duration * 60); }, [exam]);

  const handleSubmit = useCallback(() => {
    if (submitted) return;
    setSubmitted(true);
    const score = exam.questions.reduce((acc, q, i) => answers[i] === q.correct ? acc + 1 : acc, 0);
    const percentage = Math.round((score / exam.questions.length) * 100);
    const resultId = Date.now();
    dispatch(submitExamResult({
      id: resultId, examId: exam.id, userId: currentUser.id,
      score, total: exam.questions.length, percentage,
      answers, timestamp: new Date().toISOString(),
    }));
    router.push(`/result/${resultId}?examId=${exam.id}`);
  }, [submitted, exam, answers, currentUser, dispatch, router]);

  useEffect(() => {
    if (timeLeft === null || submitted) return;
    if (timeLeft <= 0) { handleSubmit(); return; }
    const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, submitted, handleSubmit]);

  if (!isAuthenticated || !exam) return null;

  const minutes = Math.floor((timeLeft || 0) / 60);
  const seconds = (timeLeft || 0) % 60;
  const isLow = timeLeft < 60;
  const question = exam.questions[currentQ];
  const isLast = currentQ === exam.questions.length - 1;
  const allAnswered = Object.keys(answers).length === exam.questions.length;
  const unansweredCount = exam.questions.length - Object.keys(answers).length;

  const showAnswerLabel = language === "bn" ? "উত্তর দেখুন" : "Show Answer";
  const answeredLabel = language === "bn"
    ? `${Object.keys(answers).length}/${exam.questions.length} উত্তর দেওয়া হয়েছে`
    : `${Object.keys(answers).length}/${exam.questions.length} answered`;

  return (
    <MainTemplate>
      <style>{`@keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }`}</style>

      {/* Submit Confirm Modal */}
      {showConfirm && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
        }}>
          <div style={{
            background: "var(--card-bg)", borderRadius: "20px", padding: "32px",
            maxWidth: "360px", width: "90%", textAlign: "center",
            border: "1px solid var(--border)",
          }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>📝</div>
            <h3 style={{ fontSize: "18px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "8px" }}>
              {tr.submit_confirm}
            </h3>
            {unansweredCount > 0 && (
              <p style={{ fontSize: "13px", color: "var(--danger)", marginBottom: "20px" }}>
                {unansweredCount} {tr.unanswered}
              </p>
            )}
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button onClick={() => setShowConfirm(false)} style={{
                flex: 1, padding: "11px", borderRadius: "10px",
                border: "1px solid var(--border)", background: "var(--bg)",
                color: "var(--text-secondary)", fontFamily: "inherit", fontSize: "14px",
                fontWeight: "600", cursor: "pointer",
              }}>{tr.cancel}</button>
              <button onClick={() => { setShowConfirm(false); handleSubmit(); }} style={{
                flex: 1, padding: "11px", borderRadius: "10px",
                border: "none", background: "linear-gradient(135deg, var(--purple-main), var(--purple))",
                color: "#fff", fontFamily: "inherit", fontSize: "14px",
                fontWeight: "600", cursor: "pointer",
              }}>{tr.yes_submit}</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
        <div>
          <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px" }}>
            <span style={{ cursor: "pointer", color: "var(--purple-main)" }} onClick={() => router.push("/exams")}>{tr.nav_exams}</span>
            {" › "}{language === "en" ? exam.titleEn : exam.title}
          </div>
          <h1 style={{ fontSize: "20px", fontWeight: "800", color: "var(--text-primary)" }}>
            {language === "en" ? exam.titleEn : exam.title}
          </h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{answeredLabel}</p>
        </div>
        {/* Timer */}
        <div style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "10px 16px", borderRadius: "12px",
          background: isLow ? "#FEE2E2" : "var(--purple-soft)",
          border: `1.5px solid ${isLow ? "#FCA5A5" : "var(--purple-mid)"}`,
          color: isLow ? "#EF4444" : "var(--purple-main)",
          fontWeight: "700", fontSize: "16px", fontFamily: "monospace",
        }}>
          ⏱ {String(minutes).padStart(2,"0")}:{String(seconds).padStart(2,"0")}
        </div>
      </div>

      {/* Q nav dots */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
        {exam.questions.map((_, i) => (
          <button key={i}
            onClick={() => { setCurrentQ(i); setShowResult(false); }}
            style={{
              width: "34px", height: "34px", borderRadius: "8px",
              fontSize: "12px", fontWeight: "700", fontFamily: "inherit",
              cursor: "pointer", border: "none",
              background: i === currentQ ? "var(--purple-main)" : answers[i] !== undefined ? "#D1FAE5" : "var(--bg)",
              color: i === currentQ ? "#fff" : answers[i] !== undefined ? "#059669" : "var(--text-muted)",
              outline: i === currentQ ? "2px solid var(--purple-mid)" : "none",
              outlineOffset: "2px",
              transition: "all 0.15s",
            }}
          >{i + 1}</button>
        ))}
      </div>

      {/* Card */}
      <QuestionCard
        key={currentQ}
        question={question}
        questionNumber={currentQ + 1}
        totalQuestions={exam.questions.length}
        selectedAnswer={answers[currentQ]}
        showResult={showResult}
        onSelectAnswer={(idx) => {
          if (answers[currentQ] !== undefined) return;
          setAnswers(prev => ({ ...prev, [currentQ]: idx }));
        }}
      />

      {/* Actions */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", gap: "12px" }}>
        <Button variant="ghost" size="md"
          onClick={() => { setCurrentQ(p => Math.max(0, p - 1)); setShowResult(false); }}
          disabled={currentQ === 0}>
          ← {tr.prev}
        </Button>

        <div style={{ display: "flex", gap: "10px" }}>
          {answers[currentQ] !== undefined && !showResult && (
            <Button variant="secondary" size="md" onClick={() => setShowResult(true)}>
              {showAnswerLabel}
            </Button>
          )}
          {!isLast ? (
            <Button variant="primary" size="md"
              onClick={() => { setShowResult(false); setCurrentQ(p => p + 1); }}>
              {tr.next} →
            </Button>
          ) : (
            <Button variant={allAnswered ? "success" : "primary"} size="md"
              onClick={() => setShowConfirm(true)}>
              {allAnswered ? `✓ ${tr.submit}` : tr.submit}
            </Button>
          )}
        </div>
      </div>
    </MainTemplate>
  );
}
