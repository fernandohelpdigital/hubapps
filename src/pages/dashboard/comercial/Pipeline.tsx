import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { supabase } from '@/integrations/supabase/client';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Phone, Mail, Building, GripVertical } from 'lucide-react';
import { toast } from 'sonner';

interface PipelineLead {
  id: string;
  lead_id: string;
  stage: string;
  deal_value: number | null;
  notes: string | null;
  profile?: {
    full_name: string;
    email: string;
    phone: string | null;
    company_name: string | null;
  };
}

const stages = [
  { id: 'new_lead', label: 'Novos', color: 'bg-muted-foreground/40' },
  { id: 'contacted', label: 'Contatados', color: 'bg-foreground/50' },
  { id: 'qualified', label: 'Qualificados', color: 'bg-warning' },
  { id: 'demo_scheduled', label: 'Demo Agendada', color: 'bg-foreground/70' },
  { id: 'proposal_sent', label: 'Proposta Enviada', color: 'bg-primary' },
  { id: 'negotiation', label: 'Negociação', color: 'bg-brand-orange', hot: true },
  { id: 'won', label: 'Ganhos', color: 'bg-success' },
  { id: 'lost', label: 'Perdidos', color: 'bg-destructive' }
];

export default function Pipeline() {
  const [pipelineData, setPipelineData] = useState<Record<string, PipelineLead[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPipeline();
  }, []);

  const loadPipeline = async () => {
    setLoading(true);
    try {
      // Load pipeline data
      const { data: pipelineItems, error } = await supabase
        .from('sales_pipeline')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Load profiles for leads
      const leadIds = [...new Set((pipelineItems || []).map(p => p.lead_id))];
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, full_name, email, phone, company_name')
        .in('id', leadIds);

      const profileMap = new Map(profilesData?.map(p => [p.id, p]) || []);

      // Group by stage
      const grouped: Record<string, PipelineLead[]> = {};
      stages.forEach(stage => {
        grouped[stage.id] = [];
      });

      (pipelineItems || []).forEach(item => {
        const stage = item.stage || 'new_lead';
        if (!grouped[stage]) grouped[stage] = [];
        grouped[stage].push({
          ...item,
          profile: profileMap.get(item.lead_id) as PipelineLead['profile']
        });
      });

      setPipelineData(grouped);
    } catch (error) {
      console.error('Erro ao carregar pipeline:', error);
    } finally {
      setLoading(false);
    }
  };

  type PipelineStage = 'new_lead' | 'contacted' | 'qualified' | 'demo_scheduled' | 'proposal_sent' | 'negotiation' | 'won' | 'lost';

  const moveToStage = async (leadId: string, newStage: PipelineStage) => {
    try {
      const { error } = await supabase
        .from('sales_pipeline')
        .update({ 
          stage: newStage,
          stage_changed_at: new Date().toISOString()
        })
        .eq('id', leadId);

      if (error) throw error;
      toast.success('Lead movido com sucesso');
      loadPipeline();
    } catch (error) {
      console.error('Erro ao mover lead:', error);
      toast.error('Erro ao mover lead');
    }
  };

  if (loading) {
    return (
      <DashboardLayout requiredRole="profissional_ti">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole="profissional_ti">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Pipeline de Vendas</h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            <span className="hidden lg:inline">Arraste e solte os leads para mover entre os estágios.</span>
            <span className="lg:hidden">Toque em um lead para alterar seu estágio.</span>
          </p>
        </div>

        {/* Kanban Board — vertical stacked em mobile, horizontal kanban em lg+ */}
        <div className="lg:overflow-x-auto lg:pb-4">
          <div className="flex flex-col lg:flex-row gap-4 lg:min-w-max">
            {stages.map(stage => (
              <div
                key={stage.id}
                className={`w-full lg:w-72 rounded-md p-4 lg:flex-shrink-0 border ${
                  stage.hot
                    ? 'bg-brand-orange/5 border-brand-orange/20'
                    : 'bg-secondary/60 border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                    <h3 className="font-semibold text-foreground text-sm">{stage.label}</h3>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {pipelineData[stage.id]?.length || 0}
                  </Badge>
                </div>

                <div className="space-y-2 lg:min-h-[200px]">
                  {(pipelineData[stage.id] || []).map(lead => (
                    <div
                      key={lead.id}
                      className="bg-card rounded-md border border-border p-3 cursor-move hover:border-foreground/20 hover:shadow-soft transition-all"
                    >
                      <div className="flex items-start gap-2">
                        <GripVertical className="w-4 h-4 text-muted-foreground/60 flex-shrink-0 mt-1" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7 flex-shrink-0">
                              <AvatarFallback className="bg-secondary text-foreground text-xs font-semibold">
                                {(lead.profile?.full_name || 'U').charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="font-medium text-foreground text-sm truncate">
                                {lead.profile?.full_name || 'Usuário'}
                              </p>
                              {lead.profile?.company_name && (
                                <p className="text-xs text-muted-foreground truncate">
                                  {lead.profile.company_name}
                                </p>
                              )}
                            </div>
                          </div>

                          {lead.deal_value && (
                            <p className="text-sm font-semibold text-foreground mt-2 font-mono">
                              R$ {lead.deal_value.toLocaleString('pt-BR')}
                            </p>
                          )}

                          <div className="flex items-center gap-1 mt-2">
                            {lead.profile?.phone && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 hover:text-brand-orange"
                                onClick={() => window.open(`https://wa.me/${lead.profile?.phone}`, '_blank')}
                              >
                                <Phone className="w-3 h-3" />
                              </Button>
                            )}
                            {lead.profile?.email && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 hover:text-brand-orange"
                                onClick={() => window.open(`mailto:${lead.profile?.email}`, '_blank')}
                              >
                                <Mail className="w-3 h-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {(pipelineData[stage.id] || []).length === 0 && (
                    <div className="text-center text-muted-foreground/60 text-xs py-8">
                      Vazio
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
