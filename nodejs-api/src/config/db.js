const sql = require('mssql');

const config = {
  server: process.env.DB_SERVER || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 1433,
  database: process.env.DB_NAME || 'HRDB',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool;

async function connectDB() {
  try {
    pool = await sql.connect(config);
    console.log(`SQL Server connected (${config.database})`);
    return pool;
  } catch (error) {
    console.error('\nCould not connect to SQL Server.');
    console.error('Use the same database settings as your Spring project (SSMS / application.properties).\n');
    console.error(`  Server: ${config.server}:${config.port}`);
    console.error(`  Database: ${config.database}`);
    console.error(`  User: ${config.user}\n`);
    throw error;
  }
}

function getPool() {
  if (!pool) {
    throw new Error('Database pool is not initialized. Call connectDB() first.');
  }
  return pool;
}

module.exports = { sql, connectDB, getPool };
