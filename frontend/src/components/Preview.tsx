import React from 'react';

interface PreviewProps {
  url: string | null;
}

export const Preview: React.FC<PreviewProps> = ({ url }) => {
  if (!url) {
    return (
      <div className="preview-container loading">
        Build your app to see the preview
      </div>
    );
  }

  return (
    <div className="preview-container">
      <iframe
        src={url}
        title="App Preview"
        sandbox="allow-scripts allow-same-origin allow-downloads allow-forms allow-popups allow-modals allow-pointer-lock allow-top-navigation allow-top-navigation-by-user-activation"
        className="preview-iframe"
      />
    </div>
  );
};