import { ComponentType } from 'react';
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

  // CSS-only staggered fade-in — evita IntersectionObserver por card e reflow do framer-motion
  const animationDelay = `${Math.min(index, 8) * 40}ms`;

  return (
    <div
      style={{ animationDelay }}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalhes de ${app.nome}`}
      className="card-lift bg-card rounded-lg p-card cursor-pointer
                 shadow-things hover:shadow-lift group relative h-full flex flex-col
                 animate-fade-in opacity-0 [animation-fill-mode:forwards] [will-change:opacity,transform]
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {/* Icon — Brand Orange square, 3px radius, leve scale on group hover */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-sm bg-gradient-brand
                      flex items-center justify-center text-brand-orange-foreground mb-15px
                      shadow-glow-orange group-icon">
        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
      </div>

      {/* Header */}
      <div className="flex justify-between items-start gap-element mb-6px">
        <h3 className="text-subheading font-bold text-foreground group-hover:text-navy transition-colors">
          {app.nome}
        </h3>
        <span className={`${status.className} text-caption-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md whitespace-nowrap`}>
          {status.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-body text-muted-foreground mb-10px flex-1">
        {app.descricao}
      </p>

      {/* Demo availability hint — navy on light surface */}
      {app.demoUrl && (
        <div className="inline-flex items-center gap-1.5 mb-10px self-start text-body-xs font-semibold text-navy bg-background border border-border px-2.5 py-1 rounded-md">
          <PlayCircle className="w-3.5 h-3.5" />
          Acesso de demonstração disponível
        </div>
      )}

      {/* Category + Actions */}
      <div className="flex items-center justify-between gap-element flex-wrap mt-auto">
        <span className="inline-block px-3 py-1 bg-background border border-border rounded-md text-body-xs font-semibold text-graphite">
          {app.categoria}
        </span>
        <div className="flex items-center gap-15px">
          {app.demoUrl && (
            <a
              href={app.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-brand-orange transition-colors py-2 -my-2 px-1 -mx-1"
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
              className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-brand-orange transition-colors py-2 -my-2 px-1 -mx-1"
            >
              Saiba Mais <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppCard;
