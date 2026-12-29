import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AuthContext'
import api from '../utils/Api'
import { toast } from 'react-toastify'
import PagesButton from '../components/PagesButton'

const MyReviews = () => {
  const { isDarkMode } = useContext(AppContent)
  const navigate = useNavigate()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  const webBg = isDarkMode
    ? {
        backgroundImage: `radial-gradient(circle at center, rgba(220,38,38,0.35) 0%, rgba(0,0,0,0.9) 70%),
          repeating-conic-gradient(from 0deg, rgba(220,38,38,0.55) 0deg 2deg, transparent 2deg 30deg),
          repeating-radial-gradient(circle at center, rgba(220,38,38,0.45) 0px 1px, transparent 1px 7px)`,
      }
    : {
        backgroundImage: `radial-gradient(circle at center, rgba(220,38,38,0.22) 0%, rgba(255,255,255,0.95) 75%),
          repeating-conic-gradient(from 0deg, rgba(220,38,38,0.45) 0deg 2deg, transparent 2deg 30deg),
          repeating-radial-gradient(circle at center, rgba(220,38,38,0.35) 0px 1px, transparent 1px 7px)`,
      }

  const fetchMyReviews = async () => {
    try {
      const { data } = await api.get('/api/review/my-reviews')
      if (data.success) {
        setReviews(data.myReviewItems)
      } else {
        console.log(data.message)
      }
    } catch (error) {
      console.log(error.message)
    } finally {setLoading(false)}
  }

  const onDeleteHandler = async (reviewId) => {
    try {
      const { data } = await api.post('/api/review/dlt-review', { reviewId })
      if (data.success) {
        toast.success('Review deleted')
        await fetchMyReviews()
      } else {
        console.log(data.message)
      }
    } catch (error) {
      console.log(error.message)
    } 
  }

  useEffect(() => {
    fetchMyReviews()
  }, [])



  return (
    <div
      className={`min-h-screen w-full p-6 transition-colors duration-300
        ${isDarkMode ? 'bg-black text-white' : 'bg-slate-50 text-black'}`}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {/* Back Button */}
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border transition-all active:scale-95 cursor-pointer
              ${isDarkMode
                ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:border-red-600/40'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-red-400'}`}
          >
            ← Back
          </button>
        </div>

                <PagesButton/>
        {/* Header */}
        <div
          className={`relative overflow-hidden p-6 rounded-2xl border transition-all duration-300
            ${isDarkMode
              ? 'bg-zinc-950 border-red-950/60 shadow-sm shadow-black'
              : 'bg-slate-50 border-slate-200 shadow-sm'}`}
        >
          {/* Subtle corner spiderweb accent */}
          <div
            style={webBg}
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-25"
          />

          <div className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p
                className={`text-[10px] font-bold uppercase tracking-wider mb-1
                  ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}
              >
                Personal Log
              </p>
              <h1 className="text-2xl font-black uppercase tracking-wider">
                My Reviews
              </h1>
            </div>

            <span
              className={`self-start sm:self-auto px-3 py-1 rounded-xl border text-[10px] font-black uppercase tracking-wider
                ${isDarkMode
                  ? 'bg-zinc-900 border-red-950/60 text-zinc-300'
                  : 'bg-white border-slate-200 text-slate-700'}`}
            >
              {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
            </span>
          </div>
        </div>

        {/* Reviews Grid / List or Empty State */}
        {loading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row gap-4 animate-pulse
                  ${isDarkMode
                    ? 'bg-zinc-950 border-red-950/60'
                    : 'bg-slate-50 border-slate-200'}`}
              >
                {/* Poster skeleton */}
                <div
                  className={`w-full sm:w-28 h-44 sm:h-40 rounded-xl shrink-0
                    ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`}
                />

                {/* Content skeleton */}
                <div className="flex-1 flex flex-col justify-between gap-3 py-1">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 flex flex-col gap-2">
                        <div className={`h-4 w-2/3 rounded-md ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                        <div className={`h-2.5 w-24 rounded-md ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                      </div>
                      <div className={`h-7 w-14 rounded-xl shrink-0 ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                    </div>

                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className={`h-3 w-full rounded-md ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                      <div className={`h-3 w-5/6 rounded-md ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <div className={`h-7 w-20 rounded-xl ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div className="flex flex-col gap-4">
            {reviews.map((e) => (
              <div
                key={e._id}
                className={`group relative overflow-hidden p-4 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row gap-4
                  ${isDarkMode
                    ? 'bg-zinc-950 border-red-950/60 hover:border-red-600/40 shadow-sm shadow-black'
                    : 'bg-slate-50 border-slate-200 hover:border-red-400 shadow-sm'}`}
              >
                {/* Subtle corner web on hover */}
                <div
                  style={webBg}
                  className="pointer-events-none absolute -bottom-14 -right-14 w-36 h-36 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                />

                {/* Poster */}
                <div
                  className={`relative w-full sm:w-28 h-44 sm:h-40 rounded-xl overflow-hidden border shrink-0
                    ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-200 border-slate-300'}`}
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w500${e.posterPath}`}
                    alt={e.mediaTitle}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="relative flex-1 min-w-0 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="min-w-0 flex-1">
                        <h2
                          className={`text-base font-black uppercase tracking-wider truncate
                            ${isDarkMode ? 'text-white' : 'text-black'}`}
                        >
                          {e.mediaTitle}
                        </h2>
                        <p
                          className={`text-[10px] font-bold uppercase tracking-wider mt-0.5
                            ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}
                        >
                          {new Date(e.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      {/* Web-styled Rating Badge */}
                      <div
                        style={webBg}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-black uppercase tracking-wider shrink-0 transition-all duration-300
                          ${isDarkMode
                            ? 'border-red-600 text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
                            : 'border-red-600 text-red-700 shadow-[0_0_12px_rgba(220,38,38,0.2)]'}`}
                      >
                        ★ {e.rating}/5
                      </div>
                    </div>

                    {/* Review Comment */}
                    <p
                      className={`text-xs leading-relaxed
                        ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}
                    >
                      {e.comment}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-dashed border-zinc-800/40">
                    <button
                      type="button"
                      onClick={() => onDeleteHandler(e._id)}
                      className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all active:scale-95 cursor-pointer
                        ${isDarkMode
                          ? 'bg-zinc-900 hover:bg-red-600/20 text-red-400 border-red-950/60 hover:border-red-600/50'
                          : 'bg-white hover:bg-red-50 text-red-600 border-slate-300 hover:border-red-400'}`}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            className={`p-10 rounded-2xl border text-center flex flex-col items-center gap-2
              ${isDarkMode
                ? 'bg-zinc-950 border-red-950/60 text-zinc-500'
                : 'bg-slate-50 border-slate-200 text-slate-500'}`}
          >
            <p className="text-sm font-black uppercase tracking-wider">
              No Reviews Yet
            </p>
            <p className="text-xs">
              Your published movie reviews will show up here.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyReviews