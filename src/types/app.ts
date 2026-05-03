export interface App {
  id: number;
  nome: string;
  descricao: string;
  descricaoCompleta: string;
  categoria: string;
  status: 'disponivel' | 'desenvolvimento' | 'embreve';
  icone: string;
  url?: string;
  whatsapp?: string;
  paraQuemE: string;
  oqueFaz: string;
  comoConseguirClientes: string;
  demoUrl?: string;
  demoUser?: string;
  demoPassword?: string;
  skipLeadCapture?: boolean;
  ctaLabel?: string;
}

export type FilterStatus = 'todos' | 'disponivel' | 'desenvolvimento' | 'embreve';

export interface StatusConfig {
  label: string;
  className: string;
  icon?: string;
}

export const statusConfig: Record<App['status'], StatusConfig> = {
  disponivel: {
    label: 'Disponível',
    className: 'bg-success text-success-foreground',
  },
  desenvolvimento: {
    label: 'Em Desenvolvimento',
    className: 'bg-warning text-warning-foreground',
  },
  embreve: {
    label: 'Em Breve',
    className: 'bg-muted-status text-primary-foreground',
  },
};
