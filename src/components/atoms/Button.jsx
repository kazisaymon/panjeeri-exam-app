const Button = ({
  children, type = "button", variant = "primary", size = "md",
  disabled = false, fullWidth = false, onClick, className = "",
}) => {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    fontFamily: "inherit", fontWeight: "600", cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1, border: "none", transition: "all 0.18s",
    width: fullWidth ? "100%" : "auto",
  };

  const variants = {
    primary: {
      background: "linear-gradient(135deg, var(--purple-main), var(--purple))",
      color: "#fff",
      boxShadow: "0 4px 14px rgba(124,58,237,0.35)",
    },
    secondary: {
      background: "var(--purple-soft)",
      color: "var(--purple-main)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text-secondary)",
      border: "1px solid var(--border)",
    },
    danger: {
      background: "#FEE2E2",
      color: "#EF4444",
    },
    success: {
      background: "linear-gradient(135deg, #10B981, #059669)",
      color: "#fff",
      boxShadow: "0 4px 14px rgba(16,185,129,0.3)",
    },
  };

  const sizes = {
    sm: { fontSize: "12px", padding: "7px 14px", borderRadius: "8px" },
    md: { fontSize: "13.5px", padding: "10px 20px", borderRadius: "10px" },
    lg: { fontSize: "15px", padding: "13px 24px", borderRadius: "12px" },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{ ...base, ...variants[variant], ...sizes[size] }}
      className={className}
    >
      {children}
    </button>
  );
};

export default Button;
