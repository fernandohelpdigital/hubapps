import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Building, User, ExternalLink, Loader2, Check } from 'lucide-react';
import { useLeadCapture, LeadData } from '@/hooks/useLeadCapture';
import { toast } from 'sonner';
import { App } from '@/types/app';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  app: App;
}

const LeadCaptureModal = ({ isOpen, onClose, app }: LeadCaptureModalProps) => {
  const { storedLead, isLoading, registerInterest, hasInterestIn } = useLeadCapture();
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState<LeadData>({
    nome: '',
    email: '',
    telefone: '',
    empresa: ''
  });

  // Pre-fill form with stored lead data
  useEffect(() => {
    if (storedLead) {
      setFormData({
        nome: storedLead.nome || '',
        email: storedLead.email || '',
        telefone: storedLead.telefone || '',
        empresa: storedLead.empresa || ''
      });
    }
  }, [storedLead]);

  // Check if already has interest - auto-redirect
  useEffect(() => {
    if (isOpen && storedLead && hasInterestIn(app.nome)) {
      // User already registered for this app - just redirect
      if (app.url) {
        window.open(app.url, '_blank');
      } else if (app.whatsapp) {
        const whatsappUrl = `https://wa.me/${app.whatsapp}?text=Olá! Gostaria de saber mais sobre o app ${app.nome}`;
        window.open(whatsappUrl, '_blank');
      }
      onClose();
    }
  }, [isOpen, storedLead, hasInterestIn, app, onClose]);

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhone(value);
    setFormData(prev => ({ ...prev, telefone: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!formData.nome.trim() || formData.nome.length < 2) {
      toast.error('Por favor, informe seu nome completo');
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Por favor, informe um e-mail válido');
      return;
    }

    const phoneDigits = formData.telefone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      toast.error('Por favor, informe um WhatsApp válido');
      return;
    }

    const result = await registerInterest(formData, app.id, app.nome);

    if (result.success) {
      setIsSuccess(true);
      toast.success('Dados salvos com sucesso!');
      
      // Auto-redirect after short delay
      setTimeout(() => {
        if (app.url) {
          window.open(app.url, '_blank');
        } else if (app.whatsapp) {
          const whatsappUrl = `https://wa.me/${app.whatsapp}?text=Olá! Gostaria de saber mais sobre o app ${app.nome}`;
          window.open(whatsappUrl, '_blank');
        }
        handleClose();
      }, 1500);
    } else {
      toast.error(result.error || 'Erro ao processar. Tente novamente.');
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  // If already registered for this app, don't show modal
  if (storedLead && hasInterestIn(app.nome)) {
    return null;
  }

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
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-card rounded-2xl shadow-large max-w-md w-full overflow-hidden"
          >
            {isSuccess ? (
              // Success State
              <div className="p-24px text-center">
                <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-2">
                  Tudo pronto!
                </h3>
                <p className="text-muted-foreground">
                  Redirecionando você...
                </p>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="p-card sm:p-24px border-b border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-15px">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <ExternalLink className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-card-foreground">
                          Acessar {app.nome}
                        </h2>
                        <p className="text-muted-foreground text-sm">
                          {storedLead 
                            ? 'Confirme seus dados para continuar' 
                            : 'Preencha seus dados para continuar'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleClose}
                      className="p-3 -m-1 hover:bg-secondary rounded-md transition-colors"
                      aria-label="Fechar"
                    >
                      <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-card sm:p-24px space-y-15px" autoComplete="on">
                  {/* Nome */}
                  <div>
                    <label htmlFor="lead-name" className="block text-sm font-medium text-card-foreground mb-2">
                      Nome Completo *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background
                                   text-card-foreground placeholder:text-muted-foreground"
                        placeholder="Seu nome completo"
                        required
                        autoFocus={!storedLead}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="lead-email" className="block text-sm font-medium text-card-foreground mb-2">
                      E-mail *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background
                                   text-card-foreground placeholder:text-muted-foreground"
                        placeholder="seu@email.com"
                        required
                      />
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label htmlFor="lead-phone" className="block text-sm font-medium text-card-foreground mb-2">
                      WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.telefone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background
                                   text-card-foreground placeholder:text-muted-foreground"
                        placeholder="(11) 99999-9999"
                        maxLength={15}
                        required
                      />
                    </div>
                  </div>

                  {/* Empresa */}
                  <div>
                    <label htmlFor="lead-company" className="block text-sm font-medium text-card-foreground mb-2">
                      Empresa
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        id="lead-company"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background
                                   text-card-foreground placeholder:text-muted-foreground"
                        placeholder="Nome da empresa (opcional)"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground 
                               font-semibold py-3 rounded-lg transition-all duration-200 
                               disabled:opacity-50 disabled:cursor-not-allowed
                               flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      'Acessar Agora'
                    )}
                  </button>

                  {/* Termos */}
                  <p className="text-center text-muted-foreground text-body-sm">
                    Ao continuar, você concorda com nossos{' '}
                    <a href="/termos" className="text-primary hover:underline">
                      Termos de Uso
                    </a>
                    {' '}e{' '}
                    <a href="/privacidade" className="text-primary hover:underline">
                      Política de Privacidade
                    </a>
                  </p>

                  {/* Hint for returning users */}
                  {storedLead && (
                    <p className="text-center text-muted-foreground text-body-sm mt-2">
                      ✓ Seus dados foram lembrados automaticamente
                    </p>
                  )}
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LeadCaptureModal;
