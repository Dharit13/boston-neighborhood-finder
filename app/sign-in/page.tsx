import { Suspense } from "react";
import SignInButtons from "./SignInButtons";
import UserCount from "./UserCount";
import { getTotalUserCount } from "@/lib/userCount";

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  oauth_denied: "Sign-in cancelled.",
  oauth_failed: "Couldn't complete sign-in. Please try again.",
  missing_code: "Sign-in link was invalid. Please try again.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const errorMessage = error ? ERROR_MESSAGES[error] ?? null : null;
  const count = await getTotalUserCount();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F7F5] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#E8E8E5] p-8 sm:p-10 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1B4965]">
          Greater Boston · 44 Neighborhoods
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1F21] leading-tight mt-2">
          Neighborhood Guide
        </h1>
        <p className="text-sm text-[#5C6166] mt-2 leading-relaxed">
          Sign in to explore 44 Greater Boston neighborhoods across rent, MBTA
          transfers, walk times, and block-level character.
        </p>

        {errorMessage && (
          <div className="mt-5 px-4 py-2.5 rounded-lg border border-[#B42318]/30 bg-[#FEF3F2] text-[#B42318] text-xs">
            {errorMessage}
          </div>
        )}

        <div className="mt-6">
          <Suspense
            fallback={<div className="h-12 rounded-lg bg-[#F4F4F2]" />}
          >
            <SignInButtons />
          </Suspense>
        </div>

        <UserCount count={count} />

        <p className="text-[11px] text-[#8A8F94] mt-6 leading-relaxed">
          Sign-in protects live AI and transit endpoints from automated abuse.
          No personal profile data is stored.
        </p>
      </div>
    </div>
  );
}
