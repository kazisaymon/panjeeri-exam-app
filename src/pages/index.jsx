import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((s) => s.auth);
  useEffect(() => {
    router.replace(isAuthenticated ? "/exams" : "/login");
  }, [isAuthenticated]);
  return null;
}
