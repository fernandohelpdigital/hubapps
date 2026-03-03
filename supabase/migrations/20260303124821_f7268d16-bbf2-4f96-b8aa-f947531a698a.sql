
-- Remove CAF tables
DROP TABLE IF EXISTS public.caf_tasks;
DROP TABLE IF EXISTS public.caf_resources;
DROP TABLE IF EXISTS public.caf_announcements;

-- Remove CAF enums
DROP TYPE IF EXISTS public.caf_task_status;
DROP TYPE IF EXISTS public.caf_priority;
DROP TYPE IF EXISTS public.caf_resource_type;

-- Remove CAF storage bucket
DELETE FROM storage.buckets WHERE id = 'caf-files';
