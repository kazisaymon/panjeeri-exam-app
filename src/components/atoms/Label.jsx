const Label = ({ htmlFor, children, required = false, className = "" }) => {
  return (
    <label htmlFor={htmlFor} style={{
      display: "block", fontSize: "13px", fontWeight: "600",
      color: "var(--text-secondary)", marginBottom: "6px", fontFamily: "inherit",
    }} className={className}>
      {children}
      {required && <span style={{ color: "var(--purple-main)", marginLeft: "3px" }}>*</span>}
    </label>
  );
};
export default Label;
