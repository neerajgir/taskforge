"use client"

import Link from "next/link"
import { useActionState } from "react"

import {
  sendPasswordResetEmail,
  type ForgotPasswordState,
} from "@/app/(auth)/actions"
import { AuthField } from "@/components/auth/auth-field"
import { Button } from "@/components/ui/button"

const initialState: ForgotPasswordState = {}

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(
    sendPasswordResetEmail,
    initialState
  )

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <AuthField
        id="email"
        name="email"
        type="email"
        label="Work email"
        placeholder="you@company.com"
        autoComplete="email"
        defaultValue={state.email}
        errors={state.errors?.email}
      />
      {state.message && (
        <p role="alert" className="text-[13px] text-destructive-text">
          {state.message}
        </p>
      )}
      {state.sentTo && (
        <p role="status" className="text-[13px] text-success-text">
          If {state.sentTo} has an account, a reset link is on its way.
        </p>
      )}
      <Button
        type="submit"
        disabled={pending}
        className="h-11 rounded-lg px-4.5 text-sm hover:bg-primary-hover"
      >
        {pending ? "Sending link…" : "Send reset link"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-primary">
          Log in
        </Link>
      </p>
    </form>
  )
}