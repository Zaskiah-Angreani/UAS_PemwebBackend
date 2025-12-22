const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false
});

pool.connect()
  .then(() => console.log('✅ Database connected'))
  .catch(err => {
    console.error('❌ Database error:', err.message);
    process.exit(1);
  });

module.exports = pool;
