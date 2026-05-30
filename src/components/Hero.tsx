import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Search } from 'lucide-react';
import { apps } from '@/data/apps';

interface StatCardProps {
  number: number;
  label: string;
  delay: number;
  prefix?: string;
}

const StatCard = ({ number, label, delay, prefix = '' }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 1400;
    const increment = number / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= number) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="border border-white/15 rounded-md p-4 sm:p-5 text-center bg-white/[0.04]"
    >
      <span className="text-3xl sm:text-4xl font-extrabold text-white block mb-1 leading-none tabular-nums tracking-tight">
        {prefix}{count}
      </span>
      <span className="text-[13px] sm:text-body-xs font-semibold uppercase tracking-wider text-white/75 block leading-snug">
        {label}
      </span>
    </motion.div>
  );
};

const SUGGESTED_QUERIES = ['ERP', 'Backup', 'CRM', 'Leads', 'NinjaOne'];

const Hero = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const submitSearch = (q?: string) => {
    const value = (q ?? query).trim();
    if (value) {
      navigate(`/?q=${encodeURIComponent(value)}#aplicativos`);
    } else {
      const el = document.getElementById('aplicativos');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSearch();
  };

  // Trust signals derived from the catalogue itself — never fabricated.
  const categoriesCount = new Set(apps.map((a) => a.categoria)).size;
  const availableCount = apps.filter((a) => a.status === 'disponivel').length;
  const stats = [
    { number: availableCount, label: 'Apps prontos para revender', delay: 0.05 },
    { number: categoriesCount, label: 'Categorias de negócio', delay: 0.10 },
    { number: 0,               label: 'Custo para começar', delay: 0.15, prefix: 'R$ ' },
  ];

  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 bg-gradient-hero text-white overflow-hidden">
      {/* Single accent: a low-intensity grid pattern — premium tech feel
       * (Linear/Vercel/Stripe), no floating blobs or rainbow mesh. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100%) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-5 flex justify-center"
        >
          <Link
            to="/ia-sob-demanda"
            className="group inline-flex items-center gap-2 bg-white/10 border border-white/25 hover:bg-white/20 hover:border-white/50 text-white text-body-xs font-semibold rounded-full pl-2 pr-3 py-1 backdrop-blur-sm transition-all"
          >
            <span className="bg-brand-orange text-brand-orange-foreground rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">Novo</span>
            <Sparkles className="w-3.5 h-3.5 text-brand-orange transition-transform duration-300 group-hover:rotate-12" />
            IA sob demanda
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-4xl sm:text-5xl md:text-display font-extrabold text-white leading-[1.1] tracking-tight mb-5"
        >
          Seu Hub de Aplicativos para{' '}
          <span className="text-gradient-brand">Conquistar Clientes</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-base sm:text-subheading text-white/95 max-w-[640px] mx-auto mb-8 leading-relaxed"
        >
          Ferramentas digitais exclusivas para franqueados HelpDigital
          transformarem atendimentos em contratos.
        </motion.p>

        {/* Primary CTA: search bar — discovery is the marketplace's actual job */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="max-w-[560px] mx-auto mb-4"
        >
          <form onSubmit={handleSubmit} role="search" aria-label="Buscar ferramenta">
            <label htmlFor="hero-search" className="sr-only">Buscar ferramenta</label>
            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="O que sua operação precisa hoje?"
                className="w-full min-h-[56px] pl-14 pr-32 sm:pr-36 rounded-md bg-background text-foreground
                           text-base font-medium placeholder:text-muted-foreground placeholder:font-normal
                           border border-white/10 shadow-lift
                           focus:outline-none focus:border-brand-orange/40 focus:ring-2 focus:ring-brand-orange/30
                           transition-shadow"
                autoComplete="off"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1.5
                           bg-foreground text-background hover:bg-brand-orange hover:text-brand-orange-foreground
                           font-semibold text-sm rounded-md px-4 py-2.5 transition-colors duration-200"
              >
                Buscar
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Suggested queries — light social-proof / discovery affordance */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-16 text-[12px] text-white/60"
        >
          <span className="font-semibold uppercase tracking-wider">Em alta</span>
          {SUGGESTED_QUERIES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => submitSearch(s)}
              className="px-2.5 py-1 rounded-sm border border-white/15 text-white/80
                         hover:text-white hover:border-white/40 transition-colors"
            >
              {s}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              number={stat.number}
              label={stat.label}
              delay={stat.delay}
              prefix={stat.prefix}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
