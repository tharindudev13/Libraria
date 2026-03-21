import { configureStore } from "@reduxjs/toolkit";
import userReducer from './features/UserSlice'
import bookReducer from './features/BookSlice'
import lendReducer from './features/Lends'
import storage from 'redux-persist/lib/storage'
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";

import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist/es/constants";


const authPersistConfig = {
    key: 'auth',
    storage
}

const persistedAuthReducer = persistReducer(authPersistConfig,userReducer)

export const store = configureStore({
    reducer: {
        user: persistedAuthReducer,
        book: bookReducer,
        lend: lendReducer
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }),
})




export const persistor = persistStore(store)