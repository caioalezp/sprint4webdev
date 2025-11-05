import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState([])

  const handleSubmitComment = (e) => {
    e.preventDefault()
    if (!comment.trim()) return

    const newComment = {
      id: Date.now(),
      text: comment,
      author: user.username,
      date: new Date().toLocaleDateString()
    }

    setComments([newComment, ...comments])
    setComment('')
  }

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <div>
          <span className="mr-4 text-gray-200">Olá, {user?.username}</span>
          <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
            Sair
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="bg-gray-800 rounded-lg p-6 shadow">
          <h3 className="text-xl font-semibold mb-4 text-gray-200">Adicionar Comentário</h3>
          <form onSubmit={handleSubmitComment} className="space-y-4">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-3 bg-gray-700 text-white rounded-lg"
              placeholder="Digite seu comentário..."
              rows="3"
            />
            <button 
              type="submit"
              className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
            >
              Enviar Comentário
            </button>
          </form>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 shadow">
          <h3 className="text-xl font-semibold mb-4 text-gray-200">Seus Comentários</h3>
          {comments.length === 0 ? (
            <p className="text-gray-400">Nenhum comentário ainda.</p>
          ) : (
            <div className="space-y-4">
              {comments.map(comment => (
                <div key={comment.id} className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-gray-300">{comment.author}</span>
                    <span className="text-sm text-gray-400">{comment.date}</span>
                  </div>
                  <p className="text-gray-200">{comment.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}