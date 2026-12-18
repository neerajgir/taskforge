// app/(auth)/login/page.tsx
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { LogInForm } from "@/components/auth/log-in-form";
import { OrDivider } from "@/components/auth/or-divider";
import { GitHubButton } from "@/components/auth/github-button";

type LoginPageProps = {
  searchParams: Promise<{ reset?: string }>;
};

async function ResetStatusMessage({
  searchParams,
}: {
  searchParams: Promise<{ reset?: string }>;
}) {
  const { reset } = await searchParams;

  if (reset !== "success") return null;

  return (
    <p role="status" className="text-[13px] text-success-text">
      Your password was changed. Log in with your new password
    </p>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <AuthCard
      title="Log in to TaskForge"
      description="Welcome back. Pick up where your team left off."
    >
      <Suspense fallback={null}>
        <ResetStatusMessage searchParams={searchParams} />
      </Suspense>
      <GitHubButton label="Continue with Github"/>
      <OrDivider/>
      <LogInForm />
    </AuthCard>
  );
}
