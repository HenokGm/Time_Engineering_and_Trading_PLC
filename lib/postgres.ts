import { Pool, QueryResult, QueryResultRow } from 'pg';
import fs from 'fs';
import path from 'path';

let pool: Pool | null = null;
let isInitialized = false;

export function getPostgresPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connectionString) {
    return null;
  }

  if (!pool) {
    try {
      pool = new Pool({
        connectionString,
        ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
      });

      pool.on('error', (err) => {
        console.error('Unexpected error on idle PostgreSQL client:', err);
      });
    } catch (err) {
      console.error('Failed to initialize PostgreSQL pool:', err);
      pool = null;
    }
  }

  return pool;
}

export async function isPostgresConnected(): Promise<boolean> {
  const p = getPostgresPool();
  if (!p) return false;
  try {
    const res = await p.query('SELECT 1 as connected');
    return res.rows?.[0]?.connected === 1;
  } catch (err) {
    return false;
  }
}

export async function queryPostgres<T extends QueryResultRow = any>(text: string, params?: any[]): Promise<QueryResult<T> | null> {
  const p = getPostgresPool();
  if (!p) return null;
  try {
    return await p.query<T>(text, params);
  } catch (err) {
    console.error('PostgreSQL query error:', err, 'SQL:', text);
    throw err;
  }
}

export async function initPostgresSchema(): Promise<boolean> {
  const p = getPostgresPool();
  if (!p) return false;

  try {
    const schemaPath = path.join(process.cwd(), 'schema.sql');
    if (fs.existsSync(schemaPath)) {
      const sql = fs.readFileSync(schemaPath, 'utf-8');
      await p.query(sql);
      console.log('PostgreSQL schema initialized successfully.');
      isInitialized = true;
      return true;
    }
    return false;
  } catch (err) {
    console.error('Failed to initialize PostgreSQL schema:', err);
    return false;
  }
}
