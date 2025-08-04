import fs from 'fs/promises';
import path from 'path';

export interface SandboxFile {
  name: string;
  content: string;
  path: string;
}

export class FileManager {
  private sandboxesDir = path.join(process.cwd(), 'sandboxes');

  constructor() {
    this.ensureSandboxesDir();
  }

  private async ensureSandboxesDir() {
    try {
      await fs.access(this.sandboxesDir);
    } catch {
      await fs.mkdir(this.sandboxesDir, { recursive: true });
    }
  }

  async createSandbox(sandboxId: string): Promise<void> {
    const sandboxPath = path.join(this.sandboxesDir, sandboxId);
    await fs.mkdir(sandboxPath, { recursive: true });
    
    // Create default React app structure
    const defaultFiles = this.getDefaultFiles();
    
    for (const file of defaultFiles) {
      const filePath = path.join(sandboxPath, file.path);
      const fileDir = path.dirname(filePath);
      await fs.mkdir(fileDir, { recursive: true });
      await fs.writeFile(filePath, file.content, 'utf-8');
    }
  }

  async getSandboxFiles(sandboxId: string): Promise<SandboxFile[]> {
    const sandboxPath = path.join(this.sandboxesDir, sandboxId);
    return await this.readDirectoryRecursive(sandboxPath, sandboxPath);
  }

  async updateSandboxFiles(sandboxId: string, files: SandboxFile[]): Promise<void> {
    const sandboxPath = path.join(this.sandboxesDir, sandboxId);
    
    for (const file of files) {
      const filePath = path.join(sandboxPath, file.path);
      const fileDir = path.dirname(filePath);
      await fs.mkdir(fileDir, { recursive: true });
      await fs.writeFile(filePath, file.content, 'utf-8');
    }
  }

  private async readDirectoryRecursive(dirPath: string, basePath: string): Promise<SandboxFile[]> {
    const files: SandboxFile[] = [];
    const entries = await fs.readdir(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      const relativePath = path.relative(basePath, fullPath);

      if (entry.isDirectory()) {
        const subFiles = await this.readDirectoryRecursive(fullPath, basePath);
        files.push(...subFiles);
      } else {
        const content = await fs.readFile(fullPath, 'utf-8');
        files.push({
          name: entry.name,
          content,
          path: relativePath
        });
      }
    }

    return files;
  }

  private getDefaultFiles(): SandboxFile[] {
    return [
      {
        name: 'package.json',
        path: 'package.json',
        content: JSON.stringify({
          name: 'react-sandbox-app',
          version: '1.0.0',
          dependencies: {
            react: '^18.2.0',
            'react-dom': '^18.2.0'
          },
          devDependencies: {
            '@types/react': '^18.2.0',
            '@types/react-dom': '^18.2.0',
            typescript: '^5.2.2'
          }
        }, null, 2)
      },
      {
        name: 'index.tsx',
        path: 'src/index.tsx',
        content: `import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);`
      },
      {
        name: 'App.tsx',
        path: 'src/App.tsx',
        content: `import React, { useState } from 'react';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Hello React Sandbox!</h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
      <div style={{ marginTop: '20px' }}>
        <p>Edit this code in the editor to see changes!</p>
      </div>
    </div>
  );
};

export default App;`
      },
      {
        name: 'index.html',
        path: 'public/index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React Sandbox</title>
</head>
<body>
    <div id="root"></div>
</body>
</html>`
      }
    ];
  }
}