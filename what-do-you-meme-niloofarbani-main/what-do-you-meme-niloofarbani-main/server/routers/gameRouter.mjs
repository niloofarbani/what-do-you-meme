import express from 'express';
import * as gameController from '../controllers/gameController.mjs';
import { ensureAuthenticated } from '../controllers/authController.mjs';

const router = express.Router();

router.post('/start', ensureAuthenticated, gameController.startGame); // For registered users
router.post('/start-anonymous', gameController.startAnonymousGame);  // For anonymous users
router.get('/:gameId/round', gameController.getNextRound);  // Accessible by all users
router.post('/:gameId/round/:roundId/submit', gameController.submitCaption);  // Accessible by all users
router.get('/history', ensureAuthenticated, gameController.getGameHistory);  // For registered users
router.get('/:gameId/summary', ensureAuthenticated, gameController.getGameSummary); // For registered users

export default router;
