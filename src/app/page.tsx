import { DynamicBackground } from '@/components/dynamic-background';
import { GreetingGenerator } from '@/components/greeting-generator';
import { TwinklingStars } from '@/components/twinkling-stars';
import { NewYearAudio } from '@/components/new-year-audio';
import { Firecrackers } from '@/components/firecrackers';

export default function Home() {
  return (
    <>
      <DynamicBackground />
      <TwinklingStars />
      <Firecrackers />
      <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 selection:bg-accent selection:text-accent-foreground">
        <GreetingGenerator />
      </main>
      <NewYearAudio />
    </>
  );
}
