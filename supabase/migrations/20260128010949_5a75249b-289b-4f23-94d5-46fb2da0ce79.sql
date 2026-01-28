-- Remove foreign key constraint from app_interests.user_id to allow anonymous leads
ALTER TABLE public.app_interests DROP CONSTRAINT IF EXISTS app_interests_user_id_fkey;

-- Make user_id nullable (leads don't need auth)
ALTER TABLE public.app_interests ALTER COLUMN user_id DROP NOT NULL;

-- Add email column for lead identification (not relying on auth)
ALTER TABLE public.app_interests ADD COLUMN IF NOT EXISTS email VARCHAR(255);

-- Create index on email for fast lookups
CREATE INDEX IF NOT EXISTS idx_app_interests_email ON public.app_interests(email);

-- Update RLS policy to allow inserts without auth (for leads)
DROP POLICY IF EXISTS "Usuários podem criar seus próprios interesses" ON public.app_interests;

CREATE POLICY "Anyone can create interests (leads)" 
ON public.app_interests 
FOR INSERT 
WITH CHECK (true);

-- Keep existing select policies for admins/franqueados
-- Leads don't need to read their own data from the app