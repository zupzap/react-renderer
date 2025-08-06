import React from 'react';
import { DashboardIcon, AnalyticsIcon, SettingsIcon, CloseIcon } from './Icons';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <a
    href="#"
    className={`flex items-center p-3 my-1 rounded-lg transition-colors duration-200 ${active ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}
  >
    {icon}
    <span className="mx-4 font-medium">{label}</span>
  </a>
);

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const sidebarClasses = `bg-gray-800 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out z-30`;

  return (
    <aside className={sidebarClasses} aria-label="Sidebar">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-2xl font-extrabold text-white">Analytix</h2>
        <button onClick={() => setIsOpen(false)} className="md:hidden p-1 rounded-full hover:bg-gray-700" aria-label="Close sidebar">
            <CloseIcon />
        </button>
      </div>
      <nav>
        <NavItem icon={<DashboardIcon />} label="Dashboard" active />
        <NavItem icon={<AnalyticsIcon />} label="Analytics" />
        <NavItem icon={<SettingsIcon />} label="Settings" />
      </nav>
    </aside>
  );
};