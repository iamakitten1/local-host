
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

import AuthLayout from "../features/auth/components/AuthLayout";
import { authApi } from "../features/auth/api/auth.api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await authApi.requestPasswordReset(email);
      setIsSent(true);
    } catch {
      setError("Could not send the email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot password?"
      description="Enter your email address to receive a password reset link."
    >
      {isSent ? (
        <div className="space-y-5 text-center">
          <p role="status" className="text-sm leading-6 text-[#405d24]">
            If an account exists for this email,
            you will receive a password reset link.
            Check your inbox.
          </p>

          <Link
            to="/login"
            className="font-semibold text-[#405d24] underline underline-offset-4"
          >
            Back to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <label htmlFor="reset-email" className="sr-only">
              Email address
            </label>

            <Mail
              size={19}
              aria-hidden="true"
              className="absolute left-4 top-4 text-[#635f54]"
            />

            <input
              id="reset-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-2xl border border-white/60 bg-white/65 py-3.5 pl-12 pr-4 text-sm text-[#263b24] outline-none transition placeholder:text-[#817b70] focus:border-[#63836c] focus:ring-2 focus:ring-[#63836c]/20"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-2xl bg-[#405d24] py-3.5 font-semibold text-white transition hover:bg-[#344c1d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Sending..." : "Send reset link"}
          </button>

          <p className="text-center text-sm">
            <Link
              to="/login"
              className="font-semibold text-[#405d24] underline underline-offset-4"
            >
              Back to Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
