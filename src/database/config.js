// import { Dialect } from 'sequelize';
// import dotenv from 'dotenv';
// dotenv.config();
require('dotenv').config;

// interface IConfig {
//   username: string;
//   password: string | number;
//   database: string;
//   host: string;
//   dialect: Dialect;
// }

console.log('----- config file runing ----', {
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123',
  database: process.env.DB_DATABASE || 'nest_sequelize',
  host: process.env.DB_HOST || 'localhost',
  dialect: 'mysql',
  port: 3306,
});
module.exports = {
  development: {
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '123',
    database: process.env.DB_DATABASE || 'nest_sequelize',
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    port: 3306,
  },
  production: {
    username: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || '',
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    port: 3306,
  },
};
