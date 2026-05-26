import { MovieDetails, MovieRating } from "../movie/types/movietypes";

interface MovieCardProps {
    movie: MovieDetails;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
    const isPosterValid = movie.Poster && movie.Poster !== "N/A";
    const hasRatings = Array.isArray(movie.Ratings) && movie.Ratings.length > 0;

    return (
        <div className="movie-card">
            {isPosterValid && (
                <img src={movie.Poster} alt={`${movie.Title} Poster`} className="movie-poster" />
            )}
            <div className="movie-info">
                <h2>{movie.Title} ({movie.Year})</h2>
                {movie.Genre && <p><strong>Genre:</strong> {movie.Genre}</p>}
                {movie.Director && <p><strong>Director:</strong> {movie.Director}</p>}
                {movie.Plot && <p><strong>Plot:</strong> {movie.Plot}</p>}
                {hasRatings && (
                    <div className="ratings">
                        {movie.Ratings.map((rating: MovieRating, index: number) => (
                            <p key={index}><strong>{rating.Source}:</strong> {rating.Value}</p>
                        ))}
                    </div>
                )}
            </div>
        </div>      
    );
};
