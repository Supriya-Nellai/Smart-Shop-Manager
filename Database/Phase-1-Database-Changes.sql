-- ============================================================
-- SMART SHOP MANAGER
-- PHASE 1: DATABASE CHANGES
-- ============================================================
-- This file archives additional database permission changes
-- performed during Phase 1 testing.
-- ============================================================


-- ============================================================
-- STEP 21: GRANT SHOP TABLE PERMISSIONS
-- ============================================================
-- The authenticated role initially did not have the required
-- SELECT and INSERT privileges on the shops table.
-- The following grant was executed to allow authenticated
-- users to create and read shop records, subject to RLS policies.

GRANT SELECT, INSERT
ON TABLE public.shops
TO authenticated;


-- ============================================================
-- END OF PHASE 1 DATABASE CHANGES
-- ============================================================
