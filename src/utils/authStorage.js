// src/utils/authStorage.js

import { getToken, removeToken } from "./keychainStorage";
import mmkvStorage from "./mmkvstorage";
import { store } from "../redux/store";
import { baseApi } from "../redux/api/baseApi";
import { googlePlacesApi } from "../redux/api/googlePlacesApi";

const USER_KEY = "user";

export const authChangeListeners = [];

export const triggerAuthChanged = () => {
  authChangeListeners.forEach(cb => cb());
};

export const onAuthChanged = (cb) => {
  authChangeListeners.push(cb);
};

/* ---------------------------- */
/* 🔐 SAVE AUTH DATA             */
/* ---------------------------- */
export async function saveAuth({ user }) {
  try {
      triggerAuthChanged(); 
    mmkvStorage.setItem(USER_KEY, user);
  
    return true;
  } catch (e) {
    console.log("saveAuth error:", e);
    return false;
  }
}

/* ---------------------------- */
/* 🔓 GET AUTH DATA              */
/* ---------------------------- */
export async function getAuth() {
  try {
    const token = await getToken();
    const user = mmkvStorage.getItem(USER_KEY);
    return { token, user };
  } catch (e) {
    console.log("getAuth error:", e);
    return { token: null, user: null };
  }
}

/* ---------------------------- */
/* ❌ REMOVE AUTH DATA (LOGOUT)  */
/* ---------------------------- */
export async function removeAuth() {
  try {
    triggerAuthChanged();
    // 🔐 Secure storage
    await removeToken();

    // 🧹 MMKV clear
    mmkvStorage.clearAll();

    // 🔥 RTK Query cache reset
    store.dispatch(baseApi.util.resetApiState());
    store.dispatch(googlePlacesApi.util.resetApiState());

    // 🔥 Redux slices full reset
    store.dispatch({ type: "LOGOUT" });

    // 🔁 Notify navigator
    

    return true;
  } catch (e) {
    console.log("removeAuth error:", e);
    return false;
  }
}

/* ---------------------------- */
/* 👤 GET USER (MMKV)            */
/* ---------------------------- */
export function getUser() {
  return mmkvStorage.getItem(USER_KEY);
}

