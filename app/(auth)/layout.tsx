// app/(auth)/layout.tsx
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session"; // 
import { Brand } from "@/components/brand";

export const instant = false;

async function AuthGuard({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (session) {
    redirect("/");
  }

  return <>{children}</>;
}

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-svh flex-col bg-subtle bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[18px_18px]">
      <header className="flex items-center px-6 py-4">
        <Brand />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 pt-4 pb-12">
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <AuthGuard>{children}</AuthGuard>
    </Suspense>
      </main>
    </div>
  )
}
