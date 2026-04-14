-- Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE
);

-- Orders Table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    product_name VARCHAR(100),
    price INT,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO users (name, email)
VALUES ('Vishakha', 'vishakha@gmail.com');

INSERT INTO orders (product_name, price, user_id)
VALUES ('Laptop', 50000, 1),
('Mobile', 20000, 1);

SELECT * FROM users;
SELECT * FROM orders;