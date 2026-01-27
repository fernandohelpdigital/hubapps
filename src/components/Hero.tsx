import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { apps } from '@/data/apps';
import logoBranca from '@/assets/logo-branca.png';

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
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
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
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bg-dark-foreground/10 backdrop-blur border border-dark-foreground/20 
                 rounded-2xl p-8 hover:bg-dark-foreground/15 transition-all duration-300
                 hover:-translate-y-1 cursor-default"
    >
      <span className="text-5xl md:text-6xl font-bold text-primary font-logo block mb-2">
        {count}
      </span>
      <span className="text-lg font-semibold text-dark-foreground/90">
        {label}
      </span>
    </motion.div>
  );
};

const Hero = () => {
  // Calculate stats from apps data
  const stats = [
    { 
      number: apps.filter(app => app.status === 'disponivel').length, 
      label: 'Apps Disponíveis', 
      delay: 0.1 
    },
    { 
      number: apps.filter(app => app.status === 'desenvolvimento').length, 
      label: 'Em Desenvolvimento', 
      delay: 0.2 
    },
    { 
      number: apps.filter(app => app.status === 'embreve').length, 
      label: 'Em Breve', 
      delay: 0.3 
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      {/* Background overlays */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-success rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative section-container pt-32 pb-20 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo grande e destaque no hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <img 
              src={logoBranca} 
              alt="HelpDigital" 
              className="w-64 sm:w-80 md:w-96 lg:w-[28rem] h-auto mx-auto"
            />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark-foreground mb-6 leading-tight tracking-tight"
          >
            Seu Hub de Aplicativos para{' '}
            <span className="text-primary">Conquistar Clientes</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-dark-foreground/90 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Ferramentas digitais exclusivas para franqueados HelpDigital 
            transformarem atendimentos em contratos
          </motion.p>

          {/* Stats Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                number={stat.number}
                label={stat.label}
                delay={stat.delay}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
