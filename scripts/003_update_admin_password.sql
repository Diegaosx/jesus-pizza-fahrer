-- Atualizar senha do admin para "New2025"
-- Hash bcrypt: $2a$12$38Z6mqNqY9NXiaYhDBBdAushDVAfPMBWKlz/5Bf8W4kkznf17hsyy

UPDATE users 
SET password_hash = '$2a$12$38Z6mqNqY9NXiaYhDBBdAushDVAfPMBWKlz/5Bf8W4kkznf17hsyy',
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'admin@jesuspizzafahrer.ch';

-- Verificar se foi atualizado
SELECT id, email, password_hash, created_at, updated_at 
FROM users 
WHERE email = 'admin@jesuspizzafahrer.ch';
