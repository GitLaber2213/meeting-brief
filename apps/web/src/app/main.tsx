import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MeetingPage } from '../pages/meeting';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MeetingPage />
  </StrictMode>,
);
