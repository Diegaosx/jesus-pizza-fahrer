-- Create contact_messages table to store form submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read BOOLEAN DEFAULT FALSE
);

-- Create settings table for SMTP and copyright
CREATE TABLE IF NOT EXISTS settings (
  key VARCHAR(100) PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default SMTP settings
INSERT INTO settings (key, value) VALUES
  ('smtp_host', ''),
  ('smtp_port', '587'),
  ('smtp_user', ''),
  ('smtp_password', ''),
  ('smtp_from_email', ''),
  ('contact_email', 'info@jesuspizzafahrer.ch'),
  ('copyright_text', '© 2025 Jesus Pizzafahrer. Alle Rechte vorbehalten.')
ON CONFLICT (key) DO NOTHING;

-- Add contact page content
INSERT INTO page_content (page_key, section_key, content_de, content_en, content_pt) VALUES
  ('kontakt', 'title', 'KONTAKT', 'CONTACT', 'CONTATO'),
  ('kontakt', 'contact_name', 'CARLOS DE JESUS', 'CARLOS DE JESUS', 'CARLOS DE JESUS'),
  ('kontakt', 'contact_phone', 'Mobil: 076 593 11 27', 'Mobile: 076 593 11 27', 'Celular: 076 593 11 27'),
  ('kontakt', 'contact_email', 'info@jesuspizzafahrer.ch', 'info@jesuspizzafahrer.ch', 'info@jesuspizzafahrer.ch'),
  ('kontakt', 'form_name_label', 'Name', 'Name', 'Nome'),
  ('kontakt', 'form_email_label', 'Email', 'Email', 'Email'),
  ('kontakt', 'form_message_label', 'Mitteilung', 'Message', 'Mensagem'),
  ('kontakt', 'form_submit_button', 'SENDEN', 'SEND', 'ENVIAR'),
  ('kontakt', 'form_success_message', 'Nachricht erfolgreich gesendet!', 'Message sent successfully!', 'Mensagem enviada com sucesso!'),
  ('kontakt', 'form_error_message', 'Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.', 'Error sending message. Please try again.', 'Erro ao enviar mensagem. Por favor, tente novamente.')
ON CONFLICT (page_key, section_key) DO UPDATE SET
  content_de = EXCLUDED.content_de,
  content_en = EXCLUDED.content_en,
  content_pt = EXCLUDED.content_pt;
