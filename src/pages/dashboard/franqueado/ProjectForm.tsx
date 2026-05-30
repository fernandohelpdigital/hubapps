import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Save, Loader2, Image as ImageIcon, Link as LinkIcon, Settings } from 'lucide-react';
import { toast } from 'sonner';

const categories = [
  'Vendas', 'Gestão', 'Segurança', 'Produtividade', 
  'Operações', 'Documentos', 'Atendimento', 'Analytics', 'Fiscal'
];

const lucideIcons = [
  'Zap', 'Calculator', 'MessageSquare', 'CloudUpload', 'Wallet',
  'Calendar', 'Target', 'Package', 'FileSignature', 'Headphones',
  'Users', 'BarChart3', 'Receipt', 'Shield', 'Clock', 'FileText',
  'Building2', 'CreditCard', 'PieChart', 'Mail'
];

interface ProjectFormData {
  name: string;
  category: string;
  status: 'disponivel' | 'desenvolvimento' | 'embreve' | 'descontinuado';
  icon_name: string;
  short_description: string;
  full_description: string;
  target_audience: string;
  features: string;
  sales_strategy: string;
  app_url: string;
  demo_url: string;
  whatsapp_number: string;
  contact_email: string;
  is_public: boolean;
  is_featured: boolean;
}

const initialFormData: ProjectFormData = {
  name: '',
  category: 'Vendas',
  status: 'disponivel',
  icon_name: 'Zap',
  short_description: '',
  full_description: '',
  target_audience: '',
  features: '',
  sales_strategy: '',
  app_url: '',
  demo_url: '',
  whatsapp_number: '',
  contact_email: '',
  is_public: true,
  is_featured: false
};

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<ProjectFormData>(initialFormData);

  const isEditing = !!id;

  useEffect(() => {
    if (isEditing) {
      loadProject();
    }
  }, [id]);

  const loadProject = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setFormData({
          name: data.name || '',
          category: data.category || 'Vendas',
          status: data.status || 'disponivel',
          icon_name: data.icon_name || 'Zap',
          short_description: data.short_description || '',
          full_description: data.full_description || '',
          target_audience: data.target_audience || '',
          features: data.features || '',
          sales_strategy: data.sales_strategy || '',
          app_url: data.app_url || '',
          demo_url: data.demo_url || '',
          whatsapp_number: data.whatsapp_number || '',
          contact_email: data.contact_email || '',
          is_public: data.is_public ?? true,
          is_featured: data.is_featured ?? false
        });
      }
    } catch (error) {
      console.error('Erro ao carregar projeto:', error);
      toast.error('Erro ao carregar projeto');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Nome do projeto é obrigatório');
      return;
    }

    setSaving(true);
    try {
      if (isEditing) {
        const { error } = await supabase
          .from('projects')
          .update(formData)
          .eq('id', id);

        if (error) throw error;
        toast.success('Projeto atualizado com sucesso!');
      } else {
        const { error } = await supabase
          .from('projects')
          .insert({
            ...formData,
            owner_id: user!.id
          });

        if (error) throw error;
        toast.success('Projeto criado com sucesso!');
      }
      
      navigate('/dashboard/franqueado/projetos');
    } catch (error: any) {
      console.error('Erro ao salvar projeto:', error);
      toast.error(error.message || 'Erro ao salvar projeto');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout requiredRole="franqueado">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole="franqueado">
      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">
              {isEditing ? 'Editar Projeto' : 'Novo Projeto'}
            </h1>
            <p className="text-muted-foreground">
              {isEditing ? 'Atualize as informações do seu projeto' : 'Preencha as informações do seu aplicativo ou ferramenta'}
            </p>
          </div>
          <Button type="submit" className="btn-primary-gradient" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                {isEditing ? 'Salvar' : 'Criar Projeto'}
              </>
            )}
          </Button>
        </div>

        {/* Card: Informações Básicas */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <div className="flex items-center gap-2 mb-6">
            <ImageIcon className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-bold text-foreground">Informações Básicas</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Projeto *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Sistema de Gestão Financeira"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Categoria *</Label>
                <Select
                  value={formData.category}
                  onValueChange={value => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status *</Label>
                <Select
                  value={formData.status}
                  onValueChange={value => setFormData({ ...formData, status: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="disponivel">Disponível</SelectItem>
                    <SelectItem value="desenvolvimento">Em Desenvolvimento</SelectItem>
                    <SelectItem value="embreve">Em Breve</SelectItem>
                    <SelectItem value="descontinuado">Descontinuado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="icon">Ícone</Label>
                <Select
                  value={formData.icon_name}
                  onValueChange={value => setFormData({ ...formData, icon_name: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um ícone" />
                  </SelectTrigger>
                  <SelectContent>
                    {lucideIcons.map(icon => (
                      <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="short_description">Descrição Curta *</Label>
              <Textarea
                id="short_description"
                value={formData.short_description}
                onChange={e => setFormData({ ...formData, short_description: e.target.value })}
                placeholder="Uma frase que descreve o propósito do app..."
                rows={2}
                maxLength={150}
                required
              />
              <p className="text-xs text-muted-foreground">
                {formData.short_description.length}/150 caracteres
              </p>
            </div>
          </div>
        </div>

        {/* Card: Descrições Detalhadas */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">Descrições Detalhadas</h2>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_description">Descrição Completa *</Label>
              <Textarea
                id="full_description"
                value={formData.full_description}
                onChange={e => setFormData({ ...formData, full_description: e.target.value })}
                placeholder="Descrição detalhada do que é o aplicativo..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target_audience">Para quem é *</Label>
              <Textarea
                id="target_audience"
                value={formData.target_audience}
                onChange={e => setFormData({ ...formData, target_audience: e.target.value })}
                placeholder="Público-alvo e perfil ideal de cliente..."
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="features">O que faz *</Label>
              <Textarea
                id="features"
                value={formData.features}
                onChange={e => setFormData({ ...formData, features: e.target.value })}
                placeholder="Principais funcionalidades e recursos..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sales_strategy">Como conseguir clientes *</Label>
              <Textarea
                id="sales_strategy"
                value={formData.sales_strategy}
                onChange={e => setFormData({ ...formData, sales_strategy: e.target.value })}
                placeholder="Estratégia de vendas e abordagem comercial..."
                rows={4}
                required
              />
            </div>
          </div>
        </div>

        {/* Card: Links e Contato */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <div className="flex items-center gap-2 mb-6">
            <LinkIcon className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-bold text-foreground">Links e Contato</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="app_url">URL do Aplicativo</Label>
                <Input
                  id="app_url"
                  type="url"
                  value={formData.app_url}
                  onChange={e => setFormData({ ...formData, app_url: e.target.value })}
                  placeholder="https://meuapp.com.br"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="demo_url">URL da Demonstração</Label>
                <Input
                  id="demo_url"
                  type="url"
                  value={formData.demo_url}
                  onChange={e => setFormData({ ...formData, demo_url: e.target.value })}
                  placeholder="https://demo.meuapp.com.br"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="whatsapp_number">WhatsApp (com DDI)</Label>
                <Input
                  id="whatsapp_number"
                  type="tel"
                  value={formData.whatsapp_number}
                  onChange={e => setFormData({ ...formData, whatsapp_number: e.target.value })}
                  placeholder="5562985139000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact_email">E-mail de Contato</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={formData.contact_email}
                  onChange={e => setFormData({ ...formData, contact_email: e.target.value })}
                  placeholder="contato@meuapp.com.br"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card: Configurações */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-bold text-foreground">Configurações de Visibilidade</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="is_public">Projeto Público</Label>
                <p className="text-sm text-muted-foreground">
                  Visível para todos os usuários da plataforma
                </p>
              </div>
              <Switch
                id="is_public"
                checked={formData.is_public}
                onCheckedChange={checked => setFormData({ ...formData, is_public: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="is_featured">Projeto Destacado</Label>
                <p className="text-sm text-muted-foreground">
                  Aparece com destaque na página inicial
                </p>
              </div>
              <Switch
                id="is_featured"
                checked={formData.is_featured}
                onCheckedChange={checked => setFormData({ ...formData, is_featured: checked })}
              />
            </div>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}
