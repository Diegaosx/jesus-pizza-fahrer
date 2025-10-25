-- Add translation columns to menu_items table
ALTER TABLE menu_items
ADD COLUMN IF NOT EXISTS name_de VARCHAR(255),
ADD COLUMN IF NOT EXISTS name_en VARCHAR(255),
ADD COLUMN IF NOT EXISTS name_pt VARCHAR(255),
ADD COLUMN IF NOT EXISTS ingredients_de TEXT,
ADD COLUMN IF NOT EXISTS ingredients_en TEXT,
ADD COLUMN IF NOT EXISTS ingredients_pt TEXT;

-- Copy existing data to German columns (default language)
UPDATE menu_items
SET name_de = name,
    ingredients_de = ingredients
WHERE name_de IS NULL;

-- Add some example translations (you can customize these)
UPDATE menu_items SET name_en = 'Margherita', name_pt = 'Margherita' WHERE name = 'Margherita';
UPDATE menu_items SET name_en = 'Prosciutto', name_pt = 'Presunto' WHERE name = 'Prosciutto';
UPDATE menu_items SET name_en = 'Mushroom', name_pt = 'Funghi' WHERE name = 'Funghi';
UPDATE menu_items SET name_en = 'Prosciutto & Mushroom', name_pt = 'Presunto & Funghi' WHERE name = 'Prosciutto & Funghi';
UPDATE menu_items SET name_en = 'Hawaii', name_pt = 'Havaiana' WHERE name = 'Hawaii';
UPDATE menu_items SET name_en = 'Tuna', name_pt = 'Atum' WHERE name = 'Thon';
UPDATE menu_items SET name_en = 'Napoli', name_pt = 'Napoli' WHERE name = 'Napoli';
UPDATE menu_items SET name_en = 'Vida', name_pt = 'Vida' WHERE name = 'Vida';
UPDATE menu_items SET name_en = 'Salami', name_pt = 'Salame' WHERE name = 'Salami';
UPDATE menu_items SET name_en = 'Vegetarian', name_pt = 'Vegetariana' WHERE name = 'Vegetale';
UPDATE menu_items SET name_en = 'Four Seasons', name_pt = 'Quatro Estações' WHERE name = 'Quattro Stagioni';
UPDATE menu_items SET name_en = 'Gorgonzola', name_pt = 'Gorgonzola' WHERE name = 'Gorgonzola';
UPDATE menu_items SET name_en = 'Calabrese', name_pt = 'Calabresa' WHERE name = 'Calabrese';
UPDATE menu_items SET name_en = 'Nadine', name_pt = 'Nadine' WHERE name = 'Nadine';
UPDATE menu_items SET name_en = 'Pizzaiolo', name_pt = 'Pizzaiolo' WHERE name = 'Pizzaiolo';
UPDATE menu_items SET name_en = 'Four Cheese', name_pt = 'Quatro Queijos' WHERE name = 'Quattro Formaggi';

-- Add example ingredient translations
UPDATE menu_items SET 
  ingredients_en = 'Tomato sauce, Mozzarella, Oregano',
  ingredients_pt = 'Molho de tomate, Mozzarella, Orégano'
WHERE name = 'Margherita';
