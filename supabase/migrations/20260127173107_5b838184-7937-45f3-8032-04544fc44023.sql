-- ============================================
-- ENUM TYPES
-- ============================================
CREATE TYPE public.app_role AS ENUM ('lead', 'profissional_ti', 'franqueado', 'admin');
CREATE TYPE public.lead_stage AS ENUM ('new_lead', 'contacted', 'qualified', 'demo_scheduled', 'proposal_sent', 'negotiation', 'won', 'lost');
CREATE TYPE public.interest_type AS ENUM ('view', 'demo_request', 'access_attempt', 'download');
CREATE TYPE public.interest_status AS ENUM ('new', 'contacted', 'qualified', 'converted', 'lost');
CREATE TYPE public.project_status AS ENUM ('disponivel', 'desenvolvimento', 'embreve', 'descontinuado');

-- ============================================
-- TABELA: profiles (perfis de usuários)
-- ============================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company_name VARCHAR(255),
  avatar_url TEXT,
  city VARCHAR(100),
  state VARCHAR(2),
  country VARCHAR(2) DEFAULT 'BR',
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'blocked')),
  last_login TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_profiles_email ON public.profiles(email);
CREATE INDEX idx_profiles_status ON public.profiles(status);
CREATE INDEX idx_profiles_created_at ON public.profiles(created_at DESC);

-- ============================================
-- TABELA: user_roles (roles em tabela separada)
-- ============================================
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (user_id, role)
);

CREATE INDEX idx_user_roles_user_id ON public.user_roles(user_id);
CREATE INDEX idx_user_roles_role ON public.user_roles(role);

-- ============================================
-- FUNCTION: has_role (security definer)
-- ============================================
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- ============================================
-- FUNCTION: is_admin (helper)
-- ============================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.has_role(auth.uid(), 'admin')
$$;

-- ============================================
-- TABELA: app_interests (captura de leads)
-- ============================================
CREATE TABLE public.app_interests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  app_id INTEGER NOT NULL,
  app_name VARCHAR(255) NOT NULL,
  interest_type interest_type DEFAULT 'view',
  status interest_status DEFAULT 'new',
  utm_source VARCHAR(100),
  utm_campaign VARCHAR(100),
  utm_medium VARCHAR(100),
  referrer TEXT,
  sales_notes TEXT,
  assigned_to UUID REFERENCES auth.users(id),
  contacted_at TIMESTAMP WITH TIME ZONE,
  converted_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT unique_user_app UNIQUE (user_id, app_id)
);

CREATE INDEX idx_app_interests_user_id ON public.app_interests(user_id);
CREATE INDEX idx_app_interests_status ON public.app_interests(status);
CREATE INDEX idx_app_interests_created_at ON public.app_interests(created_at DESC);
CREATE INDEX idx_app_interests_assigned_to ON public.app_interests(assigned_to);

-- ============================================
-- TABELA: projects (projetos dos franqueados)
-- ============================================
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  status project_status DEFAULT 'disponivel',
  icon_name VARCHAR(100),
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  target_audience TEXT NOT NULL,
  features TEXT NOT NULL,
  sales_strategy TEXT NOT NULL,
  app_url TEXT,
  demo_url TEXT,
  whatsapp_number VARCHAR(20),
  contact_email VARCHAR(255),
  is_public BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  views_count INTEGER DEFAULT 0,
  interests_count INTEGER DEFAULT 0,
  conversions_count INTEGER DEFAULT 0,
  published_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_projects_owner_id ON public.projects(owner_id);
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_is_public ON public.projects(is_public);
CREATE INDEX idx_projects_is_featured ON public.projects(is_featured);
CREATE INDEX idx_projects_created_at ON public.projects(created_at DESC);

-- ============================================
-- TABELA: sales_pipeline (pipeline de vendas)
-- ============================================
CREATE TABLE public.sales_pipeline (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  assigned_to UUID REFERENCES auth.users(id),
  stage lead_stage DEFAULT 'new_lead',
  deal_value DECIMAL(10, 2),
  probability INTEGER CHECK (probability BETWEEN 0 AND 100),
  expected_close_date DATE,
  notes TEXT,
  lost_reason TEXT,
  stage_changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  closed_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_sales_pipeline_lead_id ON public.sales_pipeline(lead_id);
CREATE INDEX idx_sales_pipeline_assigned_to ON public.sales_pipeline(assigned_to);
CREATE INDEX idx_sales_pipeline_stage ON public.sales_pipeline(stage);
CREATE INDEX idx_sales_pipeline_created_at ON public.sales_pipeline(created_at DESC);

-- ============================================
-- TABELA: access_logs (auditoria)
-- ============================================
CREATE TABLE public.access_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  resource_type VARCHAR(50),
  resource_id VARCHAR(255),
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_access_logs_user_id ON public.access_logs(user_id);
CREATE INDEX idx_access_logs_created_at ON public.access_logs(created_at DESC);
CREATE INDEX idx_access_logs_action ON public.access_logs(action);

-- ============================================
-- TRIGGERS: updated_at automático
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_sales_pipeline_updated_at BEFORE UPDATE ON public.sales_pipeline
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- TRIGGER: Criar profile automaticamente
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone, company_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'company_name', '')
  );
  
  -- Atribuir role padrão de lead
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'lead');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- FUNCTION: criar interesse em app
-- ============================================
CREATE OR REPLACE FUNCTION public.create_app_interest(
  p_user_id UUID,
  p_app_id INTEGER,
  p_app_name VARCHAR,
  p_interest_type interest_type DEFAULT 'access_attempt'
)
RETURNS UUID AS $$
DECLARE
  v_interest_id UUID;
BEGIN
  INSERT INTO public.app_interests (user_id, app_id, app_name, interest_type)
  VALUES (p_user_id, p_app_id, p_app_name, p_interest_type)
  ON CONFLICT (user_id, app_id) DO UPDATE
    SET 
      created_at = NOW(),
      interest_type = EXCLUDED.interest_type
  RETURNING id INTO v_interest_id;
  
  RETURN v_interest_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- ============================================
-- RLS: Habilitar em todas as tabelas
-- ============================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales_pipeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_logs ENABLE ROW LEVEL SECURITY;

-- ============================================
-- RLS POLICIES: profiles
-- ============================================
CREATE POLICY "Usuários podem ver seu próprio perfil"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Usuários podem atualizar seu próprio perfil"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins podem ver todos os perfis"
  ON public.profiles FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins podem atualizar todos os perfis"
  ON public.profiles FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Profiles são criados via trigger"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================
-- RLS POLICIES: user_roles
-- ============================================
CREATE POLICY "Usuários podem ver suas próprias roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins podem gerenciar todas as roles"
  ON public.user_roles FOR ALL
  USING (public.is_admin());

-- ============================================
-- RLS POLICIES: app_interests
-- ============================================
CREATE POLICY "Usuários podem ver seus próprios interesses"
  ON public.app_interests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem criar seus próprios interesses"
  ON public.app_interests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins e franqueados podem ver todos os interesses"
  ON public.app_interests FOR SELECT
  USING (
    public.is_admin() OR 
    public.has_role(auth.uid(), 'franqueado')
  );

CREATE POLICY "Admins podem gerenciar todos os interesses"
  ON public.app_interests FOR ALL
  USING (public.is_admin());

-- ============================================
-- RLS POLICIES: projects
-- ============================================
CREATE POLICY "Todos podem ver projetos públicos"
  ON public.projects FOR SELECT
  USING (is_public = true);

CREATE POLICY "Franqueados podem ver seus próprios projetos"
  ON public.projects FOR SELECT
  USING (owner_id = auth.uid());

CREATE POLICY "Franqueados podem criar projetos"
  ON public.projects FOR INSERT
  WITH CHECK (
    owner_id = auth.uid() AND 
    public.has_role(auth.uid(), 'franqueado')
  );

CREATE POLICY "Franqueados podem atualizar seus projetos"
  ON public.projects FOR UPDATE
  USING (owner_id = auth.uid());

CREATE POLICY "Franqueados podem deletar seus projetos"
  ON public.projects FOR DELETE
  USING (owner_id = auth.uid());

CREATE POLICY "Admins podem gerenciar todos os projetos"
  ON public.projects FOR ALL
  USING (public.is_admin());

-- ============================================
-- RLS POLICIES: sales_pipeline
-- ============================================
CREATE POLICY "Leads podem ver seu próprio pipeline"
  ON public.sales_pipeline FOR SELECT
  USING (lead_id = auth.uid());

CREATE POLICY "Vendedores veem seus leads atribuídos"
  ON public.sales_pipeline FOR SELECT
  USING (assigned_to = auth.uid());

CREATE POLICY "Admins podem gerenciar todo o pipeline"
  ON public.sales_pipeline FOR ALL
  USING (public.is_admin());

CREATE POLICY "Franqueados podem ver o pipeline"
  ON public.sales_pipeline FOR SELECT
  USING (public.has_role(auth.uid(), 'franqueado'));

-- ============================================
-- RLS POLICIES: access_logs
-- ============================================
CREATE POLICY "Usuários podem ver seus próprios logs"
  ON public.access_logs FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Qualquer usuário autenticado pode inserir logs"
  ON public.access_logs FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins podem ver todos os logs"
  ON public.access_logs FOR SELECT
  USING (public.is_admin());