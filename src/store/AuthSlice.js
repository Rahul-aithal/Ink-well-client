import { createSlice } from '@reduxjs/toolkit';

// Kept in localStorage so a signed-in visitor stays signed in after closing the tab.
// (The server's cookies already outlive the tab.)
const STORAGE_KEY = "authState";

const initialState = {
    status: false,
    userData: null,
}

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.status = true;
            state.userData = action.payload.userData ?? null;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        },
        updateUser: (state, action) => {
            state.userData = { ...(state.userData || {}), ...action.payload };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        },
        logout: (state) => {
            state.status = false;
            state.userData = null;
            localStorage.removeItem(STORAGE_KEY);
            sessionStorage.removeItem(STORAGE_KEY);
        },
        initializeAuthFromSesionStorgae: (state) => {
            const storedState = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
            if (storedState) {
                try {
                    const parsedState = JSON.parse(storedState);
                    state.status = !!parsedState.status;
                    state.userData = parsedState.userData ?? null;
                } catch {
                    localStorage.removeItem(STORAGE_KEY);
                }
            }
        }
    }
});

export const { login, logout, updateUser, initializeAuthFromSesionStorgae } = authSlice.actions
export default authSlice.reducer
