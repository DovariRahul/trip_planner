const db = require('./db');
(async () => {
    try {
        const [rows] = await db.query("SHOW COLUMNS FROM users");
        console.log("Columns:", rows.map(r => r.Field));
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
})();
