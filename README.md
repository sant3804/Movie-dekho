# 🎬 Movie Dekho

A fully responsive, modern, and animated React.js movie search and favorites web app built with Vite, Tailwind CSS, and Framer Motion.

![Movie Dekho](https://img.shields.io/badge/React-19.1-blue) ![Vite](https://img.shields.io/badge/Vite-7.1-purple) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-cyan)

## ✨ Features

- 🔍 **Movie Search** - Search movies using the OMDb API with a beautiful glassmorphism search bar
- ❤️ **Favorites System** - Add/remove movies to favorites with localStorage persistence
- 📜 **Search History** - Automatically saves your last 5 searches as clickable chips
- 🎨 **Dark Cinematic Theme** - Clean, dark-themed UI with neon accents and smooth animations
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎭 **Movie Details Modal** - Click any movie card to view detailed information
- ⚡ **Smooth Animations** - Powered by Framer Motion for buttery-smooth transitions
- 🎯 **Empty States** - Beautiful empty state designs for better UX

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OMDb API Key (get one free at [omdbapi.com](https://www.omdbapi.com/apikey.aspx))

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd c:\movie-dekho\my-react-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your OMDb API key:**
   
   Open `src/pages/Home.jsx` and replace `YOUR_API_KEY` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## 🎯 Usage

1. **Search Movies** - Type a movie name in the search bar and hit Search
2. **View Details** - Click on any movie card to see full details in a modal
3. **Add to Favorites** - Click the heart icon on any movie card
4. **View Favorites** - Click the "Favorites" tab in the header
5. **Use Search History** - Click any recent search chip below the search bar

## 🏗️ Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx      # Glassmorphism search with history chips
│   ├── MovieCard.jsx      # Animated movie card with hover effects
│   ├── Favorites.jsx      # Favorites grid with empty state
│   └── Loader.jsx         # Animated loading spinner
├── pages/
│   ├── Home.jsx           # Main search and results page
│   └── MovieDetails.jsx   # Movie details modal
├── App.jsx                # Main app with state management
├── main.jsx              # React entry point
└── index.css             # Tailwind + custom styles
```

## 🛠️ Tech Stack

- **React 19.1** - UI library
- **Vite 7.1** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **OMDb API** - Movie database

## 🎨 Features Breakdown

### Core Features ✅
- ✅ Search functionality with OMDb API integration
- ✅ Responsive movie grid with hover effects
- ✅ Movie cards with poster, title, year, and genre
- ✅ Favorites system with localStorage persistence
- ✅ Separate favorites tab/section
- ✅ useState and useEffect for state management
- ✅ Props-based component communication

### Bonus Features ✅
- ✅ Movie details modal with smooth animations
- ✅ Search history (last 5 searches)
- ✅ Beautiful empty states
- ✅ Fade-up entrance animations
- ✅ Button microinteractions
- ✅ Glassmorphism design
- ✅ Dark cinematic theme
- ✅ Loading spinner

## 📦 Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🎬 API Information

This app uses the [OMDb API](https://www.omdbapi.com/). You'll need to:

1. Get a free API key from [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Replace `YOUR_API_KEY` in `src/pages/Home.jsx` with your key

**Note:** Free tier includes 1,000 daily requests.

## 🤝 Contributing

Feel free to fork, improve, and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

---

Made with ❤️ using React, Vite, Tailwind CSS, and Framer Motion

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
