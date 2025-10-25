-- Fix page_content table constraint to allow multiple sections per page
-- Remove UNIQUE constraint from page_key and add composite UNIQUE on (page_key, section_key)

-- Drop the existing UNIQUE constraint on page_key
ALTER TABLE page_content DROP CONSTRAINT IF EXISTS page_content_page_key_key;

-- Add composite UNIQUE constraint on (page_key, section_key)
ALTER TABLE page_content ADD CONSTRAINT page_content_page_section_unique UNIQUE (page_key, section_key);
