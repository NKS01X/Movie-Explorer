import { createSlice,PayloadAction } from "@reduxjs/toolkit";
import { MovieDetails, MovieState } from "./types/movietypes";


const initialState: MovieState = {
    movies: [],
};

const movieSlice = createSlice({
    name: "movies",
    initialState,  
    reducers:{
        setMovies: (state: MovieState, action: PayloadAction<MovieDetails[]>) => {
            state.movies = action.payload;
        }
    }
}) 

export const { setMovies } = movieSlice.actions;
export default movieSlice.reducer;