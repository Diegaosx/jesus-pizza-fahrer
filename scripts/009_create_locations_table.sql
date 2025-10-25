-- Create locations table for Standorte page
CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY,
  day_order INTEGER NOT NULL,
  day_key VARCHAR(20) NOT NULL,
  title_de VARCHAR(100) NOT NULL,
  title_en VARCHAR(100) NOT NULL,
  title_pt VARCHAR(100) NOT NULL,
  address VARCHAR(255) NOT NULL,
  location_de VARCHAR(255) NOT NULL,
  location_en VARCHAR(255) NOT NULL,
  location_pt VARCHAR(255) NOT NULL,
  hours_de VARCHAR(100) NOT NULL,
  hours_en VARCHAR(100) NOT NULL,
  hours_pt VARCHAR(100) NOT NULL,
  whatsapp_number VARCHAR(50) NOT NULL,
  whatsapp_text_de TEXT NOT NULL,
  whatsapp_text_en TEXT NOT NULL,
  whatsapp_text_pt TEXT NOT NULL,
  button_text_de VARCHAR(50) NOT NULL,
  button_text_en VARCHAR(50) NOT NULL,
  button_text_pt VARCHAR(50) NOT NULL,
  map_embed_url TEXT NOT NULL,
  background_color VARCHAR(20) NOT NULL DEFAULT 'yellow',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create page content table for subtitle
CREATE TABLE IF NOT EXISTS page_content (
  id SERIAL PRIMARY KEY,
  page_key VARCHAR(50) NOT NULL UNIQUE,
  section_key VARCHAR(50) NOT NULL,
  content_de TEXT NOT NULL,
  content_en TEXT NOT NULL,
  content_pt TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert subtitle for Standorte page
INSERT INTO page_content (page_key, section_key, content_de, content_en, content_pt)
VALUES (
  'standorte',
  'subtitle',
  'Unter der Woche finden Sie uns an folgenden Orten:',
  'During the week you can find us at the following locations:',
  'Durante a semana você nos encontra nos seguintes locais:'
);
