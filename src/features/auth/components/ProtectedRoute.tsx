
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

import { supabase } from "../../../lib/supabase";
import { onboardingApi } from "../api/onboarding.api";

type ProtectedRouteProps = {
  children: ReactNode;
};

type AuthStatus =
  | "loading"
  | "unauthenticated"
  | "onboarding"
  | "authenticated"
  | "error";

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    let active = true;

    async function checkAccess() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (!active) return;

        if (error || !data.session) {
          setStatus("unauthenticated");
          return;
        }

        const profile = await onboardingApi.getProfile();

        if (!active) return;

        setStatus(profile ? "authenticated" : "onboarding");
      } catch {
        if (active) {
          setStatus("error");
        }
      }
    }

    void checkAccess();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && active) {
        setStatus("unauthenticated");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (status === "loading") {
    return <p className="p-6">Loading your workspace...</p>;
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (status === "onboarding") {
    return <Navigate to="/onboarding" replace />;
  }

  if (status === "error") {
    return (
      <div role="alert" className="p-6 text-red-700">
        Could not verify your account. Please refresh the page.
      </div>
    );
  }

  return <>{children}</>;
}
