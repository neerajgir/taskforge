import Link from "next/link"

import { AuthCard } from "@/components/auth/auth-card"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"
import { Button } from "@/components/ui/button"

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string; error?: string }>
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { token, error } = await searchParams

  if (!token || error) {
    return (
      <AuthCard
        title="This link doesn't work anymore"
        description="Reset links work once and expire after an hour."
      >
        <Button asChild className="h-11 rounded-lg text-sm">
          <Link href="/forgot-password">Send a new link</Link>
        </Button>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Choose a new password"
      description="You'll use it the next time you log in."
    >
      <ResetPasswordForm token={token} />
    </AuthCard>
  )
}