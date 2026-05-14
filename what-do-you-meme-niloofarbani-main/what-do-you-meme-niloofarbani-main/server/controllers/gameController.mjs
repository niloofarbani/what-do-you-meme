import * as gameDao from '../dao/gameDao.mjs';

export const startGame = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    const game = await gameDao.createGame(userId);
    res.status(201).json(game);
  } catch (error) {
    next(error);
  }
};

export const startAnonymousGame = async (req, res, next) => {
  try {
    const game = await gameDao.createGame(null); 
    res.status(201).json(game);
  } catch (error) {
    next(error);
  }
};

export const getNextRound = async (req, res, next) => {
  try {
    const { gameId } = req.params;
    const userId = req.user ? req.user.id : null;
    const round = await gameDao.getNextRound(gameId, userId);
    res.status(200).json(round);
  } catch (error) {
    next(error);
  }
};

export const submitCaption = async (req, res, next) => {
  try {
    const { gameId, roundId } = req.params;
    const { captionId } = req.body;
    const result = await gameDao.submitCaption(gameId, roundId, captionId);
    res.status(200).json(result);
  } catch (error) {
    if (error.message === 'Time limit exceeded for this round') {
      try {
        const bestCaptions = await gameDao.getBestCaptionsOfRound(req.params.roundId);
        res.status(400).json({ message: error.message, score: 0, bestMatchCaptions: bestCaptions });
      } catch (innerError) {
        next(innerError);
      }
    } else {
      next(error);
    }
  }
};

export const getGameHistory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const history = await gameDao.getGameHistory(userId);
    res.status(200).json({ games: history });
  } catch (error) {
    next(error);
  }
};

export const getGameSummary = async (req, res, next) => {
  try {
    const { gameId } = req.params;
    const gameSummary = await gameDao.getGameSummary(gameId);
    res.status(200).json(gameSummary);
  } catch (error) {
    next(error);
  }
};