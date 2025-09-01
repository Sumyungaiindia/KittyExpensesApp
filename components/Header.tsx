
import React from 'react';
import { CatIcon } from './Icons';

interface HeaderProps {
  tripName: string;
}

const Header: React.FC<HeaderProps> = ({ tripName }) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center text-center">
        <CatIcon className="w-8 h-8 text-primary mr-3" />
        <div>
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">KITTY EXPENSES</h1>
            <p className="text-sm text-text-secondary">{tripName}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
