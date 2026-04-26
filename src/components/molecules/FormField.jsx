import Label from "../atoms/Label";
import Input from "../atoms/Input";
import ErrorMessage from "../atoms/ErrorMessage";

const FormField = ({ id, name, label, type = "text", value, placeholder, onChange, onBlur, error, required = false, disabled = false, className = "" }) => {
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>{label}</Label>
      <Input id={id} name={name} type={type} value={value} placeholder={placeholder}
        onChange={onChange} onBlur={onBlur} hasError={!!error} disabled={disabled} />
      <ErrorMessage message={error} />
    </div>
  );
};
export default FormField;
