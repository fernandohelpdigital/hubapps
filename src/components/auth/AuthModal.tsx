import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Phone, Building, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
  onSuccess?: () => void;
}

const AuthModal = ({ isOpen, onClose, initialMode = 'login', onSuccess }: AuthModalProps) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const { signIn, signUp, resetPassword } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    companyName: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'forgot') {
        const { error } = await resetPassword(formData.email);
        if (error) throw error;
        setResetEmailSent(true);
        toast.success('E-mail de recuperação enviado!');
        return;
      }
      
      if (mode === 'login') {
        const { error } = await signIn(formData.email, formData.password);
        if (error) throw error;
        toast.success('Login realizado com sucesso!');
      } else {
        if (!formData.fullName.trim()) {
          throw new Error('Nome completo é obrigatório');
        }
        const { error } = await signUp(formData.email, formData.password, {
          full_name: formData.fullName,
          phone: formData.phone || undefined,
          company_name: formData.companyName || undefined
        });
        if (error) throw error;
        toast.success('Conta criada com sucesso!');
      }
      onSuccess?.();
      onClose();
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(error.message || 'Erro ao processar. Tente novamente.');
    } finally {
      setLoading(false);
    }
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
            <div className="p-card sm:p-24px border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-element">
                {mode === 'forgot' && (
                  <button
                    onClick={() => {
                      setMode('login');
                      setResetEmailSent(false);
                    }}
                    className="p-2 hover:bg-secondary rounded-lg transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                  </button>
                )}
                <div>
                  <h2 className="text-2xl font-bold text-card-foreground">
                    {mode === 'login' ? 'Entrar' : mode === 'signup' ? 'Criar Conta' : 'Recuperar Senha'}
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    {mode === 'login' 
                      ? 'Acesse sua conta para continuar' 
                      : mode === 'signup'
                      ? 'Preencha seus dados para se cadastrar'
                      : 'Enviaremos um link para redefinir sua senha'
                    }
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-3 -m-1 hover:bg-secondary rounded-md transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-card sm:p-24px space-y-15px">
              {/* Forgot Password - Email Sent Success */}
              {mode === 'forgot' && resetEmailSent ? (
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">
                    E-mail enviado!
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Verifique sua caixa de entrada e clique no link para redefinir sua senha.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setResetEmailSent(false);
                    }}
                    className="text-primary font-semibold hover:underline"
                  >
                    Voltar ao login
                  </button>
                </div>
              ) : (
                <>
                  {mode === 'signup' && (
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

                      {/* Telefone */}
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          WhatsApp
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

                  {/* Senha - apenas para login e signup */}
                  {mode !== 'forgot' && (
                    <div>
                      <label className="block text-sm font-medium text-card-foreground mb-2">
                        Senha *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})}
                          className="w-full pl-11 pr-12 py-3 border-2 border-border rounded-lg 
                                     focus:border-primary focus:outline-none transition bg-background"
                          placeholder="Sua senha"
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Esqueceu a senha - apenas no login */}
                  {mode === 'login' && (
                    <div className="text-right">
                      <button
                        type="button"
                        onClick={() => setMode('forgot')}
                        className="text-sm text-primary hover:underline"
                      >
                        Esqueceu a senha?
                      </button>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary-gradient py-3 disabled:opacity-50"
                  >
                    {loading 
                      ? 'Processando...' 
                      : mode === 'login' 
                      ? 'Entrar' 
                      : mode === 'signup' 
                      ? 'Criar Conta'
                      : 'Enviar Link de Recuperação'
                    }
                  </button>

                  {/* Toggle mode */}
                  {mode !== 'forgot' && (
                    <p className="text-center text-muted-foreground text-sm">
                      {mode === 'login' ? (
                        <>
                          Não tem conta?{' '}
                          <button
                            type="button"
                            onClick={() => setMode('signup')}
                            className="text-primary font-semibold hover:underline"
                          >
                            Cadastre-se
                          </button>
                        </>
                      ) : (
                        <>
                          Já tem conta?{' '}
                          <button
                            type="button"
                            onClick={() => setMode('login')}
                            className="text-primary font-semibold hover:underline"
                          >
                            Entrar
                          </button>
                        </>
                      )}
                    </p>
                  )}
                </>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
