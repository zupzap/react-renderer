import React, { useState, useEffect } from 'react';
import LandingPrompt from './components/LandingPrompt';
import WorkspaceView from './components/WorkspaceView';
import { SandboxFile, ChatMessage, SocketService, GenerationStatus } from './services/SocketService';

const App: React.FC = () => {
  const [sandboxId, setSandboxId] = useState<string | null>(null);
  const [files, setFiles] = useState<SandboxFile[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showLanding, setShowLanding] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const [isChatLoading, setIsChatLoading] = useState(false);
  const [socketService] = useState(() => new SocketService());

  const handlePromptSubmit = async (prompt: string) => {
    setIsGenerating(true);

    try {
      const result = await socketService.generateApp(
        prompt,
        (status: GenerationStatus) => {
          console.log('Generation status:', status.message);
        },
        (message: ChatMessage) => {
          if (message) {
            // Chat messages are handled by the ChatInterface component
            console.log('Received chat message:', message);
          }
        }
      );

      if (result.success && result.sandboxId && result.previewUrl && result.files) {
        setSandboxId(result.sandboxId);
        setPreviewUrl(result.previewUrl);
        setFiles(result.files);
        setShowLanding(false);

        // Result message is handled by the ChatInterface component
      } else {
        console.error('Generation failed:', result.error);
      }
    } catch (error) {
      console.error('Error generating app:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleChatMessage = async (message: string) => {
    if (!sandboxId) return;

    setIsChatLoading(true);

    try {
      const result = await socketService.sendChatMessage(
        message,
        (status: GenerationStatus) => {
          console.log('Chat status:', status.message);
        },
        (message: ChatMessage) => {
          if (message) {
            // Result message is handled by the ChatInterface component
            console.log('Received chat message:', message);
          }
        }
      );

      if (result.success && result.files) {
        setFiles(result.files);

        // Result message is handled by the ChatInterface component
      } else {
        console.error('Chat message failed:', result.error);
      }
    } catch (error) {
      console.error('Error processing chat message:', error);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleNewApp = async () => {
    try {
      await socketService.requestNewApp();
      setShowLanding(true);
      setFiles([]);
      setSandboxId(null);
      setPreviewUrl(null);

    } catch (error) {
      console.error('Error creating new app:', error);
    }
  };

  useEffect(() => {
    // Connect to WebSocket on component mount
    const connectSocket = async () => {
      try {
        await socketService.connect();
        console.log('WebSocket connected successfully');
      } catch (error) {
        console.error('Failed to connect to WebSocket:', error);
      }
    };

    connectSocket();

    // Cleanup on unmount
    return () => {
      socketService.disconnect();
    };
  }, [socketService]);

  return (
    <div className="app">
      {showLanding ? (
        <LandingPrompt 
          onSubmit={handlePromptSubmit} 
          isLoading={isGenerating}
        />
      ) : (
        <WorkspaceView
          files={files}
          previewUrl={previewUrl}
          onChatMessage={handleChatMessage}
          onNewApp={handleNewApp}
          isLoading={isChatLoading}
        />
      )}
    </div>
  );
};

export default App;