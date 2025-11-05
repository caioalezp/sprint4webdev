import { useParams } from "react-router-dom";

/**
 * Página de perfil de jogadora (exemplo mock).
 * Em produção faça fetch por id.
 */

export default function Profile(){
  const { id } = useParams();

  // mock simples
  const player = {
    id,
    name: id === "1" ? "Mariana Silva" : "Jogadora Exemplo",
    position: "Atacante",
    age: 19,
    city: "São Paulo",
    highlights: "Finalizadora com bom posicionamento. Excelente comportamento tático.",
    stats: { matches: 34, goals: 18, assists: 7 }
  };

  return (
    <section>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg">
          <img src="/src/assets/imagem1.jpeg" alt={player.name} className="w-full h-48 object-cover rounded-md mb-4" />
          <h2 className="text-2xl font-semibold">{player.name}</h2>
          <p className="text-gray-300">{player.position} • {player.age} anos • {player.city}</p>
        </div>

        <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Destaques</h3>
          <p className="text-gray-300 mb-4">{player.highlights}</p>

          <h4 className="font-semibold mb-2">Estatísticas</h4>
          <ul className="text-gray-300 space-y-1">
            <li>Partidas: {player.stats.matches}</li>
            <li>Gols: {player.stats.goals}</li>
            <li>Assistências: {player.stats.assists}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
