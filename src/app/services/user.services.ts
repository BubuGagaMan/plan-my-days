import { SupabaseInstance } from "../types/supabase";

export const getUserId = async (supabaseInstance: SupabaseInstance) => {
    const userId = (await supabaseInstance.auth.getUser()).data.user?.id

    return userId
}