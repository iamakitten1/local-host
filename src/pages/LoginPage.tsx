
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import AuthLayout from "../features/auth/components/AuthLayout";
import { authApi } from "../features/auth/api/auth.api";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const inputStyle =
    "w-full rounded-xl border border-white/60 bg-white/65 py-2.5 pl-10 pr-10 text-sm text-[#263b24] outline-none transition placeholder:text-[#817b70] focus:border-[#63836c] focus:ring-2 focus:ring-[#63836c]/20";

  const handleSubmit = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await authApi.signIn(email.trim(), password);
      navigate("/onboarding", { replace: true });
    } catch {
      setError("Invalid email or password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to manage your property, bookings and operations."
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <label htmlFor="login-email" className="sr-only">
            Email address
          </label>

          <Mail
            size={17}
            aria-hidden="true"
            className="absolute left-3 top-3 text-[#635f54]"
          />

          <input
            id="login-email"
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
          <label htmlFor="login-password" className="sr-only">
            Password
          </label>

          <LockKeyhole
            size={17}
            aria-hidden="true"
            className="absolute left-3 top-3 text-[#635f54]"
          />

          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputStyle}
          />

          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-2.5 cursor-pointer text-[#635f54]"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        <div className="text-right">
          <Link
            to="/forgot-password"
            className="text-xs font-medium text-[#426441] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {error && (
          <p role="alert" className="text-xs text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full cursor-pointer rounded-xl bg-[#405d24] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#344c1d] disabled:opacity-50"
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="my-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#918a79]/40" />
        <span className="text-xs text-[#655d50]">or</span>
        <div className="h-px flex-1 bg-[#918a79]/40" />
      </div>

      <p className="mt-3 text-center text-xs text-[#655d50]">
        New to LocalHost?{" "}
        <Link
          to="/register"
          className="font-semibold text-[#405d24] underline underline-offset-4"
        >
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}
