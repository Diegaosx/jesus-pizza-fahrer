-- Create menu_items table for pizza menu
CREATE TABLE IF NOT EXISTS menu_items (
  id SERIAL PRIMARY KEY,
  item_number INTEGER NOT NULL,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'CHF',
  ingredients TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create page_sections table for custom page sections (like Menüs page)
CREATE TABLE IF NOT EXISTS page_sections (
  id SERIAL PRIMARY KEY,
  page_slug VARCHAR(255) NOT NULL,
  section_key VARCHAR(255) NOT NULL,
  section_type VARCHAR(50) NOT NULL, -- 'hero_title', 'hero_subtitle', 'hero_images', 'side_images', 'footer_text'
  content_text TEXT,
  image_url_1 TEXT,
  image_url_2 TEXT,
  image_url_3 TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(page_slug, section_key)
);

-- Create trigger for menu_items updated_at
CREATE TRIGGER update_menu_items_updated_at BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create trigger for page_sections updated_at
CREATE TRIGGER update_page_sections_updated_at BEFORE UPDATE ON page_sections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default Menüs page sections
INSERT INTO page_sections (page_slug, section_key, section_type, content_text, display_order) VALUES
  ('menus', 'hero_title', 'hero_title', 'MENÜS', 1),
  ('menus', 'hero_subtitle', 'hero_subtitle', 'PIZZA', 2),
  ('menus', 'footer_text', 'footer_text', 'EN GUETE!', 3)
ON CONFLICT (page_slug, section_key) DO NOTHING;

-- Insert hero images section
INSERT INTO page_sections (page_slug, section_key, section_type, display_order) VALUES
  ('menus', 'hero_images', 'hero_images', 4)
ON CONFLICT (page_slug, section_key) DO NOTHING;

-- Insert side images section
INSERT INTO page_sections (page_slug, section_key, section_type, display_order) VALUES
  ('menus', 'side_images', 'side_images', 5)
ON CONFLICT (page_slug, section_key) DO NOTHING;

-- Insert menu items (16 pizzas)
INSERT INTO menu_items (item_number, name, price, ingredients, display_order) VALUES
  (1, 'Margherita', 13.00, 'Tomatensauce, Mozzarella, Oregano', 1),
  (2, 'Prosciutto', 14.00, 'Tomatensauce, Mozzarella, Schinken, Oregano', 2),
  (3, 'Funghi', 14.00, 'Tomatensauce, Mozzarella, Champignons, Oregano', 3),
  (4, 'Prosciutto & Funghi', 15.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, Oregano', 4),
  (5, 'Hawaii', 15.00, 'Tomatensauce, Mozzarella, Schinken, Ananas, Oregano', 5),
  (6, 'Thon', 16.00, 'Tomatensauce, Mozzarella, Thon, Oliven, Zwiebeln, Kapern, Oregano', 6),
  (7, 'Napoli', 15.00, 'Tomatensauce, Mozzarella, Sardellen, Oliven, Kapern, Oregano', 7),
  (8, 'Vida', 16.00, 'Tomatensauce, Mozzarella, Speck, Champignons, Spinat, Oregano', 8),
  (9, 'Salami', 16.00, 'Tomatensauce, Mozzarella, scharfer Salami, Zwiebeln, Oregano', 9),
  (10, 'Vegetale', 16.00, 'Tomatensauce, Mozzarella, Peperoni, Champignons, Zwiebeln, Spinat, Oregano', 10),
  (11, 'Quattro Stagioni', 17.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, Peperoni, Oliven, Sardellen, Oregano', 11),
  (12, 'Gorgonzola', 16.00, 'Tomatensauce, Mozzarella, Gorgonzola, Oregano', 12),
  (13, 'Calabrese', 17.00, 'Tomatensauce, Mozzarella, scharfer Salami, Speck, Oliven, Oregano', 13),
  (14, 'Nadine', 17.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, scharfer Salami, Oregano', 14),
  (15, 'Pizzaiolo', 17.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, scharfer Salami, Speck, Taleggio, Oregano', 15),
  (16, 'Quattro Formaggi', 17.00, 'Tomatensauce, Mozzarella, Taleggio, Gorgonzola, Parmigiano, Oregano', 16)
ON CONFLICT DO NOTHING;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_menu_items_display_order ON menu_items(display_order);
CREATE INDEX IF NOT EXISTS idx_menu_items_is_active ON menu_items(is_active);
CREATE INDEX IF NOT EXISTS idx_page_sections_page_slug ON page_sections(page_slug);
