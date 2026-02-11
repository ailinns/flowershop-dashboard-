import db from "./db.js";

async function addMissingColumns() {
  try {
    console.log("Adding missing columns to order table...");

    const columns = [
      { name: 'florist_photo_url', definition: 'VARCHAR(255) DEFAULT NULL' },
      { name: 'total_amount', definition: 'DECIMAL(10, 2) DEFAULT 0.00' },
      { name: 'customer_id', definition: 'INT DEFAULT NULL' },
      { name: 'order_code', definition: 'VARCHAR(20) DEFAULT NULL' },
      { name: 'customer_note', definition: 'TEXT DEFAULT NULL' },
      { name: 'created_at', definition: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP' }
    ];

    for (const col of columns) {
      try {
        await db.query(`ALTER TABLE \`order\` ADD COLUMN ${col.name} ${col.definition}`);
        console.log(`✓ Added column: ${col.name}`);
      } catch (err) {
        if (err.message.includes('Duplicate column')) {
          console.log(`✓ Column already exists: ${col.name}`);
        } else {
          console.error(`✗ Error adding column ${col.name}:`, err.message);
        }
      }
    }

    console.log("\nDatabase migration completed!");
    process.exit(0);
  } catch (err) {
    console.error("Migration failed:", err);
    process.exit(1);
  }
}

addMissingColumns();
