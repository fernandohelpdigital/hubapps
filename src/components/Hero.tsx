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
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 bg-gradient-to-b from-[hsl(220,45%,18%)] via-[hsl(217,55%,28%)] to-[hsl(210,40%,55%)] text-white">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl sm:text-5xl md:text-display font-extrabold text-white leading-[1.1] tracking-tight mb-5"
        >
          Seu Hub de Aplicativos para{' '}
          <span className="text-brand-orange">Conquistar Clientes</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-base sm:text-subheading text-white/95 max-w-[640px] mx-auto mb-8 leading-relaxed"
        >
          Ferramentas digitais exclusivas para franqueados HelpDigital
          transformarem atendimentos em contratos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12 sm:mb-16"
        >
          <a
            href="#aplicativos"
            className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-cta-foreground font-semibold rounded-md px-[17px] py-[7px] transition-colors"
          >
            Ver Aplicativos <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            to="/ia-sob-demanda"
            className="inline-flex items-center gap-2 bg-white/10 border border-white/30 hover:bg-white/20 text-white font-semibold rounded-md px-[17px] py-[7px] transition-colors backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4" /> IA sob demanda
          </Link>
          <a
            href="#sobre"
            className="text-[18px] font-semibold text-white/90 hover:text-brand-orange transition-colors"
          >
            Saber mais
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
