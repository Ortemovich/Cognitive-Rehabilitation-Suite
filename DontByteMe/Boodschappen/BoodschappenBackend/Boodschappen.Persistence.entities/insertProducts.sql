-- Categorieën toevoegen
INSERT INTO Category (category_id, name)
VALUES (1, 'Fruit'),
       (2, 'Drinks'),
       (3, 'Dairy'),
       (4, 'Care'),
       (5, 'Meats'),
       (6, 'Vegetable');

-- Producten toevoegen met normale prijzen (decimalen)
INSERT INTO Product (name, price, category_id)
VALUES
    -- Fruit
    ('appel', 1.00, 1),
    ('banaan', 0.80, 1),
    ('sinaasappel', 1.20, 1),
    -- Drinks
    ('cola', 1.50, 2),
    ('water', 0.90, 2),
    ('bier', 1.80, 2),
    -- Dairy
    ('melk', 1.10, 3),
    ('kaas', 3.50, 3),
    ('boter', 2.20, 3),
    -- Care (Nieuw!)
    ('toilet papier', 2.50, 4),
    ('zeep', 1.75, 4),
    ('tandpasta', 2.10, 4),
    -- Meats (Nieuw!)
    ('steak', 5.50, 5),
    ('kip', 4.20, 5),
    ('zalm', 3.00, 5),
    -- Veg (Nieuw!)
    ('wortel', 0.60, 6),
    ('aardappel', 1.15, 6),
    ('tomaat', 0.95, 6);