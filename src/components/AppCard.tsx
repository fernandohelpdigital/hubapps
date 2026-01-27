import { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { icons, LucideProps, Box, ArrowRight } from 'lucide-react';
import { App, statusConfig } from '@/types/app';

interface AppCardProps {
  app: App;
  index: number;
  onClick: () => void;
}

const AppCard = ({ app, index, onClick }: AppCardProps) => {
  // Dynamically get the icon component
  const IconComponent: ComponentType<LucideProps> = (icons as Record<string, ComponentType<LucideProps>>)[app.icone] || Box;
  const status = statusConfig[app.status];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onClick}
      className="group bg-card rounded-2xl p-6 shadow-soft card-hover cursor-pointer border border-border/50"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-label={`Ver detalhes de ${app.nome}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <IconComponent className="w-7 h-7 text-primary" />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status.className}`}>
          {status.label}
        </span>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
        {app.nome}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {app.descricao}
      </p>

      {/* Category */}
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 bg-secondary rounded-full text-xs font-medium text-secondary-foreground">
          {app.categoria}
        </span>
      </div>

      {/* Hover indicator */}
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Clique para detalhes</span>
        <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
      </div>
    </motion.article>
  );
};

export default AppCard;
