"use client"

import { useActionState } from "react"

import { resetPassword, type ResetPasswordState } from "@/app/(auth)/actions"
import { AuthField } from "@/components/auth/auth-field"
import { Button } from "@/components/ui/button"

const initialState: ResetPasswordState = {}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(
    resetPassword,
    initialState
  )
  const message = state.message ?? state.errors?.token?.[0]

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="token" value={token} />
      <AuthField
        id="password"
        name="password"
        type="password"
        label="New password"
        placeholder="At least 8 characters"
        autoComplete="new-password"
        errors={state.errors?.password}
      />
      {message && (
        <p role="alert" className="text-[13px] text-destructive-text">
          {message}
        </p>
      )}
      <Button
        type="submit"
        disabled={pending}
        className="h-11 rounded-lg px-4.5 text-sm hover:bg-primary-hover"
      >
        {pending ? "Saving…" : "Save new password"}
      </Button>
    </form>
  )
}