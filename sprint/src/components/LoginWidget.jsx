import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginWidget({ className = '' }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { user, login, logout } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = login(username, password);
    if (!ok) {
      setError('Erro ao autenticar');
    } else {
      setError('');
      // opcional: limpar campos após sucesso
      setUsername('');
      setPassword('');
    }
  };

  return (
    <div className={`p-4 bg-gray-800 rounded ${className}`}>
      {user ? (
        <div className="text-sm text-gray-200">
          <p>Logado como <strong>{user.username}</strong></p>
          <button
            className="mt-2 px-3 py-1 bg-red-600 rounded"
            onClick={logout}
            type="button"
          >
            Logout
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            className="px-3 py-2 rounded bg-gray-700 text-white"
            placeholder="Usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
          <input
            className="px-3 py-2 rounded bg-gray-700 text-white"
            placeholder="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <button
            type="submit"
            className="mt-2 px-3 py-2 bg-green-600 rounded text-white"
          >
            Entrar
          </button>
          {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
          <p className="text-xs text-gray-400 mt-2">Sugestão: admin / senha123</p>
        </form>
      )}
    </div>
  );
}