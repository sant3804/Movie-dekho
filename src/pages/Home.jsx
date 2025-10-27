import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import './Home.css';

const API_KEY = '379c9eea';
const API_URL = 'https://www.omdbapi.com/';

const Home = ({ favorites, onFavoriteToggle, searchHistory, onSearchHistoryUpdate, onCardClick }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Load popular movies on initial page load
  useEffect(() => {
    const loadPopularMovies = async () => {
      setLoading(true);
      try {
        // Search for multiple popular keywords to get more movies
        const popularSearches = ['Marvel', 'action', 'adventure', 'comedy', 'thriller', 'drama'];
        const allMovies = [];
        const seenIds = new Set();

        // Fetch movies from multiple searches
        for (const searchTerm of popularSearches) {
          try {
            const response = await fetch(`${API_URL}?apikey=${API_KEY}&s=${searchTerm}`);
            const data = await response.json();

            if (data.Response === 'True') {
              // Add unique movies (avoid duplicates)
              for (const movie of data.Search) {
                if (!seenIds.has(movie.imdbID)) {
                  seenIds.add(movie.imdbID);
                  allMovies.push(movie);
                }
              }
            }
          } catch (err) {
            console.error(`Failed to fetch ${searchTerm}:`, err);
          }
        }

        // Fetch detailed info for movies (limit to 60 movies for performance)
        const moviesToShow = allMovies.slice(0, 60);
        const detailedMovies = await Promise.all(
          moviesToShow.map(async (movie) => {
            try {
              const detailResponse = await fetch(`${API_URL}?apikey=${API_KEY}&i=${movie.imdbID}`);
              const detailData = await detailResponse.json();
              return {
                ...movie,
                Genre: detailData.Genre || 'N/A',
                Plot: detailData.Plot || 'N/A',
                imdbRating: detailData.imdbRating || 'N/A',
                Runtime: detailData.Runtime || 'N/A',
                Director: detailData.Director || 'N/A',
                Actors: detailData.Actors || 'N/A',
              };
            } catch (err) {
              return movie;
            }
          })
        );
        setMovies(detailedMovies);
      } catch (err) {
        console.error('Failed to load popular movies:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const searchMovies = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await fetch(`${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (data.Response === 'True') {
        // Fetch detailed info for each movie to get Genre
        const detailedMovies = await Promise.all(
          data.Search.slice(0, 20).map(async (movie) => {
            try {
              const detailResponse = await fetch(`${API_URL}?apikey=${API_KEY}&i=${movie.imdbID}`);
              const detailData = await detailResponse.json();
              return {
                ...movie,
                Genre: detailData.Genre || 'N/A',
                Plot: detailData.Plot || 'N/A',
                imdbRating: detailData.imdbRating || 'N/A',
                Runtime: detailData.Runtime || 'N/A',
              };
            } catch (err) {
              return movie; // Return basic info if detailed fetch fails
            }
          })
        );
        setMovies(detailedMovies);
        onSearchHistoryUpdate(query);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleHistoryClick = (term) => {
    searchMovies(term);
  };

  return (
    <div className="home-container">
      <SearchBar
        onSearch={searchMovies}
        searchHistory={searchHistory}
        onHistoryClick={handleHistoryClick}
      />

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="home-error"
          >
            <p className="home-error-text">⚠️ {error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading state */}
      {loading && <Loader />}

      {/* Movies grid */}
      {!loading && movies.length > 0 && (
        <motion.div
          layout
          className="home-grid"
        >
          <AnimatePresence mode="popLayout">
            {movies.map((movie, index) => (
              <motion.div
                key={movie.imdbID}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <MovieCard
                  movie={movie}
                  onFavoriteToggle={onFavoriteToggle}
                  isFavorite={favorites.some((fav) => fav.imdbID === movie.imdbID)}
                  onCardClick={onCardClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Empty state when no search has been made */}
      {!loading && !hasSearched && movies.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="home-empty"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="home-empty-icon"
          >
            🎬
          </motion.div>
          <h2 className="home-empty-title">
            Loading Popular Movies...
          </h2>
          <p className="home-empty-text">
            Discovering the latest trending movies for you!
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Home;
