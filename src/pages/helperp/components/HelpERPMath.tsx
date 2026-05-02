import { ArrowRight } from 'lucide-react';

const HelpERPMath = () => (
  <section className="py-16 sm:py-24 bg-[hsl(210 17% 96%)]">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[hsl(220 6% 21%)] mb-3">
          A matemática que faz sentido
        </h2>
        <p className="text-base sm:text-lg text-[hsl(220 6% 21%)]/60">
          Veja como a margem de 150% funciona na prática
        </p>
      </div>

      {/* Visual flow */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
        <div className="bg-white rounded-xl p-6 sm:p-8 text-center shadow-sm border border-gray-100 flex-1 w-full md:w-auto">
          <span className="text-sm text-[hsl(220 6% 21%)]/50 block mb-1">Seu custo</span>
          <span className="text-3xl sm:text-4xl font-extrabold text-[hsl(220 6% 21%)]">X</span>
        </div>
        <ArrowRight className="w-8 h-8 text-[hsl(215 95% 65%)] rotate-90 md:rotate-0 shrink-0" />
        <div className="bg-white rounded-xl p-6 sm:p-8 text-center shadow-sm border border-gray-100 flex-1 w-full md:w-auto">
          <span className="text-sm text-[hsl(220 6% 21%)]/50 block mb-1">Você cobra</span>
          <span className="text-3xl sm:text-4xl font-extrabold text-[hsl(215 95% 65%)]">2.5X</span>
        </div>
        <ArrowRight className="w-8 h-8 text-[hsl(217 84% 53%)] rotate-90 md:rotate-0 shrink-0" />
        <div className="bg-[hsl(217 84% 53%)]/10 rounded-xl p-6 sm:p-8 text-center shadow-sm border border-[hsl(217 84% 53%)]/20 flex-1 w-full md:w-auto">
          <span className="text-sm text-[hsl(217 84% 53%)] block mb-1">Margem</span>
          <span className="text-3xl sm:text-4xl font-extrabold text-[hsl(217 84% 53%)]">150%</span>
        </div>
      </div>

      <p className="text-center text-[hsl(220 6% 21%)]/60 text-sm sm:text-base mb-8">
        Quanto mais clientes, mais sua margem escala — sem aumentar seu esforço
      </p>

      <div className="bg-[hsl(220 6% 21%)] rounded-xl p-6 sm:p-8 text-center">
        <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed">
          "Se você já atende <span className="text-[hsl(215 95% 65%)] font-bold">10 empresas de TI</span> e adiciona o ERP como serviço, 
          são <span className="text-[hsl(215 95% 65%)] font-bold">10 novas fontes de receita recorrente</span> com margem de 150%. 
          <span className="text-white font-bold"> Sem prospectar ninguém novo.</span>"
        </p>
      </div>
    </div>
  </section>
);

export default HelpERPMath;
