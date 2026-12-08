import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import TechStackSection from '@/components/TechStackSection';
import CredentialsSection from '@/components/CredentialsSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <div className="portfolio-container">
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <TechStackSection />
      <CredentialsSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}
