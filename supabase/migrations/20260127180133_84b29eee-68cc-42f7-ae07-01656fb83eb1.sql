-- Fix 1: Drop unused create_app_interest function that bypasses RLS
-- Application uses direct INSERT which respects RLS policies
DROP FUNCTION IF EXISTS public.create_app_interest(uuid, integer, character varying, interest_type);

-- Fix 2: Update access_logs INSERT policy to enforce user_id ownership
DROP POLICY IF EXISTS "Qualquer usuário autenticado pode inserir logs" ON public.access_logs;

CREATE POLICY "Users can only insert their own logs"
  ON public.access_logs FOR INSERT
  WITH CHECK (
    auth.uid() = user_id OR 
    user_id IS NULL  -- Allow NULL for system logs
  );