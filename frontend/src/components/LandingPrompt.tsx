import React, { useState } from 'react';

interface LandingPromptProps {
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
}

const LandingPrompt: React.FC<LandingPromptProps> = ({ onSubmit, isLoading = false }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt.trim());
    }
  };

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1 className="landing-title">
          Build something ❤️ with React
        </h1>
        <p className="landing-subtitle">
          Create apps and websites by chatting with AI
        </p>
        
        <form onSubmit={handleSubmit} className="prompt-form">
          <div className="prompt-input-container">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask React AI to create it!"
              className="prompt-input"
              rows={4}
              disabled={isLoading}
            />
            <button 
              type="submit" 
              className="submit-button"
              disabled={!prompt.trim() || isLoading}
            >
              {isLoading ? (
                <span className="loading-spinner">⏳</span>
              ) : (
                <span className="submit-icon">✨</span>
              )}
            </button>
          </div>
        </form>
        
        <div className="example-prompts">
          <p className="example-title">Try these examples:</p>
          <div className="example-buttons">
            <button 
              className="example-button"
              onClick={() => setPrompt('Create a todo app with dark mode toggle')}
              disabled={isLoading}
            >
              Todo app with dark mode
            </button>
            <button 
              className="example-button"
              onClick={() => setPrompt('Build a weather dashboard with beautiful cards')}
              disabled={isLoading}
            >
              Weather dashboard
            </button>
            <button 
              className="example-button"
              onClick={() => setPrompt('Make a portfolio website with smooth animations')}
              disabled={isLoading}
            >
              Portfolio website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPrompt;
