/**
 * ============================================
 * PIZZA AZURA — Database Layer (MySQL)
 * ============================================
 */

const mysql = require('mysql2/promise');

let pool = null;

/**
 * Initialize and return the MySQL connection pool.
 */
async function getPool() {
    if (pool) return pool;

    // Force production config for Railway
    const config = {
        host: process.env.DB_HOST || '101.50.1.123',
        port: parseInt(process.env.DB_PORT || '3306'),
        user: process.env.DB_USER || 'pizzaazu_ra',
        password: process.env.DB_PASSWORD || 'pizza_azura',
        database: process.env.DB_NAME || 'pizzaazu_ra',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        charset: 'utf8mb4'
    };

    console.log('🔍 MySQL Config:', {
        host: config.host,
        port: config.port,
        user: config.user,
        database: config.database,
        env: process.env.NODE_ENV || 'development'
    });

    pool = mysql.createPool(config);

    // Test connection
    try {
        const conn = await pool.getConnection();
        console.log('✅ Connected to MySQL database:', process.env.DB_NAME || 'pizza_azura');
        console.log('   Host:', process.env.DB_HOST || 'localhost');
        conn.release();
    } catch (err) {
        console.error('❌ MySQL connection failed:', err.message);
        console.error('   Host:', process.env.DB_HOST || 'localhost');
        console.error('   Database:', process.env.DB_NAME || 'pizza_azura');
        console.error('   Error Code:', err.code);
        
        if (process.env.NODE_ENV === 'production') {
            console.error('⚠️ Running in production mode - retrying in 5 seconds...');
            setTimeout(() => {
                console.log('Retrying connection...');
            }, 5000);
        } else {
            console.error('   💡 Tip: Pastikan database sudah running dan credentials benar!');
            process.exit(1);
        }
    }

    return pool;
}

// ---- QUERY HELPERS ----

/**
 * Execute a SELECT query and return all rows.
 */
async function queryAll(sql, params = []) {
    const [rows] = await pool.execute(sql, params);
    return rows;
}

/**
 * Execute a SELECT query and return the first row (or null).
 */
async function queryOne(sql, params = []) {
    const [rows] = await pool.execute(sql, params);
    return rows.length > 0 ? rows[0] : null;
}

/**
 * Execute an INSERT/UPDATE/DELETE query.
 * Returns the result object (with insertId, affectedRows, etc.)
 */
async function runSql(sql, params = []) {
    const [result] = await pool.execute(sql, params);
    return result;
}

/**
 * Execute an INSERT and return the last inserted ID.
 */
async function getLastInsertId(result) {
    return result.insertId;
}

// ---- QUEUE NUMBER ----
async function getNextQueueNumber() {
    const today = new Date().toISOString().split('T')[0];
    const result = await queryOne(
        "SELECT MAX(queue_number) as max_q FROM orders WHERE DATE(created_at) = ?",
        [today]
    );
    return ((result && result.max_q) || 0) + 1;
}

module.exports = { getPool, queryAll, queryOne, runSql, getLastInsertId, getNextQueueNumber };
