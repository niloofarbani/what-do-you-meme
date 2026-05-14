import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api';

export const startGame = createAsyncThunk(
  'game/startGame',
  async () => {
    const response = await api.startGame();
    return response.data;
  }
);

export const startAnonymousGame = createAsyncThunk(
  'game/startAnonymousGame',
  async () => {
    const response = await api.startAnonymousGame();
    return response.data;
  }
);

export const getNextRound = createAsyncThunk(
  'game/getNextRound',
  async (gameId) => {
    const response = await api.getNextRound(gameId);
    return response.data;
  }
);

export const submitCaption = createAsyncThunk(
  'game/submitCaption',
  async ({ gameId, roundId, captionId }, { rejectWithValue }) => {
    try {
      const response = await api.submitCaption(gameId, roundId, captionId);
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 400 && error.response.data.message === 'Time limit exceeded for this round') {
        return rejectWithValue(error.response.data);
      } else {
        throw error;
      }
    }
  }
);

export const getGameHistory = createAsyncThunk(
  'game/getGameHistory',
  async () => {
    const response = await api.getGameHistory();
    return response.data;
  }
);

export const getGameSummary = createAsyncThunk(
  'game/getGameSummary',
  async (gameId) => {
    const response = await api.getGameSummary(gameId);
    return response.data;
  }
);

const gameSlice = createSlice({
  name: 'game',
  initialState: {
    game: null,
    round: null,
    history: [],
    status: 'idle',
    error: null,
    gameStatus: 'not_started',
    gameType: null,
    gameScore: 0,
    roundStatus: 'not_started',
    roundResult: null,
    roundCount: 0,
    roundScore: 0,
    timesUp: false,
    gameSummary: null,
  },
  reducers: {
    endGame: (state) => {
      state.game = null;
      state.gameStatus = 'not_started';
      state.gameType = null;
      state.roundCount = 0;
      state.gameScore = 0;
    },
    endRound: (state) => {
      state.timesUp = false;
      state.round = null;
      state.roundStatus = 'not_started';
      state.roundScore = 0;
      state.roundResult = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startGame.fulfilled, (state, action) => {
        state.game = action.payload;
        state.gameStatus = 'started';
        state.gameType = 'registered';
      })
      .addCase(startAnonymousGame.fulfilled, (state, action) => {
        state.game = action.payload;
        state.gameStatus = 'started';
        state.gameType = 'anonymous';
      })
      .addCase(getNextRound.fulfilled, (state, action) => {
        state.timesUp = false;
        state.round = action.payload;
        state.roundStatus = 'started';
        state.roundCount += 1;
      })
      .addCase(submitCaption.fulfilled, (state, action) => {
        state.roundResult = action.payload;
        state.roundScore = action.payload.score;
        state.roundStatus = 'finished';
        state.gameScore =+ state.roundScore;
      })
      .addCase(submitCaption.rejected, (state, action) =>{
        if (action.payload && action.payload.message === 'Time limit exceeded for this round') {
          state.timesUp = true;
          state.roundResult = action.payload;
          state.roundScore = action.payload.score;
          state.roundStatus = 'finished';
          state.gameScore += state.roundScore;
        } else {
          state.error = action.error.message;
        }
      })
      .addCase(getGameHistory.fulfilled, (state, action) => {
        state.history = action.payload;
      })
      .addCase(getGameSummary.fulfilled, (state, action) => {
        state.gameSummary = action.payload;
      });
  },
});

export const { endGame, endRound } = gameSlice.actions;
export default gameSlice.reducer;
