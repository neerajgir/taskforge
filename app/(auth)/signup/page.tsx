import { AuthCard } from "@/components/auth/auth-card";
import { SignUpForm } from "@/components/auth/sign-up-form";

export default function SignUpPage (){
    return (
        <AuthCard title="Create your account" description="Free for up to 3 seats. No card required.">
            <SignUpForm/>
        </AuthCard>
    )
}