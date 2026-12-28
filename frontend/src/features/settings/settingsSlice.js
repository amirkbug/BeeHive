import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userBackgroundColor: "#E7D7B5",

  statusColors: {
    successColor: "#16A34AFF",
    successColorSecondary: "#BBF7D0FF",
    warningColor: "#F59E0BFF",
    warningColorSecondary: "#FDE68AFF",
    destructiveColor: "#DC2626FF",
    destructiveColorSecondary: "#FECACAFF",
  },

  chartColors: {
    primary: "#F2B41CFF",
    secondary: "#F2B41C99",
    accent: "#231F20FF",
  },
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,

  reducers: {
    setUserBackgroundColor(state, action) {
      state.userBackgroundColor = action.payload;
    },

    setFeedbackColor(state, action) {
      const { colorState, color } = action.payload;

      state.statusColors[colorState] = color;
    },

    setChartColor(state, action) {
      const { colorState, color } = action.payload;
      state.chartColors[colorState] = color;
    },
  },
});

export default settingsSlice.reducer;

export const { setUserBackgroundColor, setFeedbackColor, setChartColor } =
  settingsSlice.actions;
