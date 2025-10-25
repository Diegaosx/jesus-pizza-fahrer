-- Seed menu items with all 16 pizzas
INSERT INTO menu_items (name, price, description, display_order, is_active) VALUES
('Margherita', 13.00, 'Tomatensauce, Mozzarella, Oregano', 1, true),
('Prosciutto', 14.00, 'Tomatensauce, Mozzarella, Schinken, Oregano', 2, true),
('Funghi', 14.00, 'Tomatensauce, Mozzarella, Champignons, Oregano', 3, true),
('Prosciutto & Funghi', 15.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, Oregano', 4, true),
('Hawaii', 15.00, 'Tomatensauce, Mozzarella, Schinken, Ananas, Oregano', 5, true),
('Thon', 16.00, 'Tomatensauce, Mozzarella, Thon, Oliven, Zwiebeln, Kapern, Oregano', 6, true),
('Napoli', 15.00, 'Tomatensauce, Mozzarella, Sardellen, Oliven, Kapern, Oregano', 7, true),
('Vida', 16.00, 'Tomatensauce, Mozzarella, Speck, Champignons, Spinat, Oregano', 8, true),
('Salami', 16.00, 'Tomatensauce, Mozzarella, scharfer Salami, Zwiebeln, Oregano', 9, true),
('Vegetale', 16.00, 'Tomatensauce, Mozzarella, Peperoni, Champignons, Zwiebeln, Spinat, Oregano', 10, true),
('Quattro Stagioni', 17.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, Peperoni, Oliven, Sardellen, Oregano', 11, true),
('Gorgonzola', 16.00, 'Tomatensauce, Mozzarella, Gorgonzola, Oregano', 12, true),
('Calabrese', 17.00, 'Tomatensauce, Mozzarella, scharfer Salami, Speck, Oliven, Oregano', 13, true),
('Nadine', 17.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, scharfer Salami, Oregano', 14, true),
('Pizzaiolo', 17.00, 'Tomatensauce, Mozzarella, Schinken, Champignons, scharfer Salami, Speck, Taleggio, Oregano', 15, true),
('Quattro Formaggi', 17.00, 'Tomatensauce, Mozzarella, Taleggio, Gorgonzola, Parmigiano, Oregano', 16, true);

-- Seed page sections for Menüs page
INSERT INTO page_sections (page_slug, section_key, section_type, content, display_order) VALUES
('menus', 'hero_title', 'text', 'MENÜS', 1),
('menus', 'hero_subtitle', 'text', 'PIZZA', 2),
('menus', 'hero_image_1', 'image', '/images/menus/pizz1_vertical.jpg', 3),
('menus', 'hero_image_2', 'image', '/images/menus/pizz2_vertical.jpg', 4),
('menus', 'hero_image_3', 'image', '/images/menus/pizz3_vertical.jpg', 5),
('menus', 'side_image_1', 'image', '/images/menus/pizz4_vertical.jpg', 6),
('menus', 'side_image_2', 'image', '/images/menus/pizz6_vertical.jpg', 7),
('menus', 'footer_text', 'text', 'EN GUETE!', 8);
