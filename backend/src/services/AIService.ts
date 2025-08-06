import { GoogleGenAI } from '@google/genai';
import { logger } from '../utils/logger';

export interface SandboxFile {
  name: string;
  content: string;
  path: string;
}

export interface AIGenerationRequest {
  prompt: string;
  sessionId: string;
  isInitial: boolean;
  existingFiles?: SandboxFile[];
}

export interface AIGenerationResponse {
  success: boolean;
  files?: SandboxFile[];
  error?: string;
  sessionId: string;
}

export class AIService {
  private client: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY || '';
    if (!apiKey) {
      logger.warn('GEMINI_API_KEY not found in environment variables. AI features will not work.');
    }
    
    this.client = new GoogleGenAI({
      apiKey: apiKey
    });

    logger.info('AIService initialized', { hasApiKey: !!apiKey });
  }

  async generateReactApp(request: AIGenerationRequest): Promise<AIGenerationResponse> {
    const { prompt, sessionId, isInitial, existingFiles } = request;
    
    logger.info('Starting AI generation request', {
      sessionId,
      isInitial,
      promptLength: prompt.length,
      existingFilesCount: existingFiles?.length || 0
    });

    try {
      const systemPrompt = this.buildSystemPrompt(prompt, isInitial, existingFiles);
      
      logger.debug('Generated system prompt', {
        sessionId,
        systemPromptLength: systemPrompt.length
      });

      const result = await this.client.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: systemPrompt
      });
      
      const text = result.text || '';
      if (!text) {
        logger.error('No response received from AI', { sessionId });
        return {
          success: false,
          error: 'No response received from AI',
          sessionId
        };
      }

      logger.debug('AI response received', {
        sessionId,
        responseLength: text.length
      });

      // Parse the JSON response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        logger.error('Invalid response format from AI - no JSON found', {
          sessionId,
          responsePreview: text.substring(0, 200)
        });
        return {
          success: false,
          error: 'Invalid response format from AI',
          sessionId
        };
      }

      let parsedResponse;
      try {
        parsedResponse = JSON.parse(jsonMatch[0]);
      } catch (parseError) {
        logger.error('Failed to parse AI response JSON', {
          sessionId,
          error: parseError,
          jsonString: jsonMatch[0].substring(0, 200)
        });
        return {
          success: false,
          error: 'Failed to parse AI response',
          sessionId
        };
      }
      
      if (!parsedResponse.files || !Array.isArray(parsedResponse.files)) {
        logger.error('Invalid file structure in AI response', {
          sessionId,
          responseStructure: Object.keys(parsedResponse)
        });
        return {
          success: false,
          error: 'Invalid file structure in AI response',
          sessionId
        };
      }

      // Add required files that might be missing
      const files: SandboxFile[] = parsedResponse.files;
      const processedFiles = this.ensureRequiredFiles(files);
      
      logger.info('AI generation completed successfully', {
        sessionId,
        generatedFilesCount: processedFiles.length,
        fileNames: processedFiles.map(f => f.name)
      });

      return {
        success: true,
        files: processedFiles,
        sessionId
      };

    } catch (error) {
      logger.error('Error during AI generation', {
        sessionId,
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate React app',
        sessionId
      };
    }
  }

  private buildSystemPrompt(prompt: string, isInitial: boolean, existingFiles?: SandboxFile[]): string {
    const basePrompt = `You are an expert React developer. ${isInitial ? 'Generate a complete React application' : 'Modify the existing React application'} based on the user's request.

REQUIREMENTS:
- Create functional React components using TypeScript
- Use modern React hooks (useState, useEffect, etc.)
- Use Tailwind CSS for styling (it's already configured)
- Make it fully interactive and functional
- Include proper error handling where needed
- Make the UI beautiful, modern, and responsive
- Include proper accessibility attributes
- Use modern ES6+ syntax


CRITICAL CONSTRAINTS:
- Return ONLY valid JSON in the exact format specified below
- Use TypeScript with proper type annotations
- Use className instead of class
- Make sure all interactive elements work properly
- Do NOT use any undefined variables or references
- Do NOT include any markdown code blocks or formatting
- ENSURE ALL IMPORTS ARE PROPERLY DECLARED
- THIS APP MUST BUILD WITHOUT ERRORS - MAKE IT CORRECT
- All components must be properly exported
- Use descriptive variable and function names
- Event functions should be named with "handle" prefix (handleClick, handleSubmit, etc.)
- Implement accessibility features (tabindex, aria-label, etc.)
- Use early returns when possible for better readability


CODE QUALITY RULES:
- Keep components reusable and focused (single responsibility)
- Do not create monolithic components
- Use consts instead of functions where appropriate
- Follow React best practices and modern patterns
- Include proper TypeScript interfaces for props and state
- Handle loading and error states appropriately

Return the response as a JSON object with this exact structure:
{
  "files": [
    {
      "name": "App.tsx",
      "path": "src/App.tsx",
      "content": "// Complete React component code with proper imports and exports"
    },
    {
      "name": "index.tsx", 
      "path": "src/index.tsx",
      "content": "// Entry point code"
    }
  ]
}

EXAMPLE COMPONENT STRUCTURE:
\`\`\`typescript
import React, { useState } from 'react';

interface AppProps {
  // Define props if needed
}

const App: React.FC<AppProps> = () => {
  const [count, setCount] = useState<number>(0);
  
  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };
  
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">My App</h1>
      <button 
        onClick={handleIncrement}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        aria-label="Increment counter"
      >
        Count: {count}
      </button>
    </div>
  );
};

export default App;
\`\`\``;

    if (!isInitial && existingFiles && existingFiles.length > 0) {
      const existingFilesInfo = existingFiles.map(f => `${f.path}:\n${f.content}`).join('\n\n---\n\n');
      return `${basePrompt}

EXISTING FILES:
${existingFilesInfo}

USER REQUEST: ${prompt}

Please modify the existing files or add new ones as needed to fulfill the user's request.`;
    }

    return `${basePrompt}

USER REQUEST: ${prompt}`;
  }

  private ensureRequiredFiles(files: SandboxFile[]): SandboxFile[] {
    const processedFiles = [...files];

    // Ensure we have index.tsx
    if (!processedFiles.find(f => f.path === 'src/index.tsx')) {
      processedFiles.push({
        name: 'index.tsx',
        path: 'src/index.tsx',
        content: `import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);`
      });
    }

    // Ensure we have index.css
    if (!processedFiles.find(f => f.path === 'src/index.css')) {
      processedFiles.push({
        name: 'index.css',
        path: 'src/index.css',
        content: `@tailwind base;
@tailwind components;
@tailwind utilities;`
      });
    }

    // Ensure we have package.json
    if (!processedFiles.find(f => f.path === 'package.json')) {
      processedFiles.push({
        name: 'package.json',
        path: 'package.json',
        content: JSON.stringify({
          name: 'react-ai-generated-app',
          version: '1.0.0',
          dependencies: {
            react: '^18.2.0',
            'react-dom': '^18.2.0'
          },
          devDependencies: {
            '@types/react': '^18.2.0',
            '@types/react-dom': '^18.2.0',
            typescript: '^5.2.2',
            tailwindcss: '^3.3.6',
            autoprefixer: '^10.4.16',
            postcss: '^8.4.32'
          }
        }, null, 2)
      });
    }

    // Ensure we have index.html
    if (!processedFiles.find(f => f.path === 'public/index.html')) {
      processedFiles.push({
        name: 'index.html',
        path: 'public/index.html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Generated React App</title>
</head>
<body>
    <div id="root"></div>
</body>
</html>`
      });
    }

    return processedFiles;
  }
}
