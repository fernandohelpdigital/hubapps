import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AppsGrid from '@/components/AppsGrid';
import AboutSection from '@/components/AboutSection';
import FranchiseCTA from '@/components/FranchiseCTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <a href="#main-content" className="skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AppsGrid />
        <AboutSection />
        <FranchiseCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
