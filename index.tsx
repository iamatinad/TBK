import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { SpinPage } from './pages/spin';
import { Routes, Route } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root')!);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<App />} />          {/* keeps all your current sections */}
        <Route path="/spin" element={<SpinPage />} />  {/* standalone spin page */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
