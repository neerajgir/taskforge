'use server';
import { auth } from "@/lib/auth";
import { signUpSchema, loginSchema } from "@/lib/validations/auth";
import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { email, z } from "zod";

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