import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import Link from "next/link";
import AuthTemplate from "../components/templates/AuthTemplate";
import LoginForm from "../components/organisms/LoginForm";
import { useTranslation } from "../translations";

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  useEffect(() => {
    if (isAuthenticated) router.replace("/exams");
  }, [isAuthenticated, router]);

  return (
    <AuthTemplate
      title={tr.login_title}
      subtitle={language === "bn" ? "আপনার অ্যাকাউন্টে লগিন করুন" : "Login to your account"}
      footer={
        <p>
          {tr.no_account}{" "}
          <Link href="/register" style={{ color: "#F59E0B", fontWeight: "600", textDecoration: "none" }}>
            {tr.register_btn}
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthTemplate>
  );
}
