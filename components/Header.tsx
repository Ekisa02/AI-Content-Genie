
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
        AI Content Genie
      </h1>
      <p className="text-gray-400 mt-2">
        Your personal assistant for generating high-quality content instantly.
      </p>
    </header>
  );
};
