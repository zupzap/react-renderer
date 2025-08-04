import React from 'react';

interface PreviewProps {
  url: string | null;
}

export const Preview: React.FC<PreviewProps> = ({ url }) => {
  if (!url) {
    return (
      <div className="loading">
        Build your app to see the preview
      </div>
    );
  }

  return (
    <iframe
      src={url}
      title="App Preview"
      sandbox="allow-scripts allow-same-origin"
    />
  );
};