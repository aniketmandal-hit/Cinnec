import React, { useContext, useEffect, useState } from 'react';
import { AppContent } from '../context/AuthContext.jsx';
import api from '../utils/Api.jsx';
import { toast } from 'react-toastify';
import Review from './Review.jsx';

const MovieModal = ({ selectedMovie, movieDetails, onClose }) => {
  const { isDarkMode } = useContext(AppContent);
  const [showReviews, setshowReviews] = useState(false);
  const [fetchedDetails, setFetchedDetails] = useState(null);

  // Normalizes TMDB keys (Dashboard) vs MongoDB keys (Profile / Friend Profile)
  const mediaId = (selectedMovie?.id || selectedMovie?.mediaId || selectedMovie?._id)?.toString();
  const mediaTitle =
    selectedMovie?.title ||
    selectedMovie?.name ||
    selectedMovie?.mediaTitle ||
    selectedMovie?.mediaName;
  const posterPath = selectedMovie?.poster_path || selectedMovie?.posterPath;

  // Use movieDetails from Dashboard if passed; otherwise use what we fetch from backend proxy
  const details = movieDetails || fetchedDetails;

  useEffect(() => {
    setFetchedDetails(null);
    if (!selectedMovie || movieDetails || !mediaId) return;

    const fetchFromTmdb = async () => {
      try {
        const isTv =
          selectedMovie.media_type === 'tv' ||
          selectedMovie.mediaType === 'Anime' ||
          selectedMovie.mediaType === 'K-drama' ||
          selectedMovie.mediaType === 'J-drama' ||
          (!selectedMovie.title && !selectedMovie.mediaTitle && (selectedMovie.name || selectedMovie.mediaName));

        const primaryPath = isTv ? `/api/tmdb/tv/${mediaId}` : `/api/tmdb/movie/${mediaId}`;
        const fallbackPath = isTv ? `/api/tmdb/movie/${mediaId}` : `/api/tmdb/tv/${mediaId}`;

        try {
          const { data } = await api.get(primaryPath);
          setFetchedDetails(data.data);
        } catch {
          const { data } = await api.get(fallbackPath);
          setFetchedDetails(data.data);
        }
      } catch (err) {
        console.error('Failed to fetch TMDB details:', err);
      }
    };

    fetchFromTmdb();
  }, [selectedMovie, movieDetails, mediaId]);

  if (!selectedMovie) return null;

  const releaseYear =
    (selectedMovie.release_date ||
      selectedMovie.first_air_date ||
      details?.release_date ||
      details?.first_air_date ||
      '')
      .split('-')[0] || 'N/A';

  const rating = selectedMovie.vote_average ?? details?.vote_average;
  const overview = selectedMovie.overview || details?.overview;

  const addWatchlistHandler = async () => {
    const cleanTitle = selectedMovie.title || selectedMovie.mediaTitle || '';
    const cleanName = selectedMovie.name || selectedMovie.mediaName || '';

    let mediaType = selectedMovie.mediaType || 'Movie';

    const isAnimation =
      selectedMovie.genre_ids?.includes(16) ||
      details?.genres?.some((g) => g.id === 16 || g.name === 'Animation');

    if ((selectedMovie.original_language || details?.original_language) === 'ja' && isAnimation) {
      mediaType = 'Anime';
    } else if ((selectedMovie.original_language || details?.original_language) === 'ja' && selectedMovie.media_type === 'tv') {
      mediaType = 'J-drama';
    } else if ((selectedMovie.original_language || details?.original_language) === 'ko' && selectedMovie.media_type === 'tv') {
      mediaType = 'K-drama';
    } else if ((selectedMovie.original_language || details?.original_language) === 'en') {
      mediaType = 'Movie';
    }

    try {
      const { data } = await api.post('/api/watchlist/add', {
        mediaId,
        mediaTitle: cleanTitle,
        mediaName: cleanName,
        mediaType,
        posterPath,
        status: 'Plan to Watch',
      });
      if (data.success) {
        toast.success(data.message || 'Item successfully added to watchlist');
      } else {
        toast.error(data.error || data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div
        className={`relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] overflow-y-auto md:overflow-visible
        ${isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-zinc-900'}`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-full hover:text-red-700 flex items-center justify-center text-xs font-bold z-20 cursor-pointer bg-zinc-800 text-zinc-400"
        >
          ✕
        </button>

        {/* Poster */}
        <div className="w-full md:w-2/5 aspect-2/3 md:h-125 overflow-hidden shrink-0">
          <img
            src={`https://image.tmdb.org/t/p/w500${posterPath}`}
            alt={mediaTitle}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col justify-between h-auto md:h-125 md:overflow-y-auto">
          <div>
            <header className="mb-4 pr-6">
              <h2 className="text-xl md:text-2xl font-black tracking-tight leading-tight mb-1">
                {mediaTitle}
              </h2>
              <div className="flex items-center gap-3 text-[11px] font-bold opacity-60">
                <span>{releaseYear}</span>
                {rating !== undefined && (
                  <>
                    <span>•</span>
                    <span className="text-amber-500 font-black">
                      ★ {Number(rating).toFixed(1)}
                    </span>
                  </>
                )}
                {details && (
                  <>
                    <span>•</span>
                    <span>
                      ⏱️{' '}
                      {details.runtime
                        ? `${details.runtime} mins`
                        : details.number_of_seasons
                        ? `${details.number_of_seasons} Seasons`
                        : 'N/A'}
                    </span>
                  </>
                )}
              </div>
            </header>

            {details?.genres && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {details.genres.map((g) => (
                  <span
                    key={g.id}
                    className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                      isDarkMode ? 'bg-zinc-800 text-zinc-300' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {overview && (
              <p className="text-xs md:text-sm font-medium leading-relaxed opacity-80 mb-6">
                {overview}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-dashed border-zinc-800/10 dark:border-zinc-700/30 bg-inherit mt-auto">
            <button
              onClick={addWatchlistHandler}
              className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-lg active:scale-95 cursor-pointer text-center"
            >
              ➕ Add to Watchlist
            </button>
            <button
              onClick={() => setshowReviews(true)}
              className={`flex-1 py-2.5 border text-xs font-bold rounded-xl transition-all active:scale-95 cursor-pointer text-center ${
                isDarkMode
                  ? 'bg-zinc-800/50 border-zinc-700 hover:bg-zinc-800 text-white'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-zinc-800'
              }`}
            >
              ✍️ Write Review
            </button>
            {showReviews && (
              <Review
                mediaId={mediaId}
                mediaTitle={mediaTitle}
                posterPath={posterPath}
                onClose={() => setshowReviews(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;