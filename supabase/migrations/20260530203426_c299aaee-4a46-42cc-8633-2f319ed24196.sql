-- 1) Tighten sales_pipeline franchisee visibility
DROP POLICY IF EXISTS "Franqueados podem ver o pipeline" ON public.sales_pipeline;

CREATE POLICY "Franqueados veem pipeline dos seus projetos"
ON public.sales_pipeline
FOR SELECT
TO authenticated
USING (
  has_role(auth.uid(), 'franqueado'::app_role)
  AND EXISTS (
    SELECT 1
    FROM public.app_interests ai
    WHERE ai.id = sales_pipeline.lead_id
      AND public.franchisee_owns_project_by_name(auth.uid(), ai.app_name)
  )
);

-- 2) Remove confusing anon-scoped profiles policy (USING false adds no protection
--    because RLS already denies by default when no permissive policy matches).
DROP POLICY IF EXISTS "Require authentication for profiles access" ON public.profiles;