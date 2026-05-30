import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { DataTable } from '@/components/dashboard/DataTable';
import { supabase } from '@/integrations/supabase/client';
import { 
  Users, 
  FolderKanban, 
  TrendingUp, 
  Building2,
  Eye,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface Lead {
  id: string;
  metadata: Record<string, unknown> | null;
  email: string | null;
  app_name: string;
  status: string | null;
  created_at: string | null;
}

interface Franqueado {
  id: string;
  full_name: string;
  email: string;
  company_name: string | null;
  status: string | null;
  created_at: string | null;
}

export default function AdminDashboard() {
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [recentFranqueados, setRecentFranqueados] = useState<Franqueado[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalFranqueados: 0,
    totalProjects: 0,
    totalViews: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load recent leads (app_interests)
      const { data: leadsData, error: leadsError } = await supabase
        .from('app_interests')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      if (leadsError) throw leadsError;
      
      const mappedLeads: Lead[] = (leadsData || []).map(item => ({
        id: item.id,
        metadata: typeof item.metadata === 'object' && item.metadata !== null 
          ? item.metadata as Record<string, unknown> 
          : null,
        email: item.email,
        app_name: item.app_name,
        status: item.status,
        created_at: item.created_at
      }));
      
      setRecentLeads(mappedLeads);

      // Load franqueados (users with franqueado role)
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('user_id')
        .eq('role', 'franqueado');

      if (roleError) throw roleError;

      if (roleData && roleData.length > 0) {
        const userIds = roleData.map(r => r.user_id);
        
        const { data: franqueadosData, error: franqueadosError } = await supabase
          .from('profiles')
          .select('*')
          .in('id', userIds)
          .order('created_at', { ascending: false })
          .limit(5);

        if (franqueadosError) throw franqueadosError;
        setRecentFranqueados(franqueadosData || []);
      }

      // Calculate stats
      const { count: leadsCount } = await supabase
        .from('app_interests')
        .select('*', { count: 'exact', head: true });

      const { count: projectsCount } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true });

      const { data: projectsData } = await supabase
        .from('projects')
        .select('views_count');

      const totalViews = projectsData?.reduce((sum, p) => sum + (p.views_count || 0), 0) || 0;

      setStats({
        totalLeads: leadsCount || 0,
        totalFranqueados: roleData?.length || 0,
        totalProjects: projectsCount || 0,
        totalViews
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const leadColumns = [
    {
      key: 'lead',
      label: 'Lead',
      render: (lead: Lead) => {
        const nome = String(lead.metadata?.nome || 'Sem nome');
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-secondary text-foreground text-xs font-semibold">
                {nome.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-foreground text-sm">{nome}</p>
              <p className="text-xs text-muted-foreground">{lead.email || '-'}</p>
            </div>
          </div>
        );
      }
    },
    {
      key: 'app',
      label: 'Interesse',
      render: (lead: Lead) => (
        <Badge variant="outline" className="text-xs">{lead.app_name}</Badge>
      )
    },
    {
      key: 'date',
      label: 'Data',
      render: (lead: Lead) => (
        <span className="text-xs text-muted-foreground">
          {lead.created_at ? new Date(lead.created_at).toLocaleDateString('pt-BR') : '-'}
        </span>
      )
    }
  ];

  const franqueadoColumns = [
    {
      key: 'franqueado',
      label: 'Franqueado',
      render: (f: Franqueado) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary/10 text-primary text-xs">
              {f.full_name?.charAt(0).toUpperCase() || 'F'}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground text-sm">{f.full_name}</p>
            <p className="text-xs text-muted-foreground">{f.email}</p>
          </div>
        </div>
      )
    },
    {
      key: 'company',
      label: 'Empresa',
      render: (f: Franqueado) => (
        <span className="text-sm">{f.company_name || '-'}</span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (f: Franqueado) => (
        <Badge variant={f.status === 'active' ? 'default' : 'secondary'} className="text-xs">
          {f.status === 'active' ? 'Ativo' : 'Inativo'}
        </Badge>
      )
    }
  ];

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Administração</h1>
          <p className="text-muted-foreground">
            Visão geral de leads, franqueados e projetos.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total de Leads"
            value={stats.totalLeads}
            icon={Users}
            trend={{ value: 12, label: 'este mês', positive: true }}
          />
          <StatsCard
            title="Franqueados"
            value={stats.totalFranqueados}
            icon={Building2}
          />
          <StatsCard
            title="Projetos"
            value={stats.totalProjects}
            icon={FolderKanban}
          />
          <StatsCard
            title="Visualizações"
            value={stats.totalViews}
            icon={Eye}
          />
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Leads */}
          <div className="bg-card rounded-md border border-border shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Leads Recentes</h2>
              <Link to="/dashboard/admin/leads">
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-brand-orange">
                  Ver todos <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
              </div>
            ) : (
              <DataTable
                data={recentLeads}
                columns={leadColumns}
                pageSize={5}
                emptyMessage="Nenhum lead encontrado"
              />
            )}
          </div>

          {/* Recent Franqueados */}
          <div className="bg-card rounded-md border border-border shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Franqueados</h2>
              <Link to="/dashboard/admin/franqueados">
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground hover:text-brand-orange">
                  Ver todos <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
              </div>
            ) : (
              <DataTable
                data={recentFranqueados}
                columns={franqueadoColumns}
                pageSize={5}
                emptyMessage="Nenhum franqueado encontrado"
              />
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
