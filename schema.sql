-- ==============================================================================
-- Fana Sacco Dynamic Enterprise E-Commerce & Portal Database Schema (PostgreSQL)
-- ==============================================================================

-- 1. Users & RBAC
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(64) NOT NULL DEFAULT 'product_admin',
  avatar TEXT,
  password_hash TEXT,
  salt TEXT,
  status VARCHAR(32) NOT NULL DEFAULT 'active',
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 2. Branding & Global Settings
CREATE TABLE IF NOT EXISTS settings (
  key VARCHAR(64) PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Categories
CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  image TEXT,
  icon VARCHAR(64),
  parent_id VARCHAR(64),
  sort_order INT DEFAULT 0,
  featured BOOLEAN DEFAULT false,
  display_mode VARCHAR(32) DEFAULT 'grid',
  seo JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- 4. Products & Catalog
CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  sku VARCHAR(128) UNIQUE NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  short_description TEXT,
  long_description TEXT,
  images JSONB NOT NULL DEFAULT '[]',
  videos JSONB DEFAULT '[]',
  category_id VARCHAR(64) NOT NULL,
  category_name VARCHAR(255),
  tags JSONB DEFAULT '[]',
  brand VARCHAR(128) DEFAULT 'Fana Sacco',
  attributes JSONB DEFAULT '{}',
  variants JSONB DEFAULT '[]',
  pricing JSONB NOT NULL,
  stock INT DEFAULT 0,
  lead_time VARCHAR(128),
  is_rfq_only BOOLEAN DEFAULT false,
  related_product_ids JSONB DEFAULT '[]',
  documents JSONB DEFAULT '[]',
  seo JSONB,
  status VARCHAR(32) DEFAULT 'published',
  badge VARCHAR(64) DEFAULT '',
  show_price BOOLEAN DEFAULT true,
  card_style VARCHAR(32) DEFAULT 'detailed',
  featured BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_is_new_arrival ON products(is_new_arrival);

-- 5. RFQs & Customer Inquiries
CREATE TABLE IF NOT EXISTS inquiries (
  id VARCHAR(64) PRIMARY KEY,
  type VARCHAR(32) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(128) NOT NULL,
  company VARCHAR(255),
  message TEXT,
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  items JSONB DEFAULT '[]',
  assigned_to VARCHAR(255),
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_type ON inquiries(type);

-- 6. CMS Pages
CREATE TABLE IF NOT EXISTS cms_pages (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT,
  blocks JSONB DEFAULT '[]',
  meta_title VARCHAR(255),
  meta_description TEXT,
  status VARCHAR(32) DEFAULT 'published',
  published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. News, Announcements & Blog Posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_image TEXT,
  author VARCHAR(128),
  category VARCHAR(128),
  tags JSONB DEFAULT '[]',
  published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  read_time VARCHAR(64),
  is_announcement BOOLEAN DEFAULT false,
  is_pinned BOOLEAN DEFAULT false
);

CREATE INDEX IF NOT EXISTS idx_blog_announcement ON blog_posts(is_announcement);
CREATE INDEX IF NOT EXISTS idx_blog_pinned ON blog_posts(is_pinned);

-- 8. Branch Locations (Contact Us & Geolocation)
CREATE TABLE IF NOT EXISTS locations (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  is_headquarters BOOLEAN DEFAULT false,
  address TEXT NOT NULL,
  city VARCHAR(128) NOT NULL,
  country VARCHAR(128) NOT NULL DEFAULT 'Ethiopia',
  latitude NUMERIC(10, 6) NOT NULL,
  longitude NUMERIC(10, 6) NOT NULL,
  phone VARCHAR(128),
  email VARCHAR(255),
  working_hours TEXT,
  sort_order INT DEFAULT 0
);

-- 9. Team & Leadership (About Us)
CREATE TABLE IF NOT EXISTS team_members (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  bio TEXT,
  image TEXT NOT NULL,
  quote TEXT,
  is_top_leader BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  email VARCHAR(255),
  phone VARCHAR(128),
  website VARCHAR(255),
  linkedin VARCHAR(255)
);

-- 10. Audit Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
  id VARCHAR(64) PRIMARY KEY,
  action VARCHAR(128) NOT NULL,
  entity VARCHAR(128) NOT NULL,
  entity_id VARCHAR(128),
  details TEXT,
  "user" VARCHAR(128) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

