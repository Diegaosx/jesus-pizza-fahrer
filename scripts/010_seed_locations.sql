-- Seed locations data
INSERT INTO locations (
  day_order, day_key, 
  title_de, title_en, title_pt,
  address, 
  location_de, location_en, location_pt,
  hours_de, hours_en, hours_pt,
  whatsapp_number, 
  whatsapp_text_de, whatsapp_text_en, whatsapp_text_pt,
  button_text_de, button_text_en, button_text_pt,
  map_embed_url, background_color
) VALUES
-- MONTAG (Monday)
(
  1, 'monday',
  'MONTAG', 'MONDAY', 'SEGUNDA-FEIRA',
  'Müllerenstrasse 1, 8604 Volketswil, Suíça',
  'In Areal Egli Federnfabrik AG', 'At Egli Federnfabrik AG Area', 'Na Área Egli Federnfabrik AG',
  'Ab 11:15 Uhr bis 13:30 Uhr', 'From 11:15 AM to 1:30 PM', 'Das 11:15 às 13:30',
  '+41791234567',
  'Hallo, ich möchte eine Bestellung aufgeben', 'Hello, I would like to place an order', 'Olá, gostaria de fazer um pedido',
  'Clique aqui', 'Click here', 'Clique aqui',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2699.123!2d8.6789!3d47.3456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIwJzQ0LjIiTiA4wrA0MCc0NC4wIkU!5e0!3m2!1sen!2sch!4v1234567890',
  'yellow'
),
-- DIENSTAG (Tuesday)
(
  2, 'tuesday',
  'DIENSTAG', 'TUESDAY', 'TERÇA-FEIRA',
  'Aargauerstrasse 15, 8048 Zürich',
  'In Areal SBB Anlieferung', 'At SBB Delivery Area', 'Na Área de Entrega SBB',
  'Ab 11:00 Uhr bis 13:15 Uhr', 'From 11:00 AM to 1:15 PM', 'Das 11:00 às 13:15',
  '+41791234567',
  'Hallo, ich möchte eine Bestellung aufgeben', 'Hello, I would like to place an order', 'Olá, gostaria de fazer um pedido',
  'Clique aqui', 'Click here', 'Clique aqui',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2699.123!2d8.5123!3d47.3789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIyJzQ0LjIiTiA4wrAzMCc0NC4wIkU!5e0!3m2!1sen!2sch!4v1234567890',
  'green'
),
-- MITTWOCH (Wednesday)
(
  3, 'wednesday',
  'MITTWOCH', 'WEDNESDAY', 'QUARTA-FEIRA',
  'Untere Volgelsangstrasse 8, 8400 Winterthur',
  'In Areal SBB Büro', 'At SBB Office Area', 'Na Área do Escritório SBB',
  'Ab 11:00 Uhr bis 13:30 Uhr', 'From 11:00 AM to 1:30 PM', 'Das 11:00 às 13:30',
  '+41791234567',
  'Hallo, ich möchte eine Bestellung aufgeben', 'Hello, I would like to place an order', 'Olá, gostaria de fazer um pedido',
  'Clique aqui', 'Click here', 'Clique aqui',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2699.123!2d8.7234!3d47.5012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDMwJzA0LjMiTiA4wrA0Myc0OC4yIkU!5e0!3m2!1sen!2sch!4v1234567890',
  'yellow'
),
-- DONNERSTAG (Thursday)
(
  4, 'thursday',
  'DONNERSTAG', 'THURSDAY', 'QUINTA-FEIRA',
  'Zentralstrasse 21, 8604 Volketswil',
  'In Gemeindehausplatz', 'At Community House Square', 'Na Praça da Casa Comunitária',
  'Ab 11:00 Uhr bis 13:00 Uhr', 'From 11:00 AM to 1:00 PM', 'Das 11:00 às 13:00',
  '+41791234567',
  'Hallo, ich möchte eine Bestellung aufgeben', 'Hello, I would like to place an order', 'Olá, gostaria de fazer um pedido',
  'Clique aqui', 'Click here', 'Clique aqui',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2699.123!2d8.6845!3d47.3923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIzJzMyLjMiTiA4wrA0MScwNC4yIkU!5e0!3m2!1sen!2sch!4v1234567890',
  'green'
),
-- FREITAG (Friday)
(
  5, 'friday',
  'FREITAG', 'FRIDAY', 'SEXTA-FEIRA',
  'Bahnstrasse 24, 8603 Schwerzenbach',
  'In Areal Meier Tobler', 'At Meier Tobler Area', 'Na Área Meier Tobler',
  'Ab 11:00 Uhr bis 13:30 Uhr', 'From 11:00 AM to 1:30 PM', 'Das 11:00 às 13:30',
  '+41791234567',
  'Hallo, ich möchte eine Bestellung aufgeben', 'Hello, I would like to place an order', 'Olá, gostaria de fazer um pedido',
  'Clique aqui', 'Click here', 'Clique aqui',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2699.123!2d8.6567!3d47.3801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIyJzQ4LjQiTiA4wrAzOScyNC4xIkU!5e0!3m2!1sen!2sch!4v1234567890',
  'yellow'
);
