// ATOM: ErrorMessage
const ErrorMessage = ({ message, className = "" }) => {
  if (!message) return null;
  return (
    <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "5px", display: "flex", alignItems: "center", gap: "4px" }} className={className}>
      ⚠ {message}
    </p>
  );
};
export default ErrorMessage;
