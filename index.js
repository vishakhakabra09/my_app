const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());

/* GET API (JOIN) */
app.get('/users-orders', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        users.id AS user_id,
        users.name,
        users.email,
        orders.id AS order_id,
        orders.product_name,
        orders.price
      FROM users
      JOIN orders ON users.id = orders.user_id
    `);

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 5000");
});