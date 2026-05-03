import { motion } from 'framer-motion';
import { Rocket, Shield, Users, Zap, HeadphonesIcon, TrendingUp, Smartphone, Clock, Award } from 'lucide-react';
import BenefitCard from './BenefitCard';

const benefits = [
  { icon: Rocket, title: 'Inovação Constante', description: 'Aplicativos atualizados com as últimas tecnologias e tendências do mercado.' },
  { icon: Shield, title: 'Segurança Garantida', description: 'Seus dados protegidos com criptografia de ponta e backups automáticos.' },
  { icon: Users, title: 'Suporte Dedicado', description: 'Equipe especializada pronta para ajudar você a tirar o máximo de cada ferramenta.' },
  { icon: Zap, title: 'Alta Performance', description: 'Aplicativos leves e rápidos que funcionam em qualquer dispositivo sem travar.' },
  { icon: HeadphonesIcon, title: 'Atendimento 24/7', description: 'Suporte técnico disponível a qualquer hora para resolver dúvidas e problemas.' },
  { icon: TrendingUp, title: 'Aumento de Vendas', description: 'Ferramentas desenhadas para converter mais orçamentos em contratos fechados.' },
  { icon: Smartphone, title: 'Mobile First', description: 'Todos os apps funcionam perfeitamente no celular, tablet ou computador.' },
  { icon: Clock, title: 'Economia de Tempo', description: 'Automatize tarefas repetitivas e foque no que realmente importa: seus clientes.' },
  { icon: Award, title: 'Exclusivo Franqueados', description: 'Ferramentas desenvolvidas especialmente para a realidade dos franqueados HelpDigital.' },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="bg-background py-section sm:py-20">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-display font-extrabold text-foreground mb-3"
          >
            Por que a <span className="text-gradient-brand">HelpDigital</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-subheading text-muted-foreground"
          >
            Ferramentas exclusivas que transformam seu negócio
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={benefit.title}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
