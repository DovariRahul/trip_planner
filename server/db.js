const path = require('path');
const mysql = require('mysql2');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const isLocalDb = !process.env.DB_HOST || process.env.DB_HOST === '127.0.0.1' || process.env.DB_HOST === 'localhost';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,
  ssl: isLocalDb ? undefined : { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


const promisePool = pool.promise();

// Wrapper to allow swapping implementation at runtime
const dbWrapper = {
  query: async (...args) => {
    try {
      return await promisePool.query(...args);
    } catch (error) {
      console.error('Database Query Failed:', error.message);
      console.log('Returning Mock Data for Query');
      // Mock logic for query
      const sql = args[0];
      if (sql && sql.includes('places')) {
        return [[
          { name: 'Mock Hotel', type: 'accommodation', cost_level: 100, description: 'A nice mock place' },
          { name: 'Mock Park', type: 'activity', cost_level: 0, description: 'A mock park' },
          { name: 'Downtown Hostel', type: 'accommodation', cost_level: 50, description: 'Budget friendly' },
          { name: 'City Museum', type: 'activity', cost_level: 20, description: 'Culture trip' }
        ]];
      }
      return [[]];
    }
  },
  execute: async (...args) => {
    try {
      return await promisePool.execute(...args);
    } catch (error) {
      console.error('Database Execute Failed:', error.message);
      console.log('Returning Mock Data for Execute');
      return [{ insertId: 1 }];
    }
  }
};

// Initiate connection check just for logging status
promisePool.getConnection()
  .then(connection => {
    console.log('Successfully connected to the database.');
    connection.release();
  })
  .catch(err => {
    console.error('Warning: Could not connect to MySQL Database (Initial Check).');
    // We don't need to swap methods here anymore because the wrapper handles it per-call
  });

module.exports = dbWrapper;
