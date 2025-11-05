import { useState, useEffect } from "react";
import SearchFilters from "../components/SearchFilters";
import PlayerCard from "../components/PlayerCard";

/**
 * Página de busca — aqui usei dados mock.
 * Em produção faça fetch à sua API de players.
 */

const MOCK_PLAYERS = [
  { id: "1", name: "Mariana Silva", position: "Atacante", age: 19, city: "São Paulo", level: "Semi", highlights: "Marcação, finalização", rating: 4.5 },
  { id: "2", name: "Ana Paula", position: "Meio-campo", age: 22, city: "Curitiba", level: "Profissional", highlights: "Passe, visão de jogo", rating: 4.7 },
  { id: "3", name: "Júlia Santos", position: "Zagueira", age: 17, city: "Belo Horizonte", level: "Base", highlights: "Desarme, posicionamento", rating: 4.3 },
  { id: "4", name: "Rafaela Costa", position: "Goleira", age: 21, city: "Recife", level: "Profissional", highlights: "Defesas aéreas", rating: 4.4 },
];

export default function Browse(){
  const [players, setPlayers] = useState(MOCK_PLAYERS);
  const [filtered, setFiltered] = useState(MOCK_PLAYERS);

  useEffect(()=> setFiltered(players), [players]);

  function handleFilter(filters){
    let res = players.slice();
    if (filters.q) {
      const q = filters.q.toLowerCase();
      res = res.filter(p => p.name.toLowerCase().includes(q) || (p.highlights || "").toLowerCase().includes(q));
    }
    if (filters.position) {
      res = res.filter(p => p.position === filters.position);
    }
    if (filters.age) {
      if (filters.age === "u17") res = res.filter(p => p.age <= 17);
      if (filters.age === "u20") res = res.filter(p => p.age >= 18 && p.age <= 20);
      if (filters.age === "adult") res = res.filter(p => p.age >= 21);
    }
    setFiltered(res);
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Buscar Jogadoras</h1>
      <SearchFilters onFilter={handleFilter} />

      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <p className="text-gray-300">Nenhuma jogadora encontrada.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map(p => <PlayerCard key={p.id} player={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
