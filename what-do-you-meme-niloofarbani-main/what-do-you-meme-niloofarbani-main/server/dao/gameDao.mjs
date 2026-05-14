import dbPromise from '../db/db.mjs';
import * as memeDao from './memeDao.mjs';

export const createGame = async (userId) => {
  const db = await dbPromise;
  const { lastID } = await db.run(
    'INSERT INTO games (user_id, score, completed) VALUES (?, ?, ?)',
    [userId, 0, false]
  );
  return { gameId: lastID };
};

export const getNextRound = async (gameId, userId) => {
  const db = await dbPromise;
  const usedMemes = await db.all('SELECT meme_id FROM rounds WHERE game_id = ?', [gameId]);
  const meme = await memeDao.getRandomMeme(usedMemes.map(m => m.meme_id));
  const captions = await memeDao.getCaptionsForMeme(meme.id);

  const startTime = Math.floor(Date.now() / 1000);

  const { lastID: roundId } = await db.run(
    'INSERT INTO rounds (game_id, meme_id, start_time) VALUES (?, ?, ?)',
    [gameId, meme.id, startTime]
  );

  const roundsCount = await db.get('SELECT COUNT(id) AS count FROM rounds WHERE game_id = ?', [gameId]);
  const totalRoundsAllowed = userId ? 3 : 1;
  if (roundsCount.count >= totalRoundsAllowed) {
    await db.run('UPDATE games SET completed = 1 WHERE id = ?', [gameId]);
  }

  return { roundId, meme, captions };
};

export const submitCaption = async (gameId, roundId, captionId) => {
  const db = await dbPromise;
  const round = await db.get('SELECT * FROM rounds WHERE id = ?', [roundId]);
  const meme = await memeDao.getMemeById(round.meme_id);

  const now = Math.floor(Date.now() / 1000);
  const elapsedTime = now - round.start_time;

  let score;
  let isCorrect;
  if (elapsedTime > 30) {
    score = 0;
    isCorrect = false;
  } else {
    isCorrect = meme.best_match_captions.includes(captionId);
    score = isCorrect ? 5 : 0;
  }
  
  await db.run(
    'UPDATE rounds SET selected_caption_id = ?, score = ? WHERE id = ?',
    [captionId, score, roundId]
  );
  
  await db.run('UPDATE games SET score = score + ? WHERE id = ?', [score, gameId]);
  
  if (elapsedTime > 30) {
    throw new Error('Time limit exceeded for this round');
  }

  const bestCaptions = await getBestCaptionsOfRound(roundId);
  return { isCorrect, score, bestMatchCaptions: bestCaptions };
};

export const getGameHistory = async (userId) => {
  const db = await dbPromise;
  const games = await db.all(
    `SELECT games.id AS gameId, games.score AS gameScore, 
            rounds.meme_id, rounds.selected_caption_id, rounds.score AS roundScore
     FROM games
     JOIN rounds ON games.id = rounds.game_id
     WHERE games.user_id = ? AND games.completed = 1`,
    [userId]
  );

  const gameHistory = {};
  for (const game of games) {
    const meme = await memeDao.getMemeById(game.meme_id); 

    if (!gameHistory[game.gameId]) {
      gameHistory[game.gameId] = {
        gameId: game.gameId,
        gameScore: game.gameScore,
        rounds: []
      };
    }

    gameHistory[game.gameId].rounds.push({
      memeUrl: meme.url, 
      roundScore: game.roundScore
    });
  }

  return Object.values(gameHistory);
};


export const getBestCaptionsOfRound = async (roundId) => {
  const db = await dbPromise;
  const bestMatchCaptions = await db.all(
    `SELECT captions.text
     FROM captions
     JOIN meme_captions ON captions.id = meme_captions.caption_id
     WHERE meme_captions.meme_id = (SELECT meme_id FROM rounds WHERE id = ?)
       AND meme_captions.is_best_match = 1`,
    [roundId]
  );
  return bestMatchCaptions;
};

export const getGameSummary = async (gameId) => {
  const db = await dbPromise;
  const game = await db.get('SELECT id, score AS totalScore FROM games WHERE id = ? AND completed = 1', [gameId]);

  if (!game) {
    throw new Error('Game not found or not completed');
  }

  const rounds = await db.all(
    `SELECT rounds.meme_id, rounds.selected_caption_id, rounds.score AS roundScore, captions.text AS selectedCaptionText
     FROM rounds
     JOIN captions ON rounds.selected_caption_id = captions.id
     WHERE rounds.game_id = ?`,
    [gameId]
  );

  const gameSummary = {
    totalScore: game.totalScore,
    rounds: []
  };

  for (const round of rounds) {
    const meme = await memeDao.getMemeById(round.meme_id);

    gameSummary.rounds.push({
      memeUrl: meme.url,
      roundScore: round.roundScore,
      selectedCaption: round.selectedCaptionText
    });
  }

  return gameSummary;
};
