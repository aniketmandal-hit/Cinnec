import React, { useContext, useState } from 'react'
import { AppContent } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/Api.jsx';

const PagesButton = () => {
      const { isDarkMode, setisDarkMode, user, setuser,  setisLoggedin } = useContext(AppContent);
         const navigate = useNavigate();

      const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

         const handleLogout = async() => {
          try {
              const {data} = await api.post('/api/auth/logout')
        if(data.success){
          toast.success(data.message) 
          localStorage.removeItem("token");
          setisLoggedin(false);
          navigate('/');
        } else { toast.error(data.message)
              }
          } catch (error) {
            toast.error(error.message)
          }
        };
      

  return (
    <div>
        {/* 👑 PROFILE HEADER ANCHOR (Top Right Controls) */}
      <div className="absolute top-6 right-12 z-50 flex items-center gap-4">
        <div className="relative">
          <button 
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="w-10 h-10 rounded-full bg-red-600 text-white font-black flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
          >
            {user?.name ? user.name.charAt(0).toUpperCase() : 'E'}
          </button>

         {/* 👤 DROPDOWN MENU */}
          {profileDropdownOpen && (
            <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-2xl border p-1 animate-fadeIn flex flex-col gap-1 backdrop-blur-md
              ${isDarkMode ? 'bg-zinc-900/95 border-zinc-850' : 'bg-white/95 border-slate-200'}`}
            >
             <button 
               onClick={() => { navigate('/dashboard'); setProfileDropdownOpen(false); }}
               className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer
               ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-zinc-700'}`}
             >
                📊 Dashboard
             </button>
             <button 
               onClick={() => { navigate('/feed'); setProfileDropdownOpen(false); }}
               className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer
               ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-zinc-700'}`}
             >
                🔥 Feed
             </button>
              <button 
                onClick={() => { navigate('/profile'); setProfileDropdownOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer
                  ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-zinc-700'}`}
              >
                👤 View Profile
              </button>
              <button 
                onClick={() => { navigate('/friends'); setProfileDropdownOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer
                  ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-zinc-700'}`}
              >
                👥 Friends
              </button>
              <button 
                onClick={() => { navigate('/reviews'); setProfileDropdownOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer
                  ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-zinc-700'}`}
              >
                ✍️ Reviews
              </button>
              <button 
                onClick={()=>{setisDarkMode(!isDarkMode)}}
                className={`w-full text-left px-4 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer
                  ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-200' : 'hover:bg-slate-100 text-zinc-700'}`}
              >
                {isDarkMode ? '🌙 Dark' : '☀️ Light'}
              </button>
              <hr className={isDarkMode ? 'border-zinc-800' : 'border-slate-100'} />
              <button 
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
              >
                🚪 Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PagesButton