'use client';
import { useViradaDoNatal } from "@/hooks/useViradaDoNatal";

/** Fica no layout para acompanhar a meia-noite em qualquer tela. */
export default function ViradaDoNatal() {
    useViradaDoNatal();
    return null;
}
