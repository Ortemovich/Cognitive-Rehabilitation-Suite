CREATE TABLE Player (
                        player_id INT PRIMARY KEY AUTO_INCREMENT,
                        name      VARCHAR(100)
);

CREATE TABLE Category (
                          category_id INT PRIMARY KEY AUTO_INCREMENT,
                          name        VARCHAR(100)
);

CREATE TABLE Product (
                         product_id  INT PRIMARY KEY AUTO_INCREMENT,
                         name        VARCHAR(100),
                         price       DECIMAL(10, 2),
                         category_id INT,
                         FOREIGN KEY (category_id) REFERENCES Category(category_id)
);

CREATE TABLE ShoppingCart (
                              cart_id    INT PRIMARY KEY AUTO_INCREMENT,
                              player_id  INT,
                              total_price INT,
                              FOREIGN KEY (player_id) REFERENCES Player(player_id)
);

CREATE TABLE CartProduct (
                             cart_id    INT,
                             product_id INT,
                             quantity   INT,
                             PRIMARY KEY (cart_id, product_id),
                             FOREIGN KEY (cart_id) REFERENCES ShoppingCart(cart_id),
                             FOREIGN KEY (product_id) REFERENCES Product(product_id)
);

CREATE TABLE Payment (
                         payment_id INT PRIMARY KEY AUTO_INCREMENT,
                         cart_id    INT,
                         FOREIGN KEY (cart_id) REFERENCES ShoppingCart(cart_id)
);

CREATE TABLE ShoppingList (
                              list_id   INT PRIMARY KEY AUTO_INCREMENT,
                              player_id INT,
                              FOREIGN KEY (player_id) REFERENCES Player(player_id)
);

CREATE TABLE ShoppingListProduct (
                                     list_id    INT,
                                     product_id INT,
                                     quantity   INT,
                                     PRIMARY KEY (list_id, product_id),
                                     FOREIGN KEY (list_id) REFERENCES ShoppingList(list_id),
                                     FOREIGN KEY (product_id) REFERENCES Product(product_id)
);

CREATE TABLE Score (
    ScoreId                    INT PRIMARY KEY AUTO_INCREMENT,
    PlayerId                   INT,
    IncorrectCheckoutAttempts INT DEFAULT 0,
    CheckListAmount           INT,
    IncorrectPaymentAttempts  INT DEFAULT 0,
    DurationInSeconds         INT,
    Difficulty                VARCHAR(50),
    PlayDate                  DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (PlayerId) REFERENCES Player(player_id)
);




-- Categorieën toevoegen
INSERT INTO Category
    (category_id, name)
VALUES
    (1, 'Fruit'),
    (2, 'Drinks'),
    (3, 'Dairy'),
    (4, 'Care'),
    (5, 'Meats'),
    (6, 'Vegetable');

-- Producten toevoegen met normale prijzen (decimalen)
INSERT INTO Product
    (name, price, category_id)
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