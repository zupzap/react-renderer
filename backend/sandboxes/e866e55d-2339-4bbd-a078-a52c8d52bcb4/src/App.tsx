import React, { useState, useEffect, useMemo } from 'react';
import { Asset, FilterType } from './types';
import { TrendingUpIcon, TrendingDownIcon, WalletIcon, ChartPieIcon, BanknotesIcon } from './components/ui/Icons';
import { Spinner } from './components/ui/Spinner';

// --- MOCK API --- //
const mockAssets: Asset[] = [
  { id: '1', name: 'Apple Inc.', ticker: 'AAPL', type: 'Stock', quantity: 50, avgCostPrice: 150.75, currentPrice: 195.89, dayChange: 2.15 },
  { id: '2', name: 'Vanguard S&P 500 ETF', ticker: 'VOO', type: 'Mutual Fund', quantity: 100, avgCostPrice: 380.50, currentPrice: 435.28, dayChange: -1.50 },
  { id: '3', name: 'Microsoft Corp.', ticker: 'MSFT', type: 'Stock', quantity: 30, avgCostPrice: 300.20, currentPrice: 370.95, dayChange: -3.45 },
  { id: '4', name: 'Fidelity 500 Index', ticker: 'FXAIX', type: 'Mutual Fund', quantity: 75, avgCostPrice: 155.00, currentPrice: 172.18, dayChange: 1.10 },
  { id: '5', name: 'Tesla, Inc.', ticker: 'TSLA', type: 'Stock', quantity: 20, avgCostPrice: 220.80, currentPrice: 245.01, dayChange: 10.55 },
  { id: '6', name: 'Amazon.com, Inc.', ticker: 'AMZN', type: 'Stock', quantity: 25, avgCostPrice: 125.40, currentPrice: 137.85, dayChange: 0.25 },
];

const fetchPortfolioData = (): Promise<Asset[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate a random API failure
      if (Math.random() > 0.9) {
        reject(new Error('Failed to fetch portfolio data. Please try again later.'));
      } else {
        resolve(mockAssets);
      }
    }, 1500);
  });
};

// --- HELPER FUNCTIONS --- //
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
};

const formatPercentage = (value: number) => {
  return `${value.toFixed(2)}%`;
};

// --- UI COMPONENTS --- //

const Header: React.FC = () => (
  <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-3">
            <WalletIcon className="h-8 w-8 text-emerald-400" />
            <h1 className="text-2xl font-bold text-gray-100">Portfolio Dashboard</h1>
        </div>
        <div className="flex items-center">
            <button aria-label="User profile" className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-emerald-400">
                 <span className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-gray-900">J</span>
            </button>
        </div>
      </div>
    </div>
  </header>
);

interface StatCardProps {
  title: string;
  value: string;
  change?: { value: string; isPositive: boolean };
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-gray-400">{title}</p>
      <div className="text-gray-400">{icon}</div>
    </div>
    <p className="mt-2 text-3xl font-semibold text-gray-100">{value}</p>
    {change && (
      <p className={`mt-1 text-sm ${change.isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
        {change.value}
      </p>
    )}
  </div>
);

interface PortfolioSummaryProps {
  totalValue: number;
  totalInvested: number;
  overallGainLoss: number;
  overallGainLossPercent: number;
  todayGainLoss: number;
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ totalValue, totalInvested, overallGainLoss, overallGainLossPercent, todayGainLoss }) => (
  <section aria-labelledby="portfolio-summary-title">
    <h2 id="portfolio-summary-title" className="sr-only">Portfolio Summary</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard 
        title="Total Value"
        value={formatCurrency(totalValue)}
        icon={<BanknotesIcon className="h-6 w-6" />}
      />
      <StatCard 
        title="Overall P/L"
        value={formatCurrency(overallGainLoss)}
        change={{ value: formatPercentage(overallGainLossPercent), isPositive: overallGainLoss >= 0 }}
        icon={<ChartPieIcon className="h-6 w-6" />}
      />
      <StatCard 
        title="Today's P/L"
        value={formatCurrency(todayGainLoss)}
        change={{ value: todayGainLoss >= 0 ? 'Trending Up' : 'Trending Down', isPositive: todayGainLoss >= 0 }}
        icon={todayGainLoss >= 0 ? <TrendingUpIcon className="h-6 w-6" /> : <TrendingDownIcon className="h-6 w-6" />}
      />
    </div>
  </section>
);

interface AssetFilterProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const AssetFilter: React.FC<AssetFilterProps> = ({ activeFilter, onFilterChange }) => {
  const filters: FilterType[] = ['All', 'Stock', 'Mutual Fund'];

  return (
    <div className="flex space-x-2 bg-gray-800 p-1 rounded-lg">
      {filters.map(filter => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`w-full px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-gray-800 ${activeFilter === filter ? 'bg-emerald-500 text-gray-900' : 'text-gray-300 hover:bg-gray-700'}`}
          aria-pressed={activeFilter === filter}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

interface AssetListItemProps {
  asset: Asset;
}

const AssetListItem: React.FC<AssetListItemProps> = ({ asset }) => {
  const currentValue = asset.quantity * asset.currentPrice;
  const totalCost = asset.quantity * asset.avgCostPrice;
  const totalGainLoss = currentValue - totalCost;
  const isGain = totalGainLoss >= 0;
  const isDayGain = asset.dayChange >= 0;

  return (
    <tr className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors duration-150">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div>
            <div className="text-sm font-medium text-gray-100">{asset.name}</div>
            <div className="text-xs text-gray-400">{asset.ticker}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 hidden md:table-cell">
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${asset.type === 'Stock' ? 'bg-cyan-900 text-cyan-200' : 'bg-purple-900 text-purple-200'}`}>
          {asset.type}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-right">{formatCurrency(currentValue)}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-right hidden sm:table-cell">
        <div className={isGain ? 'text-emerald-400' : 'text-red-400'}>{formatCurrency(totalGainLoss)}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
        <div className={isDayGain ? 'text-emerald-400' : 'text-red-400'}>{formatCurrency(asset.dayChange)}</div>
      </td>
    </tr>
  );
};

interface AssetListProps {
  assets: Asset[];
}

const AssetList: React.FC<AssetListProps> = ({ assets }) => (
  <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-900/50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider hidden md:table-cell">Type</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Value</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider hidden sm:table-cell">Overall P/L</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Day's P/L</th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {assets.map(asset => <AssetListItem key={asset.id} asset={asset} />)}
          </tbody>
        </table>
    </div>
  </div>
);

const ErrorMessage: React.FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
    <div className="text-center p-10 bg-gray-800 rounded-lg shadow-lg">
        <p className="text-red-400 mb-4">{message}</p>
        <button
            onClick={onRetry}
            className="bg-emerald-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors"
        >
            Try Again
        </button>
    </div>
);

// --- MAIN DASHBOARD COMPONENT --- //

const Dashboard: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [status, setStatus] = useState<'loading' | 'succeeded' | 'failed'>('loading');
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('All');

  const loadData = () => {
    setStatus('loading');
    setError(null);
    fetchPortfolioData()
      .then(data => {
        setAssets(data);
        setStatus('succeeded');
      })
      .catch(err => {
        setError(err.message || 'An unknown error occurred.');
        setStatus('failed');
      });
  }

  useEffect(() => {
    loadData();
  }, []);

  const { totalValue, totalInvested, overallGainLoss, overallGainLossPercent, todayGainLoss } = useMemo(() => {
    if (status !== 'succeeded') return { totalValue: 0, totalInvested: 0, overallGainLoss: 0, overallGainLossPercent: 0, todayGainLoss: 0 };
    
    const totalValue = assets.reduce((acc, asset) => acc + asset.quantity * asset.currentPrice, 0);
    const totalInvested = assets.reduce((acc, asset) => acc + asset.quantity * asset.avgCostPrice, 0);
    const todayGainLoss = assets.reduce((acc, asset) => acc + asset.quantity * asset.dayChange, 0);
    const overallGainLoss = totalValue - totalInvested;
    const overallGainLossPercent = totalInvested > 0 ? (overallGainLoss / totalInvested) * 100 : 0;
    
    return { totalValue, totalInvested, overallGainLoss, overallGainLossPercent, todayGainLoss };
  }, [assets, status]);

  const filteredAssets = useMemo(() => {
    if (filter === 'All') return assets;
    return assets.filter(asset => asset.type === filter);
  }, [assets, filter]);

  const handleFilterChange = (newFilter: FilterType) => {
    setFilter(newFilter);
  };

  const renderContent = () => {
    if (status === 'loading') {
      return (
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      );
    }

    if (status === 'failed') {
      return <ErrorMessage message={error!} onRetry={loadData} />;
    }

    if (status === 'succeeded') {
      return (
        <div className="space-y-6">
          <AssetFilter activeFilter={filter} onFilterChange={handleFilterChange} />
          {filteredAssets.length > 0 ? (
            <AssetList assets={filteredAssets} />
          ) : (
            <div className="text-center py-10 bg-gray-800 rounded-lg text-gray-400">No assets found for this filter.</div>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <main className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-8">
        <PortfolioSummary 
            totalValue={totalValue} 
            totalInvested={totalInvested} 
            overallGainLoss={overallGainLoss}
            overallGainLossPercent={overallGainLossPercent}
            todayGainLoss={todayGainLoss}
        />
        {renderContent()}
      </div>
    </main>
  );
};

// --- APP --- //

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
        <Header />
        <Dashboard />
    </div>
  );
};

export default App;
