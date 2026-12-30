import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const PLAYERX = "Player 1 - Xs";
export const PLAYER0 = "Player 2 - 0s";
const MYURL = "https://api.npoint.io/c734e05e43c5b87dd971";

// Carga la partida guardada. Sustituye al fetch que había en el useEffect de App
export const fetchGame = createAsyncThunk('game/fetchGame', async () => {
  const res = await fetch(MYURL);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
});

const initialState = {
  turn: PLAYERX,
  moves: 0,
  values: [
    ['-', '-', '-'],
    ['-', '-', '-'],
    ['-', '-', '-']
  ],
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    // Sustituye a appClick: Immer hace innecesaria la copia con JSON.parse
    playPosition(state, action) {
      const { row, column } = action.payload;
      state.values[row][column] = state.turn === PLAYERX ? 'X' : '0';
      state.turn = state.turn === PLAYERX ? PLAYER0 : PLAYERX;
      state.moves++;
    },
    // Sustituye a resetClick
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    // Si la carga falla, no se hace nada: se juega con el tablero vacío
    builder.addCase(fetchGame.fulfilled, (state, action) => {
      const { turn, moves, values } = action.payload;
      return { turn, moves, values };
    });
  },
});

export const { playPosition, reset } = gameSlice.actions;
export default gameSlice.reducer;
