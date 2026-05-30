import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { DataTable } from '@/components/dashboard/DataTable';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Phone, Mail, Building, Eye, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Lead {
  id: string;
  user_id: string;
  app_id: number;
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

export default function FranqueadoLeads() {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadLeads();
    }
  }, [user]);

  const loadLeads = async () => {
    setLoading(true);
    try {
      // First get the franchisee's projects to filter leads (defense-in-depth)
      const { data: myProjects } = await supabase
        .from('projects')
        .select('name')
        .eq('owner_id', user!.id);

      const projectNames = myProjects?.map(p => p.name) || [];

      // Load leads - RLS will filter automatically, but we add explicit filter for defense-in-depth
      let query = supabase
        .from('app_interests')
        .select('*')
        .order('created_at', { ascending: false });

      // Only filter by project names if the franchisee has projects
      if (projectNames.length > 0) {
        query = query.in('app_name', projectNames);
      }

      const { data: interestsData, error: interestsError } = await query;

      if (interestsError) throw interestsError;

      // Load profiles separately for each unique user_id
      const userIds = [...new Set((interestsData || []).map(i => i.user_id).filter(Boolean))];
      let profilesData: any[] = [];
      if (userIds.length > 0) {
        const { data } = await supabase
          .from('profiles')
          .select('id, full_name, email, phone, company_name')
          .in('id', userIds);
        profilesData = data || [];
      }

      // Map profiles to interests
      const profileMap = new Map(profilesData.map(p => [p.id, p]));
      const leadsWithProfiles = (interestsData || []).map(interest => ({
        ...interest,
        profile: profileMap.get(interest.user_id) as Lead['profile']
      }));

      setLeads(leadsWithProfiles);
    } catch (error) {
      console.error('Erro ao carregar leads:', error);
    } finally {
      setLoading(false);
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
              {lead.profile?.email || '-'}
            </p>
          </div>
        </div>
      )
    },
    {
      key: 'app_name',
      label: 'App de Interesse',
      render: (lead: Lead) => (
        <Badge variant="outline">{lead.app_name}</Badge>
      )
    },
    {
      key: 'interest_type',
      label: 'Tipo',
      render: (lead: Lead) => (
        <span className="text-sm text-muted-foreground capitalize">
          {lead.interest_type}
        </span>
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
              title="WhatsApp"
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
              title="E-mail"
            >
              <Mail className="w-4 h-4" />
            </Button>
          )}
          <Button variant="ghost" size="icon" title="Ver detalhes">
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <DashboardLayout requiredRole="franqueado">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Leads</h1>
          <p className="text-muted-foreground">
            Acompanhe os usuários interessados nos seus projetos.
          </p>
        </div>

        {/* Leads Table */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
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
