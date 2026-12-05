import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ModelsSection } from './components/ModelsSection';
import { Navbar } from './components/Navbar';
import { PipelineSection } from './components/PipelineSection';
import { SkillsSection } from './components/SkillsSection';
import { TemplatesSection } from './components/TemplatesSection';
import { VaultSection } from './components/VaultSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#0A0A0A] dark:bg-[#050505] dark:text-[#FAFAFA]">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ModelsSection />
        <PipelineSection />
        <SkillsSection />
        <VaultSection />
        <TemplatesSection />
      </main>
      <Footer />
    </div>
  );
}
