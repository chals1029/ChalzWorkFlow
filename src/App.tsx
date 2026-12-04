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
    <div className="min-h-screen bg-[#EDF9FF] text-[#0B132B] dark:bg-[#040508] dark:text-[#F8FAFC]">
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
