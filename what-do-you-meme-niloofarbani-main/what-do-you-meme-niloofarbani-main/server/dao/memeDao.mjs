import dbPromise from '../db/db.mjs';

const shuffle = (array) => {
  let currentIndex = array.length, temporaryValue, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;
    temporaryValue = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryValue;
  }

  return array;
};

export const getRandomMeme = async (excludeMemeIds = []) => {
  const db = await dbPromise;
  let query = 'SELECT * FROM memes';
  if (excludeMemeIds.length > 0) {
    const placeholders = excludeMemeIds.map(() => '?').join(',');
    query += ` WHERE id NOT IN (${placeholders})`;
  }
  query += ' ORDER BY RANDOM() LIMIT 1';
  const meme = await db.get(query, excludeMemeIds);
  return meme;
};

export const getCaptionsForMeme = async (memeId) => {
  const db = await dbPromise;
  const bestCaptions = await db.all(
    `SELECT captions.id, captions.text
     FROM captions
     JOIN meme_captions ON captions.id = meme_captions.caption_id
     WHERE meme_captions.meme_id = ? AND meme_captions.is_best_match = 1
     ORDER BY RANDOM()
     LIMIT 2`,
    [memeId]
  );

  const randomCaptions = await db.all(
    `SELECT captions.id, captions.text
     FROM captions
     JOIN meme_captions ON captions.id = meme_captions.caption_id
     WHERE meme_captions.meme_id = ? AND meme_captions.is_best_match = 0
     ORDER BY RANDOM()
     LIMIT 5`,
    [memeId]
  );

  const shuffledCaptions = shuffle([...bestCaptions, ...randomCaptions]);

  return shuffledCaptions;
};

export const getMemeById = async (memeId) => {
  const db = await dbPromise;
  const meme = await db.get('SELECT * FROM memes WHERE id = ?', [memeId]);
  const captions = await db.all(
    `SELECT captions.id, captions.text, meme_captions.is_best_match
     FROM captions
     JOIN meme_captions ON captions.id = meme_captions.caption_id
     WHERE meme_captions.meme_id = ?`,
    [memeId]
  );
  return { ...meme, best_match_captions: captions.filter(c => c.is_best_match).map(c => c.id) };
};