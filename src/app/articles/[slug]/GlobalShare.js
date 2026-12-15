"use client";

import Image from "next/image";

export default function GlobalShare({ url }) {
    const handleShare = async (e) => {
        e.preventDefault();

        try {
            if (navigator.share) {
                await navigator.share({
                    title: document.title,
                    url: url
                });
            } else {
                await navigator.clipboard.writeText(url);
                alert("Link copied! Share it.");
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Sharing failed:", error);
            }
        }
    };

    return (
        <li>
            <a href={url} onClick={handleShare} aria-label="Share it">
                <Image src="/assets/images/insta.svg" width={24} height={24} alt="Instagram" />
            </a>
        </li>
    );
}