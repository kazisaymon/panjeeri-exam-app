import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { registerUser } from "../../store/authSlice";
import { useTranslation } from "../../translations";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";

const RegisterForm = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { users } = useSelector((state) => state.auth);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});
  const [regError, setRegError] = useState("");
  const [loading, setLoading] = useState(false);

  const nameLabel = language === "bn" ? "আপনার পূর্ণ নাম" : "Full Name";
  const emailLabel = language === "bn" ? "ইমেইল ঠিকানা" : "Email Address";
  const loadingText = language === "bn" ? "রেজিস্ট্রেশন হচ্ছে..." : "Registering...";
  const alreadyExists = language === "bn" ? "এই ইমেইল দিয়ে আগেই রেজিস্ট্রেশন হয়েছে।" : "This email is already registered.";

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = language === "bn" ? "নাম দিন" : "Enter your name";
    else if (form.name.trim().length < 2) e.name = language === "bn" ? "নাম কমপক্ষে ২ অক্ষর" : "Name must be at least 2 characters";
    if (!form.email.trim()) e.email = language === "bn" ? "ইমেইল দিন" : "Enter email";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = language === "bn" ? "সঠিক ইমেইল দিন" : "Enter valid email";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setRegError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ve = validate();
    if (Object.keys(ve).length > 0) { setErrors(ve); return; }
    setLoading(true);
    setTimeout(() => {
      const exists = users.find(u => u.email === form.email.trim());
      if (exists) { setRegError(alreadyExists); setLoading(false); return; }
      dispatch(registerUser({ name: form.name.trim(), email: form.email.trim() }));
      router.push("/login");
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <FormField id="name" name="name" label={nameLabel} placeholder={language === "bn" ? "যেমন: মোহাম্মদ রাফি" : "e.g. Mohammad Rafi"}
        value={form.name} onChange={handleChange} error={errors.name} required />
      <FormField id="email" name="email" label={emailLabel} type="email"
        placeholder="example@email.com" value={form.email} onChange={handleChange}
        error={errors.email} required />
      {regError && (
        <div style={{ padding: "10px 14px", borderRadius: "10px", background: "#FEE2E2", color: "#EF4444", fontSize: "13px" }}>
          {regError}
        </div>
      )}
      <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
        {loading ? loadingText : `${tr.register_btn} →`}
      </Button>
    </form>
  );
};
export default RegisterForm;
