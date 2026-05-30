import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { DataTable } from '@/components/dashboard/DataTable';
import { supabase } from '@/integrations/supabase/client';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  Building2, 
  Phone, 
  Calendar,
  FolderKanban,
  Edit2,
  Search,
  MapPin,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { EditFranqueadoModal } from '@/components/dashboard/admin/EditFranqueadoModal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Franqueado {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  status: string | null;
  created_at: string | null;
  city: string | null;
  state: string | null;
  projects_count?: number;
}

export default function AdminFranqueados() {
  const [franqueados, setFranqueados] = useState<Franqueado[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingFranqueado, setEditingFranqueado] = useState<Franqueado | null>(null);

  useEffect(() => {
    loadFranqueados();
  }, []);

  const loadFranqueados = async () => {
    setLoading(true);
    try {
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('user_id')
        .eq('role', 'franqueado');

      if (roleError) throw roleError;

      if (!roleData || roleData.length === 0) {
        setFranqueados([]);
        return;
      }

      const userIds = roleData.map(r => r.user_id);

      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .in('id', userIds)
        .order('created_at', { ascending: false });

      if (profilesError) throw profilesError;

      const { data: projectsData, error: projectsError } = await supabase
        .from('projects')
        .select('owner_id');

      if (projectsError) throw projectsError;

      const projectCounts: Record<string, number> = {};
      projectsData?.forEach(p => {
        projectCounts[p.owner_id] = (projectCounts[p.owner_id] || 0) + 1;
      });

      const franqueadosWithProjects = (profilesData || []).map(f => ({
        ...f,
        projects_count: projectCounts[f.id] || 0
      }));

      setFranqueados(franqueadosWithProjects);
    } catch (error) {
      console.error('Erro ao carregar franqueados:', error);
      toast.error('Erro ao carregar franqueados');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (franqueado: Franqueado) => {
    const newStatus = franqueado.status === 'active' ? 'inactive' : 'active';
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ status: newStatus })
        .eq('id', franqueado.id);

      if (error) throw error;
      toast.success(`Franqueado ${newStatus === 'active' ? 'ativado' : 'desativado'} com sucesso`);
      loadFranqueados();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      toast.error('Erro ao atualizar status');
    }
  };

  const filteredFranqueados = franqueados.filter(f => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = f.full_name?.toLowerCase().includes(searchLower) ||
           f.email?.toLowerCase().includes(searchLower) ||
           f.company_name?.toLowerCase().includes(searchLower);

    const matchesStatus = statusFilter === 'all' || f.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: 'franqueado',
      label: 'Franqueado',
      render: (f: Franqueado) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-secondary text-foreground font-semibold">
              {f.full_name?.charAt(0).toUpperCase() || 'F'}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground">{f.full_name}</p>
            <p className="text-sm text-muted-foreground">{f.email}</p>
          </div>
        </div>
      )
    },
    {
      key: 'company',
      label: 'Empresa',
      render: (f: Franqueado) => (
        <div className="flex items-center gap-1">
          <Building2 className="w-4 h-4 text-muted-foreground" />
          <span>{f.company_name || '-'}</span>
        </div>
      )
    },
    {
      key: 'contact',
      label: 'Contato',
      render: (f: Franqueado) => (
        <div className="space-y-1">
          {f.phone && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Phone className="w-3 h-3" />
              {f.phone}
            </div>
          )}
          {(f.city || f.state) && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              {[f.city, f.state].filter(Boolean).join(' - ')}
            </div>
          )}
        </div>
      )
    },
    {
      key: 'projects',
      label: 'Projetos',
      render: (f: Franqueado) => (
        <div className="flex items-center gap-1">
          <FolderKanban className="w-4 h-4 text-muted-foreground" />
          <span>{f.projects_count || 0}</span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (f: Franqueado) => (
        <Badge variant={f.status === 'active' ? 'default' : 'secondary'}>
          {f.status === 'active' ? 'Ativo' : 'Inativo'}
        </Badge>
      )
    },
    {
      key: 'created_at',
      label: 'Adesão',
      render: (f: Franqueado) => (
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {f.created_at ? new Date(f.created_at).toLocaleDateString('pt-BR') : '-'}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      render: (f: Franqueado) => (
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              setEditingFranqueado(f);
            }}
            title="Editar"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              toggleStatus(f);
            }}
            title={f.status === 'active' ? 'Desativar' : 'Ativar'}
          >
            {f.status === 'active' ? (
              <ToggleRight className="w-4 h-4 text-brand-orange" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-muted-foreground" />
            )}
          </Button>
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
            <h1 className="text-2xl font-bold text-foreground">Franqueados</h1>
            <p className="text-muted-foreground">
              Gerenciar parceiros franqueados da plataforma
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-base py-1 px-3">
              <Building2 className="w-4 h-4 mr-1" />
              {franqueados.length} franqueados
            </Badge>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome, email ou empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              <SelectItem value="active">Ativos</SelectItem>
              <SelectItem value="inactive">Inativos</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="bg-card rounded-md border border-border shadow-soft p-6">
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
            </div>
          ) : (
            <DataTable
              data={filteredFranqueados}
              columns={columns}
              pageSize={10}
              emptyMessage="Nenhum franqueado encontrado"
            />
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingFranqueado && (
        <EditFranqueadoModal
          franqueado={editingFranqueado}
          open={!!editingFranqueado}
          onClose={() => setEditingFranqueado(null)}
          onSave={() => {
            setEditingFranqueado(null);
            loadFranqueados();
          }}
        />
      )}
    </DashboardLayout>
  );
}