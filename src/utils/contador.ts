import { Timer, TimeUntilChristmas } from "@/types/timer";

/**
 * Tempo até a meia-noite do dia 24 para o 25. Retorna `null` só no próprio dia 25;
 * na véspera ainda conta (quem decide se mostra o contador ou o show é a página inicial).
 */
function getTimeUntilChristmas(): TimeUntilChristmas {
    const now = new Date();
    const currentYear = now.getFullYear();
    const christmasDate = new Date(currentYear, 11, 25, 0, 0, 0);

    if (isDiaDeNatal(now)) return null;

    if (now > christmasDate) {
        christmasDate.setFullYear(currentYear + 1);
    }

    const diff = christmasDate.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
}

function isChristmas(): boolean {
    const now = new Date();
    // return true; // Para testar antes do natal
    return now.getMonth() === 11 && (now.getDate() === 24 || now.getDate() === 25)
}

function isDiaDeNatal(date: Date): boolean {
    return date.getMonth() === 11 && date.getDate() === 25;
}

function isVesperaDeNatal(date: Date): boolean {
    return date.getMonth() === 11 && date.getDate() === 24;
}

function isAntevesperaDeNatal(date: Date): boolean {
    return date.getMonth() === 11 && date.getDate() === 23;
}

const unidades: { key: keyof Timer; singular: string; plural: string }[] = [
    { key: "days", singular: "dia", plural: "dias" },
    { key: "hours", singular: "hora", plural: "horas" },
    { key: "minutes", singular: "minuto", plural: "minutos" },
    { key: "seconds", singular: "segundo", plural: "segundos" },
];

/**
 * Ex.: { days: 11, hours: 0, minutes: 34, seconds: 1 }
 *   -> { verbo: "Faltam", texto: "11 dias, 34 minutos e 1 segundo" }
 * Valores zerados são omitidos e cada unidade concorda em número com seu valor.
 */
function formatTimeLeft(timer: Timer): { verbo: string; texto: string } {
    const valores = unidades.filter(({ key }) => timer[key] > 0);
    const partes = valores.map(({ key, singular, plural }) =>
        `${timer[key]} ${timer[key] === 1 ? singular : plural}`
    );

    const texto = partes.length > 1
        ? `${partes.slice(0, -1).join(", ")} e ${partes[partes.length - 1]}`
        : partes[0] ?? "";

    // "Falta 1 segundo", mas "Faltam 2 segundos" / "Faltam 1 minuto e 1 segundo"
    const verbo = valores.length === 1 && timer[valores[0].key] === 1 ? "Falta" : "Faltam";

    return { verbo, texto };
}

export {
    getTimeUntilChristmas,
    isChristmas,
    isDiaDeNatal,
    isVesperaDeNatal,
    isAntevesperaDeNatal,
    formatTimeLeft,
}
