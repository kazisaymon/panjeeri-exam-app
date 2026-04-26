import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import MainTemplate from "../components/templates/MainTemplate";
import { useTranslation } from "../translations";

export default function RankingPage() {
  const router = useRouter();
  const { isAuthenticated, currentUser, users } = useSelector((s) => s.auth);
  const { results } = useSelector((s) => s.exam);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  useEffect(() => { if (!isAuthenticated) router.replace("/login"); }, [isAuthenticated]);
  if (!isAuthenticated) return null;

  const userScoreMap = {};
  results.forEach(r => {
    const key = r.userId;
    if (!userScoreMap[key]) userScoreMap[key] = { total: 0, count: 0, best: 0 };
    userScoreMap[key].total += r.percentage;
    userScoreMap[key].count += 1;
    if (r.percentage > userScoreMap[key].best) userScoreMap[key].best = r.percentage;
  });

  const leaderboard = users.map(u => ({
    ...u,
    avg: userScoreMap[u.id] ? Math.round(userScoreMap[u.id].total / userScoreMap[u.id].count) : 0,
    count: userScoreMap[u.id]?.count || 0,
    best: userScoreMap[u.id]?.best || 0,
  })).sort((a, b) => b.avg - a.avg || b.count - a.count);

  const medals = ["🥇", "🥈", "🥉"];
  const youLabel = language === "bn" ? "(আপনি)" : "(You)";
  const avgLabel = language === "bn" ? "গড় স্কোর" : "Avg Score";

  return (
    <MainTemplate>
      <div style={{ maxWidth: "600px" }}>
        <div style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: "800", color: "var(--text-primary)", marginBottom: "4px" }}>🏆 {tr.ranking_title}</h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{tr.ranking_subtitle}</p>
        </div>

        {leaderboard.length === 0 ? (
          <div style={{
            background: "var(--card-bg)", borderRadius: "16px", padding: "48px 24px",
            textAlign: "center", border: "1px solid var(--border)",
          }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>📊</div>
            <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>{tr.no_ranking}</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {leaderboard.map((user, i) => {
              const isMe = user.id === currentUser?.id;
              return (
                <div key={user.id} style={{
                  background: isMe ? "var(--purple-soft)" : "var(--card-bg)",
                  border: `1.5px solid ${isMe ? "var(--purple-mid)" : "var(--border)"}`,
                  borderRadius: "14px", padding: "16px 20px",
                  display: "flex", alignItems: "center", gap: "14px",
                  boxShadow: i < 3 ? "0 4px 16px rgba(124,58,237,0.08)" : "none",
                  transition: "background 0.3s",
                }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: i < 3 ? "linear-gradient(135deg, var(--purple-main), var(--purple-soft))" : "var(--bg)",
                    color: i < 3 ? "#fff" : "var(--text-muted)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: i < 3 ? "18px" : "14px", fontWeight: "700", flexShrink: 0,
                  }}>
                    {i < 3 ? medals[i] : `#${i + 1}`}
                  </div>

                  <div style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    background: isMe ? "linear-gradient(135deg, var(--purple-main), var(--purple-soft))" : "var(--border)",
                    color: isMe ? "#fff" : "var(--text-muted)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px", fontWeight: "700", flexShrink: 0,
                  }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", fontWeight: "700", color: isMe ? "var(--purple-main)" : "var(--text-primary)" }}>
                      {user.name} {isMe && <span style={{ fontSize: "11px", color: "var(--purple-main)" }}>{youLabel}</span>}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                      {user.count} {tr.exams_done} • {language === "bn" ? "সর্বোচ্চ" : "Best"}: {user.best}%
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "22px", fontWeight: "800", color: isMe ? "var(--purple-main)" : "var(--text-primary)" }}>
                      {user.avg > 0 ? user.avg + "%" : "—"}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{avgLabel}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MainTemplate>
  );
}
