import { useState } from "react";

export default function SearchFilters({ onFilter }){
  const [q, setQ] = useState("");
  const [position, setPosition] = useState("");
  const [age, setAge] = useState("");

  function apply(){
    onFilter({ q, position, age });
  }

  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Nome ou palavra-chave"
               className="flex-1 p-2 rounded-md bg-gray-900 border border-gray-700" />
        <select value={position} onChange={e=>setPosition(e.target.value)}
                className="p-2 rounded-md bg-gray-900 border border-gray-700">
          <option value="">Posição</option>
          <option value="Goleira">Goleira</option>
          <option value="Zagueira">Zagueira</option>
          <option value="Meio-campo">Meio-campo</option>
          <option value="Atacante">Atacante</option>
        </select>
        <select value={age} onChange={e=>setAge(e.target.value)}
                className="p-2 rounded-md bg-gray-900 border border-gray-700">
          <option value="">Faixa etária</option>
          <option value="u17">≤ 17</option>
          <option value="u20">18-20</option>
          <option value="adult">21+</option>
        </select>
        <button onClick={apply} className="px-4 py-2 rounded-md bg-yellow-600 text-gray-900">Buscar</button>
      </div>
    </div>
  );
}
