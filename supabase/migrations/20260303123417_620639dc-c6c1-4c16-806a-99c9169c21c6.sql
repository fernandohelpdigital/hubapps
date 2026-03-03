
-- Enum para status de tarefas CAF
CREATE TYPE public.caf_task_status AS ENUM ('pendente', 'em_andamento', 'concluida');

-- Enum para prioridade
CREATE TYPE public.caf_priority AS ENUM ('normal', 'importante', 'urgente');

-- Enum para tipo de recurso
CREATE TYPE public.caf_resource_type AS ENUM ('video', 'artigo', 'documento', 'imagem');

-- =====================
-- TABELA: caf_announcements
-- =====================
CREATE TABLE public.caf_announcements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  priority public.caf_priority NOT NULL DEFAULT 'normal',
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.caf_announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins podem gerenciar avisos" ON public.caf_announcements
  FOR ALL USING (public.is_admin());

CREATE POLICY "Franqueados podem ver avisos publicados" ON public.caf_announcements
  FOR SELECT USING (
    is_published = true AND public.has_role(auth.uid(), 'franqueado')
  );

CREATE TRIGGER update_caf_announcements_updated_at
  BEFORE UPDATE ON public.caf_announcements
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================
-- TABELA: caf_resources
-- =====================
CREATE TABLE public.caf_resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  type public.caf_resource_type NOT NULL,
  url TEXT,
  file_path TEXT,
  category TEXT,
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.caf_resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins podem gerenciar recursos" ON public.caf_resources
  FOR ALL USING (public.is_admin());

CREATE POLICY "Franqueados podem ver recursos" ON public.caf_resources
  FOR SELECT USING (public.has_role(auth.uid(), 'franqueado'));

CREATE TRIGGER update_caf_resources_updated_at
  BEFORE UPDATE ON public.caf_resources
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================
-- TABELA: caf_tasks
-- =====================
CREATE TABLE public.caf_tasks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  assigned_to UUID NOT NULL,
  created_by UUID NOT NULL,
  due_date DATE,
  status public.caf_task_status NOT NULL DEFAULT 'pendente',
  priority public.caf_priority NOT NULL DEFAULT 'normal',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.caf_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins podem gerenciar todas as tarefas" ON public.caf_tasks
  FOR ALL USING (public.is_admin());

CREATE POLICY "Franqueados podem ver suas tarefas" ON public.caf_tasks
  FOR SELECT USING (assigned_to = auth.uid());

CREATE POLICY "Franqueados podem atualizar status das suas tarefas" ON public.caf_tasks
  FOR UPDATE USING (assigned_to = auth.uid());

CREATE TRIGGER update_caf_tasks_updated_at
  BEFORE UPDATE ON public.caf_tasks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =====================
-- STORAGE: caf-files bucket
-- =====================
INSERT INTO storage.buckets (id, name, public) VALUES ('caf-files', 'caf-files', false);

CREATE POLICY "Admins podem gerenciar arquivos CAF" ON storage.objects
  FOR ALL USING (bucket_id = 'caf-files' AND public.is_admin());

CREATE POLICY "Franqueados podem ver arquivos CAF" ON storage.objects
  FOR SELECT USING (bucket_id = 'caf-files' AND public.has_role(auth.uid(), 'franqueado'));
