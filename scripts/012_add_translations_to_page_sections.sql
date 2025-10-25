-- Add translation columns to page_sections table
ALTER TABLE page_sections
ADD COLUMN IF NOT EXISTS content_text_de TEXT,
ADD COLUMN IF NOT EXISTS content_text_en TEXT,
ADD COLUMN IF NOT EXISTS content_text_pt TEXT;

-- Copy existing content_text to German column (default language)
UPDATE page_sections
SET content_text_de = content_text
WHERE content_text_de IS NULL AND content_text IS NOT NULL;
