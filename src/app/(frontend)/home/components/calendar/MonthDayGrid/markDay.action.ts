"use server";
import { revalidatePath } from "next/cache";
import { DBDayMark } from "@/app/types/dateTypes";
import { serverSideSupabase } from "@/app/(frontend)/supabaseServerShit/serverSideSupabase";

export type ActionSettings = {
  clear: boolean;
  overwrite: boolean;
};

export const markDayAction = async (
  selectedDayMark: DBDayMark | null,
  multipleDatesArr: string[] | null,
  actionSettings: ActionSettings,
  formData: FormData,
) => {
  const supabase = await serverSideSupabase();
  const date = formData.get("date");

  const user_id = (await supabase.auth.getUser()).data.user?.id;

  if (typeof date !== "string" || !user_id) return;
  // marking (not clearing) needs a mark to apply
  if (!actionSettings.clear && !selectedDayMark?.id) return;

  // log any Supabase error instead of failing silently
  const check = (error: { message: string } | null, step: string) => {
    if (error) console.error(`[markDayAction] ${step} failed:`, error.message);
  };

  // delete single
  if (actionSettings.clear && !multipleDatesArr) {
    const { error } = await supabase
      .from("marked_day")
      .delete()
      .eq("user_id", user_id)
      .eq("date", date);
    check(error, "delete single");
  }
  // delete multiple
  if (actionSettings.clear && multipleDatesArr) {
    const { error } = await supabase
      .from("marked_day")
      .delete()
      .eq("user_id", user_id)
      .in("date", multipleDatesArr);
    check(error, "delete multiple");
  }
  // create single
  if (!actionSettings.clear && !multipleDatesArr) {
    if (actionSettings.overwrite) {
      const { error } = await supabase
        .from("marked_day")
        .delete()
        .eq("user_id", user_id)
        .eq("date", date);
      check(error, "overwrite delete");
    }
    const { error } = await supabase
      .from("marked_day")
      .insert([{ date: date, day_mark_id: selectedDayMark?.id, user_id }]);
    check(error, "insert single");
  }
  // create multiple
  if (!actionSettings.clear && multipleDatesArr) {
    const insertData = multipleDatesArr.map((date) => ({
      date,
      day_mark_id: selectedDayMark?.id,
      user_id,
    }));

    if (actionSettings.overwrite) {
      // overwrite - delete and insert new
      const del = await supabase
        .from("marked_day")
        .delete()
        .eq("user_id", user_id)
        .in("date", multipleDatesArr);
      check(del.error, "overwrite delete multiple");
      const ins = await supabase.from("marked_day").insert(insertData);
      check(ins.error, "insert multiple");
    } else {
      // non overwrite - filter out any pre-existing dates before inserting
      const { data, error } = await supabase
        .from("marked_day")
        .select("date")
        .eq("user_id", user_id)
        .in("date", multipleDatesArr);
      check(error, "select existing");

      const filteredData = insertData.filter(
        (markedDay) =>
          !data?.find(
            (marked_day: { date: string }) =>
              marked_day.date === markedDay.date,
          ),
      );

      if (filteredData.length > 0) {
        const ins = await supabase.from("marked_day").insert(filteredData);
        check(ins.error, "insert multiple");
      }
    }
  }

  revalidatePath("/home");
};
