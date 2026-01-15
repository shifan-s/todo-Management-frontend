import React, { useState , useContext } from 'react'
import {
  CloseOutlined,
  MenuOutlined,
  MoonOutlined,
  BellOutlined
} from "@ant-design/icons"
import { Link, useNavigate } from 'react-router-dom'
import AuthContext from '../../context/AuthContext'
import axios from 'axios'
import { toast } from 'sonner'

const Navbar = () => {
  const [extendNavbar, setExtendNavbar] = useState(false)
  const { auth, setAuth } = useContext(AuthContext)
  const navigate = useNavigate()
  const API = import.meta.env.VITE_API_URL;

  const handleLogout = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post(`${API}/api/auth/logout`)
      if (data.success) {
        setAuth({ ...auth, user: null, token: "" })
        localStorage.removeItem("auth")
        toast.success(data.message)
        navigate("/")
      }
    } catch {
      toast.error("Something went wrong!")
    }
  }

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 
      bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600
      text-white shadow-lg transition-all duration-500
      ${extendNavbar ? "h-[260px]" : "h-16"}`}
    >
      <div className="flex items-center justify-between px-10 md:px-8 h-16">
        
        {/* LOGO */}
        <h1 className="text-2xl font-extrabold tracking-wide cursor-pointer">
          To-Do-List
        </h1>

        {/* MENU */}
        <div
          className={`absolute md:static top-16 right-8 md:right-0
          flex flex-col md:flex-row gap-6 md:items-center
          transition-all duration-500
          ${extendNavbar ? "opacity-100" : "opacity-0 md:opacity-100"}`}
        >
          {!auth.user ? (
            <ul className="flex flex-col md:flex-row gap-6 text-sm font-medium">
              <li className="hover:text-yellow-300 cursor-pointer">About US</li>
              <li className="hover:text-yellow-300 cursor-pointer">Contact</li>
              <li>
                <Link className="hover:text-yellow-300" to="/">Login</Link>
              </li>
              <li>
                <Link className="hover:text-yellow-300" to="/signup">Signup</Link>
              </li>
            </ul>
          ) : (
            <ul className="flex flex-col md:flex-row gap-6 items-center text-lg">
              <li className="hover:text-yellow-300 cursor-pointer">
                <MoonOutlined />
              </li>
              <li className="hover:text-yellow-300 cursor-pointer">
                <BellOutlined />
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="px-4 py-1 rounded-full bg-white text-indigo-600 
                  hover:bg-yellow-300 hover:text-black transition"
                >
                  Logout
                </button>
              </li>
            </ul>
          )}
        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden cursor-pointer text-xl"
          onClick={() => setExtendNavbar(open => !open)}>
          {extendNavbar ? <CloseOutlined /> : <MenuOutlined />}
        </div>

      </div>
    </div>
  )
}

export default Navbar
