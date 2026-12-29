import React, { useContext, useEffect, useState } from 'react'
import { AppContent } from '../context/AuthContext.jsx'
import api from '../utils/Api.jsx'
import { useNavigate } from 'react-router-dom'
import SearchedProfile from './SearchedUserProfile'
import PagesButton from '../components/PagesButton.jsx'

const Friends = () => {
  const { isDarkMode } = useContext(AppContent)
  const navigate = useNavigate()

  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [searchProfile, setSearchProfile] = useState(null)

  useEffect(() => {
    const friendHandler = async () => {
      setLoading(true)
      try {
        const { data } = await api.get('/api/user/friends')
        if (data.success) setFriends(data.friends)
        else console.log(data.message)
      } catch (error) {
        console.log(error.message)
      } finally {
        setLoading(false)
      }
    }

    friendHandler()
  }, [])

  const openProfile = (friend) => {
    setSearchProfile(friend)
  }

  const unfollowHandler = async (friendId) => {
    try {
      const { data } = await api.post(`/api/user/follow?targetId=${friendId}`)
      if (data.success) {
        setFriends((current) => current.filter((friend) => friend._id !== friendId))
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  const filteredFriends = friends.filter((friend) => {
    const query = search.toLowerCase()
    return friend.name?.toLowerCase().includes(query) ||
      friend.username?.toLowerCase().includes(query)
  })

  if (searchProfile) {
    return (
      <SearchedProfile
        user={searchProfile}
        onBack={() => setSearchProfile(null)}
      />
    )
  }

  return (
    <div
      className={`min-h-screen w-full p-4 sm:p-6 transition-colors duration-200
        ${isDarkMode ? 'bg-black text-slate-100' : 'bg-slate-50 text-slate-900'}`}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <div
          className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4
            ${isDarkMode ? 'border-red-950/60' : 'border-slate-200'}`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/profile')}
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-200 active:scale-95 cursor-pointer
                ${isDarkMode
                  ? 'bg-red-950/40 text-red-400 border border-red-800/30 hover:bg-red-700 hover:text-white shadow-md shadow-red-950/50'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900'}`}
            >
              ← Back
            </button>

                  <PagesButton/>

            <div>
              <h1 className={`text-2xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-black'}`}>
                Friends
              </h1>
              <p className={`text-xs uppercase tracking-widest font-bold ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}>
                {`${friends.length} Mutual Connections`}
              </p>
            </div>
          </div>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search friends..."
            className={`w-full sm:w-72 px-4 py-2 rounded-xl text-sm border outline-none transition-colors duration-200
              ${isDarkMode
                ? 'bg-zinc-950 border-zinc-800 text-slate-100 placeholder:text-zinc-600 focus:border-red-600'
                : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-red-500'}`}
          />
        </div>

        <div
          className={`rounded-2xl p-4 sm:p-6 transition-all duration-200
            ${isDarkMode
              ? 'border border-red-950/20 bg-zinc-950/40 backdrop-blur-md shadow-lg shadow-black/40'
              : 'border border-slate-200 bg-white shadow-md shadow-slate-200/50'}`}
        >
          <h3
            className={`text-xs mb-6 uppercase tracking-widest font-black
              ${isDarkMode ? 'text-red-400' : 'text-slate-500'}`}
          >
            Your Circle
          </h3>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-4 animate-pulse
                    ${isDarkMode
                      ? 'bg-zinc-950 border-red-950/60'
                      : 'bg-slate-50 border-slate-200'}`}
                >
                  {/* Avatar + Name/Username + Friend Badge */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full shrink-0
                        ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`}
                    />
                    <div className="flex-1 flex flex-col gap-2 min-w-0">
                      <div className={`h-3.5 w-2/3 rounded-md ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                      <div className={`h-2.5 w-1/2 rounded-md ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                    </div>
                    <div className={`h-5 w-14 rounded-md shrink-0 ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                  </div>

                  {/* Bio lines */}
                  <div className="flex flex-col gap-1.5">
                    <div className={`h-3 w-full rounded-md ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                    <div className={`h-3 w-4/5 rounded-md ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-2">
                    <div className={`flex-1 h-8 rounded-xl ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-300'}`} />
                    <div className={`w-20 h-8 rounded-xl ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-200'}`} />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredFriends.length === 0 ? (
            <p className={`text-xs text-center py-8 font-medium ${isDarkMode ? 'text-zinc-600' : 'text-slate-400'}`}>
              {friends.length === 0
                ? 'No friends yet. Follow users who follow you back!'
                : 'No matching friends found.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFriends.map((friend) => (
                <div
                  key={friend._id}
                  className={`group relative p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-4
                    ${isDarkMode
                      ? 'bg-zinc-950 border-red-950/60 hover:border-red-600/40 shadow-sm shadow-black'
                      : 'bg-slate-50 border-slate-200 hover:border-red-400 shadow-sm'}`}
                >
                  <div className="absolute inset-0 rounded-xl bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="flex items-center gap-3 relative z-10">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-black uppercase shrink-0
                        ${isDarkMode
                          ? 'border-2 border-red-500 bg-red-950/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                          : 'border-2 border-red-600 bg-red-50 text-red-600 shadow-sm'}`}
                    >
                      {friend.name?.charAt(0)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className={`text-sm font-bold truncate ${isDarkMode ? 'text-white' : 'text-black'}`}>
                        {friend.name}
                      </h4>
                      <p className={`text-xs font-bold uppercase tracking-wider truncate ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}>
                        @{friend.username}
                      </p>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-black uppercase tracking-wider shrink-0
                        ${isDarkMode
                          ? 'bg-zinc-900 text-cyan-400 border-cyan-950/60'
                          : 'bg-sky-50 text-sky-700 border-sky-200'}`}
                    >
                      Friend
                    </span>
                  </div>

                  <p
                    className={`text-xs line-clamp-2 relative z-10
                      ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}
                  >
                    Bio: {friend.bio}
                  </p>

                  <div className="flex items-center gap-2 relative z-10">
                    <button
                      onClick={() => openProfile(friend)}
                      className="flex-1 px-3 py-1.5 rounded-xl text-xs font-black bg-red-600 hover:bg-red-700 text-white transition-all active:scale-95 cursor-pointer shadow-md shadow-red-600/10"
                    >
                      View Profile
                    </button>
                    <button
                      onClick={() => unfollowHandler(friend._id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all active:scale-95 cursor-pointer
                        ${isDarkMode
                          ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700'
                          : 'bg-white hover:bg-slate-200 text-slate-700 border-slate-300'}`}
                    >
                      Unfollow
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Friends
