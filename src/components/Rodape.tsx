'use client';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { removerMaldicao, useMaldicao } from "@/hooks/useMaldicao";
import { ROTA_AQUI_NAO_EXISTE_NATAL, ROTA_INICIO, ROTA_NATAL } from "@/utils/rotas";

const estiloBotao = `pointer-events-auto whitespace-nowrap rounded-full px-6 py-3 text-base font-semibold
    shadow-lg ring-2 transition hover:scale-105 active:scale-95
    focus-visible:outline-none focus-visible:ring-4`;

export default function Rodape() {
    const pathname = usePathname();
    const router = useRouter();
    const amaldicoado = useMaldicao();

    const noContador = pathname === ROTA_INICIO;
    if (!noContador && !amaldicoado) return null;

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
            {amaldicoado && (
                <button
                    type="button"
                    onClick={handleRemoverMaldicao}
                    className={`${estiloBotao} cursor-pointer bg-zinc-900 text-white shadow-black/40 ring-purple-500/60
                        hover:bg-zinc-800 focus-visible:ring-purple-400`}
                >
                    Remover maldição 🧿
                </button>
            )}
        </footer>
    );
}
