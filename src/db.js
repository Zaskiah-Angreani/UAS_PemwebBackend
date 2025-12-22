const { Pool } = require('pg');
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error('FATAL ERROR: DATABASE_URL environment variable is not set.');
}

const pool = new Pool({
    connectionString: connectionString,
    ssl: {
        rejectUnauthorized: false
    },
    max: 20, 
    idleTimeoutMillis: 30000 
});

async function testDatabaseConnection() {
    const host = connectionString.split('@')[1] ? connectionString.split('@')[1] : connectionString;
    console.log('DEBUG: Attempting connection to:', host); 
    
    let client;
    try {
        client = await pool.connect();
        
        await client.query('SELECT 1 + 1 AS solution'); 
        
        console.log('✅ Database connection successful!');
        return true;

    } catch (error) {
        console.error('❌ Database connection failed.');
        console.error('   Error details:', error.message); 
        return false;

    } finally {
        if (client) {
            client.release(); 
        }
    }
}

module.exports = testDatabaseConnection; 
module.exports.pool = pool;