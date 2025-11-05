import React from 'react';
import { createRoot } from 'react-dom/client';
import ReactDOM from 'react-dom'; // Adicione esta linha
import App from './components/App';

const rootElement = document.getElementById('root');

if (createRoot) {
  createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  ReactDOM.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
    rootElement
  );
}
