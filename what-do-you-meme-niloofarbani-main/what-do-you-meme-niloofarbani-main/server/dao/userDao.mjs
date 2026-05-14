import dbPromise from '../db/db.mjs';

export const getUserByUsername = async (username) => {
  const db = await dbPromise;
  return db.get('SELECT * FROM users WHERE username = ?', [username]);
};

export const getUserById = async (id) => {
  const db = await dbPromise;
  return db.get('SELECT * FROM users WHERE id = ?', [id]);
};
