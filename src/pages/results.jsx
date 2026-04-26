import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import MainTemplate from "../components/templates/MainTemplate";
import { useTranslation } from "../translations";

export default function ResultsPage() {
  const router = useRouter();
  const { isAuthenticated, currentUser } = useSelector((s) => s.auth);
  const { results, exams } = useSelector((s) => s.exam);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  useEffect(() => { if (!isAuthenticated) router.replace("/login"); }, [isAuthenticated]);
  if (!isAuthenticated) return null;

  const myResults = results
    .filter(r => r.userId === currentUser?.id)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return (
    <MainTemplate>
      <div style={{ maxWidth: "680px" }}>
        <div style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: "800", color: "var(--text-primary)", marginBottom: "4px" }}>📊 {tr.results_title}</h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{tr.results_subtitle}</p>
        </div>

        {myResults.length === 0 ? (
          <div style={{ background: "var(--card-bg)", borderRadius: "16px", padding: "48px 24px", textAlign: "center", border: "1px solid var(--border)" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>📝</div>
            <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>{tr.no_results}</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {myResults.map((r) => {
              const exam = exams.find(e => e.id === r.examId);
              if (!exam) return null;
              const color = r.percentage >= 70 ? "#059669" : r.percentage >= 50 ? "#D97706" : "#EF4444";
              const bg = r.percentage >= 70 ? "#D1FAE5" : r.percentage >= 50 ? "#FEF3C7" : "#FEE2E2";
              const date = new Date(r.timestamp).toLocaleDateString(language === "bn" ? "bn-BD" : "en-US");
              const examTitle = language === "en" ? exam.titleEn : exam.title;
              return (
                <div key={r.id} style={{
                  background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: "14px", padding: "16px 20px",
                  display: "flex", alignItems: "center", gap: "14px", cursor: "pointer",
                  transition: "all 0.15s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--purple-mid)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
                  onClick={() => router.push(`/result/${r.id}?examId=${r.examId}`)}
                >
                  <div style={{
                    width: "48px", height: "48px", borderRadius: "12px",
                    background: bg, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "18px", fontWeight: "800", color, flexShrink: 0,
                  }}>{r.percentage}%</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)" }}>{examTitle}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{r.score}/{r.total} {tr.correct} • {date}</div>
                  </div>
                  <span style={{ color: "var(--purple-mid)", fontSize: "18px" }}>›</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MainTemplate>
  );
}
