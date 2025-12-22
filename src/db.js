const { Pool } = require('pg');
console.log('DEBUG: DATABASE_URL used:', process.env.DATABASE_URL); 

if (!process.env.DATABASE_URL) {
  console.error("FATAL ERROR: DATABASE_URL environment variable is not set. Check Railway Shared Variables.");
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  family: 4, 
  ssl: {
    rejectUnauthorized: false
  }
});

pool.connect()
  .then(() => {
    console.log('✅ Database connected successfully');
  })
  .catch(err => {
    console.error('❌ Database connection failed. Full error details:', err);
    process.exit(1); 
  });

module.exports = pool;

