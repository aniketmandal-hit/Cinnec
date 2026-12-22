import React, { useContext } from 'react'
import { createPortal } from 'react-dom'
import { AppContent } from '../context/AuthContext'

const Review = ({ onClose }) => {
  const { isDarkMode } = useContext(AppContent)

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
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`w-9 h-9 rounded-xl text-xs font-black border transition-all active:scale-95 cursor-pointer
                    ${isDarkMode
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-red-600/40'
                      : 'bg-white border-slate-300 text-slate-600 hover:border-red-400'}`}
                >
                  {num}
                </button>
              ))}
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
              className={`w-full p-3 rounded-xl border text-xs outline-none resize-none transition-all
                ${isDarkMode
                  ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-600 focus:border-red-600/60'
                  : 'bg-white border-slate-300 text-black placeholder-slate-400 focus:border-red-500'}`}
            />
          </div>

          <button
            type="button"
            className="w-full px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-red-600 hover:bg-red-700 text-white transition-all active:scale-95 cursor-pointer shadow-md shadow-red-600/10"
          >
            Publish Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="flex flex-col gap-3">
          <div
            className={`group relative p-4 rounded-xl border transition-all duration-300 flex flex-col gap-3
              ${isDarkMode
                ? 'bg-zinc-950 border-red-950/60 hover:border-red-600/40 shadow-sm shadow-black'
                : 'bg-slate-50 border-slate-200 hover:border-red-400 shadow-sm'}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h4 className={`text-sm font-bold truncate ${isDarkMode ? 'text-white' : 'text-black'}`}>
                  Movie Title
                </h4>
                <p className={`text-[10px] font-bold uppercase tracking-wider ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}>
                  @username
                </p>
              </div>

              <span
                className={`px-2 py-0.5 rounded-md border text-[10px] font-black uppercase tracking-wider shrink-0
                  ${isDarkMode
                    ? 'bg-zinc-900 text-red-400 border-red-950/60'
                    : 'bg-red-50 text-red-600 border-red-200'}`}
              >
                ★ 5/5
              </span>
            </div>

            <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
              Review comment goes here...
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border transition-all active:scale-95 cursor-pointer
                  ${isDarkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700'
                    : 'bg-white hover:bg-slate-200 text-slate-700 border-slate-300'}`}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default Review