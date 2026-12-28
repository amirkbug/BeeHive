import { configureStore } from "@reduxjs/toolkit";

import settingsReducer from "./features/settings/settingsSlice";
import dataReducer from "./features/data/utils/dataSlice";

const store = configureStore({
  reducer: {
    settings: settingsReducer,
    data: dataReducer,
  },
  devTools: false,
});

export default store;
