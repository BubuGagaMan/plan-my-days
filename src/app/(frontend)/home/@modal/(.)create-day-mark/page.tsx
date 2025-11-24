"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CreateDayMarkFormContent from "../../(sub-paths)/create-day-mark/components/CreateDayMarkFormContent";
import Modal from "../Modal";
import { LoadingSpinner } from "../../../components/LoadingSpinner";
import { DBDayMark } from "@/app/types/dateTypes";

export default function CreateDayMarkIntercept() {
    const [userDayMarks, setUserDayMarks] = useState<DBDayMark[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/day-marks")
            .then((res) => res.json())
            .then((data) => setUserDayMarks(data))
            .catch((err) => setError(err));
        setLoading(false);
    }, []);

    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    const handleSubmit = () => {
        () => dialogRef.current?.close();
        router.back();
    };

    if (loading) {
        return (
            <Modal>
                <LoadingSpinner />
            </Modal>
        );
    }

    return (
        <Modal>
            {error ? (
                <p>{error}</p>
            ) : (
                <CreateDayMarkFormContent
                    userDayMarkTitles={new Set(userDayMarks.map(mark => mark.title))}
                    formHeader="Create a new day mark"
                    handleSubmit={handleSubmit}
                />
            )}
        </Modal>
    );
}
