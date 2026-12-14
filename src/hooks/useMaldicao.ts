'use client';
import { useSyncExternalStore } from "react";
import { ROTA_AQUI_NAO_EXISTE_NATAL, ROTA_NOITE_FELIZ } from "@/utils/rotas";

const CHAVE = "maldicao-natal";
const EVENTO = "maldicao-natal-change";

/** Chance de cair no vídeo da maldição na virada do dia 24 para o 25 sem estar amaldiçoado (1/10). */
export const CHANCE_EASTER_EGG = 0.1;

export const AVISO_MALDICAO =
    "⚠️ Cuidado: na virada do dia 24 para o 25 existe 1/10 de chance de abrir o vídeo da maldição... " +
    "e se a maldição estiver ativa, a chance vira 100%!";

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

/**
 * Vídeo da virada do dia 24 para o 25:
 * amaldiçoado = sempre o da maldição; senão 1/10 maldição e 9/10 Noite Feliz.
 */
export function sortearRotaDaVirada(): string {
    return isMaldicaoAtiva() || Math.random() < CHANCE_EASTER_EGG
        ? ROTA_AQUI_NAO_EXISTE_NATAL
        : ROTA_NOITE_FELIZ;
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
