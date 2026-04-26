import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { useTranslation } from "../../translations";
import MainTemplate from "../../components/templates/MainTemplate";
import Button from "../../components/atoms/Button";
import Badge from "../../components/atoms/Badge";

export default function ResultPage() {
  const router = useRouter();
  const { id, examId } = router.query;
  const { isAuthenticated } = useSelector((s) => s.auth);
  const { results, exams } = useSelector((s) => s.exam);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  const result = results.find((r) => r.id === Number(id));
  const exam = exams.find((e) => e.id === Number(examId));

  useEffect(() => { if (!isAuthenticated) router.replace("/login"); }, [isAuthenticated]);
  if (!isAuthenticated || !result || !exam) return null;

  const getGrade = (pct) => {
    if (pct >= 90) return { label: tr.excellent, variant: "emerald", emoji: "🏆", color: "#059669" };
    if (pct >= 70) return { label: tr.good, variant: "amber", emoji: "🎉", color: "#D97706" };
    if (pct >= 50) return { label: tr.good, variant: "blue", emoji: "👍", color: "#2563EB" };
    return { label: tr.need_practice, variant: "rose", emoji: "💪", color: "#EF4444" };
  };

  const grade = getGrade(result.percentage);
  const circumference = 2 * Math.PI * 54;
  const dashOffset = circumference - (result.percentage / 100) * circumference;
  const ringColor = result.percentage >= 70 ? "#10B981" : result.percentage >= 50 ? "#F59E0B" : "#EF4444";

  const examResults = results.filter(r => r.examId === exam.id);
  const sorted = [...examResults].sort((a, b) => b.percentage - a.percentage);
  const myRank = sorted.findIndex(r => r.id === result.id) + 1;

  const examTitle = language === "en" ? exam.titleEn : exam.title;
  const yourAnswerLabel = language === "bn" ? "আপনার উত্তর:" : "Your answer:";
  const correctAnswerLabel = language === "bn" ? "✓ সঠিক উত্তর:" : "✓ Correct answer:";
  const rankLabel = language === "bn" ? "র‍্যাংক" : "Rank";
  const totalLabel = language === "bn" ? "মোট" : "Total";
  const scoreLabel = language === "bn" ? "স্কোর" : "Score";

  return (
    <MainTemplate>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "20px" }}>
          <span style={{ cursor: "pointer", color: "var(--purple-main)" }} onClick={() => router.push("/exams")}>{tr.nav_exams}</span>
          {" › "}<span style={{ cursor: "pointer", color: "var(--purple-main)" }} onClick={() => router.push(`/exam/${exam.id}`)}>{examTitle}</span>
          {" › "}{tr.results_title}
        </div>

        {/* Result card */}
        <div style={{
          background: "var(--card-bg)", borderRadius: "20px", padding: "32px",
          border: "1px solid var(--border)", textAlign: "center", marginBottom: "20px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
          animation: "fadeUp 0.4s ease forwards",
          transition: "background 0.3s",
        }}>
          <div style={{ fontSize: "48px", marginBottom: "8px" }}>{grade.emoji}</div>
          <h1 style={{ fontSize: "26px", fontWeight: "800", color: "var(--text-primary)", marginBottom: "4px" }}>{grade.label}</h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "28px" }}>{examTitle} — {tr.result_title}</p>

          {/* Circle */}
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "28px" }}>
            <svg width="140" height="140" viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="60" cy="60" r="54" fill="none" stroke="var(--border)" strokeWidth="8" />
              <circle cx="60" cy="60" r="54" fill="none" stroke={ringColor} strokeWidth="8"
                strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
            </svg>
            <div style={{ position: "absolute", textAlign: "center" }}>
              <div style={{ fontSize: "32px", fontWeight: "800", color: grade.color, lineHeight: 1 }}>{result.percentage}%</div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{scoreLabel}</div>
            </div>
          </div>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "20px" }}>
            {[
              { label: tr.correct_ans, value: result.score, color: "#059669", bg: "#D1FAE5" },
              { label: tr.wrong_ans, value: result.total - result.score, color: "#EF4444", bg: "#FEE2E2" },
              { label: totalLabel, value: result.total, color: "var(--text-secondary)", bg: "var(--bg)" },
              { label: rankLabel, value: `#${myRank}`, color: "var(--purple-main)", bg: "var(--purple-soft)" },
            ].map((s) => (
              <div key={s.label} style={{ background: s.bg, borderRadius: "12px", padding: "14px 8px" }}>
                <div style={{ fontSize: "24px", fontWeight: "800", color: s.color }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <Badge variant={grade.variant}>
            {result.score}/{result.total} {tr.correct_ans}
          </Badge>
        </div>

        {/* Answer review */}
        <div style={{
          background: "var(--card-bg)", borderRadius: "16px", padding: "24px",
          border: "1px solid var(--border)", marginBottom: "20px",
          transition: "background 0.3s",
        }}>
          <h2 style={{ fontSize: "17px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "16px" }}>
            {tr.review}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {exam.questions.map((q, i) => {
              const given = result.answers[i];
              const isCorrect = given === q.correct;
              return (
                <div key={i} style={{
                  padding: "14px 16px", borderRadius: "12px",
                  border: `1.5px solid ${isCorrect ? "#A7F3D0" : "#FCA5A5"}`,
                  background: isCorrect ? "#F0FDF4" : "#FFF5F5",
                }}>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <div style={{
                      flexShrink: 0, width: "24px", height: "24px", borderRadius: "50%",
                      background: isCorrect ? "#10B981" : "#EF4444",
                      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "12px", fontWeight: "700", marginTop: "2px",
                    }}>{isCorrect ? "✓" : "✗"}</div>
                    <div>
                      <p style={{ fontSize: "13.5px", color: "#1E1B4B", fontWeight: "500", marginBottom: "6px" }}>{q.question}</p>
                      {!isCorrect && given !== undefined && (
                        <p style={{ fontSize: "12px", color: "#EF4444", marginBottom: "3px" }}>
                          {yourAnswerLabel} {q.options[given]}
                        </p>
                      )}
                      <p style={{ fontSize: "12px", color: "#059669", fontWeight: "600" }}>
                        {correctAnswerLabel} {q.options[q.correct]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "12px" }}>
          <Button variant="primary" size="lg" fullWidth onClick={() => router.push(`/exam/${exam.id}`)}>
            {tr.retake_exam}
          </Button>
          <Button variant="ghost" size="lg" fullWidth onClick={() => router.push("/exams")}>
            {tr.back_home}
          </Button>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </MainTemplate>
  );
}
