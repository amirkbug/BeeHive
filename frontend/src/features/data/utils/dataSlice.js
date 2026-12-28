import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  chosenId: null,
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    choseData(state, action) {
      state.chosenId = action.payload.id;
    },
  },
});
export default dataSlice.reducer;
export const { choseData } = dataSlice.actions;
