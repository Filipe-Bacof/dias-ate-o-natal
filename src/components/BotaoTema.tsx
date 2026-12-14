'use client';
import { useEffect, useState } from "react";

/** Alterna entre tema claro e escuro e guarda a escolha no localStorage. */
export default function BotaoTema() {
    const [escuro, setEscuro] = useState<boolean | null>(null);

    useEffect(() => {
        setEscuro(document.documentElement.classList.contains("dark"));
    }, []);

    const alternar = (e: React.MouseEvent) => {
        e.stopPropagation(); // não conta como clique do easter egg
        const novo = !escuro;
        document.documentElement.classList.toggle("dark", novo);
        try {
            localStorage.setItem("tema", novo ? "escuro" : "claro");
        } catch {}
        setEscuro(novo);
    };

    if (escuro === null) return null;

    return (
        <button
            type="button"
            onClick={alternar}
            aria-label={escuro ? "Usar tema claro" : "Usar tema escuro"}
            title={escuro ? "Tema claro" : "Tema escuro"}
            className={
                `absolute top-5 right-5 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full text-xl
                bg-white/80 shadow-md ring-1 ring-slate-900/10 transition hover:scale-110
                dark:bg-slate-800/80 dark:ring-white/15`
            }
        >
            {escuro ? "☀️" : "🌙"}
        </button>
    );
}
