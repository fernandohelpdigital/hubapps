-- Create a security definer function to check if a franchisee owns a project by app_name
-- This bridges the gap between app_interests.app_name and projects.name
CREATE OR REPLACE FUNCTION public.franchisee_owns_project_by_name(_user_id uuid, _app_name character varying)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.projects
    WHERE owner_id = _user_id
      AND name = _app_name
  )
$$;

-- Drop the overly permissive policy that allows ALL franchisees to see ALL leads
DROP POLICY IF EXISTS "Admins e franqueados podem ver todos os interesses" ON public.app_interests;

-- Create a new policy that restricts franchisees to only see leads for their own projects
CREATE POLICY "Franqueados veem apenas leads de seus projetos"
  ON public.app_interests FOR SELECT
  USING (
    public.is_admin() OR 
    (
      public.has_role(auth.uid(), 'franqueado') AND 
      public.franchisee_owns_project_by_name(auth.uid(), app_name)
    ) OR
    auth.uid() = user_id
  );