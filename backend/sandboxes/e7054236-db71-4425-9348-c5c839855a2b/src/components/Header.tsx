import React from 'react';
import { MenuIcon } from './Icons';

interface HeaderProps {
  toggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700 md:justify-end">
      <button onClick={toggleSidebar} className="text-gray-300 focus:outline-none md:hidden" aria-label="Open sidebar">
        <MenuIcon />
      </button>
      <div className="flex items-center">
        <span className="text-sm text-gray-400 mr-4 hidden sm:block">Jane Doe</span>
        <img
          className="w-10 h-10 rounded-full object-cover"
          src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
          alt="User avatar"
        />
      </div>
    </header>
  );
};