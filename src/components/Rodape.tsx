'use client';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AVISO_MALDICAO, removerMaldicao, useMaldicao } from "@/hooks/useMaldicao";
import { useSomDoVideo } from "@/hooks/useSomDoVideo";
import { ROTA_AQUI_NAO_EXISTE_NATAL, ROTA_INICIO, ROTA_NATAL } from "@/utils/rotas";

const estiloBotao = `pointer-events-auto whitespace-nowrap rounded-full px-6 py-3 text-base font-semibold
    shadow-lg ring-2 transition hover:scale-105 active:scale-95
    focus-visible:outline-none focus-visible:ring-4`;

export default function Rodape() {
    const pathname = usePathname();
    const router = useRouter();
    const amaldicoado = useMaldicao();
    const { precisaAtivarSom, ativarSom } = useSomDoVideo();

    const noContador = pathname === ROTA_INICIO;
    const mostrarAtivarSom = !noContador && precisaAtivarSom && ativarSom !== null;
    if (!noContador && !amaldicoado && !mostrarAtivarSom) return null;

    const handleRemoverMaldicao = () => {
        removerMaldicao();
        if (pathname === ROTA_AQUI_NAO_EXISTE_NATAL) router.push(ROTA_NATAL);
    };

    return (
        <footer
            className={
                // nas telas de vídeo fica mais alto para não cobrir os controles do YouTube
                `pointer-events-none fixed inset-x-0 z-20 flex flex-wrap justify-center gap-3 px-4
                ${noContador ? "bottom-6" : "bottom-20"}`
            }
        >
            {noContador && (
                <Link
                    href={ROTA_NATAL}
                    className={`${estiloBotao} bg-red-600 text-white shadow-red-900/40 ring-white/30
                        hover:bg-red-500 focus-visible:ring-green-500`}
                >
                    Imagine que hoje é o natal 🎄
                </Link>
            )}
            {mostrarAtivarSom && (
                <button
                    type="button"
                    onClick={ativarSom}
                    className={`${estiloBotao} cursor-pointer bg-green-600 text-white shadow-green-900/40 ring-white/30
                        hover:bg-green-500 focus-visible:ring-amber-400`}
                >
                    Ativar som 🔊
                </button>
            )}
            {amaldicoado && (
                <span className="group relative pointer-events-auto">
                    <button
                        type="button"
                        onClick={handleRemoverMaldicao}
                        aria-describedby="aviso-maldicao"
                        className={`${estiloBotao} cursor-pointer bg-zinc-900 text-white shadow-black/40 ring-purple-500/60
                            hover:bg-zinc-800 focus-visible:ring-purple-400`}
                    >
                        Remover maldição 🧿
                    </button>
                    <span
                        id="aviso-maldicao"
                        role="tooltip"
                        className={
                            `pointer-events-none absolute bottom-full left-1/2 mb-3 w-72 -translate-x-1/2 rounded-xl
                            bg-zinc-900 px-4 py-3 text-center text-sm font-medium text-white shadow-xl ring-1 ring-purple-500/60
                            opacity-0 translate-y-1 transition group-hover:opacity-100 group-hover:translate-y-0
                            group-focus-within:opacity-100 group-focus-within:translate-y-0`
                        }
                    >
                        {AVISO_MALDICAO}
                        <span aria-hidden className="absolute left-1/2 top-full -translate-x-1/2 border-8 border-transparent border-t-zinc-900" />
                    </span>
                </span>
            )}
        </footer>
    );
}
