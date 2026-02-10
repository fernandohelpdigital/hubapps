import { ComponentType, useState } from 'react';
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
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-card rounded-2xl shadow-large max-w-2xl w-full max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 id="modal-title" className="text-2xl font-bold text-card-foreground">
                    {app.nome}
                  </h2>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status.className}`}>
                      {status.label}
                    </span>
                    <span className="px-3 py-1 bg-secondary rounded-full text-xs font-medium text-secondary-foreground">
                      {app.categoria}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              <p className="text-muted-foreground leading-relaxed mb-8">
                {app.descricaoCompleta}
              </p>

              {/* Info sections */}
              <div className="space-y-6">
                <div className="bg-secondary/50 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-card-foreground">Para quem é?</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-8">
                    {app.paraQuemE}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Wrench className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-card-foreground">O que faz?</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-8">
                    {app.oqueFaz}
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-card-foreground">Como conseguir clientes?</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pl-8">
                    {app.comoConseguirClientes}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border bg-secondary/30 flex flex-col sm:flex-row gap-3">
              {app.status === 'disponivel' && (
                <button
                  onClick={handleAccessClick}
                  className="btn-primary-gradient flex items-center justify-center gap-2 flex-1"
                >
                  <ExternalLink className="w-4 h-4" />
                  Acessar Aplicativo
                </button>
              )}
              {app.whatsapp && (
                <a
                  href={formatWhatsAppLink(app.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp flex items-center justify-center gap-2 flex-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  Falar no WhatsApp
                </a>
              )}
              {app.status !== 'disponivel' && !app.whatsapp && (
                <button
                  disabled
                  className="flex-1 px-6 py-3 bg-muted text-muted-foreground font-semibold rounded-lg cursor-not-allowed"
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
