import React, { useEffect, useState, useContext } from 'react'
import { createPortal } from 'react-dom'
import api from '../utils/Api'
import { AppContent } from '../context/AuthContext'

const Followers = () => {
  const { isDarkMode } = useContext(AppContent)
  const [count, setCount] = useState(0)
  const [pending, setPending] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/api/user/pending-followers')
        console.log('PENDING RESPONSE:', data)
        if (data.success) {
          setCount(data.followersCount)
          setPending(data.pending)
        }
      } catch (error) {
        console.log('PENDING ERROR:', error.response?.status, error.response?.data || error.message)
      }
    }
    load()
  }, [])

  const followBack = async (id) => {
    try {
      const { data } = await api.post(`/api/user/follow?targetId=${id}`)
      if (data.success) {
        setPending(pending.filter((f) => f._id !== id))
      }
    } catch (error) {
      console.log('FOLLOW ERROR:', error.message)
    }
  }

  return (
    <>
      <div onClick={() => setOpen(true)} className="cursor-pointer inline-block">
        <p className="font-black text-base">{count}</p>
        <p className="text-[9px] font-bold uppercase opacity-50 tracking-wider">Followers</p>
      </div>

      {open &&
        createPortal(
          <div className={`fixed inset-0 z-50 p-6 overflow-y-auto ${isDarkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-black">Pending Followers</h1>
                <button onClick={() => setOpen(false)} className="text-sm font-bold cursor-pointer">
                  ✕ Close
                </button>
              </div>

              {pending.length === 0 ? (
                <p className="text-sm opacity-60">No pending followers.</p>
              ) : (
                pending.map((f) => (
                  <div key={f._id} className="flex justify-between items-center p-3 mb-2 border rounded-xl">
                    <div>
                      <p className="font-bold">{f.name}</p>
                      <p className="text-xs opacity-60">@{f.username}</p>
                    </div>
                    <button
                      onClick={() => followBack(f._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Follow Back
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

export default Followers