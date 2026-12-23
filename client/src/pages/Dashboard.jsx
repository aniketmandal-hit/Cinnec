import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AuthContext.jsx';
import tmdb, { tmdbEndpoints } from '../utils/Tmdb.jsx';
import axios from 'axios';
import PagesButton from '../components/PagesButton.jsx';
import MovieModal from '../components/MovieModal.jsx';

const Dashboard = () => {
  axios.defaults.withCredentials = true;
  const { isDarkMode, setisDarkMode, user, setuser, setisLoggedin } = useContext(AppContent);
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

  // Fetch initial trending content
  useEffect(() => {
    const fetchDashboardContent = async () => {
      try {
        setLoading(true);
        setApiError(null);

        const [movieRes, animeRes] = await Promise.all([
          tmdb.get(tmdbEndpoints.trendingMovies),
          tmdb.get(tmdbEndpoints.animeSeries),
        ]);

        const movieResults = movieRes.data.results || [];
        const animeResults = animeRes.data.results || [];

        const blended = [...movieResults, ...animeResults];
        const shuffled = blended.sort(() => 0.5 - Math.random());

        setCombinedMedia(shuffled);

        if (movieResults.length > 0) {
          setFeaturedMovie(movieResults[0]);
        }
      } catch (error) {
        console.error('TMDB Multi-Stream connection failed:', error);
        setApiError(error.response?.data?.status_message || error.message);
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
          const cleanQuery = searchQuery.toLowerCase().trim();

          const genres = {
            action: '28',
            comedy: '35',
            horror: '27',
            romance: '10749',
            scifi: '878',
            'sci-fi': '878',
            animation: '16',
            drama: '18',
            'rom com': '10749',
            romcom: '10749',
          };

          if (!genres[cleanQuery]) {
            const { data } = await tmdb.get('/search/multi', {
              params: { query: searchQuery },
            });
            setSearchResults(data.results || []);
          } else {
            const genreId = genres[cleanQuery];

            const [movieRes, tvRes] = await Promise.all([
              tmdb.get('/discover/movie', {
                params: {
                  with_genres: genreId,
                  with_original_language: 'en|ja',
                },
              }),
              tmdb.get('/discover/tv', {
                params: {
                  with_genres: genreId,
                  with_original_language: 'ko|ja',
                },
              }),
            ]);

            const movies = movieRes.data.results || [];
            const shows = tvRes.data.results || [];

            setSearchResults([...movies, ...shows]);
          }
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
      const endpointPath = isMovie ? `/movie/${item.id}` : `/tv/${item.id}`;

      const { data } = await tmdb.get(endpointPath);
      setMovieDetails(data);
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
      className={`w-full min-h-screen pb-24 flex flex-col m-0 p-0 relative transition-colors duration-300
      ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-slate-50 text-zinc-900'}`}
    >
      <PagesButton />

      {/* HERO BANNER */}
      {!isSearching && featuredMovie && (
        <div className="relative w-full h-[45vh] flex items-end overflow-hidden mb-6">
          <div className="absolute inset-0">
            <img
              src={`https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`}
              alt={featuredMovie.title}
              className="w-full h-full object-cover filter brightness-50"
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
              className={`w-full px-4 py-2 pl-9 rounded-xl text-xs outline-none border transition-all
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
                      className={`rounded-xl overflow-hidden aspect-2/3 relative group cursor-pointer border transform transition-all duration-500 hover:scale-102 hover:-translate-y-1
                        ${
                          isDarkMode
                            ? 'bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                    >
                      <img
                        src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                        alt={item.title || item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:brightness-90 transition-all"
                      />
                      <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-black text-amber-400">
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