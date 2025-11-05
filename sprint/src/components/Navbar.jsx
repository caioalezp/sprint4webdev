import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <nav className="bg-gray-800 shadow py-3">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl text-white">Visibili Fut</Link>
        <div className="flex items-center gap-4">
          <Link 
            to="/browse" 
            className="text-base text-gray-300 border border-gray-600 px-4 py-2 rounded-md 
              hover:bg-gray-700 hover:border-gray-500 transition-all duration-200"
          >
            Buscar
          </Link>
          {user ? (
            <>
              <Link 
                to="/dashboard" 
                className="text-base text-gray-300 border border-gray-600 px-4 py-2 rounded-md 
                  hover:bg-gray-700 hover:border-gray-500 transition-all duration-200"
              >
                Dashboard/Comentários
              </Link>
              <button 
                onClick={logout} 
                className="text-base text-red-500 border border-red-500 px-4 py-2 rounded-md 
                  hover:bg-red-500 hover:text-white transition-all duration-200"
              >
                Sair
              </button>
            </>
          ) : (
            <Link 
              to="/" 
              className="text-base text-gray-300 border border-gray-600 px-4 py-2 rounded-md 
                hover:bg-gray-700 hover:border-gray-500 transition-all duration-200"
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}