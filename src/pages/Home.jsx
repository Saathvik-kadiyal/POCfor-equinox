import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import {getUser} from '../utils/helperFunctions.js'

const Home = () => {
  const [userDetails, setUserDetails] = useState(null)
  const [error, setError] = useState('')
  const token = useSelector((state) => state.auth.token)

  useEffect(() => {
    if (token) {
      (async () => {
        try {
          const details = await getUser({ token })
          setUserDetails(details)
          setError('')
        } catch (err) {
          setError(err.message || 'Failed to fetch user')
        }
      })()
    } else {
      setUserDetails(null)
      setError('')
    }
  }, [token])

  return (
    <div>
      {!token ? (
        <>
          <h2>Home, You Are Not Logged In</h2>
          <span>Login to get details</span>
        </>
      ) : userDetails ? (
        <>
        <img src={userDetails.image}/>
          <h2>Welcome, {userDetails.username} 👋</h2>
          <p>Email: {userDetails.email}</p>
        </>
      ) : (
        <p>{error || 'Loading user details...'}</p>
      )}

      <div>
        
      </div>
    </div>
  )
}

export default Home
