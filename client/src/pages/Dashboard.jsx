import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AuthContext.jsx';
import api from '../utils/Api.jsx';
import PagesButton from '../components/PagesButton.jsx';
import MovieModal from '../components/MovieModal.jsx';

const Dashboard = () => {
  const { isDarkMode, user } = useContext(AppContent);
  const navigate = useNavigate();

  // Core Data States
  const [combinedMedia, setCombinedMedia] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // Search Input States
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Modal States
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [movieDetails, setMovieDetails] = useState(null);

  // Fetch initial trending content from backend proxy
  useEffect(() => {
    const fetchDashboardContent = async () => {
      try {
        setLoading(true);
        setApiError(null);

        const { data } = await api.get('/api/tmdb/trending');
        const movieResults = data.results || [];

        setCombinedMedia(movieResults);

        if (movieResults.length > 0) {
          setFeaturedMovie(movieResults[0]);
        }
      } catch (error) {
        console.error('TMDB Proxy connection failed:', error);
        setApiError(error.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardContent();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length > 0) {
        setIsSearching(true);
        try {
          const { data } = await api.get('/api/tmdb/search', {
            params: { query: searchQuery.trim() },
          });
          setSearchResults(data.results || []);
        } catch (error) {
          console.error('Search failure:', error.message);
        }
      } else {
        setIsSearching(false);
        setSearchResults([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Click Card to open detail modal
  const handleCardClick = async (item) => {
    setSelectedMovie(item);
    setModalLoading(true);
    try {
      const isMovie = item.title !== undefined;
      const endpointPath = isMovie
        ? `/api/tmdb/movie/${item.id}`
        : `/api/tmdb/tv/${item.id}`;

      const { data } = await api.get(endpointPath);
      setMovieDetails(data.data);
    } catch (err) {
      console.error('Failed to fetch extended specs:', err);
    } finally {
      setModalLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        className={`w-full min-h-screen flex flex-col items-center justify-center font-bold
        ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-slate-50 text-zinc-900'}`}
      >
        <span className="text-red-600 text-2xl font-black tracking-widest animate-pulse">CINNECT</span>
        <p className="text-xs opacity-50 mt-1">Streaming watchlists...</p>
      </div>
    );
  }

  const displayedItems = isSearching ? searchResults : combinedMedia;

  return (
    <div
      className={`w-full min-h-screen pb-24 flex flex-col m-0 p-0 relative overflow-x-clip transition-colors duration-300
      ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-slate-50 text-zinc-900'}`}
    >
      <PagesButton />

      {/* HERO BANNER */}
      {!isSearching && featuredMovie && (
        <div className="relative w-full h-[45vh] flex items-end overflow-hidden mb-6 bg-black">
          <div className="absolute inset-0">
            <img
              src={`https://image.tmdb.org/t/p/w1280${featuredMovie.backdrop_path}`}
              alt={featuredMovie.title}
              decoding="async"
              className="w-full h-full object-cover opacity-50"
            />
            <div className={`absolute inset-0 bg-linear-to-t ${isDarkMode ? 'from-zinc-950' : 'from-slate-50'}`} />
          </div>
          <div className="relative z-10 px-12 pb-6">
            <h1
              className="text-4xl font-black drop-shadow cursor-pointer hover:text-red-500 transition-colors"
              onClick={() => handleCardClick(featuredMovie)}
            >
              {featuredMovie.title}
            </h1>
          </div>
        </div>
      )}

      <div className="w-full max-w-7xl mx-auto px-12 flex-1 mt-6">
        {/* HEADER & SEARCH BAR */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black">
              Welcome back, <span className="text-red-600">{user?.name}</span> 👋
            </h2>
            <p className="text-xs opacity-60 font-medium">
              Explore trending films or search inside your watch circle.
            </p>
          </div>

          <div className="w-full md:w-80 relative lg:right-15">
            <span className="absolute left-3.5 top-2.5 text-xs opacity-40">🔍</span>
            <input
              type="text"
              placeholder="Search movies or anime..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full px-4 py-2 pl-9 rounded-xl text-xs outline-none border transition-colors
                ${
                  isDarkMode
                    ? 'bg-zinc-900/80 border-zinc-800 focus:border-red-600 text-white placeholder-zinc-500'
                    : 'bg-white border-slate-200 focus:border-red-500 text-zinc-900 placeholder-slate-400'
                }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2 text-xs opacity-50 hover:text-red-500 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </header>

        {/* API ERROR VIEW */}
        {apiError ? (
          <div className="w-full p-6 my-4 border border-dashed border-red-500/30 bg-red-500/5 rounded-xl text-center">
            <p className="text-red-500 text-sm font-bold">⚠️ TMDB Stream Blocked</p>
            <p className="text-xs opacity-70 mt-1 font-mono">Reason: {apiError}</p>
          </div>
        ) : (
          <>
            <h3 className="text-xs font-black tracking-wider text-red-600 uppercase mb-4">
              {isSearching ? `Search Results for: "${searchQuery}"` : 'Weekly Watchlist'}
            </h3>

            {displayedItems.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {displayedItems.map((item) => {
                  if (!item.poster_path) return null;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleCardClick(item)}
                      className={`rounded-xl overflow-hidden aspect-2/3 relative group cursor-pointer border transition-transform duration-300 hover:scale-102 hover:-translate-y-1 [content-visibility:auto]
                        ${
                          isDarkMode
                            ? 'bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                    >
                      <img
                        src={`https://image.tmdb.org/t/p/w342${item.poster_path}`}
                        alt={item.title || item.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                      />
                      <div className="absolute top-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[9px] font-black text-amber-400">
                        ★ {item.vote_average ? item.vote_average.toFixed(1) : '0.0'}
                      </div>
                      <div className="absolute bottom-0 left-0 w-full p-2 bg-linear-to-t from-black via-black/80 to-transparent text-white text-[11px] truncate font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.title || item.name}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-xs opacity-40 font-bold">
                No items loaded matching query.
              </div>
            )}
          </>
        )}
      </div>

      {/* REUSABLE MOVIE DETAIL MODAL */}
      {selectedMovie && (
        <MovieModal
          selectedMovie={selectedMovie}
          movieDetails={movieDetails}
          onClose={() => {
            setSelectedMovie(null);
            setMovieDetails(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;