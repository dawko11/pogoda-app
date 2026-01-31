import { configureStore, createSlice } from '@reduxjs/toolkit';

const unitSlice = createSlice({
  name: 'unit',
  initialState: { value: 'C' },
  reducers: {
    toggleUnit: (state) => {
      state.value = state.value === 'C' ? 'F' : 'C';
    }
  }
});

export const { toggleUnit } = unitSlice.actions;
export const store = configureStore({ reducer: { unit: unitSlice.reducer } });