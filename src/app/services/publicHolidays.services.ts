import { UKRegion } from "@/app/types/publicHolidays.types";

type PublicHolidayEvent = {
  title: string;
  date: string;
  notes: string;
  bunting: boolean;
};

type PublicHolidaysData = {
  [key in UKRegion]: {
    division: string;
    events: PublicHolidayEvent[];
  };
};

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Kept in the server's memory between requests. revalidatePath() doesn't touch this,
// so marking a day no longer re-downloads the file from gov.uk.
let cached: { data: PublicHolidaysData; fetchedAt: number } | null = null;

export const getPublicHolidays = async (
  region: UKRegion,
): Promise<PublicHolidayEvent[]> => {
  if (!cached || Date.now() - cached.fetchedAt > WEEK_MS) {
    try {
      const res = await fetch("https://www.gov.uk/bank-holidays.json", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`gov.uk responded ${res.status}`);
      cached = { data: await res.json(), fetchedAt: Date.now() };
    } catch (err) {
      console.error("Failed to fetch public holidays:", err);
      // gov.uk down: keep using the old copy if there is one, otherwise show no holidays
      // instead of breaking the whole calendar page
      return cached ? cached.data[region].events : [];
    }
  }
  return cached.data[region].events;
};
