'use client';
import { useEffect, useRef, useState } from "react";
import { mutar } from "@/utils/url";
import { desregistrarVideo, registrarVideo, setPrecisaAtivarSom } from "@/hooks/useSomDoVideo";

const ORIGEM_YOUTUBE = "https://www.youtube.com";

// estados do player: https://developers.google.com/youtube/iframe_api_reference#Playback_status
const NAO_INICIADO = -1;
const CARREGADO = 5;

type YoutubeVideoProps = {
    url: string;
    title: string;
}

export default function YoutubeVideo({ url, title }: YoutubeVideoProps) {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [src, setSrc] = useState<string | null>(null);

    // monta a URL só no navegador: precisa saber se é celular e qual a origem da página
    useEffect(() => {
        const isMobile = window.innerWidth <= 768;
        const base = isMobile ? mutar(url) : url;
        setSrc(`${base}&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`);
    }, [url]);

    useEffect(() => {
        const enviar = (func: string, args: unknown[] = []) => {
            iframeRef.current?.contentWindow?.postMessage(
                JSON.stringify({ event: "command", func, args }),
                ORIGEM_YOUTUBE,
            );
        };

        // chamado no clique do botão: o clique é o "gesto do usuário" que libera o som
        registrarVideo(() => {
            enviar("unMute");
            enviar("setVolume", [100]);
            enviar("playVideo");
            setPrecisaAtivarSom(false);
        });

        let mudo: boolean | null = null;
        let estadoPlayer: number | null = null;

        const aoReceberMensagem = (e: MessageEvent) => {
            if (e.source !== iframeRef.current?.contentWindow) return;
            let dados: { event?: string; info?: { muted?: boolean; playerState?: number } };
            try {
                dados = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
            } catch {
                return;
            }
            if (dados?.event !== "infoDelivery" || !dados.info) return;

            if (typeof dados.info.muted === "boolean") mudo = dados.info.muted;
            if (typeof dados.info.playerState === "number") estadoPlayer = dados.info.playerState;

            const parado = estadoPlayer === NAO_INICIADO || estadoPlayer === CARREGADO;
            if (mudo !== null || estadoPlayer !== null) {
                setPrecisaAtivarSom(mudo === true || parado);
            }
        };

        window.addEventListener("message", aoReceberMensagem);
        return () => {
            window.removeEventListener("message", aoReceberMensagem);
            desregistrarVideo();
        };
    }, []);

    // pede para o player do YouTube começar a mandar o estado (mudo, tocando etc.)
    const aoCarregar = () => {
        iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: "listening", id: title, channel: "widget" }),
            ORIGEM_YOUTUBE,
        );
    };

    if (!src) return <div className="w-full h-full" />;

    return (
        <iframe
            ref={iframeRef}
            onLoad={aoCarregar}
            className="w-full h-full"
            width="560"
            height="315"
            src={src}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
        />
    );
}
