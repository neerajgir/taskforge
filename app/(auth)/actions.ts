'use server';
import { auth } from "@/lib/auth";
import { signUpSchema, loginSchema, magicLinkSchema, resetPasswordSchema, forgotPasswordSchema } from "@/lib/validations/auth";
import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

export type SignUpState = {
    values?: {name: string; email: string}
    errors?: {name?: string[], email?: string[], password?: string[]}
    message?: string
}

export async function signUp(__previousState: SignUpState, formData: FormData): Promise<SignUpState> {
    const values = {
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        password: String(formData.get('password') ?? ''),
    }

    const shownValues = {name: values.name, email: values.email, password: values.password}
    const result = signUpSchema.safeParse(values);
    if(!result.success){
        return {
            values: shownValues,
            errors: z.flattenError(result.error).fieldErrors
        }
    }

    try {
        await auth.api.signUpEmail({
            body: result.data,
            headers: await headers(),
        })
    } catch (error) {
        if(error instanceof APIError){
            return {values: shownValues, message: error.message}
        }
        throw error;
    }
    redirect("/")
}

export type LogInState = {
  email?: string;
  errors?: Partial<Record<keyof z.infer<typeof loginSchema>, string[]>>;
  message?: string;
};

export async function logIn(_previousState: LogInState,
    formData: FormData): Promise<LogInState> {
    const values = {
        email: String(formData.get('email') ?? ''),
        password: String(formData.get('password') ?? '')
    }
    const result = loginSchema.safeParse(values);
    if(!result.success){
        return {
            email: values.email,
            errors: z.flattenError(result.error).fieldErrors
        }
    }

    try {
        await auth.api.signInEmail({
            body: result.data,
            headers: await headers()
        })
    } catch (error) {
        if(error instanceof APIError){
            return {email: values.email, message: error.message}
        }
        throw error;
    }
    redirect("/")
}

export type MagicLinkState = {
  email?: string
  errors?: { email?: string[] }
  sentTo?: string
  message?: string
}

export async function sendMagicLink(
  _previousState: MagicLinkState,
  formData: FormData
): Promise<MagicLinkState> {
  const email = String(formData.get("email") ?? "")

  const result = magicLinkSchema.safeParse({ email })
  if (!result.success) {
    return { email, errors: z.flattenError(result.error).fieldErrors }
  }

  try {
    await auth.api.signInMagicLink({
      body: { email: result.data.email, callbackURL: "/" },
      headers: await headers(),
    })
  } catch (error) {
    if (error instanceof APIError) {
      return { email, message: error.message }
    }
    throw error
  }

  return { email, sentTo: result.data.email }
}

export type ForgotPasswordState = {
  email?: string
  errors?: { email?: string[] }
  sentTo?: string
  message?: string
}

export async function sendPasswordResetEmail(
  _previousState: ForgotPasswordState,
  formData: FormData
): Promise<ForgotPasswordState> {
  const email = String(formData.get("email") ?? "")

  const result = forgotPasswordSchema.safeParse({ email })
  if (!result.success) {
    return { email, errors: z.flattenError(result.error).fieldErrors }
  }

  try {
    await auth.api.requestPasswordReset({
      body: { email: result.data.email, redirectTo: "/reset-password" },
      headers: await headers(),
    })
  } catch (error) {
    if (error instanceof APIError) {
      return { email, message: error.message }
    }
    throw error
  }

  return { email, sentTo: result.data.email }
}

export type ResetPasswordState = {
  errors?: { token?: string[]; password?: string[] }
  message?: string
}

export async function resetPassword(
  _previousState: ResetPasswordState,
  formData: FormData
): Promise<ResetPasswordState> {
  const result = resetPasswordSchema.safeParse({
    token: String(formData.get("token") ?? ""),
    password: String(formData.get("password") ?? ""),
  })
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors }
  }

  try {
    await auth.api.resetPassword({
      body: { newPassword: result.data.password, token: result.data.token },
      headers: await headers(),
    })
  } catch (error) {
    if (error instanceof APIError) {
      return { message: error.message }
    }
    throw error
  }

  redirect("/login?reset=success")
}