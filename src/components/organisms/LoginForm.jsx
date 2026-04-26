import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { loginUser } from "../../store/authSlice";
import { useTranslation } from "../../translations";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";

const LoginForm = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { users } = useSelector((state) => state.auth);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const nameLabel = language === "bn" ? "আপনার নাম" : "Your Name";
  const emailLabel = language === "bn" ? "ইমেইল ঠিকানা" : "Email Address";
  const nameErr = language === "bn" ? "নাম দিন" : "Enter your name";
  const emailErr = language === "bn" ? "ইমেইল দিন" : "Enter email";
  const emailInvalid = language === "bn" ? "সঠিক ইমেইল দিন" : "Enter valid email";
  const loginFail = language === "bn" ? "নাম বা ইমেইল সঠিক নয়। প্রথমে রেজিস্ট্রেশন করুন।" : "Name or email is incorrect. Please register first.";
  const loadingText = language === "bn" ? "লগিন হচ্ছে..." : "Logging in...";

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = nameErr;
    if (!form.email.trim()) e.email = emailErr;
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = emailInvalid;
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setLoginError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ve = validate();
    if (Object.keys(ve).length > 0) { setErrors(ve); return; }
    setLoading(true);
    setTimeout(() => {
      const user = users.find(u => u.email === form.email.trim() && u.name === form.name.trim());
      if (user) { dispatch(loginUser(form)); router.push("/exams"); }
      else setLoginError(loginFail);
      setLoading(false);
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <FormField id="name" name="name" label={nameLabel} placeholder={language === "bn" ? "যেমন: রাহেলা বেগম" : "e.g. John Doe"}
        value={form.name} onChange={handleChange} error={errors.name} required />
      <FormField id="email" name="email" label={emailLabel} type="email"
        placeholder="example@email.com" value={form.email} onChange={handleChange}
        error={errors.email} required />
      {loginError && (
        <div style={{ padding: "10px 14px", borderRadius: "10px", background: "#FEE2E2", color: "#EF4444", fontSize: "13px" }}>
          {loginError}
        </div>
      )}
      <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
        {loading ? loadingText : `${tr.login_btn} →`}
      </Button>
    </form>
  );
};
export default LoginForm;
