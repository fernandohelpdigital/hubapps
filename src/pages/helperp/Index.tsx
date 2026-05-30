import HelpERPHero from './components/HelpERPHero';
import HelpERPDemo from './components/HelpERPDemo';
import HelpERPNumbers from './components/HelpERPNumbers';
import HelpERPWhy from './components/HelpERPWhy';
import HelpERPMath from './components/HelpERPMath';
import HelpERPPlans from './components/HelpERPPlans';
import HelpERPSimulator from './components/HelpERPSimulator';
import HelpERPForWho from './components/HelpERPForWho';
import HelpERPFeatures from './components/HelpERPFeatures';
import HelpERPFAQ from './components/HelpERPFAQ';
import HelpERPCTA from './components/HelpERPCTA';
import HelpERPFooter from './components/HelpERPFooter';
import RouteSEO from '@/components/seo/RouteSEO';

const HelpERPLandingPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <RouteSEO
      title="HelpERP | Sistema de Gestão White Label — HelpDigital"
      description="Revenda ERP white label com margem de 150% e receita recorrente. Sistema completo de gestão para PMEs com sua marca. Ideal para profissionais de TI."
      path="/helperp"
      ogImage="/og-helperp.png"
      ogImageAlt="HelpERP — Sistema de Gestão White Label com margem de 150%"
    />
    <HelpERPHero />
    <HelpERPDemo />
    <HelpERPNumbers />
    <HelpERPWhy />
    <HelpERPMath />
    <HelpERPPlans />
    <HelpERPSimulator />
    <HelpERPForWho />
    <HelpERPFeatures />
    <HelpERPFAQ />
    <HelpERPCTA />
    <HelpERPFooter />
  </div>
);

export default HelpERPLandingPage;
