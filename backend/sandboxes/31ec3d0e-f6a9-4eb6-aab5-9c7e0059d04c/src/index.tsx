import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Assuming index.css is configured for Tailwind CSS
import './index.css'; 

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
