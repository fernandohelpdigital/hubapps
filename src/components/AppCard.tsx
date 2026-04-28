import { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { icons, LucideProps, Box, ArrowRight, PlayCircle } from 'lucide-react';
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
      className="bg-surface rounded-2xl p-5 sm:p-8 cursor-pointer border border-border/50 
                 hover:border-primary/20 transition-all duration-300 active:scale-[0.98] sm:hover:-translate-y-2
                 hover:shadow-large group relative overflow-hidden"
    >
      {/* Top colored line - appears on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary 
                      scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />

      {/* Icon */}
      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-primary-dark 
                      flex items-center justify-center text-primary-foreground mb-4 sm:mb-6
                      group-hover:scale-105 transition-transform">
        <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
      </div>

      {/* Header with name and badge */}
      <div className="flex justify-between items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
        <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {app.nome}
        </h3>
        <span className={`${status.className} text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap`}>
          {status.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
        {app.descricao}
      </p>

      {/* Demo availability hint */}
      {app.demoUrl && (
        <div className="inline-flex items-center gap-1.5 mb-3 sm:mb-4 text-xs font-semibold text-primary-dark bg-primary/10 px-3 py-1 rounded-full">
          <PlayCircle className="w-3.5 h-3.5" />
          Acesso de demonstração disponível
        </div>
      )}

      {/* Category + Actions */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-block px-4 py-2 bg-secondary rounded-full text-sm font-semibold text-muted-foreground">
          {app.categoria}
        </span>
        <div className="flex items-center gap-3">
          {app.demoUrl && (
            <a
              href={app.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-dark hover:underline transition-colors"
            >
              <PlayCircle className="w-4 h-4" /> Demo
            </a>
          )}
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
      </div>
    </motion.div>
  );
};

export default AppCard;
