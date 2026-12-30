-- ============================================================
-- SMART SHOP MANAGER
-- PHASE 1: DATABASE SETUP
-- ============================================================
-- This file archives the SQL used for the initial database setup.
-- Do not execute this entire file again on the existing database.
-- ============================================================


-- ============================================================
-- STEP 5.2: CREATE PROFILES TABLE
-- ============================================================

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- STEP 5.3: CREATE SHOPS TABLE
-- ============================================================

CREATE TABLE public.shops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    shop_name TEXT NOT NULL,
    address TEXT,
    mobile TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- STEP 5.4: CREATE PRODUCTS TABLE
-- ============================================================

CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    product_name TEXT NOT NULL,
    category TEXT,
    unit TEXT NOT NULL,
    price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
    minimum_stock_level NUMERIC(12,3) DEFAULT 0 CHECK (minimum_stock_level >= 0),
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- STEP 5.5: CREATE INVENTORY TABLE
-- ============================================================

CREATE TABLE public.inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES public.products(id),
    quantity NUMERIC(12,3) NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(product_id)
);


-- ============================================================
-- STEP 5.6: CREATE CUSTOMERS TABLE
-- ============================================================

CREATE TABLE public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    customer_name TEXT NOT NULL,
    mobile TEXT,
    email TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- STEP 5.7: CREATE SALES TABLE
-- ============================================================

CREATE TABLE public.sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.customers(id),
    invoice_number TEXT,
    subtotal NUMERIC(12,2) NOT NULL DEFAULT 0,
    discount NUMERIC(12,2) NOT NULL DEFAULT 0,
    tax NUMERIC(12,2) NOT NULL DEFAULT 0,
    total_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(shop_id, invoice_number)
);


-- ============================================================
-- STEP 5.8: CREATE SALE_ITEMS TABLE
-- ============================================================

CREATE TABLE public.sale_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    sale_id UUID NOT NULL REFERENCES public.sales(id),
    product_id UUID REFERENCES public.products(id),
    product_name_snapshot TEXT NOT NULL,
    unit_snapshot TEXT NOT NULL,
    unit_price_snapshot NUMERIC(12,2) NOT NULL,
    quantity NUMERIC(12,3) NOT NULL,
    line_total NUMERIC(12,2) NOT NULL
);


-- ============================================================
-- STEP 5.9: CREATE INVOICES TABLE
-- ============================================================

CREATE TABLE public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    sale_id UUID NOT NULL UNIQUE REFERENCES public.sales(id),
    invoice_token UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================================
-- STEP 5.10: CREATE FORECASTS TABLE
-- ============================================================

CREATE TABLE public.forecasts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id),
    predicted_demand NUMERIC(12,3) NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    model_version TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CHECK (period_end >= period_start)
);


-- ============================================================
-- STEP 6.1: ENABLE ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sale_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forecasts ENABLE ROW LEVEL SECURITY;


-- ============================================================
-- STEP 6.2: CREATE PROFILES POLICIES
-- ============================================================

CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (id = auth.uid());


CREATE POLICY "Users can update their own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());


-- ============================================================
-- STEP 6.3: CREATE SHOPS POLICY
-- ============================================================

CREATE POLICY "Owners can manage their shops"
ON public.shops
FOR ALL
TO authenticated
USING (owner_id = auth.uid())
WITH CHECK (owner_id = auth.uid());


-- ============================================================
-- STEP 6.4: CREATE SHOP-OWNED TABLE POLICIES
-- ============================================================

-- PRODUCTS

CREATE POLICY "Shop owners manage products"
ON public.products
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = products.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = products.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- INVENTORY

CREATE POLICY "Shop owners manage inventory"
ON public.inventory
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = inventory.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = inventory.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- CUSTOMERS

CREATE POLICY "Shop owners manage customers"
ON public.customers
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = customers.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = customers.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- SALES

CREATE POLICY "Shop owners manage sales"
ON public.sales
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = sales.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = sales.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- SALE ITEMS

CREATE POLICY "Shop owners manage sale items"
ON public.sale_items
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = sale_items.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = sale_items.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- INVOICES

CREATE POLICY "Shop owners manage invoices"
ON public.invoices
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = invoices.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = invoices.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- FORECASTS

CREATE POLICY "Shop owners manage forecasts"
ON public.forecasts
FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = forecasts.shop_id
        AND shops.owner_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.shops
        WHERE shops.id = forecasts.shop_id
        AND shops.owner_id = auth.uid()
    )
);


-- ============================================================
-- STEP 7: AUTOMATIC PROFILE CREATION
-- CREATE FUNCTION
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, email)
    VALUES (
        NEW.id,
        NEW.raw_user_meta_data ->> 'full_name',
        NEW.email
    );

    RETURN NEW;
END;
$$;


-- ============================================================
-- STEP 7: CREATE AUTH USER TRIGGER
-- ============================================================

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();


-- ============================================================
-- END OF PHASE 1 DATABASE SETUP
-- ============================================================
