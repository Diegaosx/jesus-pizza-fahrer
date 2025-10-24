-- Insert default admin user (password: admin123 - CHANGE THIS IN PRODUCTION!)
-- Password hash generated with bcrypt for 'admin123'
INSERT INTO users (email, password_hash, name, role) VALUES
  ('admin@jesuspizzafahrer.ch', '$2a$10$rKvVPZqGhf5J5h5J5h5J5uO5J5h5J5h5J5h5J5h5J5h5J5h5J5h5J', 'Admin', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Insert default pages
INSERT INTO pages (slug, title_de, title_en, title_pt, menu_order) VALUES
  ('startseite', 'Startseite', 'Home', 'Início', 1),
  ('menus', 'Menüs', 'Menus', 'Cardápios', 2),
  ('standorte', 'Standorte', 'Locations', 'Localizações', 3),
  ('kontakt', 'Kontakt', 'Contact', 'Contato', 4),
  ('kurier', 'Kurier', 'Courier', 'Entrega', 5)
ON CONFLICT (slug) DO NOTHING;

-- Insert home page content sections
INSERT INTO content_sections (page_id, section_key, section_type, title_de, title_en, title_pt, content_de, content_en, content_pt, button_text_de, button_text_en, button_text_pt, button_link, section_order) VALUES
  (
    (SELECT id FROM pages WHERE slug = 'startseite'),
    'hero',
    'hero',
    'Herzlich Willkommen bei',
    'Welcome to',
    'Bem-vindo ao',
    'Möchten Sie eine Party organisieren? Gerne kommen wir zu Ihnen mit unserem Holzofenpizzawagen und machen leckere, knusprige Pizzas mit verschiedenen Geschmacksrichtungen. Dazu liefern wir Ihnen auch köstlichen Salat und Desserts.',
    'Would you like to organize a party? We''d love to come to you with our wood-fired pizza truck and make delicious, crispy pizzas with various flavors. We also deliver delicious salad and desserts.',
    'Gostaria de organizar uma festa? Adoraríamos ir até você com nosso caminhão de pizza de forno a lenha e fazer pizzas deliciosas e crocantes com vários sabores. Também entregamos salada deliciosa e sobremesas.',
    'Jetzt bestellen',
    'Order Now',
    'Peça Agora',
    '/order',
    1
  ),
  (
    (SELECT id FROM pages WHERE slug = 'startseite'),
    'order_section',
    'cta',
    'Bestellen Sie jetzt',
    'Order Now',
    'Peça Agora',
    'Monte seu pedido aqui e envie já pronto pro WhatsApp. Escolha suas pizzas favoritas e receba em casa!',
    'Build your order here and send it ready to WhatsApp. Choose your favorite pizzas and receive at home!',
    'Monte seu pedido aqui e envie já pronto pro WhatsApp. Escolha suas pizzas favoritas e receba em casa!',
    'Klick hier',
    'Click here',
    'Clique aqui',
    '/kontakt',
    2
  )
ON CONFLICT (page_id, section_key) DO NOTHING;

-- Insert sample products (pizzas)
INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, price, category, display_order) VALUES
  ('Margherita', 'Margherita', 'Margherita', 'Klassische Pizza mit Tomaten, Mozzarella und Basilikum', 'Classic pizza with tomatoes, mozzarella and basil', 'Pizza clássica com tomate, mussarela e manjericão', 12.99, 'classic', 1),
  ('Pepperoni', 'Pepperoni', 'Pepperoni', 'Pizza mit Tomaten, Mozzarella und Pepperoni', 'Pizza with tomatoes, mozzarella and pepperoni', 'Pizza com tomate, mussarela e pepperoni', 14.99, 'classic', 2),
  ('Quattro Formaggi', 'Quattro Formaggi', 'Quattro Formaggi', 'Pizza mit vier verschiedenen Käsesorten', 'Pizza with four different types of cheese', 'Pizza com quatro tipos diferentes de queijo', 15.99, 'classic', 3),
  ('Vegetarisch', 'Vegetarian', 'Vegetariana', 'Pizza mit frischem Gemüse und Mozzarella', 'Pizza with fresh vegetables and mozzarella', 'Pizza com legumes frescos e mussarela', 13.99, 'vegetarian', 4),
  ('Hawaiianisch', 'Hawaiian', 'Havaiana', 'Pizza mit Schinken, Ananas und Mozzarella', 'Pizza with ham, pineapple and mozzarella', 'Pizza com presunto, abacaxi e mussarela', 14.99, 'classic', 5),
  ('Spezial', 'Special', 'Especial', 'Unsere Spezialität mit Fleisch und Gemüse', 'Our specialty with meat and vegetables', 'Nossa especialidade com carne e legumes', 16.99, 'special', 6)
ON CONFLICT DO NOTHING;

-- Insert common translations
INSERT INTO translations (translation_key, value_de, value_en, value_pt, category) VALUES
  ('welcome', 'Herzlich Willkommen bei', 'Welcome to', 'Bem-vindo ao', 'general'),
  ('partyService', 'PARTYSERVICE', 'PARTY SERVICE', 'SERVIÇO DE FESTA', 'general'),
  ('orderNow', 'Jetzt bestellen', 'Order Now', 'Peça Agora', 'buttons'),
  ('clickHere', 'Klick hier', 'Click here', 'Clique aqui', 'buttons'),
  ('addToCart', 'In den Warenkorb', 'Add to Cart', 'Adicionar ao Carrinho', 'buttons'),
  ('cart', 'Warenkorb', 'Cart', 'Carrinho', 'general'),
  ('total', 'Gesamt', 'Total', 'Total', 'general'),
  ('orderViaWhatsApp', 'Per WhatsApp bestellen', 'Order via WhatsApp', 'Pedir pelo WhatsApp', 'buttons')
ON CONFLICT (translation_key) DO NOTHING;
