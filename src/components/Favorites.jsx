import { motion, AnimatePresence } from 'framer-motion';
import MovieCard from './MovieCard';
import './Favorites.css';

const Favorites = ({ favorites, onFavoriteToggle, onCardClick }) => {
  if (!favorites || favorites.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="favorites-empty"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="favorites-empty-icon"
        >
          🎥
        </motion.div>
        <h2 className="favorites-empty-title">
          No Favorites Yet
        </h2>
        <p className="favorites-empty-text">
          Start adding movies to your favorites by clicking the heart icon on any movie card!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="favorites-container">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="favorites-title"
      >
        My Favorites ({favorites.length})
      </motion.h2>
      
      <motion.div
        layout
        className="favorites-grid"
      >
        <AnimatePresence mode="popLayout">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavoriteToggle={onFavoriteToggle}
              isFavorite={true}
              onCardClick={onCardClick}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Favorites;
