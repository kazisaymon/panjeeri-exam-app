const optionLetters = ["ক", "খ", "গ", "ঘ"];
const optionLettersEn = ["A", "B", "C", "D"];

const QuestionOption = ({ index, text, isSelected, isCorrect, isWrong, showResult, onClick, disabled = false }) => {
  let bg = "var(--bg)", border = "var(--border)", color = "var(--text-secondary)", letterBg = "var(--border)", letterColor = "var(--text-muted)";

  if (isSelected && !showResult) {
    bg = "var(--purple-soft)"; border = "var(--purple-main)"; color = "var(--purple-main)"; letterBg = "var(--purple-main)"; letterColor = "#fff";
  }
  if (showResult) {
    if (isCorrect) { bg = "#D1FAE5"; border = "#10B981"; color = "#065F46"; letterBg = "#10B981"; letterColor = "#fff"; }
    else if (isWrong) { bg = "#FEE2E2"; border = "#EF4444"; color = "#991B1B"; letterBg = "#EF4444"; letterColor = "#fff"; }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || showResult}
      style={{
        width: "100%", display: "flex", alignItems: "center", gap: "12px",
        padding: "12px 16px", borderRadius: "12px",
        border: `1.5px solid ${border}`, background: bg,
        cursor: disabled || showResult ? "not-allowed" : "pointer",
        fontFamily: "inherit", textAlign: "left", transition: "all 0.15s",
      }}
      onMouseEnter={e => {
        if (!disabled && !showResult && !isSelected)
          e.currentTarget.style.borderColor = "var(--purple-mid)";
      }}
      onMouseLeave={e => {
        if (!disabled && !showResult && !isSelected)
          e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      <span style={{
        flexShrink: 0, width: "32px", height: "32px", borderRadius: "8px",
        background: letterBg, color: letterColor,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "13px", fontWeight: "700",
      }}>{optionLetters[index]}</span>
      <span style={{ fontSize: "14px", color, flex: 1 }}>{text}</span>
      {showResult && isCorrect && <span style={{ color: "#10B981", fontSize: "16px" }}>✓</span>}
      {showResult && isWrong && <span style={{ color: "#EF4444", fontSize: "16px" }}>✗</span>}
    </button>
  );
};
export default QuestionOption;
