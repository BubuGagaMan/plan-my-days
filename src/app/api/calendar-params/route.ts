// export const revalidate = 604800

export const dynamic = "force-dynamic"; // ✅ forces fresh data
export const revalidate = 0; // ✅ disables ISR cache

import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const cookieStore = await cookies();

    const regionParam = cookieStore.get("region")?.value;
    const calendarGridParam = cookieStore.get("calendar-grid")?.value;
    console.log("FAKING PARAMS: ", regionParam, calendarGridParam);
    // const regionParam = request.cookies.get("region")?.value.toString()
    // const calendarGridParam = request.cookies.get("calendar-grid")?.value.toString()
    // console.log(region)
    //    const cookieStore = await cookies()

    //    const calendarGridParam = cookieStore.get("calendar-grid")
    //    const regionParam = cookieStore.get("region")
    //    const calendarGridParam = cookieStore.get("calendar-grid")
    //    const calendarGridParam = cookieStore.get("calendar-grid")

    // calendarGridParam, regionParam
    return Response.json({ regionParam, calendarGridParam });
}
