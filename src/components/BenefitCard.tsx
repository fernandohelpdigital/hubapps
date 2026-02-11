import { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { LucideProps } from 'lucide-react';

interface BenefitCardProps {
  icon: ComponentType<LucideProps>;
  title: string;
  description: string;
  index: number;
}

const BenefitCard = ({ icon: Icon, title, description, index }: BenefitCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-card rounded-2xl p-5 sm:p-8 border border-border
               hover:border-primary/30 transition-all duration-300
               active:scale-[0.98] sm:hover:-translate-y-1 hover:shadow-large group"
  >
    {/* Ícone */}
    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 
                    flex items-center justify-center mb-4 sm:mb-6
                    group-hover:bg-primary/20 transition-colors">
      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
    </div>
    
    {/* Título */}
    <h3 className="text-lg sm:text-xl font-bold text-card-foreground mb-2 sm:mb-3">
      {title}
    </h3>
    
    {/* Descrição */}
    <p className="text-muted-foreground leading-relaxed">
      {description}
    </p>
  </motion.div>
);

export default BenefitCard;
