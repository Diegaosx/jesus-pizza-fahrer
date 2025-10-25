-- Insert all pizzas (32cm size)
INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, ingredients_de, ingredients_en, ingredients_pt, price, price_family, category, display_order) VALUES
('Margherita', 'Margherita', 'Margarida', 'Klassische Pizza mit Tomatensauce und Mozzarella', 'Classic pizza with tomato sauce and mozzarella', 'Pizza clássica com molho de tomate e mussarela', 'Tomatensauce, Mozzarella, Oregano', 'Tomato sauce, Mozzarella, Oregano', 'Molho de tomate, Mussarela, Orégano', 16.00, 43.00, 'PIZZAS', 1),

('Prosciutto', 'Prosciutto', 'Presunto', 'Pizza mit Schinken', 'Pizza with ham', 'Pizza com presunto', 'Tomatensauce, Mozzarella, Schinken, Oregano', 'Tomato sauce, Mozzarella, Ham, Oregano', 'Molho de tomate, Mussarela, Presunto, Orégano', 17.00, NULL, 'PIZZAS', 2),

('Funghi', 'Funghi', 'Cogumelos', 'Pizza mit Champignons', 'Pizza with mushrooms', 'Pizza com cogumelos', 'Tomatensauce, Mozzarella, Champignons, Oregano', 'Tomato sauce, Mozzarella, Mushrooms, Oregano', 'Molho de tomate, Mussarela, Cogumelos, Orégano', 17.00, NULL, 'PIZZAS', 3),

('Prosciutto & Funghi', 'Prosciutto & Funghi', 'Presunto e Cogumelos', 'Pizza mit Schinken und Champignons', 'Pizza with ham and mushrooms', 'Pizza com presunto e cogumelos', 'Tomatensauce, Mozzarella, Schinken, Champignons, Oregano', 'Tomato sauce, Mozzarella, Ham, Mushrooms, Oregano', 'Molho de tomate, Mussarela, Presunto, Cogumelos, Orégano', 18.00, NULL, 'PIZZAS', 4),

('Hawaii', 'Hawaii', 'Havaí', 'Pizza mit Schinken und Ananas', 'Pizza with ham and pineapple', 'Pizza com presunto e abacaxi', 'Tomatensauce, Mozzarella, Schinken, Ananas, Oregano', 'Tomato sauce, Mozzarella, Ham, Pineapple, Oregano', 'Molho de tomate, Mussarela, Presunto, Abacaxi, Orégano', 18.00, NULL, 'PIZZAS', 5),

('Thon', 'Tuna', 'Atum', 'Pizza mit Thunfisch', 'Pizza with tuna', 'Pizza com atum', 'Tomatensauce, Mozzarella, Thon, Oliven, Zwiebeln, Kapern, Oregano', 'Tomato sauce, Mozzarella, Tuna, Olives, Onions, Capers, Oregano', 'Molho de tomate, Mussarela, Atum, Azeitonas, Cebolas, Alcaparras, Orégano', 18.00, NULL, 'PIZZAS', 6),

('Napoli', 'Napoli', 'Nápoles', 'Pizza mit Sardellen', 'Pizza with anchovies', 'Pizza com anchovas', 'Tomatensauce, Mozzarella, Sardellen, Oliven, Kapern, Oregano', 'Tomato sauce, Mozzarella, Anchovies, Olives, Capers, Oregano', 'Molho de tomate, Mussarela, Anchovas, Azeitonas, Alcaparras, Orégano', 18.00, NULL, 'PIZZAS', 7),

('Vida', 'Vida', 'Vida', 'Pizza mit Speck und Spinat', 'Pizza with bacon and spinach', 'Pizza com bacon e espinafre', 'Tomatensauce, Mozzarella, Speck, Champignons, Spinat, Oregano', 'Tomato sauce, Mozzarella, Bacon, Mushrooms, Spinach, Oregano', 'Molho de tomate, Mussarela, Bacon, Cogumelos, Espinafre, Orégano', 19.00, NULL, 'PIZZAS', 8),

('Salami', 'Salami', 'Salame', 'Pizza mit scharfer Salami', 'Pizza with spicy salami', 'Pizza com salame picante', 'Tomatensauce, Mozzarella, Scharfe Salami, Zwiebeln, Oregano', 'Tomato sauce, Mozzarella, Spicy Salami, Onions, Oregano', 'Molho de tomate, Mussarela, Salame picante, Cebola, Orégano', 19.00, NULL, 'PIZZAS', 9),

('Vegetale', 'Vegetale', 'Vegetal', 'Vegetarische Pizza', 'Vegetarian pizza', 'Pizza vegetariana', 'Tomatensauce, Mozzarella, Peperoni, Champignons, Zwiebeln, Spinat, Oregano', 'Tomato sauce, Mozzarella, Peppers, Mushrooms, Onions, Spinach, Oregano', 'Molho de tomate, Mussarela, Calabresa, Cogumelos, Cebola, Espinafre, Orégano', 19.00, NULL, 'PIZZAS', 10),

('Capi', 'Capi', 'Cabeças', 'Pizza mit Rindsalami und Peperoni', 'Pizza with beef salami and peppers', 'Pizza com salame de carne e calabresa', 'Rindsalami, Peperoni, Zwiebeln', 'Beef Salami, Peppers, Onions', 'Salame de carne, Calabresa, Cebola', 20.00, NULL, 'PIZZAS', 11),

('Prosciutto & Gorgonzola', 'Prosciutto & Gorgonzola', 'Presunto e Gorgonzola', 'Pizza mit Schinken und Gorgonzola', 'Pizza with ham and gorgonzola', 'Pizza com presunto e gorgonzola', 'Schinken, Gorgonzola', 'Ham, Gorgonzola', 'Presunto, Gorgonzola', 20.00, NULL, 'PIZZAS', 12),

('Quattro Stagione', 'Four Seasons', 'Quatro Estações', 'Pizza vier Jahreszeiten', 'Four seasons pizza', 'Pizza quatro estações', 'Tomatensauce, Mozzarella, Schinken, Champignons, Peperoni, Oliven, Sardellen, Oregano', 'Tomato sauce, Mozzarella, Ham, Mushrooms, Peppers, Olives, Anchovies, Oregano', 'Molho de tomate, Mussarela, Presunto, Cogumelos, Calabresa, Azeitonas, Anchovas, Orégano', 20.00, NULL, 'PIZZAS', 13),

('Gorgonzola', 'Gorgonzola', 'Gorgonzola', 'Pizza mit Gorgonzola', 'Pizza with gorgonzola', 'Pizza com gorgonzola', 'Tomatensauce, Mozzarella, Gorgonzola, Oregano', 'Tomato sauce, Mozzarella, Gorgonzola, Oregano', 'Molho de tomate, Mussarela, Gorgonzola, Orégano', 20.00, NULL, 'PIZZAS', 14),

('Calabrese', 'Calabrese', 'Calabresa', 'Pizza mit scharfer Salami und Speck', 'Pizza with spicy salami and bacon', 'Pizza com salame picante e bacon', 'Tomatensauce, Mozzarella, Scharfer Salami, Speck, Oliven, Oregano', 'Tomato sauce, Mozzarella, Spicy Salami, Bacon, Olives, Oregano', 'Molho de tomate, Mussarela, Salame picante, Bacon, Azeitonas, Orégano', 20.00, NULL, 'PIZZAS', 15),

('Nadine', 'Nadine', 'Nadine', 'Pizza mit Schinken, Champignons und scharfer Salami', 'Pizza with ham, mushrooms and spicy salami', 'Pizza com presunto, cogumelos e salame picante', 'Tomatensauce, Mozzarella, Schinken, Champignons, Scharfer Salami, Oregano', 'Tomato sauce, Mozzarella, Ham, Mushrooms, Spicy Salami, Oregano', 'Molho de tomate, Mussarela, Presunto, Cogumelos, Salame picante, Orégano', 20.00, NULL, 'PIZZAS', 16),

('Pizzaiolo', 'Pizzaiolo', 'Pizzaiolo', 'Pizza mit Schinken, Champignons, Salami, Speck und Taleggio', 'Pizza with ham, mushrooms, salami, bacon and taleggio', 'Pizza com presunto, cogumelos, salame, bacon e taleggio', 'Tomatensauce, Mozzarella, Schinken, Champignons, Scharfer Salami, Speck, Taleggio, Oregano', 'Tomato sauce, Mozzarella, Ham, Mushrooms, Spicy Salami, Bacon, Taleggio, Oregano', 'Molho de tomate, Mussarela, Presunto, Cogumelos, Salame picante, Bacon, Taleggio, Orégano', 20.00, NULL, 'PIZZAS', 17),

('Quattro Formagi', 'Four Cheeses', 'Quatro Queijos', 'Pizza mit vier Käsesorten', 'Pizza with four cheeses', 'Pizza com quatro queijos', 'Tomatensauce, Mozzarella, Taleggio, Gorgonzola, Parmigiano, Oregano', 'Tomato sauce, Mozzarella, Taleggio, Gorgonzola, Parmesan, Oregano', 'Molho de tomate, Mussarela, Taleggio, Gorgonzola, Parmesão, Orégano', 20.00, NULL, 'PIZZAS', 18),

('Parma', 'Parma', 'Parma', 'Pizza mit Parmaschinken', 'Pizza with Parma ham', 'Pizza com presunto de Parma', 'Tomatensauce, Mozzarella, Rohschinken, Geriebener Parmesan, Rucola, Oregano', 'Tomato sauce, Mozzarella, Parma Ham, Grated Parmesan, Arugula, Oregano', 'Molho de tomate, Mussarela, Presunto cru, Parmesão ralado, Rúcula, Orégano', 23.00, NULL, 'PIZZAS', 19),

('Familie Margherita', 'Family Margherita', 'Família Margherita', 'Große Margherita Pizza (50cm)', 'Large Margherita pizza (50cm)', 'Pizza Margherita grande (50cm)', 'Tomatensauce, Mozzarella, Oregano', 'Tomato sauce, Mozzarella, Oregano', 'Molho de tomate, Mussarela, Orégano', 43.00, NULL, 'PIZZAS', 20),

('Familie mit Beilage', 'Family with Topping', 'Família com Acompanhamento', 'Große Pizza mit Belag (50cm)', 'Large pizza with topping (50cm)', 'Pizza grande com acompanhamento (50cm)', 'Nach Wahl', 'Your choice', 'À sua escolha', 49.00, NULL, 'PIZZAS', 21);

-- Insert extras
INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, price, category, display_order) VALUES
('Knoblauch', 'Garlic', 'Alho', 'Hausgemacht', 'Homemade', 'Caseiro', 1.00, 'EXTRAS', 1),
('Scharf', 'Spicy', 'Picante', 'Hausgemacht', 'Homemade', 'Caseiro', 1.00, 'EXTRAS', 2);

-- Insert salads
INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, ingredients_de, ingredients_en, ingredients_pt, price, category, display_order) VALUES
('Grüner Salat', 'Green Salad', 'Salada Verde', 'Hausgemacht', 'Homemade', 'Caseiro', 'Eisbergsalat, Rucola, Tomate', 'Iceberg lettuce, Arugula, Tomato', 'Alface americana, Rúcula, Tomate', 6.00, 'SALADA', 1),
('Gemischter Salat', 'Mixed Salad', 'Salada Mista', 'Hausgemacht', 'Homemade', 'Caseiro', 'Eisbergsalat, Karotte, Mais, Gurke, Tomate', 'Iceberg lettuce, Carrot, Corn, Cucumber, Tomato', 'Alface americana, Cenoura, Milho, Pepino, Tomate', 7.00, 'SALADA', 2),
('Insalata Caprese', 'Caprese Salad', 'Salada Caprese', 'Hausgemacht', 'Homemade', 'Caseiro', 'Frischer Mozzarella, frischer Basilikum, Tomate', 'Fresh Mozzarella, fresh Basil, Tomato', 'Mussarela fresca, Manjericão fresco, Tomate', 8.00, 'SALADA', 3);

-- Insert desserts
INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, price, category, display_order) VALUES
('Toblerone Mousse', 'Toblerone Mousse', 'Toblerone Mousse', 'Hausgemacht', 'Homemade', 'Caseiro', 6.00, 'SOBREMESA', 1),
('Tiramissú', 'Tiramissú', 'Tiramissú', 'Hausgemacht', 'Homemade', 'Caseiro', 7.00, 'SOBREMESA', 2);

-- Insert beverages (500ml)
INSERT INTO products (name_de, name_en, name_pt, description_de, description_en, description_pt, price, category, display_order) VALUES
('Wasser mit/ohne', 'Water with/without gas', 'Água com/sem gás', '500 ml', '500 ml', '500 ml', 3.00, 'BEBIDAS', 1),
('Ice Tee Lipton', 'Ice Tea Lipton', 'Chá Gelado Lipton', '500 ml', '500 ml', '500 ml', 3.00, 'BEBIDAS', 2),
('Schorle', 'Schorle', 'Schorle', '500 ml', '500 ml', '500 ml', 3.00, 'BEBIDAS', 3),
('Sprite', 'Sprite', 'Sprite', '500 ml', '500 ml', '500 ml', 3.00, 'BEBIDAS', 4),
('Fanta', 'Fanta', 'Fanta', '500 ml', '500 ml', '500 ml', 3.00, 'BEBIDAS', 5),
('Coca-Cola / Zero', 'Coca-Cola / Zero', 'Coca-Cola / Zero', '500 ml', '500 ml', '500 ml', 3.00, 'BEBIDAS', 6),
('Redbull 250ml', 'Redbull 250ml', 'Redbull 250ml', '250 ml', '250 ml', '250 ml', 3.00, 'BEBIDAS', 7),
('Guaraná Antartica 1,5ml', 'Guaraná Antartica 1.5L', 'Guaraná Antartica 1,5L', '1,5 Liter', '1.5 Liter', '1,5 litro', 7.00, 'BEBIDAS', 8);
