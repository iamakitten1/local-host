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

  async getAccessToken() {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    return data.session?.access_token ?? null;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
  },
};
