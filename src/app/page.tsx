'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTimeUntilChristmas, isVesperaDeNatal } from '../utils/contador';
import { TimeUntilChristmas } from '@/types/timer';
import Counter from '@/components/Counter';
import { ROTA_NATAL } from '@/utils/rotas';
import { useVespera } from '@/hooks/useVespera';

export default function Home() {
  const router = useRouter();
  const { modalAberto, ficarNoContador } = useVespera();
  const contadorJaExibido = useRef(false);
  // `undefined` = ainda não montou no navegador. A página é pré-renderizada no build,
  // então calcular o tempo aqui geraria um HTML com o horário do build e um erro de hydration.
  const [timeLeft, setTimeLeft] = useState<TimeUntilChristmas | undefined>(undefined);

  useEffect(() => {
    const updateTimer = () => setTimeLeft(getTimeUntilChristmas());
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const naVespera = timeLeft !== undefined && timeLeft !== null && isVesperaDeNatal(new Date());
  const mostrarContador = !!timeLeft && (!naVespera || modalAberto || ficarNoContador);

  useEffect(() => {
    if (timeLeft === undefined) return;

    if (mostrarContador) {
      contadorJaExibido.current = true;
      return;
    }

    // Dia 25 com o contador na tela: quem decide o vídeo é a virada (useViradaDoNatal)
    if (timeLeft === null && contadorJaExibido.current) return;

    // Véspera sem ter escolhido ficar, ou já é dia 25 ao abrir: vai para o show
    router.replace(ROTA_NATAL);
  }, [timeLeft, mostrarContador, router]);

  if (!mostrarContador || !timeLeft) {
    return <div className="w-full h-screen" />;
  }

  return <Counter timeLeft={timeLeft} />;
}
