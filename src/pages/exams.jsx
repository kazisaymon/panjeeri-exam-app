import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import MainTemplate from "../components/templates/MainTemplate";
import ExamCard from "../components/organisms/ExamCard";
import { useTranslation } from "../translations";

export default function ExamsPage() {
  const router = useRouter();
  const { isAuthenticated, currentUser } = useSelector((s) => s.auth);
  const { exams, results } = useSelector((s) => s.exam);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  useEffect(() => {
    if (!isAuthenticated) router.replace("/login");
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const myResults = results.filter(r => r.userId === currentUser?.id);
  const bestScore = myResults.length > 0
    ? Math.max(...myResults.map(r => r.percentage)) + "%"
    : "—";

  return (
    <MainTemplate>
      {/* Header */}
      <div style={{ marginBottom: "28px" }} className="animate-fade-up s1">
        <h1 style={{ fontSize: "26px", fontWeight: "800", color: "var(--text-primary)", marginBottom: "6px" }}>
          {tr.exams_title}
        </h1>
        <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
          {tr.exams_subtitle}{" "}
          <span style={{ color: "var(--purple-main)", fontWeight: "600" }}>{currentUser?.name}</span>
        </p>
      </div>

      {/* Stats */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "28px",
      }} className="animate-fade-up s2">
        {[
          { label: tr.total_exams, value: exams.length, icon: "📚", color: "var(--purple-main)", bg: "var(--purple-soft)" },
          { label: tr.given_exams, value: myResults.length, icon: "✅", color: "#059669", bg: "#D1FAE5" },
          { label: tr.best_score, value: bestScore, icon: "🏆", color: "#D97706", bg: "#FEF3C7" },
        ].map((s) => (
          <div key={s.label} style={{
            background: "var(--card-bg)", border: "1px solid var(--border)",
            borderRadius: "14px", padding: "16px", textAlign: "center",
            transition: "background 0.3s",
          }}>
            <div style={{
              width: "40px", height: "40px", borderRadius: "10px",
              background: s.bg, fontSize: "18px",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 8px",
            }}>{s.icon}</div>
            <div style={{ fontSize: "22px", fontWeight: "800", color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Section label */}
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-secondary)" }}>{tr.all_subjects}</h2>
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "16px",
      }}>
        {exams.map((exam, i) => {
          const examResults = results.filter(r => r.examId === exam.id && r.userId === currentUser?.id);
          return (
            <div key={exam.id} className={`animate-fade-up s${Math.min(i + 3, 8)}`}>
              <ExamCard exam={exam} resultCount={examResults.length} />
            </div>
          );
        })}
      </div>
    </MainTemplate>
  );
}
