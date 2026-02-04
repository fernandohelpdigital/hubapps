import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { DataTable } from '@/components/dashboard/DataTable';
import { supabase } from '@/integrations/supabase/client';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Mail, 
  Phone, 
  Building2,
  Calendar,
  Eye,
  Edit2,
  Trash2,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { EditLeadModal } from '@/components/dashboard/admin/EditLeadModal';

interface Lead {
  id: string;
  app_name: string;
  email: string | null;
  status: string | null;
  created_at: string | null;
  metadata: Record<string, unknown> | null;
}

const statusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  new: { label: 'Novo', variant: 'default' },
  contacted: { label: 'Contatado', variant: 'secondary' },
  qualified: { label: 'Qualificado', variant: 'outline' },
  converted: { label: 'Convertido', variant: 'default' },
  lost: { label: 'Perdido', variant: 'destructive' }
};

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('app_interests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Map to Lead interface
      const mappedLeads: Lead[] = (data || []).map(item => ({
        id: item.id,
        app_name: item.app_name,
        email: item.email,
        status: item.status,
        created_at: item.created_at,
        metadata: typeof item.metadata === 'object' && item.metadata !== null 
          ? item.metadata as Record<string, unknown> 
          : null
      }));
      
      setLeads(mappedLeads);
    } catch (error) {
      console.error('Erro ao carregar leads:', error);
      toast.error('Erro ao carregar leads');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (leadId: string) => {
    if (!confirm('Tem certeza que deseja excluir este lead?')) return;

    try {
      const { error } = await supabase
        .from('app_interests')
        .delete()
        .eq('id', leadId);

      if (error) throw error;
      toast.success('Lead excluído com sucesso');
      loadLeads();
    } catch (error) {
      console.error('Erro ao excluir lead:', error);
      toast.error('Erro ao excluir lead');
    }
  };

  const filteredLeads = leads.filter(lead => {
    const searchLower = searchTerm.toLowerCase();
    const nome = String(lead.metadata?.nome || '').toLowerCase();
    const email = (lead.email || '').toLowerCase();
    const empresa = String(lead.metadata?.empresa || '').toLowerCase();
    const app = (lead.app_name || '').toLowerCase();
    
    return nome.includes(searchLower) || 
           email.includes(searchLower) || 
           empresa.includes(searchLower) ||
           app.includes(searchLower);
  });

  const columns = [
    {
      key: 'lead',
      label: 'Lead',
      render: (lead: Lead) => {
        const nome = (lead.metadata?.nome as string) || 'Sem nome';
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary/10 text-primary">
                {nome.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-foreground">{nome}</p>
              <p className="text-sm text-muted-foreground">{lead.email || '-'}</p>
            </div>
          </div>
        );
      }
    },
    {
      key: 'contact',
      label: 'Contato',
      render: (lead: Lead) => {
        const telefone = lead.metadata?.telefone as string | undefined;
        const empresa = lead.metadata?.empresa as string | undefined;
        return (
          <div className="space-y-1">
            {telefone && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Phone className="w-3 h-3" />
                {telefone}
              </div>
            )}
            {empresa && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Building2 className="w-3 h-3" />
                {empresa}
              </div>
            )}
          </div>
        );
      }
    },
    {
      key: 'interests',
      label: 'Apps de Interesse',
      render: (lead: Lead) => {
        const interests = (lead.metadata?.interests as string[]) || [lead.app_name];
        return (
          <div className="flex flex-wrap gap-1">
            {interests.map((app, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {app}
              </Badge>
            ))}
          </div>
        );
      }
    },
    {
      key: 'status',
      label: 'Status',
      render: (lead: Lead) => {
        const status = statusLabels[lead.status || 'new'] || statusLabels.new;
        return <Badge variant={status.variant}>{status.label}</Badge>;
      }
    },
    {
      key: 'created_at',
      label: 'Data',
      render: (lead: Lead) => (
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {lead.created_at ? new Date(lead.created_at).toLocaleDateString('pt-BR') : '-'}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Ações',
      render: (lead: Lead) => (
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              setEditingLead(lead);
            }}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(lead.id);
            }}
          >
            <Trash2 className="w-4 h-4" />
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
            <h1 className="text-2xl font-bold text-foreground">Leads</h1>
            <p className="text-muted-foreground">
              Pessoas e empresas interessadas nos aplicativos
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-base py-1 px-3">
              <Users className="w-4 h-4 mr-1" />
              {leads.length} leads
            </Badge>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome, email, empresa ou app..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border border-border p-6">
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <DataTable
              data={filteredLeads}
              columns={columns}
              pageSize={10}
              emptyMessage="Nenhum lead encontrado"
            />
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingLead && (
        <EditLeadModal
          lead={editingLead}
          open={!!editingLead}
          onClose={() => setEditingLead(null)}
          onSave={() => {
            setEditingLead(null);
            loadLeads();
          }}
        />
      )}
    </DashboardLayout>
  );
}
