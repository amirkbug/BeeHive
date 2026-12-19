import { faker } from "@faker-js/faker";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {
    userName: "NONTOAST",
    email: "NONTOAST@gmail.com",
    password: "k1bugNONTOAST",
    profile: null,
  },
  isLoggedIn: false,
  error: null,
};

const authenticationSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    login(state) {
      state.isLoggedIn = true;
    },
    signup(state, action) {
      const { password, gmail } = action.payload;

      if (!password || !gmail) {
        state.error = "Required user information is missing";
        return;
      }

      state.user = {
        userName: faker.internet.username(),
        password,
        gmail,
      };

      state.isLoggedIn = true;
      state.error = null;
    },

    editPicAndUsername(state, action) {
      state.user = { ...state.user, ...action.payload };
    },
  },
});

export default authenticationSlice.reducer;
export const { login, signup, editPicAndUsername } =
  authenticationSlice.actions;
