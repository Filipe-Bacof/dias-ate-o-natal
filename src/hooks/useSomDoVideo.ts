'use client';
import { useSyncExternalStore } from "react";

/**
 * Ponte entre o vídeo (página) e o botão "Ativar som" (rodapé, no layout).
 * O vídeo informa se está mudo/parado e registra como ativar o som; o rodapé só lê e chama.
 */
type Estado = { precisaAtivarSom: boolean; ativarSom: (() => void) | null };

let estado: Estado = { precisaAtivarSom: false, ativarSom: null };
const ouvintes = new Set<() => void>();

function atualizar(parcial: Partial<Estado>) {
    estado = { ...estado, ...parcial };
    ouvintes.forEach((o) => o());
}

function subscribe(ouvinte: () => void) {
    ouvintes.add(ouvinte);
    return () => ouvintes.delete(ouvinte);
}

const SERVIDOR: Estado = { precisaAtivarSom: false, ativarSom: null };

export const registrarVideo = (ativarSom: () => void) => atualizar({ ativarSom, precisaAtivarSom: true });
export const desregistrarVideo = () => atualizar({ ativarSom: null, precisaAtivarSom: false });
export const setPrecisaAtivarSom = (precisaAtivarSom: boolean) => {
    if (estado.precisaAtivarSom !== precisaAtivarSom) atualizar({ precisaAtivarSom });
};

export function useSomDoVideo(): Estado {
    return useSyncExternalStore(subscribe, () => estado, () => SERVIDOR);
}
