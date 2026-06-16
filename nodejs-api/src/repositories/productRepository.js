const { sql, getPool } = require('../config/db');

function mapProduct(row) {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    price: Number(row.price),
    warehouses: JSON.parse(row.warehouses || '[]'),
    specifications: JSON.parse(row.specifications || '{}'),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function findAll() {
  const pool = getPool();
  const result = await pool.request().query(`
    SELECT id, category, title, price, warehouses, specifications, created_at, updated_at
    FROM api.products
    ORDER BY created_at DESC
  `);
  return result.recordset.map(mapProduct);
}

async function findById(id) {
  const pool = getPool();
  const result = await pool
    .request()
    .input('id', sql.Int, id)
    .query(`
      SELECT id, category, title, price, warehouses, specifications, created_at, updated_at
      FROM api.products
      WHERE id = @id
    `);
  return result.recordset[0] ? mapProduct(result.recordset[0]) : null;
}

async function create({ category, title, price, warehouses, specifications }) {
  const pool = getPool();
  const result = await pool
    .request()
    .input('category', sql.NVarChar, category)
    .input('title', sql.NVarChar, title)
    .input('price', sql.Decimal(18, 2), price)
    .input('warehouses', sql.NVarChar(sql.MAX), JSON.stringify(warehouses || []))
    .input('specifications', sql.NVarChar(sql.MAX), JSON.stringify(specifications || {}))
    .query(`
      INSERT INTO api.products (category, title, price, warehouses, specifications)
      OUTPUT INSERTED.id, INSERTED.category, INSERTED.title, INSERTED.price,
             INSERTED.warehouses, INSERTED.specifications, INSERTED.created_at, INSERTED.updated_at
      VALUES (@category, @title, @price, @warehouses, @specifications)
    `);
  return mapProduct(result.recordset[0]);
}

async function updateSpecifications(id, specifications) {
  const existing = await findById(id);
  if (!existing) {
    return null;
  }

  const merged = { ...existing.specifications };
  for (const [key, value] of Object.entries(specifications)) {
    merged[key] = String(value);
  }

  const pool = getPool();
  const result = await pool
    .request()
    .input('id', sql.Int, id)
    .input('specifications', sql.NVarChar(sql.MAX), JSON.stringify(merged))
    .query(`
      UPDATE api.products
      SET specifications = @specifications, updated_at = SYSUTCDATETIME()
      OUTPUT INSERTED.id, INSERTED.category, INSERTED.title, INSERTED.price,
             INSERTED.warehouses, INSERTED.specifications, INSERTED.created_at, INSERTED.updated_at
      WHERE id = @id
    `);
  return mapProduct(result.recordset[0]);
}

async function search({ title, page, limit }) {
  const pool = getPool();
  const offset = (page - 1) * limit;
  const titleFilter = title ? `%${title}%` : null;

  const countResult = await pool
    .request()
    .input('title', sql.NVarChar, titleFilter)
    .query(`
      SELECT COUNT(*) AS total
      FROM api.products
      WHERE (@title IS NULL OR title LIKE @title)
    `);

  const dataResult = await pool
    .request()
    .input('title', sql.NVarChar, titleFilter)
    .input('offset', sql.Int, offset)
    .input('limit', sql.Int, limit)
    .query(`
      SELECT id, category, title, price, warehouses, specifications, created_at, updated_at
      FROM api.products
      WHERE (@title IS NULL OR title LIKE @title)
      ORDER BY created_at DESC
      OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
    `);

  return {
    data: dataResult.recordset.map(mapProduct),
    total: countResult.recordset[0].total,
  };
}

module.exports = {
  findAll,
  findById,
  create,
  updateSpecifications,
  search,
};
