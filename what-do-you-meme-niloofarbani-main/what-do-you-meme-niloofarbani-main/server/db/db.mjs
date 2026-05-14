import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const dbFilePath = './db/memegame.db';

const dbPromise = open({
  filename: dbFilePath,
  driver: sqlite3.Database,
});

export default dbPromise;