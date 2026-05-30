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
  Search,
  ExternalLink,
  Phone,
  Mail,
  Globe,
  Filter
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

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
  id: string;
  app_name: string;
  lead_name: string;
  email: string;
  phone: string;
  interests: string[];
  created_at: string | null;
  referrer: string | null;
  status: string | null;
}

const statusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  disponivel: { label: 'Disponível', variant: 'default' },
  desenvolvimento: { label: 'Em Desenvolvimento', variant: 'secondary' },
  embreve: { label: 'Em Breve', variant: 'outline' },
  descontinuado: { label: 'Descontinuado', variant: 'destructive' }
};

const leadStatusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  new: { label: 'Novo', variant: 'default' },
  contacted: { label: 'Contatado', variant: 'secondary' },
  qualified: { label: 'Qualificado', variant: 'outline' },
  converted: { label: 'Convertido', variant: 'default' },
  lost: { label: 'Perdido', variant: 'destructive' }
};

export default function AdminProjetos() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [appFilter, setAppFilter] = useState<string>('all');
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
      const { data, error } = await supabase
        .from('app_interests')
        .select('*')
        .eq('app_name', project.name)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const leads: LeadInterest[] = (data || []).map(lead => ({
        id: lead.id,
        app_name: lead.app_name,
        lead_name: (lead.metadata as Record<string, unknown>)?.nome as string || 'Sem nome',
        email: lead.email || '-',
        phone: (lead.metadata as Record<string, unknown>)?.telefone as string || '-',
        interests: ((lead.metadata as Record<string, unknown>)?.interests as string[]) || [lead.app_name],
        created_at: lead.created_at,
        referrer: lead.referrer,
        status: lead.status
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
    const matchesSearch = p.name?.toLowerCase().includes(searchLower) ||
           p.category?.toLowerCase().includes(searchLower);

    const matchesApp = appFilter === 'all' || p.name === appFilter;

    return matchesSearch && matchesApp;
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
            title="Ver leads interessados"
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
              title="Abrir app"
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

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou categoria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={appFilter} onValueChange={setAppFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filtrar por app" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os apps</SelectItem>
              {projects.map(p => (
                <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Projects Table */}
          <div className="bg-card rounded-md border border-border shadow-soft p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Lista de Projetos</h2>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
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
          <div className="bg-card rounded-md border border-border shadow-soft p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">
              {selectedProject ? `Leads - ${selectedProject.name}` : 'Selecione um projeto'}
            </h2>
            
            {!selectedProject ? (
              <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-sm">
                <Users className="w-7 h-7 mb-2 opacity-40" />
                <p>Clique no ícone de usuários para ver os leads interessados</p>
              </div>
            ) : loadingLeads ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
              </div>
            ) : projectLeads.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
                <Users className="w-8 h-8 mb-2 opacity-50" />
                <p>Nenhum lead interessado neste projeto</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {projectLeads.map((lead) => {
                  const status = leadStatusLabels[lead.status || 'new'] || leadStatusLabels.new;
                  return (
                    <div key={lead.id} className="p-4 border border-border rounded-md bg-card hover:border-foreground/20 transition-colors space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="bg-secondary text-foreground font-semibold">
                              {lead.lead_name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">{lead.lead_name}</p>
                            <p className="text-sm text-muted-foreground">
                              {lead.created_at ? new Date(lead.created_at).toLocaleDateString('pt-BR') : '-'}
                            </p>
                          </div>
                        </div>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </div>

                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="w-3 h-3" />
                          {lead.email}
                        </div>
                        {lead.phone !== '-' && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="w-3 h-3" />
                            {lead.phone}
                          </div>
                        )}
                        {lead.referrer && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Globe className="w-3 h-3" />
                            {(() => {
                              try {
                                return new URL(lead.referrer).hostname.replace('www.', '');
                              } catch {
                                return lead.referrer;
                              }
                            })()}
                          </div>
                        )}
                      </div>

                      {lead.interests.length > 1 && (
                        <div className="pt-2 border-t border-border">
                          <span className="text-xs text-muted-foreground block mb-1">Também interessado em:</span>
                          <div className="flex flex-wrap gap-1">
                            {lead.interests.filter(i => i !== selectedProject?.name).map((interest, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}