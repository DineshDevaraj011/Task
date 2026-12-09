import { createSlice } from '@reduxjs/toolkit';

const loaderSlice = createSlice({
    name: 'loader',
    initialState: {
        isLoading: false,
        loadingCount: 0,
        error: null,
    },
    reducers: {
        startLoading: (state) => {
            state.loadingCount += 1;
            state.isLoading = true;
            state.error = null;
        },
        stopLoading: (state) => {
            state.loadingCount = Math.max(0, state.loadingCount - 1);
            state.isLoading = state.loadingCount > 0;
        },
        setLoadingError: (state, action) => {
            state.error = action.payload;
        },
        clearLoadingError: (state) => {
            state.error = null;
        },
        resetLoading: (state) => {
            state.isLoading = false;
            state.loadingCount = 0;
            state.error = null;
        },
    },
});

export const {
    startLoading,
    stopLoading,
    setLoadingError,
    clearLoadingError,
    resetLoading,
} = loaderSlice.actions;

export default loaderSlice.reducer;
