import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Builder from './pages/Builder';
import ProfilePage from './pages/ProfilePage';
import NotFound from './pages/NotFound';
import { ResumeProvider } from './context/ResumeContext';

export default function App() {
  return (
    <Router>
      <ResumeProvider>
        <div style={{
          minHeight: '100vh',
          width: '100%',
          background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 50%, #fdf2f8 100%)',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <Routes>
            <Route path="/" element={<Builder />} />
            <Route path="/profile/:id" element={<ProfilePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </ResumeProvider>
    </Router>
  );
}
