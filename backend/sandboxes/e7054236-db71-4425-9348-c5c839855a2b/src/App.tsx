import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatsCard } from './components/StatsCard';
import { FollowerGrowthChart } from './components/FollowerGrowthChart';
import { ContentPerformanceTable } from './components/ContentPerformanceTable';
import { HashtagAnalysis } from './components/HashtagAnalysis';
import { PlatformComparison } from './components/PlatformComparison';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useSocialData } from './hooks/useSocialData';
import { FollowersIcon, EngagementIcon, ReachIcon, ImpressionsIcon } from './components/Icons';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const { data, loading, error } = useSocialData();

  const handleToggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={handleToggleSidebar} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900 p-4 sm:p-6 lg:p-8">
          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {data && (
            <div className="w-full max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold mb-6 text-white">Social Media Dashboard</h1>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard 
                  title="Total Followers" 
                  value={data.stats.totalFollowers.toLocaleString()} 
                  change={data.stats.followerChange} 
                  IconComponent={FollowersIcon} 
                />
                <StatsCard 
                  title="Engagement Rate" 
                  value={`${data.stats.engagementRate}%`} 
                  change={data.stats.engagementChange} 
                  IconComponent={EngagementIcon} 
                />
                <StatsCard 
                  title="Total Reach" 
                  value={data.stats.totalReach.toLocaleString()} 
                  change={data.stats.reachChange} 
                  IconComponent={ReachIcon} 
                />
                <StatsCard 
                  title="Total Impressions" 
                  value={data.stats.totalImpressions.toLocaleString()} 
                  change={data.stats.impressionsChange} 
                  IconComponent={ImpressionsIcon} 
                />
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                  <FollowerGrowthChart data={data.followerGrowth} />
                  <ContentPerformanceTable posts={data.contentPerformance} />
                </div>
                
                {/* Right Column */}
                <div className="space-y-8">
                  <PlatformComparison platforms={data.platformPerformance} />
                  <HashtagAnalysis hashtags={data.hashtagAnalysis} />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;