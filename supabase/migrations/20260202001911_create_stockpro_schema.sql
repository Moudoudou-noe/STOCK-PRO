/*
  # StockPro XAF Database Schema

  ## Overview
  Complete database schema for StockPro XAF - an intelligent inventory management system
  for Congolese merchants with FCFA (XAF) pricing.

  ## New Tables
  
  ### 1. `profiles`
  User business profiles with customization
  - `id` (uuid, references auth.users)
  - `business_name` (text) - Business name
  - `phone` (text) - Contact phone
  - `logo_url` (text) - Business logo URL
  - `theme_preference` (text) - UI theme (default: blue-gold)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `categories`
  Product categories for organization
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `name` (text) - Category name (e.g., "Électro", "Immo")
  - `color` (text) - Display color
  - `created_at` (timestamptz)

  ### 3. `articles`
  Inventory items with pricing and stock
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `category_id` (uuid, references categories)
  - `name` (text) - Article name
  - `description` (text) - Description
  - `quantity` (integer) - Current stock quantity
  - `prix_achat` (integer) - Purchase price in XAF (stored as cents)
  - `prix_vente` (integer) - Selling price in XAF (stored as cents)
  - `image_url` (text) - Product image
  - `barcode` (text) - Generated barcode/QR
  - `alert_threshold` (integer) - Low stock alert threshold (default 10)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. `sales`
  Sales transactions with automatic profit calculation
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `article_id` (uuid, references articles)
  - `quantity_sold` (integer) - Quantity sold
  - `prix_vente_unitaire` (integer) - Unit selling price in XAF
  - `prix_achat_unitaire` (integer) - Unit purchase price in XAF
  - `benefice_unitaire` (integer) - Unit profit (auto-calculated)
  - `benefice_total` (integer) - Total profit (auto-calculated)
  - `montant_total` (integer) - Total amount (quantity × prix_vente)
  - `client_name` (text) - Optional customer name
  - `notes` (text) - Additional notes
  - `sale_date` (timestamptz) - Sale timestamp
  - `created_at` (timestamptz)

  ### 5. `badges`
  Gamification achievements
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `badge_type` (text) - Type: "first_sale", "100_sales", "elite_seller", etc.
  - `title` (text) - Badge title
  - `description` (text) - Badge description
  - `icon` (text) - Icon name
  - `earned_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Authenticated users only
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name text NOT NULL,
  phone text,
  logo_url text,
  theme_preference text DEFAULT 'blue-gold',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text DEFAULT '#3B82F6',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own categories"
  ON categories FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own categories"
  ON categories FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  description text DEFAULT '',
  quantity integer NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  prix_achat integer NOT NULL CHECK (prix_achat > 0),
  prix_vente integer NOT NULL CHECK (prix_vente > 0),
  image_url text,
  barcode text,
  alert_threshold integer DEFAULT 10,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own articles"
  ON articles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own articles"
  ON articles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own articles"
  ON articles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own articles"
  ON articles FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create sales table
CREATE TABLE IF NOT EXISTS sales (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  article_id uuid NOT NULL REFERENCES articles(id) ON DELETE RESTRICT,
  quantity_sold integer NOT NULL CHECK (quantity_sold > 0),
  prix_vente_unitaire integer NOT NULL,
  prix_achat_unitaire integer NOT NULL,
  benefice_unitaire integer NOT NULL,
  benefice_total integer NOT NULL,
  montant_total integer NOT NULL,
  client_name text DEFAULT '',
  notes text DEFAULT '',
  sale_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sales ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sales"
  ON sales FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sales"
  ON sales FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own sales"
  ON sales FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create badges table
CREATE TABLE IF NOT EXISTS badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  badge_type text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  earned_at timestamptz DEFAULT now()
);

ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own badges"
  ON badges FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert badges"
  ON badges FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_articles_user_id ON articles(user_id);
CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_sales_user_id ON sales(user_id);
CREATE INDEX IF NOT EXISTS idx_sales_article_id ON sales(article_id);
CREATE INDEX IF NOT EXISTS idx_sales_date ON sales(sale_date);
CREATE INDEX IF NOT EXISTS idx_categories_user_id ON categories(user_id);
CREATE INDEX IF NOT EXISTS idx_badges_user_id ON badges(user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_articles_updated_at ON articles;
CREATE TRIGGER update_articles_updated_at
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();