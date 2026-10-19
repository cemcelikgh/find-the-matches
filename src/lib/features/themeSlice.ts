import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { Theme } from '@/types/types';
import { createSlice } from '@reduxjs/toolkit';

export const themeSlice = createSlice({
  name: 'theme',
  initialState: 'dark' satisfies Theme as Theme,
  reducers: {
    setTheme: (_state, action: PayloadAction<Theme>) => action.payload,
  },
});

export const { setTheme } = themeSlice.actions;
export const selectTheme = (state: RootState) => state.theme;

export default themeSlice.reducer;
