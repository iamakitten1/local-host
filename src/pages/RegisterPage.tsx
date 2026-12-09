import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import AuthLayout from "../features/auth/components/AuthLayout";
import { authApi } from "../features/auth/api/auth.api";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const inputStyle =
    "w-full rounded-2xl border border-white/60 bg-white/65 py-3.5 pl-12 pr-12 text-sm text-[#263b24] outline-none transition placeholder:text-[#817b70] focus:border-[#63836c] focus:ring-2 focus:ring-[#63836c]/20";

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Full name is required.");
      return;
    }

    if (password.length < 12) {
      setError("Password must contain at least 12 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      await authApi.signUp(name.trim(), email.trim(), password);
      setIsRegistered(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      description="Get started with LocalHost and simplify your property management."
    >
      {isRegistered ? (
        <div className="space-y-5 text-center">
          <p className="text-sm leading-6 text-[#405d24]">
            Check your email for a confirmation link. After confirming, you can
            set up your property.
          </p>

          <Link
            to="/login"
            className="font-semibold text-[#405d24] underline underline-offset-4"
          >
            Back to Sign In
          </Link>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <label htmlFor="register-name" className="sr-only">
                Full name
              </label>
              <UserRound
                size={19}
                className="absolute left-4 top-4 text-[#635f54]"
              />
              <input
                id="register-name"
                type="text"
                required
                autoComplete="name"
                placeholder="Full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="relative">
              <label htmlFor="register-email" className="sr-only">
                Email address
              </label>
              <Mail
                size={19}
                className="absolute left-4 top-4 text-[#635f54]"
              />
              <input
                id="register-email"
                type="email"
                required
                autoComplete="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="relative">
              <label htmlFor="register-password" className="sr-only">
                Password
              </label>
              <LockKeyhole
                size={19}
                className="absolute left-4 top-4 text-[#635f54]"
              />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={12}
                autoComplete="new-password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={inputStyle}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-3.5 cursor-pointer text-[#635f54]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="relative">
              <label htmlFor="register-confirm" className="sr-only">
                Confirm password
              </label>
              <LockKeyhole
                size={19}
                className="absolute left-4 top-4 text-[#635f54]"
              />
              <input
                id="register-confirm"
                type={showPassword ? "text" : "password"}
                required
                minLength={12}
                autoComplete="new-password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className={inputStyle}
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
              className="w-full cursor-pointer rounded-2xl bg-[#405d24] py-3.5 font-semibold text-white transition hover:bg-[#344c1d] disabled:opacity-50"
            >
              {isLoading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-[#655d50]">
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#918a79]/40" />
              <span className="text-sm text-[#655d50]">or</span>
              <div className="h-px flex-1 bg-[#918a79]/40" />
            </div>
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#405d24] underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
}
