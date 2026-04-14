const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'myapp_db',
  password: '1234@Vishakha',
  port: 5432,
});

module.exports = pool;