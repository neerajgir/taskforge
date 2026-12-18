'use client';

import { logIn, type LogInState } from "@/app/(auth)/actions"
import Link from "next/link";
import { useActionState } from "react";
import { AuthField } from "./auth-field";
import { Button } from "../ui/button";

const initialState: LogInState = {};

export function LogInForm(){
    const [state, formAction, pending] = useActionState(logIn, initialState);

    return (
        <form action={formAction} className="flex flex-col gap-4">
            <AuthField id="email" name="email" type="email" label="Work Email" placeholder="you@company.com" autoComplete="email" defaultValue={state.email} errors={state.errors?.email}/>
            <AuthField id="password" name="password" type="password" label="Password" placeholder="••••••••" autoComplete="current-password" errors={state.errors?.password}/>
            {state.message && (
                <p role="alert" className="text-[13px] text-destructive-text ">
                    {state.message}
                </p>
            )}
        <Button type="submit" disabled={pending} className="h-11 rounded-lg px-4.5 text-sm hover:bg-primary-hover">
            {pending ? 'Logging in...' : "Log In"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
            No account? {' '}
            <Link href='/signup' className="font-medium text-primary ">Create One</Link>
        </p>
        </form>
    )
}