-- ============================================================
-- SMART SHOP MANAGER
-- PHASE 1: DATABASE VERIFICATION QUERIES
-- ============================================================
-- These queries inspect the database structure, constraints,
-- RLS policies, and Supabase Authentication relationships.
-- They are read-only verification queries.
-- ============================================================


-- ============================================================
-- QUERY 1: TABLE COLUMNS, DATA TYPES AND DEFAULTS
-- ============================================================

SELECT
    table_name,
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public'
ORDER BY table_name, ordinal_position;


-- ============================================================
-- QUERY 2: PRIMARY KEYS, FOREIGN KEYS AND UNIQUE CONSTRAINTS
-- ============================================================

SELECT
    tc.table_name,
    tc.constraint_name,
    tc.constraint_type,
    kcu.column_name,
    ccu.table_schema AS referenced_schema,
    ccu.table_name AS referenced_table,
    ccu.column_name AS referenced_column
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.constraint_schema = kcu.constraint_schema
LEFT JOIN information_schema.constraint_column_usage ccu
    ON tc.constraint_name = ccu.constraint_name
    AND tc.constraint_schema = ccu.constraint_schema
WHERE tc.table_schema = 'public'
AND tc.constraint_type IN ('PRIMARY KEY', 'FOREIGN KEY', 'UNIQUE')
ORDER BY tc.table_name, tc.constraint_type;


-- ============================================================
-- QUERY 3: ROW LEVEL SECURITY POLICIES
-- ============================================================

SELECT
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;


-- ============================================================
-- QUERY 4: CHECK ROW LEVEL SECURITY ENABLED STATUS
-- ============================================================

SELECT
    schemaname,
    tablename,
    rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;


-- ============================================================
-- QUERY 5: VERIFY FOREIGN KEYS TO SUPABASE AUTHENTICATION
-- ============================================================

SELECT
    c.conrelid::regclass AS table_name,
    c.conname AS constraint_name,
    a.attname AS column_name,
    c.confrelid::regclass AS referenced_table,
    af.attname AS referenced_column
FROM pg_constraint c
JOIN LATERAL unnest(c.conkey) WITH ORDINALITY AS k(attnum, ord)
    ON true
JOIN pg_attribute a
    ON a.attrelid = c.conrelid
    AND a.attnum = k.attnum
JOIN LATERAL unnest(c.confkey) WITH ORDINALITY AS fk(attnum, ord)
    ON fk.ord = k.ord
JOIN pg_attribute af
    ON af.attrelid = c.confrelid
    AND af.attnum = fk.attnum
WHERE c.contype = 'f'
AND c.conrelid IN (
    'public.profiles'::regclass,
    'public.shops'::regclass
);


-- ============================================================
-- EXPECTED QUERY 5 REFERENCES
-- ============================================================
-- profiles.id    -> auth.users.id
-- shops.owner_id -> auth.users.id
--
-- ============================================================
-- END OF PHASE 1 VERIFICATION QUERIES
-- ============================================================
