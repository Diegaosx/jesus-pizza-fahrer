-- Add title and subtitle for order page (Warenkorb)
-- This allows editing the page title and subtitle in admin

INSERT INTO page_content (page_key, section_key, content_de, content_en, content_pt)
VALUES 
  ('order', 'title', 'WARENKORB', 'SHOPPING CART', 'CARRINHO'),
  ('order', 'subtitle', 'Wählen Sie Ihre Lieblingspizzas', 'Choose your favorite pizzas', 'Escolha suas pizzas favoritas')
ON CONFLICT (page_key, section_key) 
DO UPDATE SET
  content_de = EXCLUDED.content_de,
  content_en = EXCLUDED.content_en,
  content_pt = EXCLUDED.content_pt;
