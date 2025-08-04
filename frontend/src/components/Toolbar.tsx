import React from 'react';

interface ToolbarProps {
  onBuild: () => void;
  isBuilding: boolean;
  buildStatus: string;
}

export const Toolbar: React.FC<ToolbarProps> = ({ onBuild, isBuilding, buildStatus }) => {
  return (
    <div className="toolbar">
      <button 
        className="build-btn" 
        onClick={onBuild}
        disabled={isBuilding}
      >
        {isBuilding ? 'Building...' : 'Build & Run'}
      </button>
      <div className="status">
        {buildStatus}
      </div>
    </div>
  );
};