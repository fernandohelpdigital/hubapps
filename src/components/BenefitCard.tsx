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
    className="bg-card rounded-2xl p-8 border border-border
               hover:border-primary/30 transition-all duration-300
               hover:-translate-y-1 hover:shadow-large group"
  >
    {/* Ícone */}
    <div className="w-14 h-14 rounded-xl bg-primary/10 
                    flex items-center justify-center mb-6
                    group-hover:bg-primary/20 transition-colors">
      <Icon className="w-7 h-7 text-primary" />
    </div>
    
    {/* Título */}
    <h3 className="text-xl font-bold text-card-foreground mb-3">
      {title}
    </h3>
    
    {/* Descrição */}
    <p className="text-muted-foreground leading-relaxed">
      {description}
    </p>
  </motion.div>
);

export default BenefitCard;
