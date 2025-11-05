import React from 'react';

export default function PlayerDetails({ player, onClose }) {
  if (!player) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 p-6 rounded-lg max-w-2xl w-full text-gray-100">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold">{player.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl"
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src={player.photo}
            alt={player.name}
            className="w-full h-64 object-cover rounded-lg"
          />
          <div>
            <p className="mb-2"><strong>Idade:</strong> {player.age} anos</p>
            <p className="mb-2"><strong>Posição:</strong> {player.position}</p>
            <p className="mb-2"><strong>Clube:</strong> {player.club}</p>
            <p className="mb-2"><strong>Estado:</strong> {player.state}</p>
            <p className="mb-2"><strong>País:</strong> {player.country}</p>
            <p className="mt-4"><strong>Destaques:</strong> {player.highlights}</p>
          </div>
        </div>
      </div>
    </div>
  );
}