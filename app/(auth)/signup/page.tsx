import { AuthCard } from "@/components/auth/auth-card";
import { GitHubButton } from "@/components/auth/github-button";
import { OrDivider } from "@/components/auth/or-divider";
import { SignUpForm } from "@/components/auth/sign-up-form";


export default function SignUpPage (){
    return (
        <AuthCard title="Create your account" description="Free for up to 3 seats. No card required.">
            <GitHubButton label="Sign up with Github"/>
            <OrDivider/>
            <SignUpForm/>
        </AuthCard>
    )
}