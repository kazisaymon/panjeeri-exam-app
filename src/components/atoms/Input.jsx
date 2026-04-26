const Input = ({
  type = "text", id, name, value, placeholder, onChange, onBlur,
  disabled = false, hasError = false, className = "",
}) => {
  return (
    <input
      type={type} id={id} name={name} value={value}
      placeholder={placeholder} onChange={onChange} onBlur={onBlur}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "11px 14px",
        borderRadius: "10px",
        border: hasError ? "1.5px solid #EF4444" : "1.5px solid var(--input-border)",
        background: "var(--input-bg)",
        fontFamily: "inherit",
        fontSize: "14px",
        color: "var(--input-text)",
        outline: "none",
        transition: "border-color 0.15s, box-shadow 0.15s",
        opacity: disabled ? 0.5 : 1,
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "var(--purple-main)";
        e.target.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.1)";
      }}
      onBlurCapture={(e) => {
        e.target.style.borderColor = hasError ? "#EF4444" : "var(--input-border)";
        e.target.style.boxShadow = "none";
        if (onBlur) onBlur(e);
      }}
      className={className}
    />
  );
};

export default Input;
