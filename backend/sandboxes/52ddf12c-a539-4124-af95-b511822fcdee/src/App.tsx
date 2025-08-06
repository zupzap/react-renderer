import React, { useState, useEffect, useMemo } from 'react';

// ========= TYPE DEFINITIONS =========

interface IProperty {
  id: number;
  image: string;
  title: string;
  location: string;
  rating: number;
  price: number;
  type: string;
}

interface ICategory {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

// ========= SVG ICON COMPONENTS =========

const LogoIcon: React.FC = () => (
  <svg
    viewBox="0 0 1000 1000"
    role="img"
    aria-hidden="true"
    focusable="false"
    className="h-8 w-8 text-red-500 block"
    style={{ fill: 'currentcolor' }}
  >
    <path d="m499.3 736.7c-51-64-81-120.3-91.4-168.4-10.3-48.2-4.2-88.2 18.5-119.7 22.7-31.5 55.4-48.4 97.2-48.4s74.5 16.9 97.2 48.4c22.7 31.5 28.8 71.5 18.5 119.7-10.3 48.2-40.3 104.4-91.4 168.4zm452.2-251.1c23.6 62.7-1.1 131.1-51.1 178.4-49.9 47.4-120.3 58.9-185.3 32.3l-84.8 84.8c-23.4 23.4-61.5 23.4-84.8 0l-84.8-84.8c-65 26.6-135.3 15.1-185.3-32.3-50-47.4-74.6-115.8-51.1-178.4 23.6-62.7 82.2-103.2 147.2-103.2 38.6 0 76.2 15.1 104.4 43.3l52.6-32.9c-23.6-62.7 1.1-131.1 51.1-178.4 49.9-47.4 120.3-58.9 185.3-32.3l52.6 52.6c28.2-28.2 65.8-43.3 104.4-43.3 65 0 123.6 40.4 147.2 103.2z"></path>
  </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const HeartIcon: React.FC<{ className?: string; isLiked: boolean }> = ({ className, isLiked }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill={isLiked ? 'rgb(239 68 68)' : 'rgba(0,0,0,0.5)'} viewBox="0 0 24 24" stroke={isLiked ? 'rgb(239 68 68)' : 'white'} strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 21.5l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
);

const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M12 4.5v.01m0 18.99v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16.5c2.572 0 4.98.654 7.02 1.767M12 10.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9z"/>
    </svg>
);

// ========= MOCK DATA =========

const mockProperties: IProperty[] = [
  { id: 1, image: 'https://source.unsplash.com/random/800x600?house,modern', title: 'Modern Loft in Downtown', location: 'New York, USA', rating: 4.9, price: 250, type: 'Amazing views' },
  { id: 2, image: 'https://source.unsplash.com/random/800x600?cabin,woods', title: 'Cozy Cabin in the Woods', location: 'Aspen, Colorado', rating: 4.8, price: 180, type: 'Cabins' },
  { id: 3, image: 'https://source.unsplash.com/random/800x600?beach,house', title: 'Beachfront Villa with Private Pool', location: 'Malibu, California', rating: 5.0, price: 700, type: 'Beachfront' },
  { id: 4, image: 'https://source.unsplash.com/random/800x600?apartment,city', title: 'Chic Urban Apartment', location: 'Paris, France', rating: 4.7, price: 150, type: 'Amazing views' },
  { id: 5, image: 'https://source.unsplash.com/random/800x600?treehouse', title: 'Unique Treehouse Experience', location: 'Bali, Indonesia', rating: 4.9, price: 300, type: 'Treehouses' },
  { id: 6, image: 'https://source.unsplash.com/random/800x600?farmhouse', title: 'Rustic Farmhouse Retreat', location: 'Tuscany, Italy', rating: 4.8, price: 220, type: 'Farms' },
  { id: 7, image: 'https://source.unsplash.com/random/800x600?igloo', title: 'Arctic Igloo with Northern Lights', location: 'Lapland, Finland', rating: 4.9, price: 450, type: 'Arctic' },
  { id: 8, image: 'https://source.unsplash.com/random/800x600?castle', title: 'Historic Castle Stay', location: 'Scottish Highlands', rating: 4.6, price: 400, type: 'Castles' },
  { id: 9, image: 'https://source.unsplash.com/random/800x600?yurt', title: 'Luxury Desert Yurt', location: 'Marrakech, Morocco', rating: 4.8, price: 190, type: 'Camping' },
  { id: 10, image: 'https://source.unsplash.com/random/800x600?houseboat', title: 'Charming Houseboat on the Canal', location: 'Amsterdam, Netherlands', rating: 4.7, price: 170, type: 'Boats' },
  { id: 11, image: 'https://source.unsplash.com/random/800x600?island', title: 'Private Island Paradise', location: 'Fiji', rating: 5.0, price: 2500, type: 'Islands' },
  { id: 12, image: 'https://source.unsplash.com/random/800x600?penthouse', title: 'Luxury Penthouse with City View', location: 'Tokyo, Japan', rating: 4.9, price: 800, type: 'Amazing views' },
  { id: 13, image: 'https://source.unsplash.com/random/800x600?ski,chalet', title: 'Ski-in/Ski-out Chalet', location: 'Whistler, Canada', rating: 4.9, price: 600, type: 'Skiing' },
  { id: 14, image: 'https://source.unsplash.com/random/800x600?surfers,shack', title: 'Surfer\'s Shack on the Beach', location: 'Oahu, Hawaii', rating: 4.5, price: 120, type: 'Beachfront' },
  { id: 15, image: 'https://source.unsplash.com/random/800x600?tiny,house', title: 'Minimalist Tiny House', location: 'Portland, Oregon', rating: 4.8, price: 95, type: 'Tiny homes' },
  { id: 16, image: 'https://source.unsplash.com/random/800x600?a-frame,house', title: 'A-Frame Cabin Getaway', location: 'Big Bear, California', rating: 4.7, price: 210, type: 'Cabins' },
];

const categories: ICategory[] = [
  { name: 'Amazing views', icon: StarIcon },
  { name: 'Cabins', icon: GlobeIcon },
  { name: 'Beachfront', icon: StarIcon },
  { name: 'Treehouses', icon: GlobeIcon },
  { name: 'Farms', icon: StarIcon },
  { name: 'Arctic', icon: GlobeIcon },
  { name: 'Castles', icon: StarIcon },
  { name: 'Camping', icon: GlobeIcon },
  { name: 'Boats', icon: StarIcon },
  { name: 'Islands', icon: GlobeIcon },
  { name: 'Skiing', icon: StarIcon },
  { name: 'Tiny homes', icon: GlobeIcon },
];

// ========= UI COMPONENTS =========

const PropertyCard: React.FC<{ property: IProperty }> = ({ property }) => {
  const [isLiked, setIsLiked] = useState(false);

  const handleLikeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsLiked(prev => !prev);
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative w-full aspect-square rounded-xl overflow-hidden">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <button
          onClick={handleLikeToggle}
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 p-1 rounded-full bg-white/70 backdrop-blur-sm hover:bg-white transition"
        >
          <HeartIcon className="w-6 h-6" isLiked={isLiked} />
        </button>
      </div>
      <div className="mt-2">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-gray-800 truncate pr-2">{property.location}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <StarIcon className="w-4 h-4 text-gray-800" />
            <span className="text-sm text-gray-600">{property.rating.toFixed(1)}</span>
          </div>
        </div>
        <p className="text-gray-500 truncate">{property.title}</p>
        <p className="mt-1"><span className="font-semibold">${property.price}</span> night</p>
      </div>
    </div>
  );
};

const CategoryBar: React.FC<{ activeCategory: string; onCategorySelect: (category: string) => void }> = ({ activeCategory, onCategorySelect }) => {
  return (
    <div className="sticky top-20 bg-white/95 backdrop-blur-sm z-10 py-4 px-4 md:px-8 -mx-4 md:-mx-8">
      <div className="flex space-x-6 overflow-x-auto pb-2 -mb-2 no-scrollbar">
         <button
            onClick={() => onCategorySelect('All')}
            aria-label="Show all properties"
            className={`flex flex-col items-center space-y-2 flex-shrink-0 group ${activeCategory === 'All' ? 'text-red-500' : 'text-gray-500 hover:text-gray-800'}`}>
            <GlobeIcon className="w-6 h-6" />
            <span className={`text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${activeCategory === 'All' ? 'border-b-2 border-red-500' : 'group-hover:border-b-2 group-hover:border-gray-300'}`}>All</span>
          </button>
        {categories.map(category => (
          <button 
            key={category.name}
            onClick={() => onCategorySelect(category.name)}
            aria-label={`Filter by ${category.name}`}
            className={`flex flex-col items-center space-y-2 flex-shrink-0 group ${activeCategory === category.name ? 'text-red-500' : 'text-gray-500 hover:text-gray-800'}`}
          >
            <category.icon className="w-6 h-6" />
            <span className={`text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${activeCategory === category.name ? 'border-b-2 border-red-500' : 'group-hover:border-b-2 group-hover:border-gray-300'}`}>{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const SearchBar: React.FC<{ onSearch: (term: string) => void }> = ({ onSearch }) => {
  const [localSearchTerm, setLocalSearchTerm] = useState('');

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      onSearch(localSearchTerm);
  }

  return (
    <form onSubmit={handleSearchSubmit} className="w-full max-w-lg">
        <div className="flex items-center border rounded-full shadow-md hover:shadow-lg transition-shadow duration-200 bg-white">
            <input
                type="text"
                placeholder="Search destinations..."
                value={localSearchTerm}
                onChange={(e) => setLocalSearchTerm(e.target.value)}
                className="flex-grow pl-6 pr-4 py-3 bg-transparent focus:outline-none"
                aria-label="Search destinations"
            />
            <button type="submit" className="bg-red-500 text-white rounded-full p-2.5 m-1.5 hover:bg-red-600 transition-colors" aria-label="Search">
                <SearchIcon className="w-4 h-4" />
            </button>
        </div>
    </form>
  );
};

const Header: React.FC<{ onSearch: (term: string) => void }> = ({ onSearch }) => {
  return (
    <header className="sticky top-0 z-20 bg-white shadow-md py-4 px-4 md:px-8">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto">
        <div className="flex items-center flex-shrink-0 text-red-500">
          <LogoIcon />
          <span className="hidden md:block font-bold text-xl ml-2">airbnb</span>
        </div>
        <div className="flex-grow flex justify-center px-4">
          <SearchBar onSearch={onSearch} />
        </div>
        <div className="flex items-center space-x-4 flex-shrink-0">
          <a href="#" className="hidden md:block font-semibold text-gray-700 hover:bg-gray-100 rounded-full px-4 py-2 transition">Become a host</a>
          <button className="p-3 text-gray-700 hover:bg-gray-100 rounded-full transition" aria-label="Choose a language or region">
            <GlobeIcon className="w-5 h-5" />
          </button>
          <button className="flex items-center space-x-2 border rounded-full p-2 pr-3 hover:shadow-md transition bg-white" aria-label="Main navigation menu">
            <MenuIcon className="w-5 h-5 text-gray-500" />
            <UserCircleIcon className="w-7 h-7 text-gray-500" />
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => {
  const footerLinks = ['Privacy', 'Terms', 'Sitemap', 'Company Details'];
  return (
    <footer className="bg-gray-50 border-t mt-16">
      <div className="max-w-screen-xl mx-auto py-8 px-4 md:px-8 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p>&copy; {new Date().getFullYear()} Airbnb, Inc.</p>
            <div className="flex space-x-4">
                {footerLinks.map(link => (
                    <a key={link} href="#" className="hover:underline">{link}</a>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
};

// ========= MAIN APP COMPONENT =========

const App: React.FC = () => {
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const fetchData = () => {
      setIsLoading(true);
      setError(null);
      setTimeout(() => {
        try {
          setProperties(mockProperties);
        } catch (err) {
          setError('Failed to fetch properties.');
        }
        setIsLoading(false);
      }, 1000);
    };
    fetchData();
  }, []);

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const filteredProperties = useMemo(() => {
    if (!properties) return [];

    return properties.filter(property => {
      const matchesCategory = activeCategory === 'All' || property.type === activeCategory;
      const matchesSearch = searchTerm.trim() === '' || 
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        property.location.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [properties, activeCategory, searchTerm]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="animate-pulse">
                <div className="bg-gray-200 aspect-square rounded-xl"></div>
                <div className="bg-gray-200 h-4 w-3/4 mt-2 rounded"></div>
                <div className="bg-gray-200 h-4 w-1/2 mt-1 rounded"></div>
                <div className="bg-gray-200 h-4 w-1/4 mt-1 rounded"></div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return <div className="text-center py-10 text-red-500">{error}</div>;
    }

    if (filteredProperties.length === 0) {
      return <div className="text-center py-10 text-gray-500">No properties found. Try a different search or category.</div>;
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
        {filteredProperties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white text-gray-800 font-sans">
      <Header onSearch={handleSearch} />
      <main className="max-w-screen-xl mx-auto px-4 md:px-8">
        <CategoryBar activeCategory={activeCategory} onCategorySelect={handleCategorySelect} />
        <div className="mt-8">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
