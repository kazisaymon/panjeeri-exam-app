import { useSelector } from "react-redux";
import { useTranslation } from "../../translations";

const AuthTemplate = ({ title, subtitle, children, footer }) => {
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, var(--bg) 0%, var(--purple-soft) 50%, var(--purple-mid) 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      position: "relative",
      overflow: "hidden",
      transition: "background 0.3s",
    }}>
      <div style={{
        position: "absolute", top: "-80px", right: "-80px",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "rgba(124,58,237,0.08)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-60px", left: "-60px",
        width: "240px", height: "240px", borderRadius: "50%",
        background: "rgba(124,58,237,0.06)", pointerEvents: "none",
      }} />

      <div style={{ width: "100%", maxWidth: "420px", animation: "fadeUp 0.4s ease forwards" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "52px", height: "52px", borderRadius: "14px",
            background: "linear-gradient(135deg, var(--purple-main), var(--purple))",
            boxShadow: "0 8px 24px rgba(124,58,237,0.35)",
            fontSize: "22px", marginBottom: "12px",
          }}>✕</div>
          <h1 style={{ fontSize: "26px", fontWeight: "800", color: "var(--text-primary)", lineHeight: 1.1 }}>
            {tr.app_name} <span style={{ color: "var(--purple-main)" }}>{tr.app_tagline}</span>
          </h1>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--card-bg)",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 8px 32px rgba(124,58,237,0.12), 0 2px 8px rgba(0,0,0,0.04)",
          border: "1px solid var(--border)",
          transition: "background 0.3s",
        }}>
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "4px" }}>{title}</h2>
            {subtitle && <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{subtitle}</p>}
          </div>
          {children}
        </div>

        {footer && (
          <div style={{ textAlign: "center", marginTop: "16px", fontSize: "13px", color: "var(--text-muted)" }}>
            {footer}
          </div>
        )}
      </div>
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
};

export default AuthTemplate;
