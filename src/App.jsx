import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Home from './pages/Home';
import Favorites from './components/Favorites';
import MovieDetails from './pages/MovieDetails';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load favorites and search history from localStorage on mount
  useEffect(() => {
    const storedFavorites = localStorage.getItem('movieFavorites');
    const storedHistory = localStorage.getItem('searchHistory');
    
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (e) {
        console.error('Failed to parse favorites:', e);
      }
    }
    
    if (storedHistory) {
      try {
        setSearchHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error('Failed to parse search history:', e);
      }
    }
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Save search history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const handleFavoriteToggle = (movie) => {
    setFavorites((prevFavorites) => {
      const isFavorite = prevFavorites.some((fav) => fav.imdbID === movie.imdbID);
      
      if (isFavorite) {
        return prevFavorites.filter((fav) => fav.imdbID !== movie.imdbID);
      } else {
        return [...prevFavorites, movie];
      }
    });
  };

  const handleSearchHistoryUpdate = (query) => {
    setSearchHistory((prevHistory) => {
      const filtered = prevHistory.filter((term) => term.toLowerCase() !== query.toLowerCase());
      const newHistory = [query, ...filtered].slice(0, 5);
      return newHistory;
    });
  };

  const handleCardClick = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300);
  };

  return (
    <div className="app">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="app-header"
      >
        <div className="app-header-container">
          <div className="app-header-content">
            {/* Logo */}
            <motion.h1
              whileHover={{ scale: 1.05 }}
              className="app-logo"
              onClick={() => setActiveTab('home')}
            >
              🎬 Movie Dekho
            </motion.h1>

            {/* Navigation Tabs */}
            <nav className="app-nav">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('home')}
                className={`app-nav-button ${activeTab === 'home' ? 'active' : ''}`}
              >
                Home
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab('favorites')}
                className={`app-nav-button ${activeTab === 'favorites' ? 'active' : ''}`}
              >
                Favorites
                {favorites.length > 0 && (
                  <span className="app-nav-badge">
                    {favorites.length}
                  </span>
                )}
              </motion.button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="app-main">
        {activeTab === 'home' ? (
          <Home
            favorites={favorites}
            onFavoriteToggle={handleFavoriteToggle}
            searchHistory={searchHistory}
            onSearchHistoryUpdate={handleSearchHistoryUpdate}
            onCardClick={handleCardClick}
          />
        ) : (
          <Favorites
            favorites={favorites}
            onFavoriteToggle={handleFavoriteToggle}
            onCardClick={handleCardClick}
          />
        )}
      </main>

      {/* Movie Details Modal */}
      <MovieDetails
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onFavoriteToggle={handleFavoriteToggle}
        isFavorite={selectedMovie && favorites.some((fav) => fav.imdbID === selectedMovie.imdbID)}
      />

      {/* Footer */}
      <footer className="app-footer">
        <div className="app-footer-container">
          <p>
            Made with ❤️ using React, Vite, and Framer Motion
          </p>
          <p>
            Powered by{' '}
            <a
              href="https://www.omdbapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="app-footer-link"
            >
              OMDb API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
