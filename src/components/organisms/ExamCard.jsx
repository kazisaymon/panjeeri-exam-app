import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import Badge from "../atoms/Badge";
import { useTranslation } from "../../translations";

const subjectIcons = {
  "সাহিত্য": { icon: "📚", bg: "#EDE9FE", color: "#7C3AED" },
  "বিজ্ঞান": { bg: "#DBEAFE", color: "#2563EB", icon: "🔬" },
  "ইতিহাস": { bg: "#FEF3C7", color: "#D97706", icon: "🏛️" },
  "গণিত": { bg: "#D1FAE5", color: "#059669", icon: "📐" },
};

const difficultyVariant = { সহজ: "emerald", মধ্যম: "amber", কঠিন: "rose", Easy: "emerald", Medium: "amber", Hard: "rose" };

const ExamCard = ({ exam, resultCount }) => {
  const router = useRouter();
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);
  const subj = subjectIcons[exam.category] || { bg: "var(--purple-soft)", color: "var(--purple-main)", icon: "📝" };

  const difficultyMap = {
    bn: { সহজ: "সহজ", মধ্যম: "মধ্যম", কঠিন: "কঠিন" },
    en: { সহজ: "Easy", মধ্যম: "Medium", কঠিন: "Hard" },
  };
  const difficultyLabel = (difficultyMap[language] || difficultyMap.bn)[exam.difficulty] || exam.difficulty;

  return (
    <div
      style={{
        background: "var(--card-bg)",
        borderRadius: "16px",
        padding: "20px",
        border: "1px solid var(--border)",
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "var(--purple-mid)";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(124,58,237,0.12)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
      onClick={() => router.push(`/exam/${exam.id}`)}
    >
      {/* Top */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "14px" }}>
        <div style={{
          width: "44px", height: "44px", borderRadius: "12px",
          background: subj.bg, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: "20px",
        }}>{subj.icon}</div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end" }}>
          <Badge variant={difficultyVariant[difficultyLabel] || "default"}>{difficultyLabel}</Badge>
          <Badge variant="purple">{exam.category}</Badge>
        </div>
      </div>

      {/* Title */}
      <h3 style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "2px" }}>
        {language === "en" ? exam.titleEn : exam.title}
      </h3>
      <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "8px" }}>
        {language === "en" ? exam.title : exam.titleEn}
      </p>
      <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", lineHeight: "1.5", marginBottom: "14px",
        display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {exam.description}
      </p>

      {/* Stats */}
      <div style={{ display: "flex", gap: "14px", marginBottom: "14px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "4px" }}>
          ⏱ {exam.duration} {tr.minutes}
        </span>
        <span style={{ fontSize: "12px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "4px" }}>
          ❓ {exam.totalQuestions} {tr.questions}
        </span>
        {resultCount > 0 && (
          <span style={{ fontSize: "12px", color: "var(--purple-main)", display: "flex", alignItems: "center", gap: "4px", fontWeight: "600" }}>
            ✓ {resultCount} {tr.attempts}
          </span>
        )}
      </div>

      {/* Button */}
      <button style={{
        width: "100%", padding: "10px",
        background: "linear-gradient(135deg, var(--purple-main), var(--purple))",
        color: "#fff", border: "none", borderRadius: "10px",
        fontSize: "13.5px", fontWeight: "600", fontFamily: "inherit",
        cursor: "pointer", boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
        transition: "opacity 0.15s",
      }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >
        {resultCount > 0 ? tr.retake : tr.start_exam} →
      </button>
    </div>
  );
};
export default ExamCard;
