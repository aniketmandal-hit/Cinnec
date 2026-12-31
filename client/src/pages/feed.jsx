import React, { useContext, useEffect, useState } from 'react';
import { AppContent } from '../context/AuthContext.jsx';
import PagesButton from '../components/PagesButton.jsx';
import MovieModal from '../components/MovieModal.jsx';
import api from '../utils/Api.jsx';
import { toast } from 'react-toastify';

const Feed = () => {
  const { isDarkMode } = useContext(AppContent);

  const [feed, setFeed] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Modal States
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);

  const getFeed = async (cursor = null) => {
    try {
      const url = cursor ? `/api/feed?limit=10&cursor=${cursor}` : '/api/feed?limit=10';
      const { data } = await api.get(url);

      if (data.success) {
        setFeed((prev) => (cursor ? [...prev, ...data.feed] : data.feed));
        setNextCursor(data.nextCursor);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  const handleCardClick = async (item) => {
    setSelectedMovie({
      id: item.mediaId,
      title: item.mediaTitle,
      poster_path: item.posterPath,
      vote_average: item.rating,
    });

    try {
      const { data } = await api.get(`/api/tmdb/movie/${item.mediaId}`);
      setMovieDetails(data.data);
    } catch (error) {
      toast.error('Failed to load title details');
    }
  };

  const visibleFeed = filter === 'top' ? feed.filter((item) => item.rating >= 4) : feed;

  return (
    <div
      className={`w-full min-h-screen pb-24 flex flex-col m-0 p-0 relative overflow-x-clip transition-colors duration-300
      ${isDarkMode ? 'bg-zinc-950 text-white' : 'bg-slate-100 text-zinc-900'}`}
    >
      {/* 🕸️ SUBTLE SPIDERWEB / GLOW BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute -top-24 -right-24 w-120 h-120 rounded-full blur-3xl
          ${isDarkMode ? 'bg-red-900/20' : 'bg-red-500/10'}`}
        />
        <div
          className={`absolute bottom-0 -left-24 w-100 h-100 rounded-full blur-3xl
          ${isDarkMode ? 'bg-red-950/25' : 'bg-red-600/5'}`}
        />

        <div
          className="absolute -top-10 -right-10 w-130 h-130 opacity-15"
          style={{
            backgroundImage: `
              radial-gradient(circle at 80% 20%, transparent 45px, currentColor 46px, transparent 48px),
              radial-gradient(circle at 80% 20%, transparent 105px, currentColor 106px, transparent 108px),
              radial-gradient(circle at 80% 20%, transparent 180px, currentColor 181px, transparent 183px),
              radial-gradient(circle at 80% 20%, transparent 270px, currentColor 271px, transparent 273px)
            `,
            color: isDarkMode ? '#dc2626' : '#ef4444',
          }}
        />
      </div>

      <PagesButton />

      {/* CENTERED BALANCED WORKSPACE */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 md:px-8 pt-24 md:pt-28 flex flex-col gap-8">
        {/* COMPACT TOP COMMAND BAR */}
        <header
          className={`w-full rounded-2xl p-5 sm:p-6 border backdrop-blur-sm shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all
          ${
            isDarkMode
              ? 'bg-zinc-900/70 border-zinc-800/80 shadow-black/50'
              : 'bg-white/85 border-slate-200 shadow-slate-300/60'
          }`}
        >
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <span className="text-[9px] font-black uppercase tracking-widest text-red-500">
                Cinnect // Pulse
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider text-red-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-lg shadow-red-500/80 animate-pulse" />
                Live
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
              Activity <span className="text-red-500">Feed.</span>
            </h1>

            <p
              className={`text-xs font-medium mt-1.5
              ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}
            >
              Latest reviews from the people you follow.
            </p>
          </div>

          {/* Frontend Filters */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border cursor-pointer active:scale-95 transition-all
              ${
                filter === 'all'
                  ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-600/20'
                  : isDarkMode
                  ? 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-red-500/40'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-zinc-900 hover:border-red-400/40'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('top')}
              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border cursor-pointer active:scale-95 transition-all
              ${
                filter === 'top'
                  ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-600/20'
                  : isDarkMode
                  ? 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-red-500/40'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-zinc-900 hover:border-red-400/40'
              }`}
            >
              ★ Top Rated
            </button>
          </div>
        </header>

        {/* TIMELINE STREAM */}
        <main className="relative">
          {/* Vertical Timeline Track */}
          <div
            className={`hidden sm:block absolute left-2.75 top-2 bottom-2 w-px
            ${
              isDarkMode
                ? 'bg-linear-to-b from-red-600/70 via-zinc-800 to-transparent'
                : 'bg-linear-to-b from-red-500/60 via-slate-300 to-transparent'
            }`}
          />

          {/* LOADING SKELETON */}
          {loading && (
            <div className="flex flex-col gap-6 sm:pl-9 mb-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`relative rounded-2xl p-4 border flex gap-4 animate-pulse backdrop-blur-sm
                  ${isDarkMode ? 'bg-zinc-900/50 border-zinc-800/60' : 'bg-white border-slate-200'}`}
                >
                  <div
                    className={`w-20 sm:w-24 aspect-2/3 rounded-xl shrink-0
                    ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-200'}`}
                  />
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="space-y-2.5">
                      <div className={`h-3 w-1/3 rounded-full ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                      <div className={`h-5 w-3/4 rounded-full ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                    </div>
                    <div className={`h-3 w-1/4 rounded-full ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-200'}`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FEED ITEM */}
          {!loading && visibleFeed.length > 0 && (
            <div className="flex flex-col gap-6">
              {visibleFeed.map((item) => (
                <div key={item._id} className="relative sm:pl-9">
                  {/* Timeline Node Dot */}
                  <span
                    className={`hidden sm:block absolute left-1.5 top-8 w-2.75 h-2.75 rounded-full border-2 border-red-500
                    ${isDarkMode ? 'bg-zinc-950' : 'bg-slate-100'}`}
                  />

                  <article
                    onClick={() => handleCardClick(item)}
                    className={`group relative rounded-2xl border backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-lg cursor-pointer
                    ${
                      isDarkMode
                        ? 'bg-zinc-900/60 border-zinc-800/80 hover:border-red-500/40 shadow-black/40 hover:shadow-red-900/20'
                        : 'bg-white/90 border-slate-200 hover:border-red-400/50 shadow-slate-300/50'
                    }`}
                  >
                    {/* Hover Corner Sweep */}
                    <div className="pointer-events-none absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-red-600/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex flex-col sm:flex-row">
                      {/* Poster */}
                      <div
                        className={`relative w-full sm:w-28 h-48 sm:h-auto shrink-0 overflow-hidden
                        ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-200'}`}
                      >
                        <img
                          src={`https://image.tmdb.org/t/p/w342${item.posterPath}`}
                          alt={item.mediaTitle}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        />
                        {/* Rating Stamp */}
                        <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm border border-red-500/40 text-white text-[10px] font-black tracking-wide">
                          <span className="text-red-500">★</span> {item.rating}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 p-5 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div
                              className={`inline-flex items-center gap-2 pr-3 pl-1 py-1 rounded-full border
                              ${isDarkMode ? 'bg-zinc-950/60 border-zinc-800' : 'bg-slate-100 border-slate-200'}`}
                            >
                              <div className="w-5 h-5 rounded-full bg-red-600 text-white font-black text-[9px] flex items-center justify-center shrink-0">
                                {item.actor?.name?.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-[11px] font-black tracking-tight truncate">
                                {item.actor?.name}
                              </span>
                              <span className="text-[9px] font-bold text-red-500 uppercase tracking-wider">
                                @{item.actor?.username}
                              </span>
                            </div>

                            <span className="text-[9px] font-black uppercase tracking-widest opacity-45 shrink-0">
                              {new Date(item.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <p className="text-[9px] font-black uppercase tracking-widest opacity-45">
                            Published a Review
                          </p>

                          <h3 className="text-xl font-black tracking-tight truncate mt-0.5 group-hover:text-red-500 transition-colors duration-200">
                            {item.mediaTitle}
                          </h3>
                        </div>

                        
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && visibleFeed.length === 0 && (
            <div
              className={`sm:ml-9 py-20 text-center border border-dashed rounded-2xl backdrop-blur-sm
              ${isDarkMode ? 'border-zinc-800 bg-zinc-900/30 text-zinc-500' : 'border-slate-300 bg-white/50 text-slate-500'}`}
            >
              <p className="text-xs font-black uppercase tracking-widest">
                Signal Quiet
              </p>
              <p className="text-[11px] font-medium mt-1 opacity-75">
                Follow more friends or post a review to light up the timeline.
              </p>
            </div>
          )}

          {/* LOAD MORE BUTTON */}
          {!loading && nextCursor && (
            <div className="sm:pl-9 mt-8 flex justify-center">
              <button
                onClick={() => getFeed(nextCursor)}
                className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border shadow-lg transition-all duration-200 cursor-pointer active:scale-95
                ${
                  isDarkMode
                    ? 'bg-zinc-900 border-zinc-800 hover:bg-red-600 hover:border-red-500 text-white shadow-black/40'
                    : 'bg-white border-slate-200 hover:bg-red-600 hover:border-red-500 hover:text-white text-zinc-900 shadow-slate-300/60'
                }`}
              >
                Load more ↓
              </button>
            </div>
          )}
        </main>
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

export default Feed;