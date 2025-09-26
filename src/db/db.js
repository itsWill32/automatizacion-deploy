const knex = require('knex');
const knexConfig = require('../../knexfile');

// Usamos la configuración de 'development'
const db = knex(knexConfig.development);

module.exports = db;