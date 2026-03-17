import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    banners: [],
    error: null,
    loading: false
}

const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true
        },
        setHomeBanners: (state, action) => {
            state.banners = action.payload;
            state.loading = false
        },
        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false
        }
    }
})

export const { setLoading, setHomeBanners, setError } = homeSlice.actions;

export default homeSlice.reducer;