import { motion } from 'framer-motion';
import { useState } from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onFavoriteToggle, isFavorite, onCardClick }) => {
  const [imageError, setImageError] = useState(false);
  const fallbackImage = 'https://via.placeholder.com/300x450/1a1a1a/8b5cf6?text=No+Poster';

  const posterUrl = movie.Poster && movie.Poster !== 'N/A' && !imageError
    ? movie.Poster
    : fallbackImage;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.3 }}
      className="movie-card"
      onClick={() => onCardClick(movie)}
    >
      {/* Poster */}
      <div className="movie-card-poster">
        <img
          src={posterUrl}
          alt={movie.Title}
          onError={() => setImageError(true)}
          className="movie-card-img"
        />
        
        {/* Gradient overlay */}
        <div className="movie-card-overlay" />
        
        {/* Favorite button */}
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(movie);
          }}
          className="movie-card-favorite"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="movie-card-favorite-icon"
          >
            {isFavorite ? '❤️' : '🤍'}
          </motion.span>
        </motion.button>
      </div>

      {/* Content */}
      <div className="movie-card-content">
        <h3 className="movie-card-title">
          {movie.Title}
        </h3>
        <div className="movie-card-meta">
          <span>{movie.Year}</span>
          {movie.Type && (
            <span className="movie-card-badge">
              {movie.Type}
            </span>
          )}
        </div>
        {movie.Genre && (
          <p className="movie-card-genre">{movie.Genre}</p>
        )}
      </div>
    </motion.div>
  );
};

export default MovieCard;
