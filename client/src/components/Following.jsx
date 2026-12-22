import React, { useEffect, useState, useContext } from 'react'
import { createPortal } from 'react-dom'
import api from '../utils/Api.jsx'
import { AppContent } from '../context/AuthContext.jsx'

const Following = () => {
  const { isDarkMode } = useContext(AppContent)
  const [count, setCount] = useState(0)
  const [following, setFollowing] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/api/user/following-list')
        if (data.success) {
          setCount(data.followingCount)
          setFollowing(data.following)
        }
      } catch (error) {
        console.log('FOLLOWING ERROR:', error.message)
      }
    }
    load()
  }, [])

  const unfollow = async (id) => {
    try {
      const { data } = await api.post(`/api/user/follow?targetId=${id}`)
      if (data.success) {
        setFollowing(following.filter((f) => f._id !== id))
        setCount(count - 1)
      }
    } catch (error) {
      console.log('UNFOLLOW ERROR:', error.message)
    }
  }

  return (
    <>
      <div onClick={() => setOpen(true)} className="cursor-pointer inline-block select-none">
        <p className="font-black text-base">{count}</p>
        <p className="text-[9px] font-bold uppercase opacity-50 tracking-wider">Following</p>
      </div>

      {open &&
        createPortal(
          <div className={`fixed inset-0 z-50 p-6 overflow-y-auto ${isDarkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-black">Following</h1>
                <button onClick={() => setOpen(false)} className="text-sm font-bold cursor-pointer">
                  ✕ Close
                </button>
              </div>

              {following.length === 0 ? (
                <p className="text-sm opacity-60">You aren&apos;t following anyone yet.</p>
              ) : (
                following.map((f) => (
                  <div key={f._id} className="flex justify-between items-center p-3 mb-2 border rounded-xl">
                    <div>
                      <p className="font-bold">{f.name}</p>
                      <p className="text-xs opacity-60">@{f.username}</p>
                    </div>
                    <button
                      onClick={() => unfollow(f._id)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer
                        ${isDarkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700' : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'}`}
                    >
                      Unfollow
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default Following