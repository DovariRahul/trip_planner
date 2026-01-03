const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

async function initDb() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            multipleStatements: true
        });

        console.log('Connected to MySQL server.');

        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        console.log('Running schema.sql...');
        await connection.query(schemaSql);

        // Seeding
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM places');
        if (rows[0].count === 0) {
            console.log('Seeding places table...');
            const seedSql = `
        INSERT INTO places (name, type, cost_level, description, location) VALUES
        ('Grand Hotel', 'accommodation', 200.00, 'Luxury stay in the city center', 'City Center'),
        ('Backpacker Hostel', 'accommodation', 30.00, 'Affordable stay for travelers', 'Downtown'),
        ('City Museum', 'activity', 15.00, 'Explore the history of the city', 'Museum District'),
        ('Mountain Hiking', 'activity', 0.00, 'Scenic hiking trails', 'Outskirts'),
        ('Fine Dining Restaurant', 'activity', 100.00, 'Exquisite culinary experience', 'City Center'),
        ('Local Street Food Tour', 'activity', 25.00, 'Taste the local flavors', 'Market Square'),
        ('Cozy Inn', 'accommodation', 80.00, 'Comfortable and quiet', 'Suburb'),
        ('Amusement Park', 'activity', 60.00, 'Fun for the whole family', 'North Side')
      `;
            await connection.query(seedSql);
            console.log('Seeding completed.');
        }

        console.log('Database initialized successfully.');
        await connection.end();
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initDb();
