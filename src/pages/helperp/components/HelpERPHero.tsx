import { ArrowRight, PlayCircle } from 'lucide-react';
import helperpLogo from '@/assets/logo-helperp.png';
import { useNavigate } from 'react-router-dom';

const HelpERPHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-background border-b border-border">
      {/* Nav */}
      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 py-5">
        <div className="flex items-center justify-between">
          <img src={helperpLogo} alt="HelpERP" className="h-10 sm:h-12 w-auto" />
          <button
            onClick={() => navigate('/')}
            className="text-[15px] font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            ← Voltar ao Hub
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 pt-8 pb-20 md:pt-16 md:pb-24 text-center">
        <span className="inline-flex items-center gap-2 bg-card text-primary text-caption font-semibold px-4 py-1.5 rounded-xl mb-6">
          💰 Margem de 150% garantida
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-display font-extrabold text-foreground leading-[1.1] tracking-tight max-w-3xl mx-auto mb-5">
          Transforme sua base de clientes em{' '}
          <span className="text-primary">receita recorrente</span>{' '}
          com o HelpERP
        </h1>

        <p className="text-subheading text-muted-foreground max-w-2xl mx-auto mb-8">
          Sistema de gestão White Label com margem de 150% e receita que entra todo mês no automático.
          Ideal para quem já atende empresas e quer agregar valor.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.me/5562985139000?text=Quero%20revender%20o%20HelpERP"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-[17px] py-[7px] rounded-md font-semibold transition-colors"
          >
            Quero Aumentar Minha Receita <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#demo"
            className="inline-flex items-center justify-center gap-2 text-primary hover:text-cta-hover px-[17px] py-[7px] text-[18px] font-semibold transition-colors"
          >
            <PlayCircle className="w-5 h-5" /> Ver Demonstração
          </a>
        </div>
      </div>
    </section>
  );
};

export default HelpERPHero;
