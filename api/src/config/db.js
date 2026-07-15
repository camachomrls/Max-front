const { Sequelize } = require('sequelize');

console.log('✓ Conectando a BD PostgreSQL en Supabase...');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

module.exports = sequelize;

