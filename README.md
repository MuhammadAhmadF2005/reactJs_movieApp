# 🎬 Movie Search App

A modern, responsive React application that allows users to search and discover movies using the TMDB (The Movie Database) API. Built with React, Vite, and modern CSS.

## ✨ Features

- **🎭 Movie Discovery**: Browse popular movies on app load
- **🔍 Search Functionality**: Search for any movie using TMDB's search API
- **❤️ Favorites System**: Add/remove movies to your favorites list
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI**: Beautiful gradient design with smooth animations
- **⚡ Fast Performance**: Built with Vite for optimal development experience
- **🔄 Real-time Search**: Instant search results with loading states
- **⭐ Movie Ratings**: Display movie ratings and release years

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── App.jsx          # Main app component
│   │   ├── Home.jsx         # Home page with search and movie grid
│   │   └── MovieCard.jsx    # Individual movie card component
│   ├── services/
│   │   └── api.js           # TMDB API integration
│   ├── App.css              # Main styles
│   ├── index.css            # Global styles
│   └── main.jsx             # App entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 How to Use

### Searching Movies
1. Type a movie title in the search box
2. Press Enter or click the "Search" button
3. View search results in the movie grid
4. Click "Clear" to return to popular movies

### Managing Favorites
1. Hover over any movie card to reveal the heart icon
2. Click the heart to add/remove from favorites
3. Favorites are maintained during your session

### Responsive Design
- **Desktop**: 4-6 movies per row
- **Tablet**: 3-4 movies per row
- **Mobile**: 2-3 movies per row

## 🔧 Configuration

### TMDB API Key
The app uses a public TMDB API key. For production use, you should:

1. Get your own API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Replace the API key in `services/api.js`
3. Add the key to environment variables for security

```javascript
// services/api.js
const api_key = process.env.VITE_TMDB_API_KEY || 'your-api-key-here';
```

## 🎨 Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **TMDB API** - Movie data source
- **ESLint** - Code linting

## 🌟 Key Features Implementation

### API Integration
- Fetches popular movies on app load
- Real-time search functionality
- Error handling and loading states
- Image URL construction for movie posters

### State Management
- React hooks for local state
- Favorites management
- Search query handling
- Loading and error states

### UI/UX Design
- Modern gradient background
- Card-based layout with hover effects
- Responsive grid system
- Smooth animations and transitions

## 🐛 Troubleshooting

### Common Issues

**Movies not loading:**
- Check your internet connection
- Verify TMDB API is accessible
- Check browser console for errors

**Search not working:**
- Ensure you're typing in the search box
- Check browser console for API errors
- Verify the search query is not empty

**Styling issues:**
- Clear browser cache
- Check if CSS is loading properly
- Verify responsive breakpoints

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [TMDB](https://www.themoviedb.org/) for providing the movie data API
- [React](https://reactjs.org/) team for the amazing framework
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information

---

**Happy movie watching! 🎬✨**
