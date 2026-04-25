"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ResumePage() {
    const [url, setUrl] = useState(null);

    useEffect(() => {
        const loadResume = async () => {
            try {
                const res = await fetch("/api/resume/view");

                if (!res.ok) {
                    toast.error("No resume found");
                    return;
                }

                const blob = await res.blob();
                const fileUrl = URL.createObjectURL(blob);

                setUrl(fileUrl);
            } catch (err) {
                console.error(err);
                toast.error("Failed to load resume");
            }
        };

        loadResume();
    }, []);

    if (!url) return (
        <div style={{ padding: 20 }}>
            <Toaster position="top-right" />
            <p>Loading resume...</p>
        </div>
    );

    return (
        <>
            <Toaster position="top-right" />
            <iframe
                src={url}
                style={{ width: "100%", height: "100vh", border: "none" }}
            />
        </>
    );
}