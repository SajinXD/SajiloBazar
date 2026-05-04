import fs from 'fs';
import pg from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pool = new pg.Pool({
  connectionString: "postgresql://postgres:sajin@localhost:5432/postgres",
});

async function init() {
  try {
    // 1. Create DB if it doesn't exist
    try {
      await pool.query("CREATE DATABASE \"SajiloNepal\"");
      console.log("Database SajiloNepal created successfully.");
    } catch (e) {
      if (e.code === '42P04') {
        console.log("Database SajiloNepal already exists.");
      } else {
        throw e;
      }
    }

    // 2. Connect to the new DB
    const client = new pg.Client({
      connectionString: "postgresql://postgres:sajin@localhost:5432/SajiloNepal",
    });
    await client.connect();

    // 3. Run the init.sql
    const sql = fs.readFileSync(path.join(__dirname, 'migrations', '001_init.sql'), 'utf-8');
    await client.query(sql);
    console.log("Tables created successfully.");
    await client.end();

  } catch (error) {
    console.error("Error initializing database:", error);
  } finally {
    await pool.end();
  }
}

init();
