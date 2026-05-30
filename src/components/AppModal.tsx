import { ComponentType, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { icons, LucideProps, Box, X, ExternalLink, MessageCircle, Users, Wrench, Target, Monitor, Copy, Check } from 'lucide-react';
import { App, statusConfig } from '@/types/app';

interface AppModalProps {
  app: App | null;
  isOpen: boolean;
  onClose: () => void;
  onAccessApp?: (app: App) => void;
}

const AppModal = ({ app, isOpen, onClose, onAccessApp }: AppModalProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  // Trap focus + Escape to close + restore focus on close
  useEffect(() => {
    if (!isOpen) return;
    previouslyFocused.current = document.activeElement as HTMLElement;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!app) return null;

  const IconComponent: ComponentType<LucideProps> = (icons as Record<string, ComponentType<LucideProps>>)[app.icone] || Box;
  const status = statusConfig[app.status];

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleAccessClick = () => {
    if (onAccessApp) {
      onAccessApp(app);
    }
  };

  const formatWhatsAppLink = (number: string) => {
    return `https://wa.me/${number}?text=Olá! Gostaria de saber mais sobre o app ${app.nome}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 [will-change:opacity]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="relative bg-card rounded-t-2xl sm:rounded-2xl shadow-large max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-hidden flex flex-col [will-change:transform,opacity] [contain:layout_paint]"
          >
            {/* Decorative gradient accent strip */}
            <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1 bg-gradient-brand" />

            {/* Drag handle for mobile */}
            <div className="sm:hidden w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mt-3 mb-1" />
            
            <div className="p-card sm:p-24px border-b border-border flex items-start justify-between gap-15px">
              <div className="flex items-center gap-15px">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-sm bg-gradient-brand flex items-center justify-center flex-shrink-0 shadow-glow-orange">
                  <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-brand-orange-foreground" />
                </div>
                <div>
                  <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-card-foreground">
                    {app.nome}
                  </h2>
                  <div className="flex items-center gap-element mt-element">
                    <span className={`px-3 py-1 rounded-full text-caption-xs font-semibold ${status.className}`}>
                      {status.label}
                    </span>
                    <span className="px-3 py-1 bg-secondary rounded-full text-caption-xs font-medium text-secondary-foreground">
                      {app.categoria}
                    </span>
                  </div>
                </div>
              </div>
              <button
                ref={closeBtnRef}
                onClick={onClose}
                className="p-3 -m-1 hover:bg-secondary rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Content — flex-1 garante scroll interno consistente */}
            <div className="p-card sm:p-24px overflow-y-auto flex-1 overscroll-contain">
              <p className="text-muted-foreground leading-relaxed mb-30px whitespace-pre-line">
                {app.descricaoCompleta}
              </p>

              {/* Info sections */}
              <div className="space-y-24px">
                <div className="bg-secondary/50 rounded-xl p-card">
                  <div className="flex items-center gap-15px mb-10px">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-card-foreground">Para quem é?</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-8">
                    {app.paraQuemE}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-card">
                  <div className="flex items-center gap-15px mb-10px">
                    <Wrench className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-card-foreground">O que faz?</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-8">
                    {app.oqueFaz}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-card">
                  <div className="flex items-center gap-15px mb-10px">
                    <Target className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-card-foreground">Como conseguir clientes?</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-8">
                    {app.comoConseguirClientes}
                  </p>
                </div>

                {/* Demo credentials */}
                {app.demoUrl && app.demoUser && (
                  <div className="bg-accent/30 border border-accent rounded-xl p-card mt-24px">
                    <div className="flex items-center gap-15px mb-10px">
                      <Monitor className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold text-card-foreground">Acessar Demo</h3>
                    </div>
                    <div className="space-y-element pl-8">
                      <div className="flex items-center justify-between bg-background/80 rounded-lg px-3 py-2">
                        <div>
                          <span className="text-body-sm text-muted-foreground">Usuário</span>
                          <p className="text-sm font-medium text-card-foreground">{app.demoUser}</p>
                        </div>
                        <button onClick={() => copyToClipboard(app.demoUser!, 'user')} className="p-2.5 hover:bg-secondary rounded-md transition-colors">
                          {copiedField === 'user' ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                        </button>
                      </div>
                      <div className="flex items-center justify-between bg-background/80 rounded-lg px-3 py-2">
                        <div>
                          <span className="text-body-sm text-muted-foreground">Senha</span>
                          <p className="text-sm font-medium text-card-foreground">{app.demoPassword}</p>
                        </div>
                        <button onClick={() => copyToClipboard(app.demoPassword!, 'pass')} className="p-2.5 hover:bg-secondary rounded-md transition-colors">
                          {copiedField === 'pass' ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                        </button>
                      </div>
                      <a
                        href={app.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-element mt-element text-sm font-semibold text-primary hover:underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Abrir Demo
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer — sticky no fim do flex container */}
            <div className="p-card sm:p-24px border-t border-border bg-secondary/30 flex flex-col sm:flex-row gap-15px safe-area-bottom">
              {app.status === 'disponivel' && (
                <button
                  onClick={handleAccessClick}
                  className="btn-primary-gradient group justify-center gap-2 flex-1 hover:shadow-glow-orange-lg"
                >
                  <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  {app.ctaLabel ?? 'Acessar Aplicativo'}
                </button>
              )}
              {app.whatsapp && (
                <a
                  href={formatWhatsAppLink(app.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp group justify-center flex-1 hover:shadow-glow-orange-lg"
                >
                  <MessageCircle className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                  Falar no WhatsApp
                </a>
              )}
              {app.status !== 'disponivel' && !app.whatsapp && (
                <button
                  disabled
                  className="flex-1 px-6 py-3 bg-muted text-muted-foreground font-semibold rounded-md cursor-not-allowed"
                >
                  Em breve disponível
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppModal;
