import { ArrowRight } from 'lucide-react';

const HelpERPCTA = () => (
  <section className="bg-background py-section sm:py-20">
    <div className="max-w-[900px] mx-auto px-4 sm:px-6">
      <div className="bg-card rounded-lg p-8 sm:p-12 text-center">
        <h2 className="text-3xl sm:text-display font-extrabold text-foreground leading-tight mb-3">
          Comece a construir sua receita recorrente hoje
        </h2>
        <p className="text-subheading text-muted-foreground mb-6">
          Margem de 150% + Receita mensal garantida + Sua marca
        </p>
        <a
          href="https://wa.me/5562985139000?text=Quero%20ser%20revendedor%20HelpERP"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground px-[17px] py-[7px] rounded-md font-semibold transition-colors"
        >
          Quero Ser Revendedor HelpERP <ArrowRight className="w-4 h-4" />
        </a>
        <p className="text-caption text-muted-foreground mt-5">
          Sem taxa de adesão • Suporte em português • Cancele quando quiser
        </p>
      </div>
    </div>
  </section>
);

export default HelpERPCTA;
