import MovieCard from "./MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [favorites, setFavorites] = useState([]);

    // Load popular movies on component mount
    useEffect(() => {
        loadPopularMovies();
    }, []);

    const loadPopularMovies = async () => {
        setLoading(true);
        setError(null);
        try {
            console.log('Loading popular movies...');
            const popularMovies = await getPopularMovies();
            console.log('Popular movies loaded:', popularMovies.length);
            setMovies(popularMovies);
        } catch (err) {
            setError('Failed to load movies');
            console.error('Error loading popular movies:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        console.log('Search submitted with query:', searchQuery);

        if (!searchQuery.trim()) {
            console.log('Empty search, loading popular movies');
            loadPopularMovies();
            return;
        }

        setLoading(true);
        setError(null);
        try {
            console.log('Searching for:', searchQuery);
            const searchResults = await searchMovies(searchQuery);
            console.log('Search results:', searchResults.length);
            setMovies(searchResults);
        } catch (err) {
            setError('Failed to search movies');
            console.error('Error searching movies:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        console.log('Input changed to:', value);
        setSearchQuery(value);
    };

    const toggleFavorite = (movieId) => {
        setFavorites(prev => {
            if (prev.includes(movieId)) {
                return prev.filter(id => id !== movieId);
            } else {
                return [...prev, movieId];
            }
        });
    };

    const clearSearch = () => {
        console.log('Clearing search');
        setSearchQuery("");
        loadPopularMovies();
    };

    if (loading && movies.length === 0) {
        return (
            <div className="home">
                <div className="loading">Loading movies...</div>
            </div>
        );
    }

    return (
        <div className="home">
            <div className="search-container">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Search for movies..."
                        className="search-input"
                        value={searchQuery}
                        onChange={handleInputChange}
                    />
                    <button type="submit" className="search-button">Search</button>
                    {searchQuery && (
                        <button type="button" onClick={clearSearch} className="clear-button">
                            Clear
                        </button>
                    )}
                </form>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                    <button onClick={loadPopularMovies}>Try Again</button>
                </div>
            )}

            {loading && (
                <div className="loading">Searching...</div>
            )}

            <div className="movies-grid">
                {movies.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        isFavorite={favorites.includes(movie.id)}
                        onToggleFavorite={() => toggleFavorite(movie.id)}
                    />
                ))}
            </div>

            {!loading && movies.length === 0 && !error && (
                <div className="no-results">
                    No movies found. Try a different search term.
                </div>
            )}
        </div>
    );
}

export default Home;