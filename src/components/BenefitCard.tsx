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
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className="bg-card rounded-lg p-card transition-shadow duration-200 hover:shadow-things"
  >
    <div className="w-11 h-11 rounded-sm bg-primary flex items-center justify-center mb-15px">
      <Icon className="w-5 h-5 text-primary-foreground" />
    </div>
    <h3 className="text-subheading font-bold text-foreground mb-6px">{title}</h3>
    <p className="text-body text-muted-foreground">{description}</p>
  </motion.div>
);

export default BenefitCard;
