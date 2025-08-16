const api_key = import.meta.env.VITE_TMDB_API_KEY || '89c509596a9021768e35124f715c2333';
const base_url = 'https://api.themoviedb.org/3';
const image_base_url = 'https://image.tmdb.org/t/p/w500';

export const getPopularMovies = async () => {
    try {
        const response = await fetch(`${base_url}/movie/popular?api_key=${api_key}&language=en-US&page=1`);
        const data = await response.json();
        return data.results.map(movie => ({
            ...movie,
            poster_url: movie.poster_path ? `${image_base_url}${movie.poster_path}` : null
        }));
    } catch (error) {
        console.error('Error fetching popular movies:', error);
        return [];
    }
};

export const searchMovies = async (query) => {
    try {
        const response = await fetch(`${base_url}/search/movie?api_key=${api_key}&language=en-US&query=${encodeURIComponent(query)}&page=1`);
        const data = await response.json();
        return data.results.map(movie => ({
            ...movie,
            poster_url: movie.poster_path ? `${image_base_url}${movie.poster_path}` : null
        }));
    } catch (error) {
        console.error('Error searching movies:', error);
        return [];
    }
};