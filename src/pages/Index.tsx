import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AppsGrid from '@/components/AppsGrid';
import AboutSection from '@/components/AboutSection';
import FranchiseCTA from '@/components/FranchiseCTA';
import Footer from '@/components/Footer';
import RouteSEO from '@/components/seo/RouteSEO';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <RouteSEO
        title="HelpDigital App Hub | Ferramentas Digitais para Franqueados"
        description="Portal exclusivo de aplicativos HelpDigital: ERP white label, monitoramento NinjaOne, BuscaLeads, IA sob demanda e mais. Aumente vendas e profissionalize sua operação."
        path="/"
        ogImage="/og-image.png"
        ogImageAlt="HelpDigital App Hub — ferramentas digitais para franqueados"
      />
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
