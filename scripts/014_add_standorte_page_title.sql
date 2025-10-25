-- Add title for Standorte page in page_content table
INSERT INTO page_content (page_key, section_key, content_de, content_en, content_pt, created_at, updated_at)
VALUES 
  ('standorte', 'title', 'STANDORTE', 'LOCATIONS', 'LOCALIZAÇÕES', NOW(), NOW())
ON CONFLICT (page_key, section_key) 
DO UPDATE SET 
  content_de = EXCLUDED.content_de,
  content_en = EXCLUDED.content_en,
  content_pt = EXCLUDED.content_pt,
  updated_at = NOW();
