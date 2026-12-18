import { requireSession } from "@/lib/session";

export const instant = false;

export default async function Home() {
  const session = await requireSession();
  return (
    <main className="flex flex-col min-h-svh items-center justify-center gap-2 p-6">
      <span className="rounded-sm bg-primary-soft px-2 py-0.5 text-sm font-medium text-primary-text">Coming Soon</span>
      <h1 className="text-2xl font-semibold">TaskForge</h1>
      <p className="text-muted-foreground ">Sign in as {session.user.name}({session.user.email})</p>
    </main>
  );
}
