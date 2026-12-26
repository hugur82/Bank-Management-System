
import type { FormEvent } from "react";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {
  const { login, isAuthenticated, isLoading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const demoEmail = "johndoe@supabank.demo";
  const demoPassword = "42a06eb968ee";

  const copyToClipboard = async (value: string) => {
    await navigator.clipboard.writeText(value);
  };

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </main>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email, password);

      const from = (location.state as { from?: string } | null)?.from || "/";

      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8 dark:bg-gray-950">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg dark:bg-gray-900">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            SupaBank
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Sign in to your employee account
          </p>
        </div>

        {/* Educational project notice */}
        <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-950/40">
          <h2 className="mb-2 text-sm font-semibold text-blue-900 dark:text-blue-200">
            Educational Demo Project
          </h2>

          <p className="mb-4 text-xs leading-relaxed text-blue-800 dark:text-blue-300">
            SupaBank is a personal educational project developed to showcase
            full-stack development skills. It is not a real banking service. All
            accounts and transactions are fictional.
          </p>

          <div className="border-t border-blue-200 pt-3 dark:border-blue-900/50">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-900 dark:text-blue-200">
              Demo credentials
            </p>

            <div className="space-y-2 text-xs text-blue-900 dark:text-blue-200">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="block text-blue-700 dark:text-blue-400">
                    Email
                  </span>
                  <span className="break-all font-medium">{demoEmail}</span>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(demoEmail)}
                  className="shrink-0 rounded-md border border-blue-200 px-2 py-1 hover:bg-blue-100 dark:border-blue-800 dark:hover:bg-blue-900"
                  aria-label="Copy demo email"
                >
                  Copy
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="block text-blue-700 dark:text-blue-400">
                    Password
                  </span>
                  <span className="font-medium">{demoPassword}</span>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(demoPassword)}
                  className="shrink-0 rounded-md border border-blue-200 px-2 py-1 hover:bg-blue-100 dark:border-blue-800 dark:hover:bg-blue-900"
                  aria-label="Copy demo password"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>

          {/* Demo credentials reset notice */}
          <div className="mt-4 border-t border-blue-200 pt-3 dark:border-blue-900/50">
            <p className="text-xs leading-relaxed text-blue-800 dark:text-blue-300">
              <span className="font-semibold">Demo Account Notice:</span>{" "}
              These credentials are automatically reset several times
              throughout the day to ensure continuous availability and maintain
              a consistent demonstration environment. If you experience login
              issues, please use the credentials displayed above.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-100 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;
