import { supabase } from "../../../lib/supabase";

export const authApi = {
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    return data;
  },

  async signInWithProvider(provider: "google" | "facebook") {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/onboarding`,
      },
    });

    if (error) throw error;
  },

  async signUp(
    name: string,
    email: string,
    password: string,
  ) {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: name.trim(),
        },
        emailRedirectTo: `${window.location.origin}/onboarding`,
      },
    });

    if (error) throw error;

    return data;
  },

  async getAccessToken() {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    return data.session?.access_token ?? null;
  },


  async signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
  },


async requestPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(
    email.trim(),
    {
      redirectTo: `${window.location.origin}/reset-password`,
    },
  );

  if (error) throw error;
},

};