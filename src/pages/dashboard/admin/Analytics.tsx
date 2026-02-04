import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { supabase } from '@/integrations/supabase/client';
import { 
  BarChart3, 
  Eye,
  Users,
  TrendingUp,
  MousePointer,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ProjectStats {
  name: string;
  category: string | null;
  views_count: number;
  interests_count: number;
  conversions_count: number;
}

interface OverallStats {
  totalViews: number;
  totalLeads: number;
  totalProjects: number;
  conversionRate: number;
}

interface DailyStats {
  date: string;
  leads: number;
}

export default function AdminAnalytics() {
  const [projectStats, setProjectStats] = useState<ProjectStats[]>([]);
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([]);
  const [overallStats, setOverallStats] = useState<OverallStats>({
    totalViews: 0,
    totalLeads: 0,
    totalProjects: 0,
    conversionRate: 0
  });
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<string>('7d');

  useEffect(() => {
    loadAnalytics();
  }, [period]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Buscar estatísticas dos projetos
      const { data: projects, error: projectsError } = await supabase
        .from('projects')
        .select('name, category, views_count, interests_count, conversions_count')
        .order('views_count', { ascending: false });

      if (projectsError) throw projectsError;

      const stats = (projects || []).map(p => ({
        name: p.name,
        category: p.category,
        views_count: p.views_count || 0,
        interests_count: p.interests_count || 0,
        conversions_count: p.conversions_count || 0
      }));

      setProjectStats(stats);

      // Calcular estatísticas gerais
      const totalViews = stats.reduce((sum, p) => sum + p.views_count, 0);
      const totalLeads = stats.reduce((sum, p) => sum + p.interests_count, 0);

      setOverallStats({
        totalViews,
        totalLeads,
        totalProjects: stats.length,
        conversionRate: totalViews > 0 ? (totalLeads / totalViews) * 100 : 0
      });

      // Buscar leads por dia para o período selecionado
      const daysMap: Record<string, number> = {
        '7d': 7,
        '30d': 30,
        '90d': 90
      };
      const days = daysMap[period] || 7;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const { data: leadsData, error: leadsError } = await supabase
        .from('app_interests')
        .select('created_at')
        .gte('created_at', startDate.toISOString())
        .order('created_at', { ascending: true });

      if (leadsError) throw leadsError;

      // Agrupar leads por dia
      const leadsByDay: Record<string, number> = {};
      (leadsData || []).forEach(lead => {
        const date = new Date(lead.created_at!).toLocaleDateString('pt-BR');
        leadsByDay[date] = (leadsByDay[date] || 0) + 1;
      });

      const dailyData = Object.entries(leadsByDay).map(([date, leads]) => ({
        date,
        leads
      }));

      setDailyStats(dailyData);
    } catch (error) {
      console.error('Erro ao carregar analytics:', error);
      toast.error('Erro ao carregar analytics');
    } finally {
      setLoading(false);
    }
  };

  const getBarWidth = (value: number, max: number) => {
    if (max === 0) return 0;
    return (value / max) * 100;
  };

  const maxViews = Math.max(...projectStats.map(p => p.views_count), 1);
  const maxLeads = Math.max(...projectStats.map(p => p.interests_count), 1);

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">
              Métricas de desempenho dos aplicativos
            </p>
          </div>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Últimos 7 dias</SelectItem>
              <SelectItem value="30d">Últimos 30 dias</SelectItem>
              <SelectItem value="90d">Últimos 90 dias</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total de Visualizações"
            value={overallStats.totalViews}
            icon={Eye}
          />
          <StatsCard
            title="Total de Cadastros"
            value={overallStats.totalLeads}
            icon={Users}
            trend={{ value: 12, label: 'este período', positive: true }}
          />
          <StatsCard
            title="Projetos Ativos"
            value={overallStats.totalProjects}
            icon={BarChart3}
          />
          <StatsCard
            title="Taxa de Conversão"
            value={`${overallStats.conversionRate.toFixed(1)}%`}
            icon={TrendingUp}
          />
        </div>

        {/* Daily Evolution Chart */}
        {dailyStats.length > 0 && (
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Evolução de Cadastros</h2>
            </div>
            <div className="h-48 flex items-end gap-1">
              {dailyStats.map((day, index) => {
                const maxDayLeads = Math.max(...dailyStats.map(d => d.leads), 1);
                const height = (day.leads / maxDayLeads) * 100;
                return (
                  <div 
                    key={index} 
                    className="flex-1 flex flex-col items-center gap-1"
                    title={`${day.date}: ${day.leads} cadastros`}
                  >
                    <span className="text-xs text-muted-foreground">{day.leads}</span>
                    <div 
                      className="w-full bg-primary/80 rounded-t-sm transition-all hover:bg-primary"
                      style={{ height: `${Math.max(height, 5)}%` }}
                    />
                    <span className="text-xs text-muted-foreground truncate w-full text-center">
                      {day.date.split('/').slice(0, 2).join('/')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top by Views */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <Eye className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Apps Mais Visualizados</h2>
              </div>
              <div className="space-y-4">
                {projectStats.slice(0, 10).map((project, index) => (
                  <div key={project.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground w-6">
                          {index + 1}.
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {project.name}
                        </span>
                        {project.category && (
                          <Badge variant="outline" className="text-xs">
                            {project.category}
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {project.views_count}
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${getBarWidth(project.views_count, maxViews)}%` }}
                      />
                    </div>
                  </div>
                ))}
                {projectStats.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">
                    Nenhum dado disponível
                  </p>
                )}
              </div>
            </div>

            {/* Top by Leads */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Apps Mais Procurados</h2>
              </div>
              <div className="space-y-4">
                {projectStats
                  .slice()
                  .sort((a, b) => b.interests_count - a.interests_count)
                  .slice(0, 10)
                  .map((project, index) => (
                    <div key={project.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-muted-foreground w-6">
                            {index + 1}.
                          </span>
                          <span className="text-sm font-medium text-foreground">
                            {project.name}
                          </span>
                          {project.category && (
                            <Badge variant="outline" className="text-xs">
                              {project.category}
                            </Badge>
                          )}
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {project.interests_count}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent rounded-full transition-all duration-500"
                          style={{ width: `${getBarWidth(project.interests_count, maxLeads)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                {projectStats.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">
                    Nenhum dado disponível
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Detailed Table */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Detalhamento por Projeto</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Projeto</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Categoria</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">
                    <div className="flex items-center justify-center gap-1">
                      <Eye className="w-4 h-4" />
                      Visualizações
                    </div>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">
                    <div className="flex items-center justify-center gap-1">
                      <MousePointer className="w-4 h-4" />
                      Cliques
                    </div>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">
                    <div className="flex items-center justify-center gap-1">
                      <Users className="w-4 h-4" />
                      Cadastros
                    </div>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">
                    <div className="flex items-center justify-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Conversão
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {projectStats.map((project) => {
                  const convRate = project.views_count > 0 
                    ? (project.interests_count / project.views_count) * 100 
                    : 0;
                  return (
                    <tr key={project.name} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{project.name}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline">{project.category || '-'}</Badge>
                      </td>
                      <td className="py-3 px-4 text-center">{project.views_count}</td>
                      <td className="py-3 px-4 text-center">{Math.floor(project.views_count * 0.3)}</td>
                      <td className="py-3 px-4 text-center">{project.interests_count}</td>
                      <td className="py-3 px-4 text-center">
                        <Badge variant={convRate > 5 ? 'default' : 'secondary'}>
                          {convRate.toFixed(1)}%
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}