import React, { useState } from 'react';
import { SandboxFile } from '../types';

interface CodeViewProps {
  files: SandboxFile[];
}

export const CodeView: React.FC<CodeViewProps> = ({ files }) => {
  const [activeFile, setActiveFile] = useState<SandboxFile | null>(
    files.find(f => f.name === 'App.tsx') || files[0] || null
  );

  const getFileIcon = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'tsx':
      case 'ts':
        return '📘';
      case 'jsx':
      case 'js':
        return '📄';
      case 'css':
        return '🎨';
      case 'html':
        return '🌐';
      case 'json':
        return '⚙️';
      default:
        return '📄';
    }
  };

  const getLanguageFromFilename = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'tsx':
      case 'ts':
        return 'typescript';
      case 'jsx':
      case 'js':
        return 'javascript';
      case 'css':
        return 'css';
      case 'html':
        return 'html';
      case 'json':
        return 'json';
      default:
        return 'text';
    }
  };

  if (files.length === 0) {
    return (
      <div className="code-view">
        <div className="code-empty">
          <p>No files to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className="code-view">
      <div className="code-sidebar">
        <div className="code-sidebar-header">
          <h4>Generated Files</h4>
        </div>
        <div className="file-list">
          {files.map((file) => (
            <div
              key={file.path}
              className={`file-item ${activeFile?.path === file.path ? 'active' : ''}`}
              onClick={() => setActiveFile(file)}
            >
              <span className="file-icon">{getFileIcon(file.name)}</span>
              <span className="file-name">{file.path}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="code-content">
        {activeFile ? (
          <>
            <div className="code-header">
              <span className="file-icon">{getFileIcon(activeFile.name)}</span>
              <span className="file-path">{activeFile.path}</span>
            </div>
            <div className="code-editor">
              <pre className={`language-${getLanguageFromFilename(activeFile.name)}`}>
                <code>{activeFile.content}</code>
              </pre>
            </div>
          </>
        ) : (
          <div className="code-empty">
            <p>Select a file to view its contents</p>
          </div>
        )}
      </div>
    </div>
  );
};
