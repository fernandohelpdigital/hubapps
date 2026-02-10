import { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { icons, LucideProps, Box, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { App, statusConfig } from '@/types/app';

interface AppCardProps {
  app: App;
  index: number;
  onClick: () => void;
}

const AppCard = ({ app, index, onClick }: AppCardProps) => {
  const IconComponent: ComponentType<LucideProps> = (icons as Record<string, ComponentType<LucideProps>>)[app.icone] || Box;
  const status = statusConfig[app.status];
  const navigate = useNavigate();
  const hasInternalPage = app.url?.startsWith('/');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalhes de ${app.nome}`}
      className="bg-surface rounded-2xl p-8 cursor-pointer border border-border/50 
                 hover:border-primary/20 transition-all duration-300 hover:-translate-y-2
                 hover:shadow-large group relative overflow-hidden"
    >
      {/* Top colored line - appears on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary 
                      scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />

      {/* Icon */}
      <div className="w-16 h-16 rounded-xl bg-primary-dark 
                      flex items-center justify-center text-primary-foreground mb-6
                      group-hover:scale-105 transition-transform">
        <IconComponent size={32} />
      </div>

      {/* Header with name and badge */}
      <div className="flex justify-between items-start gap-3 mb-4">
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {app.nome}
        </h3>
        <span className={`${status.className} text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap`}>
          {status.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed mb-4">
        {app.descricao}
      </p>

      {/* Category + Saiba Mais */}
      <div className="flex items-center justify-between">
        <span className="inline-block px-4 py-2 bg-secondary rounded-full text-sm font-semibold text-muted-foreground">
          {app.categoria}
        </span>
        {hasInternalPage && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(app.url!);
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline transition-colors"
          >
            Saiba Mais <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default AppCard;
