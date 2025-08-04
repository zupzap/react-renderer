import React, { useState, useEffect } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { FileTree } from './components/FileTree';
import { Preview } from './components/Preview';
import { Toolbar } from './components/Toolbar';
import { SandboxService } from './services/SandboxService';
import { SandboxFile } from './types';

const App: React.FC = () => {
  const [sandboxId, setSandboxId] = useState<string | null>(null);
  const [files, setFiles] = useState<SandboxFile[]>([]);
  const [activeFile, setActiveFile] = useState<SandboxFile | null>(null);
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildStatus, setBuildStatus] = useState<string>('Ready');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const sandboxService = new SandboxService();

  useEffect(() => {
    createNewSandbox();
  }, []);

  const createNewSandbox = async () => {
    try {
      const newSandboxId = await sandboxService.createSandbox();
      setSandboxId(newSandboxId);
      await loadSandboxFiles(newSandboxId);
    } catch (error) {
      console.error('Failed to create sandbox:', error);
      setBuildStatus('Error creating sandbox');
    }
  };

  const loadSandboxFiles = async (id: string) => {
    try {
      const sandboxFiles = await sandboxService.getSandboxFiles(id);
      setFiles(sandboxFiles);
      
      // Set App.tsx as the default active file
      const appFile = sandboxFiles.find(f => f.name === 'App.tsx');
      if (appFile) {
        setActiveFile(appFile);
      }
    } catch (error) {
      console.error('Failed to load files:', error);
      setBuildStatus('Error loading files');
    }
  };

  const handleFileSelect = (file: SandboxFile) => {
    setActiveFile(file);
  };

  const handleFileChange = (content: string) => {
    if (!activeFile) return;

    const updatedFile = { ...activeFile, content };
    setActiveFile(updatedFile);

    const updatedFiles = files.map(f => 
      f.path === activeFile.path ? updatedFile : f
    );
    setFiles(updatedFiles);
  };

  const handleBuild = async () => {
    if (!sandboxId) return;

    setIsBuilding(true);
    setBuildStatus('Building...');

    try {
      // Save current files
      await sandboxService.updateSandboxFiles(sandboxId, files);
      
      // Build the sandbox
      const buildResult = await sandboxService.buildSandbox(sandboxId);
      
      if (buildResult.success) {
        setBuildStatus('Build successful');
        setPreviewUrl(`http://localhost:3001/api/sandbox/${sandboxId}/preview`);
      } else {
        setBuildStatus(`Build failed: ${buildResult.error}`);
        setPreviewUrl(null);
      }
    } catch (error) {
      console.error('Build error:', error);
      setBuildStatus('Build failed');
      setPreviewUrl(null);
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="app">
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Files</h3>
          <button className="new-sandbox-btn" onClick={createNewSandbox}>
            New
          </button>
        </div>
        <FileTree 
          files={files} 
          activeFile={activeFile} 
          onFileSelect={handleFileSelect} 
        />
      </div>
      
      <div className="main-content">
        <Toolbar 
          onBuild={handleBuild}
          isBuilding={isBuilding}
          buildStatus={buildStatus}
        />
        
        <div className="editor-container">
          <div className="editor">
            {activeFile ? (
              <CodeEditor
                file={activeFile}
                onChange={handleFileChange}
              />
            ) : (
              <div className="loading">Select a file to edit</div>
            )}
          </div>
          
          <div className="preview">
            <Preview url={previewUrl} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;