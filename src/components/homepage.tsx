import { useSelector } from "react-redux";
import { MovieCard } from "./moviecard";
import { RootState } from "../app/store";

export const Homepage = () => {
    const movies = useSelector((state: RootState) => state.movies.movies);

    return (
        <div className="homepage">
            <h1>Welcome to Movie Explorer</h1>
            <p>Discover movies, view details, and explore ratings.</p>
            {movies.length === 0 ? (
                <p className="no-results">Search for a movie to get started!</p>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
};