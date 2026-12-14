'use client';
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { escolherFicarNoContador, escolherVerOShow, useVespera } from "@/hooks/useVespera";
import { ROTA_INICIO, ROTA_NATAL } from "@/utils/rotas";

/** Aparece ao carregar o site no dia 24: show do Roberto Carlos ou continuar no contador. */
export default function ModalVespera() {
    const { modalAberto } = useVespera();
    const pathname = usePathname();
    const router = useRouter();
    const botaoContador = useRef<HTMLButtonElement>(null);

    const verOShow = () => {
        escolherVerOShow();
        if (pathname !== ROTA_NATAL) router.push(ROTA_NATAL);
    };

    const ficarNoContador = () => {
        escolherFicarNoContador();
        if (pathname !== ROTA_INICIO) router.push(ROTA_INICIO);
    };

    useEffect(() => {
        if (modalAberto) botaoContador.current?.focus();
    }, [modalAberto]);

    if (!modalAberto) return null;

    return (
        <div
            onKeyDown={(e) => e.key === "Escape" && verOShow()}
            className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-vespera"
                aria-describedby="texto-vespera"
                className={
                    `w-full max-w-md rounded-3xl border-2 border-dashed border-red-300 bg-amber-50 p-8 text-center shadow-2xl
                    dark:border-red-400/40 dark:bg-slate-900`
                }
            >
                <p aria-hidden className="text-5xl">🎄🎅</p>
                <h2 id="titulo-vespera" className="mt-3 font-natalina text-3xl text-green-700 dark:text-green-400">
                    Hoje é véspera de Natal!
                </h2>
                <p id="texto-vespera" className="mt-3 text-base text-slate-700 dark:text-slate-300">
                    O show do Roberto Carlos já está passando. Mas, se preferir, você pode ficar no contador
                    esperando a meia-noite chegar.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button
                        type="button"
                        onClick={verOShow}
                        className={
                            `cursor-pointer whitespace-nowrap rounded-full bg-red-600 px-6 py-3 font-semibold text-white shadow-lg
                            transition hover:scale-105 hover:bg-red-500 active:scale-95
                            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-300`
                        }
                    >
                        Ver o show 🎤
                    </button>
                    <button
                        ref={botaoContador}
                        type="button"
                        onClick={ficarNoContador}
                        className={
                            `cursor-pointer whitespace-nowrap rounded-full bg-green-600 px-6 py-3 font-semibold text-white shadow-lg
                            transition hover:scale-105 hover:bg-green-500 active:scale-95
                            focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300`
                        }
                    >
                        Ficar no contador ⏳
                    </button>
                </div>
            </div>
        </div>
    );
}
