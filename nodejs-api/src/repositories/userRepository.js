const { getPool } = require('../config/db');

async function findActiveUsers() {
  const pool = getPool();
  const result = await pool.request().query(`
    SELECT name, email
    FROM api.users
    WHERE status = 'active'
    ORDER BY name
  `);
  return result.recordset;
}

module.exports = { findActiveUsers };
