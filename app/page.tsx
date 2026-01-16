import HeroSection from './component/HeroSection';
import IntroSection from './component/IntroSection';
import ExploreGrid from './component/ExploreGrid';
import SpeakersSection from './component/SpeakersSection';
import ClosingSection from './component/ClosingSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <HeroSection />
      <IntroSection />
      <ExploreGrid />
      <SpeakersSection />
      <ClosingSection />
    </main>
  );
}