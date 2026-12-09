
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import { authApi } from "../api/auth.api";

export default function LogoutButton() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setIsLoading(true);
    setError("");

    try {
      await authApi.signOut();
      navigate("/login", { replace: true });
    } catch {
      setError("Could not sign out. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => void handleLogout()}
        disabled={isLoading}
        className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-(--color-text-muted) transition hover:bg-(--color-background) hover:text-(--color-text) disabled:cursor-not-allowed disabled:opacity-50"
      >
        <LogOut size={18} strokeWidth={1.9} aria-hidden="true" />
        <span>{isLoading ? "Signing out..." : "Sign out"}</span>
      </button>

      {error && (
        <p role="alert" className="mt-2 px-3 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
