import { useState } from 'react';
import { motion } from 'framer-motion';
import './SearchBar.css';

const SearchBar = ({ onSearch, searchHistory, onHistoryClick }) => {
  const [searchText, setSearchText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      onSearch(searchText.trim());
      setSearchText('');
    }
  };

  return (
    <div className="search-bar-container">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="search-form"
      >
        <div className="search-input-wrapper">
          <div className="search-input-flex">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search for movies... 🎬"
              className="search-input"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="search-button"
            >
              Search
            </motion.button>
          </div>
        </div>
      </motion.form>

      {/* Search History */}
      {searchHistory && searchHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="search-history"
        >
          <span className="search-history-label">Recent:</span>
          {searchHistory.map((term, index) => (
            <motion.button
              key={index}
              onClick={() => onHistoryClick(term)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="search-history-chip"
            >
              {term}
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default SearchBar;
