import React, { useMemo, useState } from 'react';
import LoginWidget from '../components/LoginWidget.jsx';
import PlayerCard from '../components/PlayerCard.jsx';
import SearchFilters from '../components/SearchFilters.jsx';
import imagem1 from '../assets/imagem1.jpeg';
import imagem2 from '../assets/imagem2.jpeg';
import imagem3 from '../assets/imagem3.jpeg';
import imagem4 from '../assets/imagem4.jpeg';

export default function Home() {
  const initial = useMemo(()=> ([
    { id: '1', name: 'Mariana Silva', position: 'Atacante', age: 19, highlights: 'Finalizadora e velocidade', photo: imagem1, club: 'Corinthians', state: 'SP', country: 'Brasil' },
    { id: '2', name: 'Ana Paula', position: 'Meio-campo', age: 22, highlights: 'Visão de jogo e passe', photo: imagem2, club: 'Palmeiras', state: 'SP', country: 'Brasil' },
    { id: '3', name: 'Júlia Santos', position: 'Zagueira', age: 17, highlights: 'Desarme e posicionamento', photo: imagem3, club: 'Flamengo', state: 'RJ', country: 'Brasil' },
    { id: '4', name: 'Rafaela Costa', position: 'Goleira', age: 21, highlights: 'Reflexos e bolas aéreas', photo: imagem4, club: 'Corinthians', state: 'SP', country: 'Brasil' },
  ]), []);

  const [players] = useState(initial);
  const [filtered, setFiltered] = useState(initial);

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
    setFiltered(res);
  }

  return (
    <div className="min-h-screen relative">
      <div className="container mx-auto px-6 py-10">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Passa a Bola — Visibilidade ao Futebol Feminino</h1>
          <p className="text-gray-300 mt-2">Plataforma de demonstração: perfis, fotos e filtros.</p>
        </header>

        <main className="flex flex-col md:flex-row gap-6">
          {/* Card de Login */}
          <div className="md:w-1/4">
            <LoginWidget />
          </div>

          <div className="md:w-3/4">
            <SearchFilters onFilter={handleFilter} />
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(p => <PlayerCard key={p.id} player={p} />)}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}