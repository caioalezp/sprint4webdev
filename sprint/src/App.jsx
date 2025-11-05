import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Home from './components/Home';
import Browse from './components/Browse';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import Register from './components/Register';
import LoginWidget from './components/LoginWidget';
import PrivateRoute from './components/Privateroute';
import SearchFilters from './components/SearchFilters';
import PlayerCard from './components/PlayerCard';
import PlayerDetails from './components/PlayerDetails';

// Data
import playersData from './data/players.json';
import { AuthProvider } from "./context/AuthContext";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [players, setPlayers] = useState([]);
  const [filteredPlayers, setFilteredPlayers] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  useEffect(() => {
    setPlayers(playersData.players);
    setFilteredPlayers(playersData.players);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && (password === "senha123" || password === "123")) {
      setMessage("Login bem-sucedido!");
    } else {
      setMessage("Usuário ou senha incorretos.");
    }
  };

  function handleFilter(filters) {
    let res = players.slice();
    if (filters.q) {
      const q = filters.q.toLowerCase();
      res = res.filter(p => p.name.toLowerCase().includes(q) || (p.highlights || '').toLowerCase().includes(q));
    }
    if (filters.position) res = res.filter(p => p.position === filters.position);
    if (filters.age) {
      if (filters.age === 'u17') res = res.filter(p => p.age <= 17);
      if (filters.age === 'u20') res = res.filter(p => p.age >= 18 && p.age <= 20);
      if (filters.age === 'adult') res = res.filter(p => p.age >= 21);
    }
    if (filters.club) res = res.filter(p => p.club === filters.club);
    if (filters.state) res = res.filter(p => p.state === filters.state);
    if (filters.country) res = res.filter(p => p.country === filters.country);
    setFilteredPlayers(res);
  }

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
          <Navbar />

          <main className="flex flex-1 p-6 gap-6">
            {/* Mantive apenas o LoginWidget centralizado no Navbar/onde precisar; removi duplicação visual */}
            <div className="flex-1 flex flex-col gap-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/browse" element={
                  <>
                    <SearchFilters onFilter={handleFilter} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredPlayers.length === 0 ? (
                        <p className="col-span-full text-center text-gray-400">
                          Nenhuma jogadora encontrada.
                        </p>
                      ) : (
                        filteredPlayers.map(player => (
                          <PlayerCard
                            key={player.id}
                            player={player}
                            onClick={() => setSelectedPlayer(player)}
                          />
                        ))
                      )}
                    </div>
                  </>
                } />
                <Route path="/dashboard" element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                } />
                <Route path="/profile" element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                } />
                <Route path="/register" element={<Register />} />
              </Routes>
            </div>
          </main>

           {selectedPlayer && (
            <PlayerDetails
              player={selectedPlayer}
              onClose={() => setSelectedPlayer(null)}
            />
          )}

          {/* Rodapé simples */}
          <footer className="bg-gray-800 text-gray-400 py-4 text-center mt-auto">
            <div className="container mx-auto px-4">
              <p>&copy; 2025 Visibili Fut - Todos os Direitos Reservados - Desenvolvido por Caio / Heitor / Thiago</p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;