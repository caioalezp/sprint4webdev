import React from 'react';

function PlayerCard({ player, onClick }) {
  return (
    <div 
      className="bg-gray-800 p-4 rounded-lg shadow cursor-pointer hover:bg-gray-700 transition"
      onClick={onClick}
    >
      <img
        src={player.photo}
        alt={player.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h2 className="text-lg font-bold text-white">{player.name}</h2>
      <p className="text-gray-400">{player.position} - {player.age} anos</p>
    </div>
  );
}

export default PlayerCard;