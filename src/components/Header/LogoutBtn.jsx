import React from 'react'
import store from '../../store/store'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'
function LogoutBtn() {
	const dispatch = useDispatch()
	const logoutHandler = () => {
		authService.logout().then(()=>{
			dispatch(logout())
		})
	}
  return (
    <button
      onClick={logoutHandler}
      className="bg-red-500/10 dark:bg-red-500/20 text-red-500 border border-red-500/20 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-105"
    >
      Logout
    </button>
  );
}

export default LogoutBtn