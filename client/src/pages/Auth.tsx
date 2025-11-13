import AuthForm from "@/components/AuthForm";
import { useLocation } from "wouter";

export default function Auth() {
  const [, setLocation] = useLocation();

  const handleAuth = (type: "login" | "register", data: { username: string; password: string }) => {
    console.log(`${type}:`, data);
    setLocation("/dashboard");
  };

  return <AuthForm onSubmit={handleAuth} />;
}
