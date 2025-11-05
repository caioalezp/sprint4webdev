import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register(){
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault();
    // por enquanto armazenamos localmente (mock)
    setMessage("Registro simulado — entre com as credenciais de teste (admin/senha123) ou integre com backend.");
    setTimeout(()=> navigate("/login"), 1500);
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="p-8 bg-gray-800 rounded-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Criar Conta</h1>
        <form onSubmit={handleSubmit}>
          <label className="block text-sm mb-1">Nome</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 rounded bg-gray-900 mb-3" required />

          <label className="block text-sm mb-1">Usuário (login)</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full p-2 rounded bg-gray-900 mb-3" required />

          <label className="block text-sm mb-1">Senha</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 rounded bg-gray-900 mb-4" required />

          {message && <div className="mb-4 text-green-400">{message}</div>}

          <button className="w-full bg-yellow-600 text-gray-900 py-2 rounded">Criar</button>
        </form>

        <div className="text-sm text-gray-300 mt-3">
          Já tem conta? <Link to="/login" className="text-yellow-400">Entrar</Link>
        </div>
      </div>
    </div>
  );
}
