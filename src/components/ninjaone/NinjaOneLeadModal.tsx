import { useState, useMemo, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, Check, Calculator } from 'lucide-react';
import { z } from 'zod';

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

const leadSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  email: z.string().email('Email inválido').max(255),
  telefone: z.string().min(10, 'Telefone inválido').max(20),
  empresa: z.string().min(2, 'Nome da empresa é obrigatório').max(100),
  cnpj: z.string().optional(),
  cargo: z.string().optional(),
  numeroLicencas: z.number().min(1, 'Mínimo de 1 licença').max(999999),
  plano: z.string().min(1, 'Selecione um plano'),
  comoConheceu: z.string().optional(),
  mensagem: z.string().max(1000).optional(),
  aceitaComunicacao: z.boolean(),
  aceitaTermos: z.boolean().refine(val => val === true, 'Você deve aceitar os termos'),
});

type LeadFormData = z.infer<typeof leadSchema>;

const planPrices: Record<string, { min: number; max: number; price: number }> = {
  starter: { min: 1, max: 50, price: 18.90 },
  professional: { min: 51, max: 100, price: 15.90 },
  enterprise: { min: 101, max: 999999, price: 12.90 },
};

const comoConheceuOptions = [
  { value: 'google', label: 'Google' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'indicacao', label: 'Indicação' },
  { value: 'evento', label: 'Evento' },
  { value: 'outro', label: 'Outro' },
];

const NinjaOneLeadModal = ({ isOpen, onClose, selectedPlan }: NinjaOneLeadModalProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});

  const [formData, setFormData] = useState<LeadFormData>({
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
    aceitaComunicacao: true,
    aceitaTermos: false,
  });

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
  }, [formData.numeroLicencas]);

  const calculatedTotal = useMemo(() => {
    const planInfo = planPrices[formData.plano];
    if (!planInfo) return 0;
    return formData.numeroLicencas * planInfo.price;
  }, [formData.numeroLicencas, formData.plano]);

  const handleInputChange = (field: keyof LeadFormData, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = leadSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof LeadFormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof LeadFormData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // First, create anonymous user session or use existing
      const { data: session } = await supabase.auth.getSession();
      let userId = session?.session?.user?.id;

      if (!userId) {
        // Sign in anonymously for lead capture
        const { data: authData, error: authError } = await supabase.auth.signInAnonymously();
        if (authError) throw authError;
        userId = authData.user?.id;
      }

      if (!userId) {
        throw new Error('Não foi possível criar sessão');
      }

      // Store lead in app_interests table
      const { error } = await supabase.from('app_interests').insert({
        user_id: userId,
        app_id: 100, // NinjaOne special ID
        app_name: 'NinjaOne',
        interest_type: 'demo_request',
        metadata: {
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          empresa: formData.empresa,
          cnpj: formData.cnpj || null,
          cargo: formData.cargo || null,
          numeroLicencas: formData.numeroLicencas,
          planoSelecionado: formData.plano,
          valorCalculado: calculatedTotal,
          comoConheceu: formData.comoConheceu || null,
          mensagem: formData.mensagem || null,
          aceitaComunicacao: formData.aceitaComunicacao,
          source: 'ninjaone_landing',
        },
      });

      if (error) throw error;

      setIsSuccess(true);
      toast({
        title: 'Solicitação enviada!',
        description: 'Nossa equipe entrará em contato em até 24 horas.',
      });
    } catch (error) {
      console.error('Error submitting lead:', error);
      toast({
        title: 'Erro ao enviar',
        description: 'Tente novamente mais tarde.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      empresa: '',
      cnpj: '',
      cargo: '',
      numeroLicencas: 25,
      plano: 'starter',
      comoConheceu: '',
      mensagem: '',
      aceitaComunicacao: true,
      aceitaTermos: false,
    });
    setErrors({});
    onClose();
  };

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-[hsl(var(--ninjaone-secondary))]/20 flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-[hsl(var(--ninjaone-secondary))]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Obrigado pelo interesse!</h3>
            <p className="text-muted-foreground mb-6">
              Nossa equipe entrará em contato em até 24 horas úteis.
            </p>
            <Button onClick={handleClose} className="bg-[hsl(var(--ninjaone-primary))] hover:bg-[hsl(var(--ninjaone-primary))]/90">
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Solicite uma Proposta Personalizada</DialogTitle>
          <DialogDescription>
            Preencha os dados abaixo e nossa equipe entrará em contato.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="nome">Nome Completo *</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) => handleInputChange('nome', e.target.value)}
                placeholder="João Silva"
                className={errors.nome ? 'border-destructive' : ''}
              />
              {errors.nome && <p className="text-xs text-destructive mt-1">{errors.nome}</p>}
            </div>

            <div>
              <Label htmlFor="email">Email Corporativo *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="joao@empresa.com.br"
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>

            <div>
              <Label htmlFor="telefone">WhatsApp *</Label>
              <Input
                id="telefone"
                value={formData.telefone}
                onChange={(e) => handleInputChange('telefone', formatPhone(e.target.value))}
                placeholder="(11) 99999-9999"
                maxLength={15}
                className={errors.telefone ? 'border-destructive' : ''}
              />
              {errors.telefone && <p className="text-xs text-destructive mt-1">{errors.telefone}</p>}
            </div>

            <div>
              <Label htmlFor="empresa">Empresa *</Label>
              <Input
                id="empresa"
                value={formData.empresa}
                onChange={(e) => handleInputChange('empresa', e.target.value)}
                placeholder="Empresa XYZ Ltda"
                className={errors.empresa ? 'border-destructive' : ''}
              />
              {errors.empresa && <p className="text-xs text-destructive mt-1">{errors.empresa}</p>}
            </div>

            <div>
              <Label htmlFor="cnpj">CNPJ</Label>
              <Input
                id="cnpj"
                value={formData.cnpj}
                onChange={(e) => handleInputChange('cnpj', formatCNPJ(e.target.value))}
                placeholder="12.345.678/0001-99"
                maxLength={18}
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="cargo">Cargo</Label>
              <Input
                id="cargo"
                value={formData.cargo}
                onChange={(e) => handleInputChange('cargo', e.target.value)}
                placeholder="Gerente de TI"
              />
            </div>

            <div>
              <Label htmlFor="licencas">Número de Licenças *</Label>
              <Input
                id="licencas"
                type="number"
                min={1}
                max={999999}
                value={formData.numeroLicencas}
                onChange={(e) => handleInputChange('numeroLicencas', parseInt(e.target.value) || 1)}
                className={errors.numeroLicencas ? 'border-destructive' : ''}
              />
              {errors.numeroLicencas && <p className="text-xs text-destructive mt-1">{errors.numeroLicencas}</p>}
            </div>

            <div>
              <Label htmlFor="plano">Plano Selecionado *</Label>
              <Select
                value={formData.plano}
                onValueChange={(value) => handleInputChange('plano', value)}
              >
                <SelectTrigger>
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
          <div className="bg-[hsl(var(--ninjaone-primary))]/10 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="h-5 w-5 text-[hsl(var(--ninjaone-primary))]" />
              <span className="font-medium">Cálculo Estimado</span>
            </div>
            <div className="text-2xl font-bold text-foreground">
              {formData.numeroLicencas} licenças × R$ {planPrices[formData.plano]?.price.toFixed(2)} ={' '}
              <span className="text-[hsl(var(--ninjaone-primary))]">
                R$ {calculatedTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}/mês
              </span>
            </div>
          </div>

          <div>
            <Label htmlFor="comoConheceu">Como nos conheceu?</Label>
            <Select
              value={formData.comoConheceu}
              onValueChange={(value) => handleInputChange('comoConheceu', value)}
            >
              <SelectTrigger>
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

          <div>
            <Label htmlFor="mensagem">Mensagem Adicional</Label>
            <Textarea
              id="mensagem"
              value={formData.mensagem}
              onChange={(e) => handleInputChange('mensagem', e.target.value)}
              placeholder="Preciso de uma demonstração da plataforma..."
              rows={3}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <Checkbox
                id="comunicacao"
                checked={formData.aceitaComunicacao}
                onCheckedChange={(checked) => handleInputChange('aceitaComunicacao', checked as boolean)}
              />
              <Label htmlFor="comunicacao" className="text-sm leading-tight cursor-pointer">
                Aceito receber comunicações da NinjaOne
              </Label>
            </div>
            
            <div className="flex items-start gap-2">
              <Checkbox
                id="termos"
                checked={formData.aceitaTermos}
                onCheckedChange={(checked) => handleInputChange('aceitaTermos', checked as boolean)}
              />
              <Label htmlFor="termos" className="text-sm leading-tight cursor-pointer">
                Li e aceito os{' '}
                <a href="/ninjaone/termos" className="text-[hsl(var(--ninjaone-primary))] underline">
                  Termos de Uso
                </a>{' '}
                e{' '}
                <a href="/ninjaone/privacidade" className="text-[hsl(var(--ninjaone-primary))] underline">
                  Política de Privacidade
                </a> *
              </Label>
            </div>
            {errors.aceitaTermos && <p className="text-xs text-destructive">{errors.aceitaTermos}</p>}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[hsl(var(--ninjaone-primary))] hover:bg-[hsl(var(--ninjaone-primary))]/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              'Enviar Solicitação'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NinjaOneLeadModal;
