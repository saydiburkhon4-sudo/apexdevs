import { LoginForm } from "./LoginForm";

export const metadata = { title: "Sign in · apexdevs admin" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const { callbackUrl, error } = await searchParams;
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <div className="text-2xl font-bold tracking-tight text-white">
            apex<span style={{ color: "#01fefa" }}>devs</span>
            <span style={{ color: "#01fefa" }}>.</span>
          </div>
          <p className="mt-2 text-sm text-zinc-500">Admin sign in</p>
        </div>
        <LoginForm callbackUrl={callbackUrl ?? "/admin"} initialError={error ?? null} />
      </div>
    </div>
  );
}
