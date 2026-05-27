
import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../app/store";
import { setMovies } from "../movie/movieslice";
import { MovieDetails } from "../movie/types/movietypes";
import { LRUCache } from "../movie/utils/lru_cache";

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const OMDB_BASE_URL = "https://www.omdbapi.com/";

// Persistent cache across component renders
// const cache = new Map<string, MovieDetails[]>();
const cache = new LRUCache<string, MovieDetails[]>(50); // Cache with capacity of 50 entries

// Example API calls:
// Search: http://www.omdbapi.com/?apikey={API_KEY}&s=Inception
// Get by ID: http://www.omdbapi.com/?apikey={API_KEY}&i=tt1375666

interface OmdbSearchResult {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

interface OmdbSearchResponse {
  Response: string;
  Search?: OmdbSearchResult[];
  Error?: string;
}

export const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();

  const searchMovies = async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    const functionStart = performance.now();
    
    try {
      if (!OMDB_API_KEY) {
        throw new Error("API key is not configured. Please add VITE_OMDB_API_KEY to your .env file");
      }
      // Check if results are cached
      if (cache.has(query)) {
        dispatch(setMovies(cache.get(query)!));
        const functionEnd = performance.now();
        console.log(`✅ Cache HIT for "${query}" - Total time: ${(functionEnd - functionStart).toFixed(2)} ms`);
        console.log(`📊 Current cache size: ${cache.size} items`);
        setLoading(false);
        return;
      }
      console.log(`❌ Cache MISS for "${query}" - Fetching from API...`);
      const response = await fetch(
        `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`
      );
      const data: OmdbSearchResponse = await response.json();
      if (data.Response === "True" && data.Search) {
        // Fetch detailed info for each movie
        const detailedMovies = await Promise.all(
          data.Search.slice(0, 10).map((movie) =>
            fetch(
              `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&i=${movie.imdbID}`
            ).then((res) => res.json())
          )
        );

        // Filter out any failed responses
        const validMovies = detailedMovies.filter(
          (movie) => movie.Response === "True"
        ) as MovieDetails[];

        if (validMovies.length === 0) {
          setError("No movies found with valid data");
          dispatch(setMovies([]));
        } else {
          cache.put(query, validMovies);
          console.log(`💾 Cached "${query}" - ${validMovies.length} movies stored`);
          dispatch(setMovies(validMovies));
        }
        const functionEnd = performance.now();
        console.log(`⏱️ Total search time for "${query}": ${(functionEnd - functionStart).toFixed(2)} ms`);
      } else {
        const errorMessage = data.Error || "No movies found";
        setError(errorMessage);
        dispatch(setMovies([]));
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Error fetching movies";
      setError(errorMessage);
      console.error("Error fetching movies:", err);
      dispatch(setMovies([]));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchMovies(searchQuery);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};