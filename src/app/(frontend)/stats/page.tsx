import { getAllDayMarks } from "@/app/services/dayMarks.services";
import { getAllMarkedDays } from "@/app/services/markedDays.services";

export default async function StatsPage() {
  const userDayMarks = (await getAllDayMarks()) ?? [];
  const userMarkedDays = (await getAllMarkedDays()) ?? [];

  // mark title → the marked days that use that mark
  const userMarkedDaysByMark: Record<string, typeof userMarkedDays> = {};

  userDayMarks.forEach((mark) => {
    userMarkedDaysByMark[mark.title as string] = [];
  });

  userMarkedDays.forEach((markedDay) => {
    const title = markedDay.day_mark.title;
    // guard: skip days whose mark isn't in the list, instead of crashing on undefined.push
    userMarkedDaysByMark[title]?.push(markedDay);
  });

  const statsInfo = Object.entries(userMarkedDaysByMark).map(
    ([title, days]) => ({
      title,
      numberOfDays: days.length,
      days,
    }),
  );

  return (
    <>
      <h1>stats</h1>
      {statsInfo.map((userMarkStat) => (
        <div className="flex gap-3" key={userMarkStat.title}>
          <div className="border border-white">Mark: {userMarkStat.title}</div>
          <div className="border border-white">
            Number of marked days: {userMarkStat.numberOfDays}
          </div>
          <div className="border border-white">
            Days:{" "}
            {userMarkStat.days.length > 0 ? (
              <div>
                {userMarkStat.days.map((day) => (
                  <div key={day.id}>{day.date}</div>
                ))}
              </div>
            ) : (
              <div>-</div>
            )}
          </div>
        </div>
      ))}
    </>
  );
}
