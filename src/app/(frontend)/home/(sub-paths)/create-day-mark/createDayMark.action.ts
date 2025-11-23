"use server";
import { revalidatePath } from "next/cache";
import { serverSideSupabase } from "@/app/(frontend)/supabaseServerShit/serverSideSupabase";

export const createDayMarkAction = async (formData: FormData) => {
    const supabase = await serverSideSupabase();
    const title = String(formData.get("title")).trim();
    const background_color = String(formData.get("background_color")).trim();
    const font_color = String(formData.get("font_color")).trim();
    // need to check if user id...
    const user_id = (await supabase.auth.getUser()).data.user?.id;
    
if(title && background_color && font_color) {
        try {
        await supabase.from("day_mark").insert([{ title, background_color, font_color, user_id }]);
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.error(err.message);
        }
    }
}

    revalidatePath("/home");
};
