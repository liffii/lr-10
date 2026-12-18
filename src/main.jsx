import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import App from './App';
import './styles/variables.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <FinanceProvider>
        <App />
      </FinanceProvider>
    </HashRouter>
  </StrictMode>
);
