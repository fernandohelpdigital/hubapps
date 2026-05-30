import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { DataTable } from '@/components/dashboard/DataTable';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Plus, Eye, Users, ExternalLink, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';

interface Project {
  id: string;
  name: string;
  status: 'disponivel' | 'desenvolvimento' | 'embreve' | 'descontinuado';
  category: string | null;
  short_description: string;
  views_count: number;
  interests_count: number;
  is_public: boolean;
  created_at: string;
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

export default function ProjectsList() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  useEffect(() => {
    if (user) {
      loadProjects();
    }
  }, [user]);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('owner_id', user!.id)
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

  const handleDelete = async () => {
    if (!projectToDelete) return;

    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', projectToDelete.id);

      if (error) throw error;

      toast.success('Projeto excluído com sucesso');
      setProjects(projects.filter(p => p.id !== projectToDelete.id));
    } catch (error) {
      console.error('Erro ao excluir projeto:', error);
      toast.error('Erro ao excluir projeto');
    } finally {
      setDeleteDialogOpen(false);
      setProjectToDelete(null);
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Nome',
      render: (project: Project) => (
        <div>
          <div className="font-medium text-foreground">{project.name}</div>
          <div className="text-sm text-muted-foreground truncate max-w-xs">
            {project.short_description}
          </div>
        </div>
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
      key: 'visibility',
      label: 'Visibilidade',
      render: (project: Project) => (
        <Badge variant={project.is_public ? 'default' : 'secondary'}>
          {project.is_public ? 'Público' : 'Privado'}
        </Badge>
      )
    },
    {
      key: 'stats',
      label: 'Métricas',
      render: (project: Project) => (
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {project.views_count || 0}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {project.interests_count || 0}
          </span>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      render: (project: Project) => (
        <div className="flex items-center gap-1">
          <Link to={`/dashboard/franqueado/projetos/${project.id}`}>
            <Button variant="ghost" size="icon" title="Editar">
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
          <Link to={`/dashboard/franqueado/projetos/${project.id}/stats`}>
            <Button variant="ghost" size="icon" title="Estatísticas">
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            title="Excluir"
            onClick={() => {
              setProjectToDelete(project);
              setDeleteDialogOpen(true);
            }}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <DashboardLayout requiredRole="franqueado">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Meus Projetos</h1>
            <p className="text-muted-foreground">
              Gerencie seus aplicativos e ferramentas.
            </p>
          </div>
          <Link to="/dashboard/franqueado/projetos/novo">
            <Button className="btn-primary-gradient">
              <Plus className="w-4 h-4 mr-2" />
              Novo Projeto
            </Button>
          </Link>
        </div>

        {/* Projects Table */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
            </div>
          ) : (
            <DataTable
              data={projects}
              columns={columns}
              searchPlaceholder="Buscar projetos..."
              searchKeys={['name', 'category'] as (keyof Project)[]}
              emptyMessage="Você ainda não tem projetos. Crie o primeiro!"
            />
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir Projeto</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o projeto "{projectToDelete?.name}"?
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}
