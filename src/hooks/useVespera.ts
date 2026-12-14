'use client';
import { useSyncExternalStore } from "react";
import { isVesperaDeNatal } from "@/utils/contador";
import { ROTA_INICIO, ROTA_NATAL } from "@/utils/rotas";

/**
 * Estado da véspera (dia 24) que vale só para este carregamento da página:
 * ao recarregar, tudo volta ao início e o modal aparece de novo.
 *
 * - modalAberto: o site foi carregado no dia 24 (no contador ou no show) e a pessoa ainda não escolheu.
 * - ficarNoContador: a pessoa escolheu continuar vendo o contador em vez do show.
 *
 * Quem estava com o site aberto no dia 23 e viu a meia-noite chegar não vê o modal:
 * vai direto para o show.
 */
type Estado = { modalAberto: boolean; ficarNoContador: boolean };

const SERVIDOR: Estado = { modalAberto: false, ficarNoContador: false };
let estado: Estado | null = null;
const ouvintes = new Set<() => void>();

function lerEstado(): Estado {
    if (estado === null) {
        const rota = window.location.pathname;
        estado = {
            modalAberto: isVesperaDeNatal(new Date()) && (rota === ROTA_INICIO || rota === ROTA_NATAL),
            ficarNoContador: false,
        };
    }
    return estado;
}

function atualizar(novo: Estado) {
    estado = novo;
    ouvintes.forEach((o) => o());
}

function subscribe(ouvinte: () => void) {
    ouvintes.add(ouvinte);
    return () => ouvintes.delete(ouvinte);
}

export const escolherFicarNoContador = () => atualizar({ modalAberto: false, ficarNoContador: true });
export const escolherVerOShow = () => atualizar({ modalAberto: false, ficarNoContador: false });

export function useVespera(): Estado {
    return useSyncExternalStore(subscribe, lerEstado, () => SERVIDOR);
}
