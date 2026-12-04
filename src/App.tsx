import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AgentTiersSection } from './components/AgentTiersSection';
import { PipelineSection } from './components/PipelineSection';
import { SkillsSection } from './components/SkillsSection';
import { VaultSection } from './components/VaultSection';
import { TemplatesProofSection } from './components/TemplatesProofSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="ocean-glow relative min-h-screen overflow-x-clip bg-[#031526] text-[#B6DCD2]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#36D9C6] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#031526] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main" className="relative">
        <HeroSection />
        <AgentTiersSection />
        <PipelineSection />
        <SkillsSection />
        <VaultSection />
        <TemplatesProofSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
