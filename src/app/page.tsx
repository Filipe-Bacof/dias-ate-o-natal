'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTimeUntilChristmas } from '../utils/contador';
import { TimeUntilChristmas } from '@/types/timer';
import Counter from '@/components/Counter';
import { ROTA_NATAL } from '@/utils/rotas';

export default function Home() {
  const router = useRouter();
  // `undefined` = ainda não montou no navegador. A página é pré-renderizada no build,
  // então calcular o tempo aqui geraria um HTML com o horário do build e um erro de hydration.
  const [timeLeft, setTimeLeft] = useState<TimeUntilChristmas | undefined>(undefined);

  useEffect(() => {
    const updateTimer = () => setTimeLeft(getTimeUntilChristmas());
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Véspera ou dia de Natal (ao abrir o site ou quando o contador zera): vai para o show
  useEffect(() => {
    if (timeLeft === null) router.replace(ROTA_NATAL);
  }, [timeLeft, router]);

  if (!timeLeft) {
    return <div className="w-full h-screen" />;
  }

  return <Counter timeLeft={timeLeft} />;
}
