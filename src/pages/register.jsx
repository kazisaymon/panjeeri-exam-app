import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import Link from "next/link";
import AuthTemplate from "../components/templates/AuthTemplate";
import RegisterForm from "../components/organisms/RegisterForm";
import { useTranslation } from "../translations";

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { language } = useSelector((s) => s.settings);
  const tr = useTranslation(language);

  useEffect(() => {
    if (isAuthenticated) router.replace("/exams");
  }, [isAuthenticated, router]);

  return (
    <AuthTemplate
      title={tr.register_title}
      subtitle={language === "bn" ? "পরীক্ষায় অংশ নিতে রেজিস্ট্রেশন করুন" : "Register to participate in exams"}
      footer={
        <p>
          {tr.have_account}{" "}
          <Link href="/login" style={{ color: "#F59E0B", fontWeight: "600", textDecoration: "none" }}>
            {tr.login_btn}
          </Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthTemplate>
  );
}
