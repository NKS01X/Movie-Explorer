import { createSlice,PayloadAction } from "@reduxjs/toolkit";
import { MovieDetails } from "./types/movietypes";

const homepageSlice = createSlice({
  name: "homepage",
  initialState: {
    movies: [],
  },
  reducers: {
        setMovies: (state, action: PayloadAction<MovieDetails>) => {
            var movie= action.payload;
            var moviesArray:MovieDetails[] = Array.isArray(movie) ? movie : [movie];
            state.movies = moviesArray;
        },
  },
});

export const { setMovies } = homepageSlice.actions;
export default homepageSlice;