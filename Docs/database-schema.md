# Smart Shop Manager – Database Schema

## 1. Overview

Smart Shop Manager uses Supabase PostgreSQL as its database.

The database contains nine tables:

1. `profiles`
2. `shops`
3. `products`
4. `customers`
5. `inventory`
6. `sales`
7. `sale_items`
8. `invoices`
9. `forecasts`

All tables belong to the `public` schema. UUIDs are used as primary keys, and foreign keys establish relationships between related tables.

## 2. Table Structures

### 2.1 profiles

Stores user profile information associated with Supabase Authentication.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, Foreign Key → auth.users(id), NOT NULL |
| full_name | text | NULL |
| email | text | UNIQUE, NULL |
| created_at | timestamptz | DEFAULT now(), NULL |

### 2.2 shops

Stores shop information and identifies the user who owns each shop.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| owner_id | uuid | Foreign Key → auth.users(id), NOT NULL |
| shop_name | text | NOT NULL |
| address | text | NULL |
| mobile | text | NULL |
| created_at | timestamptz | DEFAULT now(), NULL |
| updated_at | timestamptz | DEFAULT now(), NULL |

### 2.3 products

Stores product details belonging to individual shops.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| product_name | text | NOT NULL |
| category | text | NULL |
| unit | text | NOT NULL |
| price | numeric | NOT NULL |
| minimum_stock_level | numeric | DEFAULT 0, NULL |
| image_url | text | NULL |
| is_active | boolean | DEFAULT true, NULL |
| created_at | timestamptz | DEFAULT now(), NULL |

### 2.4 customers

Stores customer information associated with a shop.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| customer_name | text | NOT NULL |
| mobile | text | NULL |
| email | text | NULL |
| created_at | timestamptz | DEFAULT now(), NULL |

### 2.5 inventory

Stores current product stock quantities for shops.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| product_id | uuid | Foreign Key → products(id), NOT NULL, UNIQUE |
| quantity | numeric | DEFAULT 0, NOT NULL |
| updated_at | timestamptz | DEFAULT now(), NULL |

### 2.6 sales

Stores sales transaction information.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| customer_id | uuid | Foreign Key → customers(id), NULL |
| invoice_number | text | NULL |
| subtotal | numeric | DEFAULT 0, NOT NULL |
| discount | numeric | DEFAULT 0, NOT NULL |
| tax | numeric | DEFAULT 0, NOT NULL |
| total_amount | numeric | DEFAULT 0, NOT NULL |
| created_at | timestamptz | DEFAULT now(), NULL |

**Unique constraint:** `(shop_id, invoice_number)`.

### 2.7 sale_items

Stores individual product details belonging to a sales transaction. Snapshot columns preserve product information at the time of sale.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| sale_id | uuid | Foreign Key → sales(id), NOT NULL |
| product_id | uuid | Foreign Key → products(id), NULL |
| product_name_snapshot | text | NOT NULL |
| unit_snapshot | text | NOT NULL |
| unit_price_snapshot | numeric | NOT NULL |
| quantity | numeric | NOT NULL |
| line_total | numeric | NOT NULL |

### 2.8 invoices

Stores invoice records associated with sales transactions.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| sale_id | uuid | Foreign Key → sales(id), NOT NULL, UNIQUE |
| invoice_token | uuid | DEFAULT gen_random_uuid(), UNIQUE, NOT NULL |
| created_at | timestamptz | DEFAULT now(), NULL |

### 2.9 forecasts

Stores predicted product demand for specified periods.

| Column | Data Type | Constraints / Default |
|---|---|---|
| id | uuid | Primary Key, DEFAULT gen_random_uuid(), NOT NULL |
| shop_id | uuid | Foreign Key → shops(id), NOT NULL |
| product_id | uuid | Foreign Key → products(id), NULL |
| predicted_demand | numeric | NOT NULL |
| period_start | date | NOT NULL |
| period_end | date | NOT NULL |
| model_version | text | NULL |
| created_at | timestamptz | DEFAULT now(), NULL |

## 3. Primary Key Constraints

Each table has a primary key:

| Table | Primary Key |
|---|---|
| profiles | id |
| shops | id |
| products | id |
| customers | id |
| inventory | id |
| sales | id |
| sale_items | id |
| invoices | id |
| forecasts | id |

## 4. Foreign Key Relationships

| Table | Column | References |
|---|---|---|
| profiles | id | auth.users(id) |
| shops | owner_id | auth.users(id) |
| products | shop_id | shops(id) |
| customers | shop_id | shops(id) |
| inventory | shop_id | shops(id) |
| inventory | product_id | products(id) |
| sales | shop_id | shops(id) |
| sales | customer_id | customers(id) |
| sale_items | shop_id | shops(id) |
| sale_items | sale_id | sales(id) |
| sale_items | product_id | products(id) |
| invoices | shop_id | shops(id) |
| invoices | sale_id | sales(id) |
| forecasts | shop_id | shops(id) |
| forecasts | product_id | products(id) |

## 5. Unique Constraints

| Table | Unique Constraint |
|---|---|
| profiles | email |
| inventory | product_id |
| invoices | sale_id |
| invoices | invoice_token |
| sales | (shop_id, invoice_number) |

The sales table uses a composite unique constraint to prevent duplicate invoice numbers within the same shop.

## 6. Row Level Security (RLS)

Row Level Security is enabled on all nine public tables.

| Table | RLS Enabled |
|---|---|
| profiles | Yes |
| shops | Yes |
| products | Yes |
| customers | Yes |
| inventory | Yes |
| sales | Yes |
| sale_items | Yes |
| invoices | Yes |
| forecasts | Yes |

### 6.1 RLS Policies

The following policies are configured for authenticated users.

| Table | Policy Name | Operation |
|---|---|---|
| profiles | Users can view their own profile | SELECT |
| profiles | Users can update their own profile | UPDATE |
| shops | Owners can manage their shops | ALL |
| products | Shop owners manage products | ALL |
| customers | Shop owners manage customers | ALL |
| inventory | Shop owners manage inventory | ALL |
| sales | Shop owners manage sales | ALL |
| sale_items | Shop owners manage sale items | ALL |
| invoices | Shop owners manage invoices | ALL |
| forecasts | Shop owners manage forecasts | ALL |

### 6.2 Access Control Logic

**Profile policies:**

Users can view and update only their own profile using:

`id = auth.uid()`

**Shop policy:**

Shop owners can manage their own shops using:

`owner_id = auth.uid()`

**Shop-related table policies:**

For products, customers, inventory, sales, sale_items, invoices, and forecasts, access is checked by verifying that the associated shop belongs to the authenticated user.

The policy checks:

`shops.id = table.shop_id AND shops.owner_id = auth.uid()`

These ownership conditions are applied through the respective RLS policies for both existing rows and new or updated rows.

## 7. Database Relationships Overview

The database follows a shop-based structure.

- One authenticated user can own shops.
- Each shop can contain products and customers.
- Inventory tracks product quantities.
- Sales records store transaction details.
- Each sale can contain multiple sale items.
- Invoice records are linked to sales.
- Forecast records store predicted demand for a shop and optionally a product.
- User profiles are linked to Supabase Authentication accounts.

## 8. Database Design Notes

- UUIDs are used for primary keys.
- `gen_random_uuid()` generates default IDs for the tables where configured.
- `now()` is used as the default for applicable timestamp columns.
- `timestamptz` represents timezone-aware timestamps.
- `numeric` is used for monetary values, quantities, and demand predictions.
- `date` is used for forecast periods.
- Foreign keys maintain relationships between tables.
- Unique constraints help prevent duplicate records.
- Row Level Security enforces user and shop ownership at the database level.

**Note:** Column nullability and defaults are documented according to the current database schema. Timestamp columns are nullable unless explicitly marked otherwise.
