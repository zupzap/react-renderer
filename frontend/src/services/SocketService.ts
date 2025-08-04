import { io, Socket } from 'socket.io-client';

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  sessionId: string;
}

export interface SandboxFile {
  name: string;
  content: string;
  path: string;
}

export interface GenerationStatus {
  message: string;
}

export interface GenerationResult {
  success: boolean;
  sandboxId?: string;
  previewUrl?: string;
  files?: SandboxFile[];
  message?: ChatMessage;
  error?: string;
}

export class SocketService {
  private socket: Socket;
  private sessionId: string | null = null;

  constructor() {
    this.socket = io('http://localhost:3001', {
      autoConnect: false
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.socket.on('session:initialized', (data: { sessionId: string }) => {
      this.sessionId = data.sessionId;
      console.log('Session initialized:', data.sessionId);
    });

    this.socket.on('connect', () => {
      console.log('Connected to server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.socket.connected) {
        resolve();
        return;
      }

      this.socket.connect();

      const timeout = setTimeout(() => {
        reject(new Error('Connection timeout'));
      }, 5000);

      this.socket.once('connect', () => {
        clearTimeout(timeout);
        resolve();
      });

      this.socket.once('connect_error', (error) => {
        clearTimeout(timeout);
        reject(error);
      });
    });
  }

  disconnect() {
    this.socket.disconnect();
  }

  // Generate initial app from prompt
  generateApp(
    prompt: string,
    onStatusUpdate?: (status: GenerationStatus) => void,
    onMessage?: (message: ChatMessage) => void
  ): Promise<GenerationResult> {
    return new Promise((resolve, reject) => {
      // Set up event listeners
      const handleStatusUpdate = (status: GenerationStatus) => {
        if (onStatusUpdate) onStatusUpdate(status);
      };

      const handleMessage = (message: ChatMessage) => {
        if (onMessage) onMessage(message);
      };

      const handleCompleted = (result: GenerationResult) => {
        // Clean up listeners
        this.socket.off('generation:status', handleStatusUpdate);
        this.socket.off('chat:message', handleMessage);
        this.socket.off('generation:completed', handleCompleted);
        this.socket.off('generation:failed', handleFailed);
        
        resolve(result);
      };

      const handleFailed = (result: { error: string; message?: ChatMessage }) => {
        // Clean up listeners
        this.socket.off('generation:status', handleStatusUpdate);
        this.socket.off('chat:message', handleMessage);
        this.socket.off('generation:completed', handleCompleted);
        this.socket.off('generation:failed', handleFailed);
        
        if (onMessage && result.message) {
          onMessage(result.message);
        }
        
        resolve({
          success: false,
          error: result.error
        });
      };

      // Register listeners
      this.socket.on('generation:status', handleStatusUpdate);
      this.socket.on('chat:message', handleMessage);
      this.socket.on('generation:completed', handleCompleted);
      this.socket.on('generation:failed', handleFailed);

      // Send generation request
      this.socket.emit('app:generate', { prompt });

      // Set timeout
      setTimeout(() => {
        // Clean up listeners
        this.socket.off('generation:status', handleStatusUpdate);
        this.socket.off('chat:message', handleMessage);
        this.socket.off('generation:completed', handleCompleted);
        this.socket.off('generation:failed', handleFailed);
        
        reject(new Error('Generation timeout'));
      }, 120000); // 2 minutes timeout
    });
  }

  // Send chat message for app modification
  sendChatMessage(
    message: string,
    onStatusUpdate?: (status: GenerationStatus) => void,
    onMessage?: (message: ChatMessage) => void
  ): Promise<GenerationResult> {
    return new Promise((resolve, reject) => {
      // Set up event listeners
      const handleStatusUpdate = (status: GenerationStatus) => {
        if (onStatusUpdate) onStatusUpdate(status);
      };

      const handleMessage = (message: ChatMessage) => {
        if (onMessage) onMessage(message);
      };

      const handleCompleted = (result: GenerationResult) => {
        // Clean up listeners
        this.socket.off('generation:status', handleStatusUpdate);
        this.socket.off('chat:message', handleMessage);
        this.socket.off('generation:completed', handleCompleted);
        this.socket.off('generation:failed', handleFailed);
        
        resolve(result);
      };

      const handleFailed = (result: { error: string; message?: ChatMessage }) => {
        // Clean up listeners
        this.socket.off('generation:status', handleStatusUpdate);
        this.socket.off('chat:message', handleMessage);
        this.socket.off('generation:completed', handleCompleted);
        this.socket.off('generation:failed', handleFailed);
        
        if (onMessage && result.message) {
          onMessage(result.message);
        }
        
        resolve({
          success: false,
          error: result.error
        });
      };

      // Register listeners
      this.socket.on('generation:status', handleStatusUpdate);
      this.socket.on('chat:message', handleMessage);
      this.socket.on('generation:completed', handleCompleted);
      this.socket.on('generation:failed', handleFailed);

      // Send chat message
      this.socket.emit('chat:message', { message });

      // Set timeout
      setTimeout(() => {
        // Clean up listeners
        this.socket.off('generation:status', handleStatusUpdate);
        this.socket.off('chat:message', handleMessage);
        this.socket.off('generation:completed', handleCompleted);
        this.socket.off('generation:failed', handleFailed);
        
        reject(new Error('Chat message timeout'));
      }, 120000); // 2 minutes timeout
    });
  }

  // Request new app
  requestNewApp(): Promise<void> {
    return new Promise((resolve) => {
      const handleReset = () => {
        this.socket.off('app:reset', handleReset);
        resolve();
      };

      this.socket.on('app:reset', handleReset);
      this.socket.emit('app:new');

      // Fallback timeout
      setTimeout(() => {
        this.socket.off('app:reset', handleReset);
        resolve();
      }, 5000);
    });
  }

  getSessionId(): string | null {
    return this.sessionId;
  }

  isConnected(): boolean {
    return this.socket.connected;
  }
}
