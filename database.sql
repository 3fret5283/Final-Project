CREATE DATABASE IF NOT EXISTS marvel_comics;
USE marvel_comics;
CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL, price FLOAT NOT NULL, image TEXT, description TEXT, category VARCHAR(100)
);
CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  customer_name VARCHAR(255) NOT NULL, email VARCHAR(255) NOT NULL, address TEXT NOT NULL,
  phone VARCHAR(50) NOT NULL, total_price FLOAT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO products (name, price, image, description, category) VALUES
('The Amazing Spider-Man #1', 29.99, 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400', 'The debut issue.', 'Spider-Man'),
('Avengers: Endgame', 34.99, 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400', 'Epic conclusion.', 'Avengers'),
('X-Men: Dark Phoenix Saga', 24.99, 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400', 'Jean Grey transforms.', 'X-Men'),
('Black Panther: Wakanda Forever', 27.99, 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=400', 'T Challa defends Wakanda.', 'Black Panther'),
('Thor: God of Thunder', 31.99, 'https://images.unsplash.com/photo-1559535332-db9971090158?w=400', 'God of Thunder saga.', 'Avengers'),
('Iron Man: Extremis', 32.99, 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400', 'Bleeding-edge tech.', 'Avengers');
