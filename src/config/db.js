const dotenv = require('dotenv');
dotenv.config();

const { Sequelize } = require('sequelize');

const {
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT = 3306,
} = process.env;

if (!DB_NAME || !DB_USER || !DB_PASSWORD || !DB_HOST) {
  console.error('Missing required DB env vars: DB_NAME, DB_USER, DB_PASSWORD, DB_HOST');
}

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  pool: {
    max: 5,
    min: 0,
    acquire: 60000,
    idle: 10000,
  },
  logging: false,
});

async function connectDB() {
  try {
    console.log('Connecting to the database...', DB_NAME, DB_USER, DB_HOST);
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
   
  } catch (error) {
    console.error('Unable to connect to the database:', error.message || error);
    throw error; 
  }
}

module.exports = { connectDB, sequelize };