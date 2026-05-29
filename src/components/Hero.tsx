import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { apps } from '@/data/apps';

interface StatCardProps {
  number: number;
  label: string;
  delay: number;
}

const StatCard = ({ number, label, delay }: StatCardProps) => {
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
      className="bg-white/15 border border-white/25 rounded-lg p-4 sm:p-6 text-center backdrop-blur-sm shadow-things"
    >
      <span className="text-4xl sm:text-display font-extrabold text-brand-orange block mb-1.5 leading-none">{count}</span>
      <span className="text-body-xs sm:text-body font-semibold text-white block leading-snug break-words">{label}</span>
    </motion.div>
  );
};

const Hero = () => {
  const stats = [
    { number: apps.filter(a => a.status === 'disponivel').length, label: 'Apps Disponíveis', delay: 0.05 },
    { number: apps.filter(a => a.status === 'desenvolvimento').length, label: 'Em Desenvolvimento', delay: 0.10 },
    { number: apps.filter(a => a.status === 'embreve').length, label: 'Em Breve', delay: 0.15 },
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

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center justify-center mb-12 sm:mb-16"
        >
          <a
            href="#aplicativos"
            className="group inline-flex items-center gap-2 bg-gradient-brand text-cta-foreground font-semibold rounded-md px-6 py-3 text-base transition-all duration-300 shadow-glow-orange hover:shadow-glow-orange-lg hover:-translate-y-0.5"
          >
            Ver Aplicativos
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <StatCard key={index} number={stat.number} label={stat.label} delay={stat.delay} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
