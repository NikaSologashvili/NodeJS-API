const { getPool } = require('./db');

async function initDb() {
  const pool = getPool();

  await pool.request().query(`
    IF NOT EXISTS (SELECT 1 FROM sys.schemas WHERE name = 'api')
      EXEC('CREATE SCHEMA api');
  `);

  await pool.request().query(`
    IF OBJECT_ID('api.users', 'U') IS NULL
    CREATE TABLE api.users (
      id INT IDENTITY(1,1) PRIMARY KEY,
      name NVARCHAR(255) NOT NULL,
      email NVARCHAR(255) NOT NULL,
      status NVARCHAR(50) NOT NULL,
      created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
    );

    IF OBJECT_ID('api.orders', 'U') IS NULL
    CREATE TABLE api.orders (
      id INT IDENTITY(1,1) PRIMARY KEY,
      user_id INT NOT NULL,
      status NVARCHAR(50) NOT NULL,
      total DECIMAL(18,2) NOT NULL,
      total_amount DECIMAL(18,2) NOT NULL,
      order_date DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
      created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
      CONSTRAINT FK_orders_users FOREIGN KEY (user_id) REFERENCES api.users(id)
    );

    IF OBJECT_ID('api.order_items', 'U') IS NULL
    CREATE TABLE api.order_items (
      id INT IDENTITY(1,1) PRIMARY KEY,
      order_id INT NOT NULL,
      product_id INT NULL,
      name NVARCHAR(255) NULL,
      quantity INT NULL,
      price DECIMAL(18,2) NULL,
      CONSTRAINT FK_order_items_orders FOREIGN KEY (order_id) REFERENCES api.orders(id)
    );

    IF OBJECT_ID('api.products', 'U') IS NULL
    CREATE TABLE api.products (
      id INT IDENTITY(1,1) PRIMARY KEY,
      category NVARCHAR(255) NOT NULL,
      title NVARCHAR(255) NOT NULL,
      price DECIMAL(18,2) NOT NULL,
      warehouses NVARCHAR(MAX) NOT NULL DEFAULT '[]',
      specifications NVARCHAR(MAX) NOT NULL DEFAULT '{}',
      created_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
      updated_at DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
    );
  `);

  const seedCheck = await pool.request().query('SELECT COUNT(*) AS count FROM api.users');
  if (seedCheck.recordset[0].count === 0) {
    await pool.request().query(`
      INSERT INTO api.users (name, email, status) VALUES
        ('Alice Johnson', 'alice@example.com', 'active'),
        ('Bob Smith', 'bob@example.com', 'active'),
        ('Carol Lee', 'carol@example.com', 'inactive');

      INSERT INTO api.orders (user_id, status, total, total_amount) VALUES
        (1, 'completed', 120.00, 120.00),
        (1, 'pending', 45.50, 45.50),
        (2, 'completed', 200.00, 200.00),
        (2, 'cancelled', 30.00, 30.00),
        (2, 'completed', 75.25, 75.25);
    `);
    console.log('Sample users and orders seeded');
  }
}

module.exports = initDb;
