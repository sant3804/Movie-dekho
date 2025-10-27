import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import './MovieDetails.css';

const MovieDetails = ({ movie, isOpen, onClose, onFavoriteToggle, isFavorite }) => {
  const [imageError, setImageError] = useState(false);
  
  if (!movie) return null;

  const fallbackImage = 'https://via.placeholder.com/400x600/1a1a1a/8b5cf6?text=No+Poster';
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' && !imageError
    ? movie.Poster
    : fallbackImage;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="modal-backdrop"
          />

          {/* Modal */}
          <div className="modal-wrapper">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="modal-close"
              >
                <span>✕</span>
              </motion.button>

              <div className="modal-grid">
                {/* Poster */}
                <div className="modal-poster-wrapper">
                  <motion.img
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    src={posterUrl}
                    alt={movie.Title}
                    onError={() => setImageError(true)}
                    className="modal-poster"
                  />
                  
                  {/* Favorite button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onFavoriteToggle(movie)}
                    className="modal-favorite"
                  >
                    <span className="modal-favorite-icon">{isFavorite ? '❤️' : '🤍'}</span>
                  </motion.button>
                </div>

                {/* Details */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="modal-details"
                >
                  <h1 className="modal-title">
                    {movie.Title}
                  </h1>

                  {/* Meta info */}
                  <div className="modal-meta">
                    {movie.Year && (
                      <span className="modal-meta-chip">
                        📅 {movie.Year}
                      </span>
                    )}
                    {movie.Runtime && movie.Runtime !== 'N/A' && (
                      <span className="modal-meta-chip">
                        ⏱️ {movie.Runtime}
                      </span>
                    )}
                    {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                      <span className="modal-meta-rating">
                        ⭐ {movie.imdbRating}/10
                      </span>
                    )}
                  </div>

                  {/* Genre */}
                  {movie.Genre && movie.Genre !== 'N/A' && (
                    <div className="modal-section">
                      <h3 className="modal-section-title">GENRE</h3>
                      <div className="modal-genre-list">
                        {movie.Genre.split(', ').map((genre, index) => (
                          <span
                            key={index}
                            className="modal-genre-badge"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Plot */}
                  {movie.Plot && movie.Plot !== 'N/A' && (
                    <div className="modal-section">
                      <h3 className="modal-section-title">PLOT</h3>
                      <p className="modal-plot">{movie.Plot}</p>
                    </div>
                  )}

                  {/* Additional info */}
                  <div className="modal-info-grid">
                    {movie.Director && movie.Director !== 'N/A' && (
                      <div className="modal-info-item">
                        <h3 className="modal-info-label">DIRECTOR</h3>
                        <p className="modal-info-text">{movie.Director}</p>
                      </div>
                    )}
                    {movie.Actors && movie.Actors !== 'N/A' && (
                      <div className="modal-info-item">
                        <h3 className="modal-info-label">ACTORS</h3>
                        <p className="modal-info-text modal-info-actors">{movie.Actors}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MovieDetails;
