import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout, resetState } from '../../store/authSlice'

export const Profile = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser, message, isSucces } = useSelector((state) => state.auth)
  const handleClick = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div>
      <h1>User {currentUser.email} authorized</h1>

      <div>
        <p>Email: {currentUser.email}</p>
        <p>password: {currentUser.password}</p>
      </div>

      <button onClick={handleClick}>logout</button>
    </div>
  )
}
