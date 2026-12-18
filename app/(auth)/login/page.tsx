import { AuthCard } from "@/components/auth/auth-card";
import { LogInForm } from "@/components/auth/log-in-form";

export default function LoginPage() {
  return (
    <AuthCard
      title="Log in to TaskForge"
      description="Welcome back. Pick up where your team left off."
    >
        <LogInForm/>
    </AuthCard>
  );
}
