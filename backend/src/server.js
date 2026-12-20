require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');
const logger = require('./config/logger');

const PORT = process.env.PORT || 5000;

async function start() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || secret === 'your_jwt_secret') {
    logger.error('JWT_SECRET must be set to a random value of at least 32 characters');
    process.exit(1);
  }
  if (!process.env.JWT_EXPIRES_IN) {
    logger.error('JWT_EXPIRES_IN must be set');
    process.exit(1);
  }

  try {
    await pool.query('SELECT 1');
    logger.info('DB connected');
  } catch (err) {
    logger.error(err, 'DB connection failed');
    process.exit(1);
  }

  app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
  });
}

start();