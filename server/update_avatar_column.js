const db = require('./db');

async function updateAvatarColumn() {
    console.log('Updating avatar column to support base64 images...');

    try {
        // First, try to modify the avatar column to LONGTEXT
        await db.query("ALTER TABLE users MODIFY COLUMN avatar LONGTEXT");
        console.log('✓ Successfully updated avatar column to LONGTEXT');

        // Verify the change
        const [columns] = await db.query(`
            SHOW COLUMNS FROM users WHERE Field = 'avatar'
        `);

        if (columns.length > 0) {
            console.log('Avatar column details:', columns[0]);
        }

        console.log('Migration completed successfully!');
    } catch (error) {
        console.error('Error updating avatar column:', error.message);
        console.error('Full error:', error);
    } finally {
        process.exit(0);
    }
}

updateAvatarColumn();
