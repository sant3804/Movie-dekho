# 🎬 Movie Dekho - User Guide

## 🚀 Quick Start

### Prerequisites
1. Get a FREE OMDb API key from: https://www.omdbapi.com/apikey.aspx
2. Check your email and activate the key
3. Add your API key to `src/pages/Home.jsx` (line 8)

### Running the App
```bash
cd c:\movie-dekho\my-react-app
npm run dev
```
The app will open at: http://localhost:5173 or http://localhost:5174

---

## 📖 How to Use Movie Dekho

### 1️⃣ Search for Movies

**Step 1:** Type a movie name in the search bar
- Example: "Batman", "Avengers", "Titanic"

**Step 2:** Click the "Search" button or press Enter

**Step 3:** Browse through the results
- Movies will appear in a responsive grid
- Each card shows: poster, title, year, and genre

---

### 2️⃣ Add Movies to Favorites

**To Add a Favorite:**
- Click the **heart icon (🤍)** on any movie card
- The icon will turn red (❤️) and the movie is saved

**To Remove a Favorite:**
- Click the **red heart icon (❤️)** again
- The movie will be removed from your favorites

**Note:** Favorites are saved in your browser's localStorage and persist even after you close the browser!

---

### 3️⃣ View Movie Details

**Click on any movie card** to see:
- Full movie poster
- Title, year, runtime, and IMDb rating
- Genre tags
- Plot summary
- Director and actors

**To Close the Modal:**
- Click the **X** button
- Click outside the modal
- Press the **Esc** key

---

### 4️⃣ View Your Favorites

**Click the "Favorites" tab** in the header to see:
- All your saved favorite movies
- Total count of favorites
- Same grid layout as search results

**Empty State:**
- If you haven't added any favorites yet, you'll see a friendly message

---

### 5️⃣ Use Search History

**Search history automatically saves your last 5 searches**

**To Use:**
- Look below the search bar for "Recent:" chips
- Click any chip to instantly search that term again
- No need to retype!

---

## ✨ Features Overview

### 🔍 Search Functionality
- Real-time search using OMDb API
- Fetches detailed movie information (genre, plot, ratings)
- Error handling for invalid searches
- Loading spinner during API calls

### ❤️ Favorites System
- Add/remove with heart icon
- Saved in localStorage (persistent)
- Separate favorites tab
- Smooth fade-out animation when removing

### 🎭 Movie Details Modal
- Full movie information
- Beautiful slide-in animation
- Responsive design
- Add to favorites directly from modal

### 📜 Search History
- Automatic saving of last 5 searches
- Clickable chips for quick search
- Saved in localStorage

### 🎨 UI/UX Features
- Dark cinematic theme
- Glassmorphism search bar
- Smooth hover effects on cards
- Scale-up animation on hover
- Responsive grid (2-6 columns based on screen size)
- Loading spinner
- Empty state designs
- Custom scrollbar

---

## 🎯 Tips & Tricks

### Search Tips
✅ **Search by exact title:** "The Dark Knight"
✅ **Search by partial name:** "Dark Knight"
✅ **Search by year:** "Matrix 1999"
✅ **Use common spellings:** Some movies have multiple spellings

### Keyboard Shortcuts
- **Enter** - Submit search
- **Esc** - Close modal
- **Click outside** - Close modal

### Browser Storage
- **Favorites** are saved locally
- **Search history** is saved locally
- Clear browser data to reset

---

## 🔧 Troubleshooting

### "Invalid API key" Error
❌ **Problem:** You see "Invalid API key" when searching

✅ **Solution:**
1. Get API key from: https://www.omdbapi.com/apikey.aspx
2. Check your email and activate it
3. Open `src/pages/Home.jsx`
4. Replace `YOUR_API_KEY` on line 8 with your actual key
5. Save the file

### "No movies found" Error
❌ **Problem:** Search returns no results

✅ **Possible Reasons:**
- Typo in movie name
- Movie not in OMDb database
- Very obscure/unreleased movie

✅ **Try:**
- Check spelling
- Use simpler search terms
- Try a different movie

### Loading Never Finishes
❌ **Problem:** Spinner keeps spinning

✅ **Solutions:**
- Check your internet connection
- Verify API key is correct and activated
- Check browser console for errors (F12)

### Images Not Loading
❌ **Problem:** Movie posters show placeholder

✅ **Reason:**
- Some movies don't have posters in the database
- This is normal and expected
- Fallback placeholder will be shown

---

## 📱 Responsive Design

### Desktop (1280px+)
- 6 movie cards per row
- Full-width search bar
- Large modal

### Laptop (1024px - 1279px)
- 5 movie cards per row

### Tablet (768px - 1023px)
- 4 movie cards per row

### Mobile (640px - 767px)
- 3 movie cards per row

### Small Mobile (< 640px)
- 2 movie cards per row
- Stacked modal layout

---

## 🎨 Customization

### Change Theme Colors
Edit `src/index.css` (lines 7-13):
```css
--color-primary: #8b5cf6;    /* Purple */
--color-secondary: #ec4899;  /* Pink */
--color-accent: #06b6d4;     /* Cyan */
```

### Change Animations
Edit component CSS files:
- `SearchBar.css` - Search animations
- `MovieCard.css` - Card hover effects
- `Loader.css` - Loading spinner
- `MovieDetails.css` - Modal animations

---

## 🆘 Need Help?

### Check These Files
- **Search issues:** `src/pages/Home.jsx`
- **Favorites not saving:** Check browser localStorage
- **API errors:** Check console (F12)
- **Styling issues:** Check CSS files in `src/components/` and `src/pages/`

### Common Questions

**Q: Can I search for TV shows?**
A: Yes! The OMDb API includes TV shows. Just search and they'll appear with a "series" badge.

**Q: How many favorites can I save?**
A: Unlimited! They're stored in your browser's localStorage.

**Q: Will my favorites sync across devices?**
A: No, favorites are saved locally per browser. Use the same browser to access them.

**Q: Can I export my favorites?**
A: Currently no, but you can access them in browser localStorage (F12 > Application > Local Storage).

---

## 🎬 Enjoy Movie Dekho!

Happy movie browsing! 🍿
