'use client';
import { useState } from "react";

type Floco = { left: number; size: number; duration: number; delay: number; drift: number; opacity: number };

const QUANTIDADE = 40;

function criarFlocos(): Floco[] {
    return Array.from({ length: QUANTIDADE }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 16,
        duration: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.4 + Math.random() * 0.5,
    }));
}

/** Neve caindo ao fundo (decorativa; some com "reduzir movimento"). */
export default function Neve() {
    const [flocos] = useState(criarFlocos);

    return (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            {flocos.map((f, i) => (
                <span
                    key={i}
                    className="floco absolute -top-8 text-sky-300 dark:text-white"
                    style={{
                        left: `${f.left}%`,
                        fontSize: f.size,
                        opacity: f.opacity,
                        animationDuration: `${f.duration}s`,
                        animationDelay: `${f.delay}s`,
                        ["--deriva" as string]: `${f.drift}px`,
                    }}
                >
                    ❄
                </span>
            ))}
        </div>
    );
}
