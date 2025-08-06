import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
    setQuery('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <label htmlFor="city-search" className="sr-only">Search for a city's weather</label>
      <div className="relative">
        <input
          type="text"
          id="city-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full p-4 pr-12 text-white bg-white/10 rounded-full border-2 border-transparent focus:border-blue-400 focus:bg-white/20 focus:outline-none placeholder-gray-400 transition-all duration-300 shadow-md"
          aria-label="Search for a city's weather"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute top-1/2 right-3 transform -translate-y-1/2 p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
