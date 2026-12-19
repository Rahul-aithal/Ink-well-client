import { createSlice } from '@reduxjs/toolkit';

// Remember the theme across visits, and follow the device setting the first time.
const systemTheme =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

const initialState = {
  theme: systemTheme,
};

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    changeTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", state.theme);
    },
    initializeThemeFromSesionStorgae: (state) => {
      const storedTheme = localStorage.getItem("theme") || sessionStorage.getItem("theme");
      if (storedTheme === "light" || storedTheme === "dark") {
        state.theme = storedTheme;
      }
    },
  },
});

export const { changeTheme, initializeThemeFromSesionStorgae } = themeSlice.actions;
export default themeSlice.reducer;
