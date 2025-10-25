-- Insert menus page sections if they don't exist
INSERT INTO page_sections (page_slug, section_key, content_text_de, content_text_en, content_text_pt, image_url_1, image_url_2, image_url_3, display_order)
VALUES 
  ('menus', 'hero_title', 'MENÜS', 'MENUS', 'CARDÁPIOS', NULL, NULL, NULL, 1),
  ('menus', 'hero_subtitle', 'PIZZA', 'PIZZA', 'PIZZA', NULL, NULL, NULL, 2),
  ('menus', 'footer_text', 'EN GUETE!', 'ENJOY!', 'BOM APETITE!', NULL, NULL, NULL, 3),
  ('menus', 'hero_images', NULL, NULL, NULL, '/images/menus/pizz1_vertical.jpg', '/images/menus/pizz2_vertical.jpg', '/images/menus/pizz3_vertical.jpg', 4),
  ('menus', 'side_images', NULL, NULL, NULL, '/images/menus/pizz7_vertical.jpg', '/images/menus/pizz6_vertical.jpg', NULL, 5)
ON CONFLICT (page_slug, section_key) DO NOTHING;
