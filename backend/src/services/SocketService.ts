import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
import { AIService, AIGenerationRequest } from './AIService';
import { BuildService } from './BuildService';
import { FileManager } from './FileManager';
import { logger, createRequestLogger } from '../utils/logger';
import { v4 as uuidv4 } from 'uuid';

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  sessionId: string;
}

export interface SessionData {
  sessionId: string;
  sandboxId: string | null;
  messages: ChatMessage[];
  isGenerating: boolean;
}

export class SocketService {
  private io: SocketIOServer;
  private aiService: AIService;
  private buildService: BuildService;
  private fileManager: FileManager;
  private sessions: Map<string, SessionData> = new Map();

  constructor(server: HTTPServer) {
    this.io = new SocketIOServer(server, {
      cors: {
        origin: ["http://localhost:5173", "http://localhost:3000"], // Frontend URLs
        methods: ["GET", "POST"],
        credentials: true
      }
    });

    this.aiService = new AIService();
    this.buildService = new BuildService();
    this.fileManager = new FileManager();

    this.setupSocketHandlers();
    logger.info('SocketService initialized');
  }

  private setupSocketHandlers() {
    this.io.on('connection', (socket) => {
      const sessionId = uuidv4();
      const reqLogger = createRequestLogger(sessionId);
      
      reqLogger.info('Client connected', { 
        socketId: socket.id,
        sessionId 
      });

      // Initialize session
      this.sessions.set(socket.id, {
        sessionId,
        sandboxId: null,
        messages: [],
        isGenerating: false
      });

      // Send session info to client
      socket.emit('session:initialized', { sessionId });

      // Handle initial app generation
      socket.on('app:generate', async (data: { prompt: string }) => {
        await this.handleAppGeneration(socket, data.prompt, true);
      });

      // Handle chat messages for app modification
      socket.on('chat:message', async (data: { message: string }) => {
        await this.handleChatMessage(socket, data.message);
      });

      // Handle new app request
      socket.on('app:new', async () => {
        await this.handleNewApp(socket);
      });

      // Handle disconnect
      socket.on('disconnect', () => {
        reqLogger.info('Client disconnected', { 
          socketId: socket.id 
        });
        this.sessions.delete(socket.id);
      });
    });
  }

  private async handleAppGeneration(socket: any, prompt: string, isInitial: boolean) {
    const session = this.sessions.get(socket.id);
    if (!session) return;

    const reqLogger = createRequestLogger(session.sessionId);
    reqLogger.info('Starting app generation', { 
      isInitial, 
      promptLength: prompt.length 
    });

    try {
      // Set generating state
      session.isGenerating = true;
      socket.emit('generation:started', { 
        message: isInitial ? 'Creating your React app...' : 'Updating your app...' 
      });

      // Add user message to chat
      const userMessage: ChatMessage = {
        id: uuidv4(),
        type: 'user',
        content: prompt,
        timestamp: new Date(),
        sessionId: session.sessionId
      };
      session.messages.push(userMessage);
      socket.emit('chat:message', userMessage);

      // Create sandbox if this is initial generation
      if (isInitial || !session.sandboxId) {
        reqLogger.info('Creating new sandbox');
        socket.emit('generation:status', { message: 'Creating sandbox environment...' });
        
        const sandboxId = uuidv4();
        await this.fileManager.createSandbox(sandboxId);
        session.sandboxId = sandboxId;
        
        reqLogger.info('Sandbox created', { sandboxId });
      }

      // Get existing files if this is a modification
      let existingFiles;
      if (!isInitial && session.sandboxId) {
        reqLogger.info('Loading existing files for modification');
        socket.emit('generation:status', { message: 'Loading existing files...' });
        existingFiles = await this.fileManager.getSandboxFiles(session.sandboxId);
      }

      // Generate with AI
      socket.emit('generation:status', { message: 'AI is generating your code...' });
      
      const aiRequest: AIGenerationRequest = {
        prompt,
        sessionId: session.sessionId,
        isInitial,
        existingFiles
      };

      const aiResponse = await this.aiService.generateReactApp(aiRequest);

      if (!aiResponse.success || !aiResponse.files) {
        throw new Error(aiResponse.error || 'AI generation failed');
      }

      reqLogger.info('AI generation completed', { 
        filesCount: aiResponse.files.length 
      });

      // Update sandbox files
      socket.emit('generation:status', { message: 'Updating sandbox files...' });
      await this.fileManager.updateSandboxFiles(session.sandboxId!, aiResponse.files);

      // Build the app
      socket.emit('generation:status', { message: 'Building your app...' });
      const buildResult = await this.buildService.buildSandbox(session.sandboxId!);

      if (!buildResult.success) {
        throw new Error(buildResult.error || 'Build failed');
      }

      reqLogger.info('Build completed successfully');

      // Add assistant response to chat
      const assistantMessage: ChatMessage = {
        id: uuidv4(),
        type: 'assistant',
        content: isInitial 
          ? "Great! I've created your React app based on your request. You can see the preview on the right. Feel free to ask me to modify or enhance the app!"
          : "Perfect! I've updated your app based on your request. The changes are now live in the preview!",
        timestamp: new Date(),
        sessionId: session.sessionId
      };
      session.messages.push(assistantMessage);

      // Send success response
      socket.emit('generation:completed', {
        success: true,
        sandboxId: session.sandboxId,
        previewUrl: `http://localhost:3001/api/sandbox/${session.sandboxId}/preview`,
        files: aiResponse.files,
        message: assistantMessage
      });

      reqLogger.info('App generation completed successfully');

    } catch (error) {
      reqLogger.error('App generation failed', { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });

      // Add error message to chat
      const errorMessage: ChatMessage = {
        id: uuidv4(),
        type: 'system',
        content: `Sorry, I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`,
        timestamp: new Date(),
        sessionId: session.sessionId
      };
      session.messages.push(errorMessage);

      socket.emit('generation:failed', {
        error: error instanceof Error ? error.message : 'Generation failed',
        message: errorMessage
      });
    } finally {
      session.isGenerating = false;
    }
  }

  private async handleChatMessage(socket: any, message: string) {
    const session = this.sessions.get(socket.id);
    if (!session || !session.sandboxId) {
      socket.emit('chat:error', { error: 'No active session or sandbox' });
      return;
    }

    await this.handleAppGeneration(socket, message, false);
  }

  private async handleNewApp(socket: any) {
    const session = this.sessions.get(socket.id);
    if (!session) return;

    const reqLogger = createRequestLogger(session.sessionId);
    reqLogger.info('Creating new app session');

    // Reset session
    session.sandboxId = null;
    session.messages = [];
    session.isGenerating = false;

    socket.emit('app:reset', { 
      message: 'Ready to create a new app!' 
    });

    reqLogger.info('New app session created');
  }

  public getIO(): SocketIOServer {
    return this.io;
  }
}
