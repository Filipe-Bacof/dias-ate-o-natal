'use client';
import { useSyncExternalStore } from "react";

const CHAVE = "maldicao-natal";
const EVENTO = "maldicao-natal-change";

/** Chance de cair no vídeo secreto na virada do dia 24 para o 25 sem estar amaldiçoado (1/10 %). */
export const CHANCE_EASTER_EGG = 0.001;

export function isMaldicaoAtiva(): boolean {
    try {
        return localStorage.getItem(CHAVE) === "1";
    } catch {
        return false;
    }
}

function setMaldicao(ativa: boolean) {
    try {
        if (ativa) localStorage.setItem(CHAVE, "1");
        else localStorage.removeItem(CHAVE);
    } catch {
        // localStorage indisponível (ex.: modo privado bloqueado): segue sem persistir
    }
    // o evento "storage" só dispara em outras abas, então avisamos esta aba manualmente
    window.dispatchEvent(new Event(EVENTO));
}

export const ativarMaldicao = () => setMaldicao(true);
export const removerMaldicao = () => setMaldicao(false);

/** Na virada do dia 24 para o 25: 100% se amaldiçoado, senão 1/10 %. */
export function deveCairNoEasterEgg(): boolean {
    return isMaldicaoAtiva() || Math.random() < CHANCE_EASTER_EGG;
}

function subscribe(callback: () => void) {
    window.addEventListener("storage", callback);
    window.addEventListener(EVENTO, callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(EVENTO, callback);
    };
}

/** Estado reativo da maldição; no servidor (pré-render) é sempre `false`. */
export function useMaldicao(): boolean {
    return useSyncExternalStore(subscribe, isMaldicaoAtiva, () => false);
}
