import React from 'react'
import { useEffect } from 'react'
import api from '../utils/Api'
import { useState } from 'react'
import { useContext } from 'react'
import { AppContent } from '../context/AuthContext'

const Followers = () => {
  const {user} = useContext(AppContent)

  const [followers, setfollowers] = useState(0)

  useEffect(()=>{
   
    const followerCount = async () => {
      try {
         const {data} = await api.get(`/api/user/profile/${user._id}`)
       
         setfollowers(data.followersCount)
      } catch (error) {
        console.log(error.message)
      }

    
     
    }
    followerCount()
  }
  , [user._id])
    
   

  return (
    <div>
      <div 
          // onClick={onclickHandler}
          className="cursor-pointer inline-block select-none"
        >
          <p className="font-black text-base">{followers}</p>
          <p className="text-[9px] font-bold uppercase opacity-50 tracking-wider">Followers</p>
        </div>
    </div>
  )
}

export default Followers
