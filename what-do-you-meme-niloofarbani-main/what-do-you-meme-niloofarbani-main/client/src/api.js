import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const login = (username, password) => api.post('/auth/login', { username, password });
export const logout = () => api.post('/auth/logout');
export const startGame = () => api.post('/game/start');
export const startAnonymousGame = () => api.post('/game/start-anonymous');
export const getNextRound = (gameId) => api.get(`/game/${gameId}/round`);
export const submitCaption = (gameId, roundId, captionId) =>
  api.post(`/game/${gameId}/round/${roundId}/submit`, { captionId });
export const getGameHistory = () => api.get('/game/history');
export const getGameSummary = (gameId) => api.get(`/game/${gameId}/summary`);
