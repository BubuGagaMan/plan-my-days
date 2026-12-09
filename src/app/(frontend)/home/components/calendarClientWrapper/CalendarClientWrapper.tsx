// app/home/CalendarClient.tsx
"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { setCalendarParamsAction } from "./setCalendarParamsAction";
import { LoadingSpinner } from "@/app/(frontend)/components/LoadingSpinner";

export function CalendarClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const params = useSearchParams();
  const query = params.toString(); // compare the URL text, not the object

  useEffect(() => {
    const sp = Object.fromEntries(new URLSearchParams(query).entries());
    const fetchParams = async () => {
      await setCalendarParamsAction(sp);
      setIsLoading(false);
    };
    fetchParams();
  }, [query]); // only re-runs when the URL actually changes

  if (!isLoading) {
    return <>{children}</>;
  }
  return (
    <div className="w-full h-full flex justify-center items-center">
      <LoadingSpinner />
    </div>
  );
}
