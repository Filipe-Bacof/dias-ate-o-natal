'use client';
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isAntevesperaDeNatal, isDiaDeNatal, isVesperaDeNatal } from "@/utils/contador";
import { deveCairNoEasterEgg } from "@/hooks/useMaldicao";
import { ROTA_AQUI_NAO_EXISTE_NATAL, ROTA_INICIO, ROTA_NATAL } from "@/utils/rotas";

/**
 * Acompanha a meia-noite com o site aberto, em qualquer tela:
 * - 23 → 24: vai para o show do Roberto Carlos.
 * - 24 → 25: vai para o vídeo secreto se estiver amaldiçoado (ou com 1/10 % de chance);
 *            senão continua no Roberto Carlos.
 */
export function useViradaDoNatal() {
    const router = useRouter();
    const pathname = usePathname();
    const rotaAtual = useRef(pathname);

    useEffect(() => {
        rotaAtual.current = pathname;
    }, [pathname]);

    useEffect(() => {
        let anterior = new Date();

        const interval = setInterval(() => {
            const agora = new Date();
            const rota = rotaAtual.current;

            if (isAntevesperaDeNatal(anterior) && isVesperaDeNatal(agora)) {
                // a página inicial já redireciona sozinha quando o contador zera
                if (rota !== ROTA_INICIO && rota !== ROTA_NATAL) router.push(ROTA_NATAL);
            } else if (isVesperaDeNatal(anterior) && isDiaDeNatal(agora)) {
                if (deveCairNoEasterEgg()) {
                    router.push(ROTA_AQUI_NAO_EXISTE_NATAL);
                } else if (rota !== ROTA_NATAL) {
                    router.push(ROTA_NATAL);
                }
            }

            anterior = agora;
        }, 1000);

        return () => clearInterval(interval);
    }, [router]);
}
