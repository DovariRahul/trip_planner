const mysql = require('mysql2');
require('dotenv').config();

const config = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
};

console.log("Connecting to:", config.host);

const conn = mysql.createConnection(config);

conn.connect(err => {
    if (err) {
        console.error("Connect fail", err);
        process.exit(1);
    }
    console.log("Connected.");

    // Note: Breaking into individual ALTERs to ensure one failure doesn't stop others
    const cmds = [
        "ALTER TABLE users ADD COLUMN age INT",
        "ALTER TABLE users ADD COLUMN gender VARCHAR(50)",
        "ALTER TABLE users ADD COLUMN avatar VARCHAR(555)",
        "ALTER TABLE users ADD COLUMN last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
    ];

    let i = 0;
    function next() {
        if (i >= cmds.length) {
            console.log("Done. Exiting.");
            conn.end();
            process.exit(0);
            return;
        }
        const cmd = cmds[i++];
        console.log("Running: " + cmd);
        conn.query(cmd, (err) => {
            if (err) console.log("Result: " + err.message);
            else console.log("Result: Success");
            next();
        });
    }
    next();
});
