import dbPromise from './db.mjs';
import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

(async () => {
  try {
    const db = await dbPromise;
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const initSqlPath = path.join(__dirname, 'init.sql');
    const initSql = fs.readFileSync(initSqlPath, 'utf-8');
    await db.exec(initSql);
    console.log('Database setup complete');
  } catch (error) {
    console.error('Error setting up database:', error);
  }
})();
