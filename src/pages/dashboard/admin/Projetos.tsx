import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { DataTable } from '@/components/dashboard/DataTable';
import { supabase } from '@/integrations/supabase/client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FolderKanban, 
  Eye,
  Users,
  Calendar,
  Edit2,
  Search,
  ExternalLink
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface Project {
  id: string;
  name: string;
  category: string | null;
  status: string | null;
  views_count: number | null;
  interests_count: number | null;
  created_at: string | null;
  owner_id: string;
  app_url: string | null;
  short_description: string | null;
}

interface LeadInterest {
  app_name: string;
  lead_name: string;
  email: string;
  interests: string[];
}

const statusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  disponivel: { label: 'Disponível', variant: 'default' },
  desenvolvimento: { label: 'Em Desenvolvimento', variant: 'secondary' },
  embreve: { label: 'Em Breve', variant: 'outline' },
  descontinuado: { label: 'Descontinuado', variant: 'destructive' }
};

export default function AdminProjetos() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectLeads, setProjectLeads] = useState<LeadInterest[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Erro ao carregar projetos:', error);
      toast.error('Erro ao carregar projetos');
    } finally {
      setLoading(false);
    }
  };

  const loadProjectLeads = async (project: Project) => {
    setSelectedProject(project);
    setLoadingLeads(true);
    try {
      // Buscar leads interessados neste projeto
      const { data, error } = await supabase
        .from('app_interests')
        .select('*')
        .eq('app_name', project.name)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const leads: LeadInterest[] = (data || []).map(lead => ({
        app_name: lead.app_name,
        lead_name: (lead.metadata as Record<string, unknown>)?.nome as string || 'Sem nome',
        email: lead.email || '-',
        interests: ((lead.metadata as Record<string, unknown>)?.interests as string[]) || [lead.app_name]
      }));

      setProjectLeads(leads);
    } catch (error) {
      console.error('Erro ao carregar leads:', error);
      toast.error('Erro ao carregar leads do projeto');
    } finally {
      setLoadingLeads(false);
    }
  };

  const filteredProjects = projects.filter(p => {
    const searchLower = searchTerm.toLowerCase();
    return p.name?.toLowerCase().includes(searchLower) ||
           p.category?.toLowerCase().includes(searchLower);
  });

  const columns = [
    {
      key: 'name',
      label: 'Projeto',
      render: (p: Project) => (
        <div>
          <p className="font-medium text-foreground">{p.name}</p>
          <p className="text-sm text-muted-foreground line-clamp-1">
            {p.short_description || '-'}
          </p>
        </div>
      )
    },
    {
      key: 'category',
      label: 'Categoria',
      render: (p: Project) => (
        <Badge variant="outline">{p.category || '-'}</Badge>
      )
    },
    {
      key: 'stats',
      label: 'Estatísticas',
      render: (p: Project) => (
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Eye className="w-4 h-4" />
            {p.views_count || 0}
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="w-4 h-4" />
            {p.interests_count || 0}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (p: Project) => {
        const status = statusLabels[p.status || 'disponivel'] || statusLabels.disponivel;
        return <Badge variant={status.variant}>{status.label}</Badge>;
      }
    },
    {
      key: 'created_at',
      label: 'Criado em',
      render: (p: Project) => (
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {p.created_at ? new Date(p.created_at).toLocaleDateString('pt-BR') : '-'}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      render: (p: Project) => (
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              loadProjectLeads(p);
            }}
          >
            <Users className="w-4 h-4" />
          </Button>
          {p.app_url && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                window.open(p.app_url!, '_blank');
              }}
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Projetos</h1>
            <p className="text-muted-foreground">
              Todos os aplicativos e seus interessados
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-base py-1 px-3">
              <FolderKanban className="w-4 h-4 mr-1" />
              {projects.length} projetos
            </Badge>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou categoria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Projects Table */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Lista de Projetos</h2>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <DataTable
                data={filteredProjects}
                columns={columns}
                pageSize={10}
                emptyMessage="Nenhum projeto encontrado"
              />
            )}
          </div>

          {/* Project Leads */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              {selectedProject ? `Leads - ${selectedProject.name}` : 'Selecione um projeto'}
            </h2>
            
            {!selectedProject ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                Clique no ícone de usuários para ver os leads interessados
              </div>
            ) : loadingLeads ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : projectLeads.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                Nenhum lead interessado neste projeto
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {projectLeads.map((lead, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <p className="font-medium text-foreground">{lead.lead_name}</p>
                    <p className="text-sm text-muted-foreground">{lead.email}</p>
                    {lead.interests.length > 1 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        <span className="text-xs text-muted-foreground">Também interessado em:</span>
                        {lead.interests.filter(i => i !== selectedProject.name).map((interest, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
