-- Add policy to require authentication for SELECT on profiles table
-- This prevents anonymous users from accessing user personal data

CREATE POLICY "Require authentication for profiles access"
  ON public.profiles
  FOR SELECT
  TO anon
  USING (false);

-- Note: Existing policy already allows authenticated users to view their own profile
-- This new policy explicitly denies anonymous access