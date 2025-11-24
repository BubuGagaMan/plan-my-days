
export interface MarkedDayTable {
    "id": string
    "user_id": string
    "date": string
    "day_mark_id": string
    "notes": string
}

export type MarkedDayColumn = keyof MarkedDayTable

export enum MARKED_DAY_COLS {
    id = "id",
    user_id = "user_id",
    date = "date",
    day_mark_id = "day_mark_id",
    notes = "notes"

}

export type MarkedDayInsertOptions = {
    user_id: string,
    day_mark_id: string, 
    date: string
    notes?: string
}