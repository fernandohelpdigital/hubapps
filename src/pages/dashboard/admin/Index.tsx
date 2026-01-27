import { useEffect, useState } from 'react';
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
  Shield
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface User {
  id: string;
  full_name: string;
  email: string;
  company_name: string | null;
  status: string | null;
  created_at: string;
}

interface Project {
  id: string;
  name: string;
  category: string | null;
  status: string;
  views_count: number;
  created_at: string;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    totalViews: 0,
    activeUsers: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load users (profiles)
      const { data: usersData, error: usersError } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (usersError) throw usersError;
      setUsers(usersData || []);

      // Load projects
      const { data: projectsData, error: projectsError } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (projectsError) throw projectsError;
      setProjects(projectsData || []);

      // Calculate stats
      const { count: usersCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });

      const { count: projectsCount } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true });

      const totalViews = projectsData?.reduce((sum, p) => sum + (p.views_count || 0), 0) || 0;
      const activeUsers = usersData?.filter(u => u.status === 'active').length || 0;

      setStats({
        totalUsers: usersCount || 0,
        totalProjects: projectsCount || 0,
        totalViews,
        activeUsers
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const userColumns = [
    {
      key: 'user',
      label: 'Usuário',
      render: (user: User) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary/10 text-primary">
              {user.full_name?.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground">{user.full_name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
      )
    },
    {
      key: 'company_name',
      label: 'Empresa',
      render: (user: User) => user.company_name || '-'
    },
    {
      key: 'status',
      label: 'Status',
      render: (user: User) => (
        <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
          {user.status === 'active' ? 'Ativo' : 'Inativo'}
        </Badge>
      )
    },
    {
      key: 'created_at',
      label: 'Cadastro',
      render: (user: User) => new Date(user.created_at).toLocaleDateString('pt-BR')
    }
  ];

  const projectColumns = [
    {
      key: 'name',
      label: 'Nome',
      render: (project: Project) => (
        <span className="font-medium text-foreground">{project.name}</span>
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
        <Badge variant="outline">{project.status}</Badge>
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
    }
  ];

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Administração</h1>
          <p className="text-muted-foreground">
            Gerencie usuários, projetos e configurações do sistema.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total de Usuários"
            value={stats.totalUsers}
            icon={Users}
            trend={{ value: 8, label: 'este mês', positive: true }}
          />
          <StatsCard
            title="Total de Projetos"
            value={stats.totalProjects}
            icon={FolderKanban}
          />
          <StatsCard
            title="Visualizações"
            value={stats.totalViews}
            icon={Eye}
          />
          <StatsCard
            title="Usuários Ativos"
            value={stats.activeUsers}
            icon={TrendingUp}
          />
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Usuários Recentes
            </h2>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <DataTable
                data={users}
                columns={userColumns}
                pageSize={5}
                emptyMessage="Nenhum usuário encontrado"
              />
            )}
          </div>

          {/* Recent Projects */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Projetos Recentes
            </h2>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <DataTable
                data={projects}
                columns={projectColumns}
                pageSize={5}
                emptyMessage="Nenhum projeto encontrado"
              />
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
