import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Quiet but unmissable strip for prospects who arrived from paid traffic or
 * SEO and don't want to *use* the marketplace — they want to *become* part of
 * the network. Sits between social-proof (AboutSection) and the Footer.
 */
const FranchiseCTA = () => {
  const whatsappUrl = 'https://wa.me/5562985139000?text=' + encodeURIComponent(
    'Olá! Quero conhecer o modelo de franquia HelpDigital.'
  );

  return (
    <section
      id="franquia"
      aria-labelledby="franchise-cta-title"
      className="relative overflow-hidden bg-gradient-hero text-white"
    >
      <div aria-hidden="true" className="hd-glow hd-glow-blue -left-32 -top-28 w-[320px] h-[320px]" />
      <div aria-hidden="true" className="hd-glow hd-glow-orange -right-28 -bottom-36 w-[360px] h-[360px]" />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="hd-glass-dark rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10"
        >
          <div className="md:flex-1">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-orange mb-2">
              Para futuros franqueados
            </span>
            <h2
              id="franchise-cta-title"
              className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight mb-3 text-white"
            >
              Quer abrir uma unidade HelpDigital na sua cidade?
            </h2>
            <p className="text-base text-white/80 max-w-[640px] leading-relaxed">
              Conheça o modelo de franquia, os investimentos, o suporte da rede
              e converse com nossa equipe sobre a oportunidade na sua região.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start md:self-auto
                       bg-gradient-to-br from-brand-orange to-cta-hover text-brand-orange-foreground font-semibold
                       rounded-xl px-6 py-3 text-base shadow-glow-orange
                       hover:shadow-glow-orange-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            Falar sobre a franquia
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FranchiseCTA;
