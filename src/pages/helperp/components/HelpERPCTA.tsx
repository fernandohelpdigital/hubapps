import { ArrowRight } from 'lucide-react';

const HelpERPCTA = () => (
  <section className="relative py-20 sm:py-28 overflow-hidden">
    {/* Gradient bg */}
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220 6% 21%)] via-[hsl(220 6% 21%)] to-[hsl(215 95% 65%)]/30" />
    <div className="absolute inset-0 bg-[hsl(220 6% 21%)]/40" />

    <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
        Comece a construir sua receita recorrente hoje
      </h2>
      <p className="text-base sm:text-lg text-white/80">
        Margem de 150% + Receita mensal garantida + Sua marca
      </p>
      <a
        href="https://wa.me/5562985139000?text=Quero%20ser%20revendedor%20HelpERP"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 bg-[hsl(215 95% 65%)] text-white px-10 py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-[hsl(215 87% 67%)] transition-colors active:scale-[0.98]"
      >
        Quero Ser Revendedor HelpERP <ArrowRight className="w-5 h-5" />
      </a>
      <p className="text-xs sm:text-sm text-white/50">
        Sem taxa de adesão • Suporte em português • Cancele quando quiser
      </p>
    </div>
  </section>
);

export default HelpERPCTA;
