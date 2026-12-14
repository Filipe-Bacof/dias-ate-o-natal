// Cor do tempo restante: vai "esquentando" conforme o Natal chega.
// Cada faixa tem uma versão para o tema claro e outra para o escuro, para manter a legibilidade.
const getTextColorClass = (daysLeft: number): string => {
    if (daysLeft > 120) return "text-slate-600 dark:text-slate-200";
    if (daysLeft > 60) return "text-emerald-700 dark:text-emerald-300";
    if (daysLeft > 24) return "text-green-700 dark:text-green-400"; // até 1º de dezembro
    if (daysLeft > 7) return "text-red-700 dark:text-red-400";
    if (daysLeft > 2) return "text-red-600 dark:text-red-500";
    return "text-amber-600 dark:text-amber-400"; // reta final
};

export { getTextColorClass }
