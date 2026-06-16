require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./config/db');
const initDb = require('./config/initDb');

const PORT = process.env.PORT || 3000;

async function start() {
  await connectDB();
  await initDb();
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
