// src/Store/reducers/rootReducer.js
import { combineReducers } from "@reduxjs/toolkit";

import cartReducer from "./cartSlice.jsx";
import dataReducer from "./dataSlice";
import imagesReducer from "./imagesSlice";
import logoutReducer from "./logoutSlice";
import resetReducer from "./resetSlice";
import roleReducer from "./roleSlice";
import tokenReducer from "./tokenSlice";

const rootReducer = combineReducers({
  cart: cartReducer,
  data: dataReducer,
  images: imagesReducer,
  logout: logoutReducer,
  reset: resetReducer,
  role: roleReducer,
  token: tokenReducer,
});

export default rootReducer;
