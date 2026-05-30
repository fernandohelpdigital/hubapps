import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { DataTable } from '@/components/dashboard/DataTable';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { 
  FolderKanban, 
  Users, 
  Eye, 
  TrendingUp,
  Plus,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Project {
  id: string;
  name: string;
  status: 'disponivel' | 'desenvolvimento' | 'embreve' | 'descontinuado';
  category: string | null;
  views_count: number;
  interests_count: number;
  created_at: string;
}

interface Lead {
  id: string;
  app_name: string;
  interest_type: string;
  status: string;
  created_at: string;
  user_id: string;
}

const statusLabels: Record<string, string> = {
  disponivel: 'Disponível',
  desenvolvimento: 'Em Desenvolvimento',
  embreve: 'Em Breve',
  descontinuado: 'Descontinuado'
};

const statusColors: Record<string, string> = {
  disponivel: 'bg-success text-success-foreground',
  desenvolvimento: 'bg-warning text-warning-foreground',
  embreve: 'bg-muted text-muted-foreground',
  descontinuado: 'bg-destructive text-destructive-foreground'
};

export default function FranqueadoDashboard() {
  const { user, profile } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalViews: 0,
    totalLeads: 0,
    conversionRate: 0
  });

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load projects
      const { data: projectsData, error: projectsError } = await supabase
        .from('projects')
        .select('*')
        .eq('owner_id', user!.id)
        .order('created_at', { ascending: false });

      if (projectsError) throw projectsError;
      setProjects(projectsData || []);

      // Load leads interested in my projects (RLS filters automatically, but we add defense-in-depth)
      const projectNames = projectsData?.map(p => p.name) || [];
      
      let leadsQuery = supabase
        .from('app_interests')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      // Only filter by project names if the franchisee has projects
      if (projectNames.length > 0) {
        leadsQuery = leadsQuery.in('app_name', projectNames);
      }

      const { data: leadsData, error: leadsError } = await leadsQuery;

      if (leadsError) throw leadsError;
      setLeads(leadsData || []);

      // Calculate stats
      const totalProjects = projectsData?.length || 0;
      const totalViews = projectsData?.reduce((sum, p) => sum + (p.views_count || 0), 0) || 0;
      const totalLeads = leadsData?.length || 0;
      const conversionRate = totalViews > 0 ? ((totalLeads / totalViews) * 100).toFixed(1) : 0;

      setStats({
        totalProjects,
        totalViews,
        totalLeads,
        conversionRate: Number(conversionRate)
      });

    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const projectColumns = [
    {
      key: 'name',
      label: 'Nome',
      render: (project: Project) => (
        <div className="font-medium text-foreground">{project.name}</div>
      )
    },
    {
      key: 'category',
      label: 'Categoria',
      render: (project: Project) => project.category || '-'
    },
    {
      key: 'status',
      label: 'Status',
      render: (project: Project) => (
        <Badge className={statusColors[project.status]}>
          {statusLabels[project.status]}
        </Badge>
      )
    },
    {
      key: 'views_count',
      label: 'Visualizações',
      render: (project: Project) => (
        <div className="flex items-center gap-1">
          <Eye className="w-4 h-4 text-muted-foreground" />
          {project.views_count || 0}
        </div>
      )
    },
    {
      key: 'interests_count',
      label: 'Interesses',
      render: (project: Project) => (
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4 text-muted-foreground" />
          {project.interests_count || 0}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      render: (project: Project) => (
        <Link to={`/dashboard/franqueado/projetos/${project.id}`}>
          <Button variant="ghost" size="sm">
            <ExternalLink className="w-4 h-4" />
          </Button>
        </Link>
      )
    }
  ];

  return (
    <DashboardLayout requiredRole="franqueado">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Olá, {profile?.full_name?.split(' ')[0] || 'Franqueado'}!
            </h1>
            <p className="text-muted-foreground">
              Gerencie seus projetos e acompanhe os leads interessados.
            </p>
          </div>
          <Link to="/dashboard/franqueado/projetos/novo">
            <Button className="btn-primary-gradient">
              <Plus className="w-4 h-4 mr-2" />
              Novo Projeto
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total de Projetos"
            value={stats.totalProjects}
            icon={FolderKanban}
          />
          <StatsCard
            title="Visualizações"
            value={stats.totalViews}
            icon={Eye}
            trend={{ value: 12, label: 'vs. mês anterior', positive: true }}
          />
          <StatsCard
            title="Leads Captados"
            value={stats.totalLeads}
            icon={Users}
            trend={{ value: 8, label: 'vs. mês anterior', positive: true }}
          />
          <StatsCard
            title="Taxa de Conversão"
            value={`${stats.conversionRate}%`}
            icon={TrendingUp}
          />
        </div>

        {/* Projects Table */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Meus Projetos</h2>
            <Link to="/dashboard/franqueado/projetos">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-brand-orange">
                Ver todos
              </Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
            </div>
          ) : (
            <DataTable
              data={projects.slice(0, 5)}
              columns={projectColumns}
              emptyMessage="Você ainda não tem projetos. Crie o primeiro!"
            />
          )}
        </div>

        {/* Recent Leads */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Leads Recentes</h2>
            <Link to="/dashboard/franqueado/leads">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-brand-orange">
                Ver todos
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
            </div>
          ) : leads.length > 0 ? (
            <div className="divide-y divide-border">
              {leads.slice(0, 5).map((lead) => (
                <div
                  key={lead.id}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{lead.app_name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <Badge variant="outline" className="font-normal">{lead.interest_type}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-sm py-8">
              Nenhum lead registrado ainda.
            </p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
