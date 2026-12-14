'use client';
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isAntevesperaDeNatal, isDiaDeNatal, isVesperaDeNatal } from "@/utils/contador";
import { sortearRotaDaVirada } from "@/hooks/useMaldicao";
import { ROTA_INICIO, ROTA_NATAL } from "@/utils/rotas";

/**
 * Acompanha a meia-noite com o site aberto, em qualquer tela:
 * - 23 → 24: vai para o show do Roberto Carlos.
 * - 24 → 25: vai para o vídeo da maldição (sempre, se amaldiçoado; senão 1/10)
 *            ou para o Noite Feliz (9/10).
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
                router.push(sortearRotaDaVirada());
            }

            anterior = agora;
        }, 1000);

        return () => clearInterval(interval);
    }, [router]);
}
