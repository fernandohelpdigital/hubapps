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
    className: 'badge-disponivel',
  },
  desenvolvimento: {
    label: 'Em Desenvolvimento',
    className: 'badge-desenvolvimento',
  },
  embreve: {
    label: 'Em Breve',
    className: 'badge-embreve',
  },
};
