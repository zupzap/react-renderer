import React from 'react';
import { SandboxFile } from '../types';

interface FileTreeProps {
  files: SandboxFile[];
  activeFile: SandboxFile | null;
  onFileSelect: (file: SandboxFile) => void;
}

export const FileTree: React.FC<FileTreeProps> = ({ files, activeFile, onFileSelect }) => {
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

  return (
    <div className="file-tree">
      {files.map((file) => (
        <div
          key={file.path}
          className={`file-item ${activeFile?.path === file.path ? 'active' : ''}`}
          onClick={() => onFileSelect(file)}
        >
          <span>{getFileIcon(file.name)}</span>
          <span>{file.path}</span>
        </div>
      ))}
    </div>
  );
};