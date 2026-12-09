
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import AuthLayout from "../features/auth/components/AuthLayout";
import { supabase } from "../lib/supabase";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isChecking, setIsChecking] = useState(true);
  const [canReset, setCanReset] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;

      if (event === "PASSWORD_RECOVERY" && session) {
        setCanReset(true);
        setError("");
        setIsChecking(false);
      }
    });

    async function checkRecovery() {
      const hash = new URLSearchParams(
        window.location.hash.substring(1),
      );

      const query = new URLSearchParams(window.location.search);
      const recoveryError =
        hash.get("error_description") ??
        query.get("error_description");

      if (recoveryError) {
        if (active) {
          setError("Recovery link is invalid or expired.");
          setIsChecking(false);
        }
        return;
      }

      const isRecoveryLink =
        hash.get("type") === "recovery" ||
        query.get("type") === "recovery" ||
        query.has("code");

      if (!isRecoveryLink) {
        if (active) {
          setError("Open a valid recovery link from your email.");
          setIsChecking(false);
        }
        return;
      }

      const { data, error: sessionError } =
        await supabase.auth.getSession();

      if (!active) return;

      if (!sessionError && data.session) {
        setCanReset(true);
      } else {
        setError("Recovery link is invalid or expired.");
      }

      setIsChecking(false);
    }

    void checkRecovery();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    setError("");

    if (password.length < 12) {
      setError("Password must contain at least 12 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSaving(true);

    try {
      const { error: updateError } =
        await supabase.auth.updateUser({ password });

      if (updateError) throw updateError;

      await supabase.auth.signOut();
      setIsSuccess(true);
    } catch {
      setError("Could not update password. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const inputStyle =
    "w-full rounded-2xl border border-white/60 bg-white/65 py-3.5 pl-12 pr-12 text-sm text-[#263b24] outline-none transition placeholder:text-[#817b70] focus:border-[#63836c] focus:ring-2 focus:ring-[#63836c]/20";

  return (
    <AuthLayout
      title="Reset password"
      description="Choose a new password to secure your LocalHost account."
    >
      {isChecking ? (
        <p className="text-center text-sm text-[#655d50]">
          Checking recovery link...
        </p>
      ) : isSuccess ? (
        <div className="space-y-5 text-center">
          <p role="status" className="text-sm text-[#405d24]">
            Your password has been updated successfully.
          </p>

          <Link
            to="/login"
            className="font-semibold text-[#405d24] underline underline-offset-4"
          >
            Back to Sign In
          </Link>
        </div>
      ) : !canReset ? (
        <div className="space-y-5 text-center">
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>

          <Link
            to="/forgot-password"
            className="font-semibold text-[#405d24] underline underline-offset-4"
          >
            Request a new link
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <label htmlFor="new-password" className="sr-only">
              New password
            </label>

            <LockKeyhole
              size={19}
              aria-hidden="true"
              className="absolute left-4 top-4 text-[#635f54]"
            />

            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={12}
              autoComplete="new-password"
              placeholder="New password"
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
            <label htmlFor="confirm-new-password" className="sr-only">
              Confirm password
            </label>

            <LockKeyhole
              size={19}
              aria-hidden="true"
              className="absolute left-4 top-4 text-[#635f54]"
            />

            <input
              id="confirm-new-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={12}
              autoComplete="new-password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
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
            disabled={isSaving}
            className="w-full cursor-pointer rounded-2xl bg-[#405d24] py-3.5 font-semibold text-white transition hover:bg-[#344c1d] disabled:opacity-50"
          >
            {isSaving ? "Updating..." : "Update password"}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
