import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Building, User, ExternalLink } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { App } from '@/types/app';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  app: App;
}

const LeadCaptureModal = ({ isOpen, onClose, app }: LeadCaptureModalProps) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (user) {
        // Usuário já logado - registrar interesse
        await registerInterest(user.id);
      } else {
        // Novo usuário - criar conta e registrar interesse
        // Generate cryptographically secure password
        const randomBytes = new Uint8Array(24);
        crypto.getRandomValues(randomBytes);
        const securePassword = Array.from(randomBytes, byte => byte.toString(16).padStart(2, '0')).join('') + 'A1!';
        
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: formData.email,
          password: securePassword,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: formData.fullName,
              phone: formData.phone,
              company_name: formData.companyName
            }
          }
        });

        if (authError) throw authError;

        if (authData.user) {
          await registerInterest(authData.user.id);
        }
      }

      toast.success('Interesse registrado com sucesso!');
      
      // Redirecionar se tiver URL
      if (app.url) {
        window.open(app.url, '_blank');
      } else if (app.whatsapp) {
        const whatsappUrl = `https://wa.me/${app.whatsapp}?text=Olá! Gostaria de saber mais sobre o app ${app.nome}`;
        window.open(whatsappUrl, '_blank');
      }
      
      onClose();
    } catch (error: any) {
      console.error('Error:', error);
      if (error.message?.includes('already registered')) {
        toast.error('Este email já está cadastrado. Faça login para continuar.');
      } else {
        toast.error(error.message || 'Erro ao processar. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const registerInterest = async (userId: string) => {
    const { error } = await supabase
      .from('app_interests')
      .upsert({
        user_id: userId,
        app_id: app.id,
        app_name: app.nome,
        interest_type: 'access_attempt',
        referrer: document.referrer || null
      }, {
        onConflict: 'user_id,app_id'
      });

    if (error) throw error;

    // Log de acesso
    await supabase.from('access_logs').insert({
      user_id: userId,
      action: 'app_interest',
      resource_type: 'app',
      resource_id: app.id.toString(),
      metadata: { app_name: app.nome }
    });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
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
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-card rounded-2xl shadow-large max-w-md w-full overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <ExternalLink className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-card-foreground">
                      Acessar {app.nome}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      Preencha seus dados para continuar
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {!user && (
                <>
                  {/* Nome */}
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Nome Completo *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background"
                        placeholder="Seu nome completo"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      E-mail *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background"
                        placeholder="seu@email.com"
                        required
                      />
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background"
                        placeholder="(11) 99999-9999"
                        required
                      />
                    </div>
                  </div>

                  {/* Empresa */}
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Empresa
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                   focus:border-primary focus:outline-none transition bg-background"
                        placeholder="Nome da empresa (opcional)"
                      />
                    </div>
                  </div>
                </>
              )}

              {user && (
                <div className="text-center py-4">
                  <p className="text-muted-foreground">
                    Você está logado. Clique abaixo para acessar o app.
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary-gradient py-3 disabled:opacity-50"
              >
                {loading ? 'Processando...' : 'Acessar Agora'}
              </button>

              {/* Termos */}
              <p className="text-center text-muted-foreground text-xs">
                Ao continuar, você concorda com nossos{' '}
                <a href="#" className="text-primary hover:underline">Termos de Uso</a>
                {' '}e{' '}
                <a href="#" className="text-primary hover:underline">Política de Privacidade</a>
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LeadCaptureModal;
