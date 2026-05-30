import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { DataTable } from '@/components/dashboard/DataTable';
import { supabase } from '@/integrations/supabase/client';
import { Users, TrendingUp, CheckCircle, Phone, Mail, Eye, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Lead {
  id: string;
  user_id: string;
  app_name: string;
  interest_type: string;
  status: string;
  created_at: string;
  profile?: {
    full_name: string;
    email: string;
    phone: string | null;
    company_name: string | null;
  };
}

const statusLabels: Record<string, string> = {
  new: 'Novo',
  contacted: 'Contatado',
  qualified: 'Qualificado',
  converted: 'Convertido',
  lost: 'Perdido'
};

const statusColors: Record<string, string> = {
  new: 'bg-brand-orange/15 text-brand-orange border border-brand-orange/30',
  contacted: 'bg-secondary text-foreground border border-border',
  qualified: 'bg-warning/15 text-warning border border-warning/30',
  converted: 'bg-success/15 text-success border border-success/30',
  lost: 'bg-muted text-muted-foreground border border-border'
};

export default function ComercialDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    qualifiedLeads: 0,
    conversionRate: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load leads
      const { data: interestsData, error } = await supabase
        .from('app_interests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Load profiles
      const userIds = [...new Set((interestsData || []).map(i => i.user_id))];
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, full_name, email, phone, company_name')
        .in('id', userIds);

      const profileMap = new Map(profilesData?.map(p => [p.id, p]) || []);
      const leadsWithProfiles = (interestsData || []).map(interest => ({
        ...interest,
        profile: profileMap.get(interest.user_id) as Lead['profile']
      }));

      setLeads(leadsWithProfiles);

      // Calculate stats
      const totalLeads = leadsWithProfiles.length;
      const newLeads = leadsWithProfiles.filter(l => l.status === 'new').length;
      const qualifiedLeads = leadsWithProfiles.filter(l => l.status === 'qualified').length;
      const convertedLeads = leadsWithProfiles.filter(l => l.status === 'converted').length;
      const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0;

      setStats({
        totalLeads,
        newLeads,
        qualifiedLeads,
        conversionRate: Number(conversionRate)
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStatus = async (leadId: string, newStatus: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost') => {
    try {
      const { error } = await supabase
        .from('app_interests')
        .update({ status: newStatus })
        .eq('id', leadId);

      if (error) throw error;
      loadData();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
    }
  };

  const columns = [
    {
      key: 'user',
      label: 'Lead',
      render: (lead: Lead) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-secondary text-foreground font-semibold">
              {(lead.profile?.full_name || 'U').charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground">
              {lead.profile?.full_name || 'Usuário'}
            </p>
            <p className="text-sm text-muted-foreground">
              {lead.profile?.company_name || lead.profile?.email || '-'}
            </p>
          </div>
        </div>
      )
    },
    {
      key: 'app_name',
      label: 'Interesse',
      render: (lead: Lead) => (
        <Badge variant="outline">{lead.app_name}</Badge>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (lead: Lead) => (
        <Badge className={statusColors[lead.status] || statusColors.new}>
          {statusLabels[lead.status] || 'Novo'}
        </Badge>
      )
    },
    {
      key: 'created_at',
      label: 'Data',
      render: (lead: Lead) => (
        <span className="text-sm text-muted-foreground">
          {new Date(lead.created_at).toLocaleDateString('pt-BR')}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      render: (lead: Lead) => (
        <div className="flex items-center gap-1">
          {lead.profile?.phone && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.open(`https://wa.me/${lead.profile?.phone}`, '_blank')}
              className="hover:text-brand-orange"
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
          )}
          {lead.profile?.email && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.open(`mailto:${lead.profile?.email}`, '_blank')}
            >
              <Mail className="w-4 h-4" />
            </Button>
          )}
          {lead.status === 'new' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => updateLeadStatus(lead.id, 'contacted')}
              className="text-xs text-brand-orange hover:text-brand-orange hover:bg-brand-orange/10"
            >
              Marcar Contatado
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <DashboardLayout requiredRole="profissional_ti">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard Comercial</h1>
          <p className="text-muted-foreground">
            Gerencie leads e acompanhe o pipeline de vendas.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total de Leads"
            value={stats.totalLeads}
            icon={Users}
          />
          <StatsCard
            title="Novos Leads"
            value={stats.newLeads}
            icon={TrendingUp}
            trend={{ value: 15, label: 'esta semana', positive: true }}
          />
          <StatsCard
            title="Qualificados"
            value={stats.qualifiedLeads}
            icon={CheckCircle}
          />
          <StatsCard
            title="Taxa de Conversão"
            value={`${stats.conversionRate}%`}
            icon={TrendingUp}
          />
        </div>

        {/* Leads Table */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Leads Recentes</h2>

          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
            </div>
          ) : (
            <DataTable
              data={leads}
              columns={columns}
              searchPlaceholder="Buscar leads..."
              searchKeys={['app_name'] as (keyof Lead)[]}
              emptyMessage="Nenhum lead registrado ainda."
            />
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
