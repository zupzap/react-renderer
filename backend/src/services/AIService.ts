import { GoogleGenAI } from '@google/genai';
import { logger } from '../utils/logger';
import { classifyPrompt, getPrompt } from '../prompts';
import { validateGeneratedCode } from '../utils/codeValidator';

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

    try {
      // Classify the prompt to get the right specialist
      const promptType = classifyPrompt(prompt);
      logger.info('Prompt classified', { sessionId, promptType });
      
      // Get specialized prompt
      let systemPrompt = getPrompt(promptType, prompt, isInitial);

      // Add existing files if this is a modification
      if (!isInitial && existingFiles && existingFiles.length > 0) {
        const existingFilesText = existingFiles.map(f => `${f.path}:\n${f.content}`).join('\n\n---\n\n');
        systemPrompt += `\n\nEXISTING FILES:\n${existingFilesText}`;
      }

      // Call AI
      const result = await this.client.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: systemPrompt
      });

      const text = result.text || '';
      if (!text) {
        throw new Error('No response received from AI');
      }

      // Parse response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format from AI');
      }

      const parsedResponse = JSON.parse(jsonMatch[0]);
      if (!parsedResponse.files || !Array.isArray(parsedResponse.files)) {
        throw new Error('Invalid file structure in AI response');
      }

      // Add required files
      const files: SandboxFile[] = parsedResponse.files;
      const requiredFiles = [
        { path: 'src/index.tsx', content: `import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './index.css';\n\nconst container = document.getElementById('root');\nconst root = createRoot(container!);\nroot.render(<App />);` },
        { path: 'src/index.css', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;` },
        { path: 'package.json', content: JSON.stringify({ name: 'react-ai-generated-app', version: '1.0.0', dependencies: { react: '^18.2.0', 'react-dom': '^18.2.0' }, devDependencies: { '@types/react': '^18.2.0', '@types/react-dom': '^18.2.0', typescript: '^5.2.2', tailwindcss: '^3.3.6', autoprefixer: '^10.4.16', postcss: '^8.4.32' } }, null, 2) },
        { path: 'public/index.html', content: `<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>AI Generated React App</title>\n</head>\n<body>\n    <div id="root"></div>\n</body>\n</html>` }
      ];

      // Add missing required files
      for (const required of requiredFiles) {
        if (!files.find(f => f.path === required.path)) {
          files.push({
            name: required.path.split('/').pop() || '',
            path: required.path,
            content: required.content
          });
        }
      }

      // Validate generated code
      const validation = validateGeneratedCode(files);
      if (!validation.isValid) {
        logger.warn('Generated code has validation issues', { 
          sessionId, 
          errors: validation.errors 
        });
        // Log but don't fail - let webpack catch the real errors
      }

      return {
        success: true,
        files,
        sessionId
      };

    } catch (error) {
      logger.error('Error during AI generation', { sessionId, error });
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate React app',
        sessionId
      };
    }
  }
}
