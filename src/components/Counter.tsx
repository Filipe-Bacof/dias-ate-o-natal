'use client';
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Timer } from "@/types/timer";
import { getTextColorClass } from "@/utils/colors";
import { formatTimeLeft } from "@/utils/contador";
import { ativarMaldicao, AVISO_MALDICAO } from "@/hooks/useMaldicao";
import { ROTA_AQUI_NAO_EXISTE_NATAL } from "@/utils/rotas";
import Neve from "./Neve";
import BotaoTema from "./BotaoTema";

const CLIQUES_PARA_EASTER_EGG = 5;
const INTERVALO_MAXIMO_ENTRE_CLIQUES_MS = 2000;

const CORES_LAMPADAS = ["bg-red-500", "bg-amber-400", "bg-green-500", "bg-sky-400"];
const LAMPADAS = Array.from({ length: 18 }, (_, i) => i);

type CounterProps = {
    timeLeft: Timer;
}

export default function Counter ({timeLeft}: CounterProps) {
    const router = useRouter();
    const cliques = useRef(0);
    const ultimoClique = useRef(0);

    useEffect(() => {
        console.log("🎄 AQUI NÃO EXISTE NATAL! clique 5 vezes na tela do contador...");
        console.warn(AVISO_MALDICAO);
    }, []);

    const handleClick = () => {
        const agora = Date.now();
        cliques.current = agora - ultimoClique.current > INTERVALO_MAXIMO_ENTRE_CLIQUES_MS
            ? 1
            : cliques.current + 1;
        ultimoClique.current = agora;

        if (cliques.current >= CLIQUES_PARA_EASTER_EGG) {
            cliques.current = 0;
            ativarMaldicao();
            router.push(ROTA_AQUI_NAO_EXISTE_NATAL);
        }
    };

    const color = getTextColorClass(timeLeft.days);
    const { verbo, texto } = formatTimeLeft(timeLeft);

    return (
        <main
            onClick={handleClick}
            className={
                `relative flex h-screen w-full select-none flex-col items-center justify-center overflow-hidden px-6 pb-24 text-center
                bg-gradient-to-b from-red-50 via-amber-50 to-emerald-50
                dark:from-slate-950 dark:via-indigo-950 dark:to-emerald-950`
            }
        >
            <Neve />
            <BotaoTema />

            {/* pisca-pisca no topo */}
            <div aria-hidden className="absolute inset-x-0 top-0 flex justify-around px-2">
                <div className="absolute inset-x-0 top-3 h-px bg-green-800/40 dark:bg-green-300/30" />
                {LAMPADAS.map((i) => (
                    <span
                        key={i}
                        className={`lampada relative mt-3 h-3.5 w-2.5 rounded-b-full shadow-[0_0_10px_currentColor] ${CORES_LAMPADAS[i % CORES_LAMPADAS.length]}`}
                        style={{ animationDelay: `${(i % 4) * 0.4}s` }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex max-w-3xl flex-col items-center gap-5">
                <span aria-hidden className="text-6xl sm:text-7xl drop-shadow-md">🎄</span>

                <p className="font-natalina text-3xl text-green-700 sm:text-4xl dark:text-green-400">
                    Contagem regressiva para o Natal
                </p>

                <div
                    className={
                        `rounded-3xl border-2 border-dashed border-red-300 bg-white/70 px-6 py-6 shadow-xl backdrop-blur-sm
                        sm:px-10 dark:border-red-400/40 dark:bg-slate-900/60`
                    }
                >
                    <p className="text-xl font-semibold sm:text-2xl">{verbo}</p>
                    <p className={`my-2 text-3xl font-extrabold leading-tight sm:text-5xl ${color}`}>
                        {texto}
                    </p>
                    <p className="text-xl font-semibold sm:text-2xl">para o Natal!!!</p>
                </div>

                <p aria-hidden className="text-3xl tracking-widest sm:text-4xl">🎅 🎁 ⛄ 🦌 🍪</p>
            </div>
        </main>
    )
}
