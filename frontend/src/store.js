import settingsReducer from "./features/settings/settingsSlice";
import dataReducer from "./features/data/utils/dataSlice";
import authenticationReducer from "./features/authentication/authenticationSlice";

import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    settings: settingsReducer,
    data: dataReducer,
    authentication: authenticationReducer,
  },
});

export default store;
