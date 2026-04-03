import { signInWithGithub } from "@/src/app/actions/auth";
import { Button } from "@/src/components/ui/button";
import { Github } from "lucide-react";

export default async function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 space-y-6 border border-slate-200 dark:border-slate-800">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Admin Portal
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Sign in with GitHub to manage your portfolio
            </p>
          </div>

          <form action={signInWithGithub}>
            <Button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 h-11 text-base font-medium flex items-center justify-center gap-2"
            >
              <Github className="w-5 h-5" />
              Sign in with GitHub
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400 text-center">
              Only authorized administrators can access this portal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
