"use client";

import { useEffect, useState } from "react";

export default function ResumePage() {
    const [url, setUrl] = useState(null);

    useEffect(() => {
        const loadResume = async () => {
            try {
                const res = await fetch("/api/resume/view");

                if (!res.ok) {
                    alert("No resume found");
                    return;
                }

                const blob = await res.blob();
                const fileUrl = URL.createObjectURL(blob);

                setUrl(fileUrl);
            } catch (err) {
                console.error(err);
            }
        };

        loadResume();
    }, []);

    if (!url) return <p style={{ padding: 20 }}>Loading resume...</p>;

    return (
        <iframe
            src={url}
            style={{ width: "100%", height: "100vh", border: "none" }}
        />
    );
}