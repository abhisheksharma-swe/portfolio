import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function AuthError({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const error = searchParams.error;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 space-y-6 border border-slate-200 dark:border-slate-800">
          <div className="flex justify-center">
            <div className="p-3 rounded-full bg-red-100 dark:bg-red-900">
              <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-200" />
            </div>
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Authentication Error
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {error === "OAuthSignin"
                ? "Error occurred during sign-in. Please try again."
                : error === "OAuthCallback"
                  ? "Error occurred while processing the callback."
                  : error === "SessionCallback"
                    ? "Error occurred while processing the session."
                    : "An error occurred. Please try again."}
            </p>
          </div>

          <Link href="/auth/signin" className="block w-full">
            <Button className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 h-11 text-base font-medium">
              Try Again
            </Button>
          </Link>

          <Link href="/" className="block w-full">
            <Button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white h-11 text-base font-medium">
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
