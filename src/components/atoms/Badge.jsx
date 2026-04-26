const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: { background: "var(--bg)", color: "var(--text-muted)" },
    amber: { background: "#FEF3C7", color: "#D97706" },
    emerald: { background: "#D1FAE5", color: "#059669" },
    rose: { background: "#FEE2E2", color: "#EF4444" },
    blue: { background: "#DBEAFE", color: "#2563EB" },
    purple: { background: "var(--purple-soft)", color: "var(--purple-main)" },
  };
  const s = variants[variant] || variants.default;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "3px 10px", borderRadius: "999px",
      fontSize: "11px", fontWeight: "600", fontFamily: "inherit",
      ...s,
    }} className={className}>{children}</span>
  );
};
export default Badge;
