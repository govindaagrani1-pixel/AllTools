# Virexa Security Fix

Applied in this build:
- Hardened `public.profiles` UPDATE RLS.
- Authenticated users can update their own profile only while preserving the existing `is_admin` value.
- Broad self-update policies on `public.profiles` were removed from the canonical schema.

Deployment requirement:
Apply the updated `supabase/schema.sql` to the deployed Supabase project before considering the admin escalation fixed in production.

Do not expose Supabase service-role credentials in frontend code.
