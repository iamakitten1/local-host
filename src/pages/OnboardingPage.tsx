
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, UserRound } from "lucide-react";

import AuthLayout from "../features/auth/components/AuthLayout";
import { onboardingApi } from "../features/auth/api/onboarding.api";
import { supabase } from "../lib/supabase";

export default function OnboardingPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [propertyName, setPropertyName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkAccount() {
      try {
        const { data, error: sessionError } =
          await supabase.auth.getUser();

        if (sessionError || !data.user) {
          navigate("/login", { replace: true });
          return;
        }

        const profile = await onboardingApi.getProfile();

        if (!active) return;

        if (profile) {
          navigate("/dashboard", { replace: true });
          return;
        }

        const savedName = data.user.user_metadata?.full_name;

        if (typeof savedName === "string") {
          setName(savedName);
        }
      } catch {
        if (active) {
          setError("Could not check your account. Please try again.");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void checkAccount();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!name.trim() || !propertyName.trim()) {
      setError("Please complete both fields.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      await onboardingApi.createProperty(
        name.trim(),
        propertyName.trim(),
      );

      navigate("/dashboard", { replace: true });
    } catch {
      setError("Could not create your property. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const inputStyle =
    "w-full rounded-2xl border border-white/60 bg-white/65 py-3.5 pl-12 pr-4 text-sm text-[#263b24] outline-none transition placeholder:text-[#817b70] focus:border-[#63836c] focus:ring-2 focus:ring-[#63836c]/20";

  return (
    <AuthLayout
      title="Set up your property"
      description="Tell us a little about yourself and your property."
    >
      {isLoading ? (
        <p className="text-center text-sm text-[#655d50]">
          Checking your account...
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <label htmlFor="owner-name" className="sr-only">
              Full name
            </label>
            <UserRound
              size={19}
              className="absolute left-4 top-4 text-[#635f54]"
            />
            <input
              id="owner-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="relative">
            <label htmlFor="property-name" className="sr-only">
              Property name
            </label>
            <Building2
              size={19}
              className="absolute left-4 top-4 text-[#635f54]"
            />
            <input
              id="property-name"
              type="text"
              required
              placeholder="e.g. Villino Manina"
              value={propertyName}
              onChange={(event) => setPropertyName(event.target.value)}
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
            className="w-full cursor-pointer rounded-2xl bg-[#405d24] py-3.5 font-semibold text-white transition hover:bg-[#344c1d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "Setting up..." : "Create property"}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
