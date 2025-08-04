import React, { useState } from 'react';
import { ChatInterface } from './ChatInterface';
import { Preview } from './Preview';
import { CodeView } from './CodeView';
import { SandboxFile } from '../types';

interface WorkspaceViewProps {
  files: SandboxFile[];
  previewUrl: string | null;
  onChatMessage: (message: string) => void;
  isLoading?: boolean;
  initialPrompt?: string;
  onNewApp: () => void;
}

const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  files,
  previewUrl,
  onChatMessage,
  isLoading = false,
  initialPrompt,
  onNewApp
}) => {
  const [rightPanelView, setRightPanelView] = useState<'preview' | 'code'>('preview');

  return (
    <div className="workspace-view">
      {/* Left Panel - Chat Interface */}
      <div className="workspace-left">
        <div className="workspace-header">
          <h2>React AI Sandbox</h2>
          <button 
            className="new-app-button"
            onClick={onNewApp}
            disabled={isLoading}
          >
            + New App
          </button>
        </div>
        <ChatInterface 
          onMessage={onChatMessage}
          isLoading={isLoading}
          initialPrompt={initialPrompt}
        />
      </div>

      {/* Right Panel - Preview/Code Toggle */}
      <div className="workspace-right">
        <div className="workspace-right-header">
          <div className="view-toggle">
            <button 
              className={`toggle-button ${rightPanelView === 'preview' ? 'active' : ''}`}
              onClick={() => setRightPanelView('preview')}
            >
              <span className="toggle-icon">👁️</span>
              Preview
            </button>
            <button 
              className={`toggle-button ${rightPanelView === 'code' ? 'active' : ''}`}
              onClick={() => setRightPanelView('code')}
            >
              <span className="toggle-icon">📝</span>
              Code
            </button>
          </div>
        </div>

        <div className="workspace-right-content">
          {rightPanelView === 'preview' ? (
            <Preview url={previewUrl} />
          ) : (
            <CodeView files={files} />
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkspaceView;
