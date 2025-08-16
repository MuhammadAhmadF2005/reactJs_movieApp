function MovieCard({ movie, isFavorite, onToggleFavorite }) {
    const handleFavoriteClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggleFavorite();
    };

    return (
        <div className="movie-card">
            <div className="movie-poster">
                {movie.poster_url ? (
                    <img src={movie.poster_url} alt={movie.title} />
                ) : (
                    <div className="no-poster">
                        <span>No Image</span>
                    </div>
                )}
                <div className="movie-overlay">
                    <button
                        className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                        onClick={handleFavoriteClick}
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        {isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <p className="movie-date">
                    {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </p>
                {movie.vote_average && (
                    <div className="movie-rating">
                        ⭐ {movie.vote_average.toFixed(1)}/10
                    </div>
                )}
            </div>
        </div>
    );
}

export default MovieCard;