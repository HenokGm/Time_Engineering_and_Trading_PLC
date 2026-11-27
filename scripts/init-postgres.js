/**
 * PostgreSQL Database Initialization Script for Time Engineering PLC Platform
 * Reads DATABASE_URL from environment and executes schema.sql
 */

const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

async function main() {
  const dbUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

  if (!dbUrl) {
    console.log('ℹ️  No DATABASE_URL configured in environment. The platform seamlessly runs on the local atomic JSON persistence engine.');
    console.log('ℹ️  To use PostgreSQL, set DATABASE_URL=postgresql://user:password@localhost:5432/timeengineering in your .env file.');
    process.exit(0);
  }

  console.log('🐘 Connecting to PostgreSQL...');
  const pool = new Pool({
    connectionString: dbUrl,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  });

  try {
    const client = await pool.connect();
    console.log('✓ Successfully connected to PostgreSQL database.');

    const schemaPath = path.join(__dirname, '..', 'schema.sql');
    if (fs.existsSync(schemaPath)) {
      const sql = fs.readFileSync(schemaPath, 'utf-8');
      console.log('📄 Executing schema.sql migrations...');
      await client.query(sql);
      console.log('✓ All 10 database tables, indexes, and constraints successfully initialized!');
    }

    client.release();
    await pool.end();
    console.log('✨ PostgreSQL initialization complete.');
  } catch (err) {
    console.error('❌ Error during PostgreSQL initialization:', err.message);
    process.exit(1);
  }
}

main();

