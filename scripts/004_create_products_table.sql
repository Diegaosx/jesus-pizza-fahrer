-- Create products table with multilingual support and image storage
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name_de VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  name_pt VARCHAR(255) NOT NULL,
  description_de TEXT,
  description_en TEXT,
  description_pt TEXT,
  ingredients_de TEXT,
  ingredients_en TEXT,
  ingredients_pt TEXT,
  price DECIMAL(10, 2) NOT NULL,
  price_family DECIMAL(10, 2), -- For family size pizzas
  currency VARCHAR(10) DEFAULT 'CHF',
  category VARCHAR(50) NOT NULL, -- PIZZAS, BEBIDAS, SALADA, EXTRAS, SOBREMESA
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_display_order ON products(display_order);
