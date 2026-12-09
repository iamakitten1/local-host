
import { useState } from "react";
import { authApi } from "../api/auth.api";

type Provider = "google" | "facebook";

type SocialAuthButtonsProps = {
  onError: (message: string) => void;
};

export default function SocialAuthButtons({
  onError,
}: SocialAuthButtonsProps) {
  const [loadingProvider, setLoadingProvider] =
    useState<Provider | null>(null);

  const handleLogin = async (provider: Provider) => {
    onError("");
    setLoadingProvider(provider);

    try {
      await authApi.signInWithProvider(provider);
    } catch {
      onError(`Could not connect with ${provider}.`);
      setLoadingProvider(null);
    }
  };

  const buttonStyle =
    "flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-white/70 bg-white/65 px-4 py-3 text-sm font-medium text-[#263b24] transition hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={loadingProvider !== null}
        onClick={() => void handleLogin("facebook")}
        className={buttonStyle}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-[#1877F2] font-bold text-white">
          f
        </span>
        {loadingProvider === "facebook"
          ? "Connecting..."
          : "Continue with Facebook"}
      </button>

      <button
        type="button"
        disabled={loadingProvider !== null}
        onClick={() => void handleLogin("google")}
        className={buttonStyle}
      >
        <span className="text-xl font-bold text-[#4285F4]">
          G
        </span>
        {loadingProvider === "google"
          ? "Connecting..."
          : "Continue with Google"}
      </button>
    </div>
  );
}
