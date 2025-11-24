import { getAllDayMarks } from "@/app/services/dayMarks.services";
import { getAllMarkedDays } from "@/app/services/markedDays.services";

export default async function StatsPage() {
    const userDayMarks = (await getAllDayMarks()) ?? [];
    const userDayMarksIds = new Set(userDayMarks?.map((mark) => mark.id));

    const userMarkedDays = (await getAllMarkedDays()) ?? [];

    for (let i = 0; i < userMarkedDays.length; i++) {}

    const userMarkedDaysByMark = {};

    userDayMarks.forEach((mark) => {
        userMarkedDaysByMark[mark.title as string] = [];
    });

    userMarkedDays.forEach((markedDay) => {
        userMarkedDaysByMark[markedDay.day_mark.title].push(markedDay);
    });

    const userMarkedDaysStats = 1;
    // console.log("day marks: ", userDayMarks);
    // console.log("user marked days: ",userMarkedDays)

    // console.log("new map: ", userMarkedDaysByMark)

    const statsInfo = [];

    for (const key in userMarkedDaysByMark) {
        const title = key;
        const numberOfDays = userMarkedDaysByMark[key].length;
        const days = userMarkedDaysByMark[key];
        statsInfo.push({ title, numberOfDays, days });
    }

    const statsUI = statsInfo.map((userMarkStat) => {
        return (
            <div className="flex gap-3" key={userMarkStat.title}>
                <div className="border border-white">Mark: {userMarkStat.title}</div>
                <div className="border border-white">Number of marked days:{userMarkStat.numberOfDays}</div>
                <div className="border border-white">
                    Days:{" "}
                    {userMarkStat.days.length > 0 ? <div>
                        {userMarkStat.days.map((day: any) => (
                            <div key={day.id}>{day.date} </div>
                        ))}
                    </div> : <div>'-'</div>}
                </div>
            </div>
        );
    });

    console.log(statsUI);

    return (
        <>
            <h1>stats</h1>
            {statsUI}
        </>
    );
}
