import React, { useState, useMemo } from 'react';
import { Post } from '../types';
import { SortIcon } from './Icons';

interface ContentPerformanceTableProps {
  posts: Post[];
}

type SortKey = keyof Post;
type SortDirection = 'ascending' | 'descending';

interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

const useSortableData = (items: Post[], config: SortConfig | null = null) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(config);

  const sortedItems = useMemo(() => {
    if (!sortConfig) return items;

    const sortableItems = [...items];
    sortableItems.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    return sortableItems;
  }, [items, sortConfig]);

  const handleRequestSort = (key: SortKey) => {
    let direction: SortDirection = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return { items: sortedItems, handleRequestSort, sortConfig };
};

export const ContentPerformanceTable: React.FC<ContentPerformanceTableProps> = ({ posts }) => {
  const { items, handleRequestSort, sortConfig } = useSortableData(posts);

  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) return <SortIcon className="w-4 h-4 ml-2 opacity-30" />;
    if (sortConfig.direction === 'ascending') return <SortIcon className="w-4 h-4 ml-2 transform rotate-180" />;
    return <SortIcon className="w-4 h-4 ml-2" />;
  };

  const tableHeaders: { key: SortKey, label: string }[] = [
    { key: 'content', label: 'Post' },
    { key: 'platform', label: 'Platform' },
    { key: 'likes', label: 'Likes' },
    { key: 'comments', label: 'Comments' },
    { key: 'shares', label: 'Shares' },
  ];

  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">Content Performance</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              {tableHeaders.map(({ key, label }) => (
                 <th key={key} scope="col" className="p-3 text-sm font-semibold text-gray-300 whitespace-nowrap">
                  <button onClick={() => handleRequestSort(key as SortKey)} className="flex items-center uppercase tracking-wider" aria-label={`Sort by ${label}`}>
                    {label}
                    {getSortIndicator(key as SortKey)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {items.map((post) => (
              <tr key={post.id} className="hover:bg-gray-700/50">
                <td className="p-3 text-sm text-gray-300 max-w-xs truncate" title={post.content}>{post.content}</td>
                <td className="p-3 text-sm text-gray-300 whitespace-nowrap">{post.platform}</td>
                <td className="p-3 text-sm text-gray-300 whitespace-nowrap">{post.likes.toLocaleString()}</td>
                <td className="p-3 text-sm text-gray-300 whitespace-nowrap">{post.comments.toLocaleString()}</td>
                <td className="p-3 text-sm text-gray-300 whitespace-nowrap">{post.shares.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};