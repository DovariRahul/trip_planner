const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
});

connection.connect((err) => {
    if (err) {
        console.error("Connection failed: " + err.stack);
        return;
    }
    console.log("Connected to database.");
});

const queries = [
    "ALTER TABLE users ADD COLUMN age INT",
    "ALTER TABLE users ADD COLUMN gender VARCHAR(50)",
    "ALTER TABLE users ADD COLUMN avatar VARCHAR(555)",
    "ALTER TABLE users ADD COLUMN last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
];

const runMigration = async () => {
    console.log("Starting User Table Migration...");
    for (const q of queries) {
        await new Promise((resolve) => {
            connection.query(q, (err) => {
                if (err) {
                    if (err.code === 'ER_DUP_FIELDNAME') {
                        console.log(`Column already exists: ${q.split('ADD COLUMN')[1].split(' ')[1]}`);
                    } else {
                        console.log(`Note: ${err.message} (for ${q})`);
                    }
                } else {
                    console.log(`Success: ${q}`);
                }
                resolve();
            });
        });
    }
    console.log("Migration finished.");
    connection.end();
};

runMigration();
