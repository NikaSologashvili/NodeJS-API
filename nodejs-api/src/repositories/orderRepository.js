const { getPool } = require('../config/db');

async function countByStatus() {
  const pool = getPool();
  const result = await pool.request().query(`
    SELECT status, COUNT(*) AS count
    FROM api.orders
    GROUP BY status
    ORDER BY status
  `);
  return result.recordset;
}

async function findTopSpenders(limit = 5) {
  const pool = getPool();
  const result = await pool.request().input('limit', limit).query(`
    SELECT TOP (@limit)
      user_id AS userId,
      SUM(total_amount) AS totalSpend
    FROM api.orders
    GROUP BY user_id
    ORDER BY totalSpend DESC
  `);
  return result.recordset;
}

module.exports = { countByStatus, findTopSpenders };
