import { ArrowRight, PlayCircle } from 'lucide-react';
import helperpLogo from '@/assets/logo-helperp.png';
import { useNavigate } from 'react-router-dom';

const HelpERPHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#0d2137]">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f7941d]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#28a745]/5 rounded-full blur-[120px]" />
      </div>

      {/* Nav */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          <img src={helperpLogo} alt="HelpERP" className="h-10 sm:h-12 w-auto" />
          <button
            onClick={() => navigate('/')}
            className="text-sm text-white/60 hover:text-white transition-colors"
          >
            ← Voltar ao Hub
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 md:pt-16 md:pb-28">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-[#f7941d]/15 text-[#f7941d] text-sm sm:text-base font-semibold px-5 py-2 rounded-full border border-[#f7941d]/30">
            💰 Margem de 150% garantida
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Transforme sua base de clientes em{' '}
            <span className="text-[#f7941d]">receita recorrente</span>{' '}
            com o HelpERP
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
            Sistema de gestão White Label com margem de 150% e receita que entra todo mês no automático. 
            Ideal para quem já atende empresas e quer agregar valor.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="https://wa.me/5562985139000?text=Quero%20revender%20o%20HelpERP"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#f7941d] text-white px-8 py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-[#e8880f] transition-colors active:scale-[0.98]"
            >
              Quero Aumentar Minha Receita <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://erp.helpdigitalti.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-8 py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-white/10 transition-colors active:scale-[0.98]"
            >
              Ver Demonstração <PlayCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpERPHero;
