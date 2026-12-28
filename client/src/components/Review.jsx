import React, { useContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AppContent } from '../context/AuthContext'
import api from '../utils/Api'
import { toast } from 'react-toastify'
import PagesButton from './PagesButton'

const Review = ({ onClose, mediaId, mediaTitle, posterPath }) => {
  const { isDarkMode, user } = useContext(AppContent)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [reviews, setReviews] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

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

  const showReview = async (currentPage = page) => {
    try {
      const { data } = await api.get(`/api/review/reviews?mediaId=${mediaId}&page=${currentPage}&limit=5`)
      if (data.success) {
        setReviews(data.reviews)
        setTotalPages(data.totalPages || 1)
      } else {
        console.log(data.message)
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  const onSubmitHandler = async () => {
    if (rating === 0 || !comment.trim()) {
      toast.error("Add rating or comment on the selected movie")
      return
    }
    try {
      const { data } = await api.post(`/api/review/add-review`, {
        mediaId,
        mediaTitle,
        rating,
        comment,
        posterPath,
      })
      if (data.success) {
        toast.success("Review added")
        setComment('')
        setRating(0)
        setPage(1)
        await showReview(1)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  const onDeleteHandler = async (reviewId) => {
    try {
      const { data } = await api.post(`/api/review/dlt-review`, { reviewId })
      if (data.success) {
        toast.success("Review deleted")
        await showReview(page)
      } else {
        console.log(data.message)
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  const onLikeHandler = async (reviewId) => {
    try {
      const {data} =  await api.post('/api/review/like-review', {reviewId})
      if(data.success){ console.log(data)
        setReviews((prev)=> prev.map((p)=>(p._id === reviewId ? {...p, likes: data.likes} : p)))
      }
        else console.log(data.message)
    } catch (error) {
      console.log(error.message)
    }
  }

  useEffect(() => {
    if (mediaId) showReview(page)
  }, [mediaId, page])

  return createPortal(
    <div
      className={`fixed inset-0 z-50 overflow-y-auto p-6
        ${isDarkMode ? 'bg-black text-white' : 'bg-slate-50 text-black'}`}
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black uppercase tracking-wider">Reviews</h2>
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer
              ${isDarkMode
                ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'}`}
          >
            ✕ Close
          </button>
        </div>

        <PagesButton />

        {/* Write a Review Form */}
        <div
          className={`p-5 rounded-2xl border transition-all duration-300
            ${isDarkMode
              ? 'bg-zinc-950 border-red-950/60 text-white shadow-sm shadow-black'
              : 'bg-slate-50 border-slate-200 text-black shadow-sm'}`}
        >
          <h3 className="text-sm font-black uppercase tracking-wider mb-4">
            Write a Review
          </h3>

          <div className="mb-4">
            <label
              className={`block text-[10px] font-bold uppercase tracking-wider mb-2
                ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}
            >
              Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => {
                const active = num <= rating
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    style={active ? webBg : undefined}
                    className={`w-10 h-10 rounded-xl text-xs font-black border transition-all duration-300 active:scale-95 cursor-pointer
                      ${active
                        ? isDarkMode
                          ? 'border-red-600 text-white shadow-[0_0_12px_rgba(220,38,38,0.45)]'
                          : 'border-red-600 text-red-700 shadow-[0_0_12px_rgba(220,38,38,0.25)]'
                        : isDarkMode
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-600/40'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-red-400'}`}
                  >
                    {num}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mb-4">
            <label
              className={`block text-[10px] font-bold uppercase tracking-wider mb-2
                ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}
            >
              Your Thoughts
            </label>
            <textarea
              rows={4}
              placeholder="Share what you liked or didn't like..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className={`w-full p-3 rounded-xl border text-xs outline-none resize-none transition-all
                ${isDarkMode
                  ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-600 focus:border-red-600/60'
                  : 'bg-white border-slate-300 text-black placeholder-slate-400 focus:border-red-500'}`}
            />
          </div>

          <button
            onClick={onSubmitHandler}
            type="button"
            className="w-full px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-red-600 hover:bg-red-700 text-white transition-all active:scale-95 cursor-pointer shadow-md shadow-red-600/10"
          >
            Publish Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="flex flex-col gap-3">
          {reviews.map((e) => (
            <div
              key={e._id}
              className={`group relative p-4 rounded-xl border transition-all duration-300 flex flex-col gap-3
                ${isDarkMode
                  ? 'bg-zinc-950 border-red-950/60 hover:border-red-600/40 shadow-sm shadow-black'
                  : 'bg-slate-50 border-slate-200 hover:border-red-400 shadow-sm'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h4 className={`text-sm font-bold truncate ${isDarkMode ? 'text-white' : 'text-black'}`}>
                    {e.mediaTitle}
                  </h4>

                  <div className="flex gap-3">
                    <p className={`text-[10px] font-extrabold uppercase mt-0.5 tracking-wider ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                      {`@${e.user?.username}`}
                    </p>
                    <p className={`text-[10px] font-bold uppercase tracking-wider mt-0.5 ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}>
                      {new Date(e.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-md border text-[10px] font-black uppercase tracking-wider shrink-0
                    ${isDarkMode
                      ? 'bg-zinc-900 text-red-400 border-red-950/60'
                      : 'bg-red-50 text-red-600 border-red-200'}`}
                >
                  {`★${e.rating}/5`}
                </span>
              </div>

              <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                {e.comment}
              </p>

              <div className="flex items-center justify-between">
               <button
               onClick={()=>{onLikeHandler(e._id)}}
                 type="button"
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border transition-all active:scale-95 cursor-pointer
               ${e.likes?.includes(user?._id)
              ? isDarkMode
                ? 'bg-red-950/60 border-red-500 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.5)]'
                : 'bg-red-50 border-red-500 text-red-600 shadow-[0_0_10px_rgba(239,68,68,0.35)]'
                : isDarkMode
               ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-600/40 hover:text-white'
               : 'bg-white border-slate-300 text-slate-600 hover:border-red-400 hover:text-red-600'}`}
                >
              <span>{e.likes?.includes(user?._id) ? '❤️' : '🤍'}</span>
              <span>{e.likes?.length || 0}</span>
            </button>

                {e.user?._id === user?._id && (
                  <button
                    type="button"
                    onClick={() => onDeleteHandler(e._id)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border transition-all active:scale-95 cursor-pointer
                      ${isDarkMode
                        ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700'
                        : 'bg-white hover:bg-slate-200 text-slate-700 border-slate-300'}`}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-2 pb-6">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase border transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed
                ${isDarkMode
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'}`}
            >
              ← Prev
            </button>

            <span className={`text-xs font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase border transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed
                ${isDarkMode
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'}`}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export default Review