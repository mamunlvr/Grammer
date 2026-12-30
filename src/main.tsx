import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from './utils/themeContext';
import { SettingsProvider } from './utils/settingsContext';
import { SettingsModal } from './components/SettingsModal';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <SettingsProvider>
      <App />
      <SettingsModal />
    </SettingsProvider>
  </ThemeProvider>,
);
