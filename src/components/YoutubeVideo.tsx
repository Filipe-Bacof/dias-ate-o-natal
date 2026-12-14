'use client';
import { useEffect, useState } from "react";
import { mutar } from "@/utils/url";

type YoutubeVideoProps = {
    url: string;
    title: string;
}

export default function YoutubeVideo({ url, title }: YoutubeVideoProps) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setIsMobile(window.innerWidth <= 768);
    }, []);

    return (
        <iframe
            className="w-full h-full"
            width="560"
            height="315"
            src={isMobile ? mutar(url) : url}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
        />
    );
}
