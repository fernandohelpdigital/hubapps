import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Building, User, Calculator, Loader2, Check, Users, Briefcase, ArrowLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLeadCapture, LeadData } from '@/hooks/useLeadCapture';
import { toast } from 'sonner';

interface Plan {
  id: string;
  name: string;
  priceValue: number;
}

interface NinjaOneLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: Plan | null;
}

const planPrices: Record<string, { min: number; max: number; price: number; visits: string }> = {
  starter: { min: 1, max: 50, price: 26.90, visits: '1 visita presencial/mês' },
  professional: { min: 51, max: 100, price: 22.90, visits: '3 visitas presenciais/mês' },
  enterprise: { min: 101, max: 999999, price: 18.90, visits: '5+ visitas presenciais/mês' },
};

const comoConheceuOptions = [
  { value: 'google', label: 'Google' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'indicacao', label: 'Indicação' },
  { value: 'evento', label: 'Evento' },
  { value: 'outro', label: 'Outro' },
];

const NinjaOneLeadModal = ({ isOpen, onClose, selectedPlan }: NinjaOneLeadModalProps) => {
  const { storedLead, isLoading, registerInterest } = useLeadCapture();
  const [isSuccess, setIsSuccess] = useState(false);
  // Start with calculator, ask for data only at the end
  const [step, setStep] = useState<'calculator' | 'form'>('calculator');

  const [formData, setFormData] = useState<LeadData & {
    cnpj: string;
    cargo: string;
    numeroLicencas: number;
    plano: string;
    comoConheceu: string;
    mensagem: string;
  }>({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    cnpj: '',
    cargo: '',
    numeroLicencas: selectedPlan?.id === 'starter' ? 25 : selectedPlan?.id === 'professional' ? 75 : 150,
    plano: selectedPlan?.id || 'starter',
    comoConheceu: '',
    mensagem: '',
  });

  // Pre-fill form with stored lead data
  useEffect(() => {
    if (storedLead) {
      setFormData(prev => ({
        ...prev,
        nome: storedLead.nome || '',
        email: storedLead.email || '',
        telefone: storedLead.telefone || '',
        empresa: storedLead.empresa || '',
      }));
    }
  }, [storedLead]);

  // Update plan when selectedPlan changes
  useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({
        ...prev,
        plano: selectedPlan.id,
        numeroLicencas: selectedPlan.id === 'starter' ? 25 : selectedPlan.id === 'professional' ? 75 : 150,
      }));
    }
  }, [selectedPlan]);

  // Auto-select plan based on license count
  useEffect(() => {
    const licencas = formData.numeroLicencas;
    let autoPlano = 'starter';
    if (licencas >= 101) autoPlano = 'enterprise';
    else if (licencas >= 51) autoPlano = 'professional';
    
    if (autoPlano !== formData.plano) {
      setFormData(prev => ({ ...prev, plano: autoPlano }));
    }
  }, [formData.numeroLicencas, formData.plano]);

  const calculatedTotal = useMemo(() => {
    const planInfo = planPrices[formData.plano];
    if (!planInfo) return 0;
    return formData.numeroLicencas * planInfo.price;
  }, [formData.numeroLicencas, formData.plano]);

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const formatCNPJ = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`;
    if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
    if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12, 14)}`;
  };

  const validateForm = () => {
    if (!formData.nome.trim() || formData.nome.length < 2) {
      toast.error('Por favor, informe seu nome completo');
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Por favor, informe um e-mail válido');
      return false;
    }
    const phoneDigits = formData.telefone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      toast.error('Por favor, informe um WhatsApp válido');
      return false;
    }
    if (!formData.empresa.trim()) {
      toast.error('Por favor, informe o nome da empresa');
      return false;
    }
    return true;
  };

  const handleGetDiagnosis = () => {
    if (formData.numeroLicencas < 1) {
      toast.error('Informe a quantidade de licenças');
      return;
    }
    setStep('form');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const additionalMetadata = {
      cnpj: formData.cnpj || null,
      cargo: formData.cargo || null,
      numeroLicencas: formData.numeroLicencas,
      planoSelecionado: formData.plano,
      valorCalculado: calculatedTotal,
      visitasPresenciais: planPrices[formData.plano]?.visits || '',
      comoConheceu: formData.comoConheceu || null,
      mensagem: formData.mensagem || null,
      source: 'ninjaone_landing',
    };

    const result = await registerInterest(
      {
        nome: formData.nome,
        email: formData.email,
        telefone: formData.telefone,
        empresa: formData.empresa,
      },
      100,
      'NinjaOne',
      additionalMetadata
    );

    if (result.success) {
      setIsSuccess(true);
      toast.success('Solicitação enviada com sucesso!');
    } else {
      toast.error(result.error || 'Erro ao enviar. Tente novamente.');
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setStep('calculator');
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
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
          className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-card rounded-t-2xl sm:rounded-2xl shadow-large max-w-lg w-full max-h-[90vh] overflow-hidden"
          >
            {/* Mobile drag handle */}
            <div className="sm:hidden w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mt-3 mb-1" />

            {isSuccess ? (
              <div className="p-24px text-center">
                <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-2">
                  Obrigado pelo interesse!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Nossa equipe entrará em contato em até 24 horas úteis.
                </p>
                <button
                  onClick={handleClose}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="p-card sm:p-24px border-b border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-15px">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold text-card-foreground">
                          {step === 'calculator' ? 'Calculadora de Investimento' : 'Seus Dados'}
                        </h2>
                        <p className="text-muted-foreground text-body-sm sm:text-body-xs">
                          {step === 'calculator' 
                            ? 'Simule o custo para sua operação'
                            : 'Preencha para receber seu diagnóstico'}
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

                  {/* Progress indicator */}
                  <div className="flex gap-element mt-element">
                    <div className="h-1 flex-1 rounded-full bg-primary" />
                    <div className={`h-1 flex-1 rounded-full transition-colors ${step === 'form' ? 'bg-primary' : 'bg-border'}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-card sm:p-24px overflow-y-auto max-h-[calc(90vh-140px)] overscroll-contain">
                  {step === 'calculator' ? (
                    <div className="space-y-15px">
                      {/* Licenses and Plan */}
                      <div className="grid grid-cols-2 gap-15px">
                        <div>
                          <label className="block text-sm font-medium text-card-foreground mb-2">
                            Nº de Licenças *
                          </label>
                          <div className="relative">
                            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                              type="number"
                              min={1}
                              max={999999}
                              value={formData.numeroLicencas}
                              onChange={(e) => setFormData({ ...formData, numeroLicencas: parseInt(e.target.value) || 1 })}
                              className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                         focus:border-primary focus:outline-none transition bg-background
                                         text-card-foreground"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-card-foreground mb-2">
                            Plano
                          </label>
                          <Select
                            value={formData.plano}
                            onValueChange={(value) => setFormData({ ...formData, plano: value })}
                          >
                            <SelectTrigger className="h-[50px] bg-background">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="starter">Starter (1-50)</SelectItem>
                              <SelectItem value="professional">Professional (51-100)</SelectItem>
                              <SelectItem value="enterprise">Enterprise (101+)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Price Calculator */}
                      <div className="bg-primary/10 rounded-xl p-card">
                        <div className="flex items-center gap-2 mb-2">
                          <Calculator className="h-5 w-5 text-primary" />
                          <span className="font-medium text-card-foreground">Estimativa Mensal</span>
                        </div>
                        <div className="text-sm sm:text-base text-muted-foreground">
                          {formData.numeroLicencas} licenças × R$ {planPrices[formData.plano]?.price.toFixed(2)}
                        </div>
                        <div className="text-2xl sm:text-3xl font-bold text-primary mt-1">
                          R$ {calculatedTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}/mês
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          + {planPrices[formData.plano]?.visits}
                        </p>
                      </div>

                      {/* CNPJ and Cargo */}
                      <div className="grid grid-cols-2 gap-15px">
                        <div>
                          <label className="block text-sm font-medium text-card-foreground mb-2">
                            CNPJ
                          </label>
                          <input
                            type="text"
                            value={formData.cnpj}
                            onChange={(e) => setFormData({ ...formData, cnpj: formatCNPJ(e.target.value) })}
                            className="w-full px-4 py-3 border-2 border-border rounded-lg 
                                       focus:border-primary focus:outline-none transition bg-background
                                       text-card-foreground placeholder:text-muted-foreground"
                            placeholder="00.000.000/0000-00"
                            maxLength={18}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-card-foreground mb-2">
                            Cargo
                          </label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                              type="text"
                              value={formData.cargo}
                              onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                              className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                         focus:border-primary focus:outline-none transition bg-background
                                         text-card-foreground placeholder:text-muted-foreground"
                              placeholder="Gerente de TI"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Como conheceu */}
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          Como nos conheceu?
                        </label>
                        <Select
                          value={formData.comoConheceu}
                          onValueChange={(value) => setFormData({ ...formData, comoConheceu: value })}
                        >
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Selecione..." />
                          </SelectTrigger>
                          <SelectContent>
                            {comoConheceuOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* CTA - go to form */}
                      <button
                        type="button"
                        onClick={handleGetDiagnosis}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground 
                                   font-semibold py-3 rounded-lg transition-colors"
                      >
                        Acessar Diagnóstico
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-15px" autoComplete="on">
                      {/* Nome */}
                      <div>
                        <label htmlFor="ninja-name" className="block text-sm font-medium text-card-foreground mb-2">
                          Nome Completo *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            id="ninja-name"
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
                            autoFocus
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="ninja-email" className="block text-sm font-medium text-card-foreground mb-2">
                          E-mail Corporativo *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            id="ninja-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                       focus:border-primary focus:outline-none transition bg-background
                                       text-card-foreground placeholder:text-muted-foreground"
                            placeholder="joao@empresa.com.br"
                            required
                          />
                        </div>
                      </div>

                      {/* WhatsApp */}
                      <div>
                        <label htmlFor="ninja-phone" className="block text-sm font-medium text-card-foreground mb-2">
                          WhatsApp *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            id="ninja-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={formData.telefone}
                            onChange={(e) => setFormData({ ...formData, telefone: formatPhone(e.target.value) })}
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
                        <label htmlFor="ninja-company" className="block text-sm font-medium text-card-foreground mb-2">
                          Empresa *
                        </label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            id="ninja-company"
                            name="organization"
                            type="text"
                            autoComplete="organization"
                            value={formData.empresa}
                            onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 border-2 border-border rounded-lg 
                                       focus:border-primary focus:outline-none transition bg-background
                                       text-card-foreground placeholder:text-muted-foreground"
                            placeholder="Nome da empresa"
                            required
                          />
                        </div>
                      </div>

                      {storedLead && (
                        <p className="text-center text-muted-foreground text-body-sm">
                          ✓ Seus dados foram lembrados automaticamente
                        </p>
                      )}

                      {/* Buttons */}
                      <div className="flex gap-15px">
                        <button
                          type="button"
                          onClick={() => setStep('calculator')}
                          className="flex items-center justify-center gap-2 flex-1 border-2 border-border text-card-foreground font-semibold 
                                     py-3 rounded-lg hover:bg-secondary transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Voltar
                        </button>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground 
                                     font-semibold py-3 rounded-lg transition-colors disabled:opacity-50
                                     flex items-center justify-center gap-2"
                        >
                          {isLoading ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Enviando...
                            </>
                          ) : (
                            'Enviar Solicitação'
                          )}
                        </button>
                      </div>

                      {/* Terms */}
                      <p className="text-center text-muted-foreground text-body-sm">
                        Ao enviar, você concorda com nossos{' '}
                        <a href="/ninjaone/termos" className="text-primary hover:underline">
                          Termos
                        </a>
                        {' '}e{' '}
                        <a href="/ninjaone/privacidade" className="text-primary hover:underline">
                          Privacidade
                        </a>
                      </p>
                    </form>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NinjaOneLeadModal;
