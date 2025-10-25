import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/AppContext';
import Layout from './components/Layout';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Upload from './pages/Upload';
import Measurements from './pages/Measurements';
import Viewer3D from './pages/Viewer3D';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
            <Route path="upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
            <Route path="measurements" element={<ProtectedRoute><Measurements /></ProtectedRoute>} />
            <Route path="3d-viewer" element={<ProtectedRoute><Viewer3D /></ProtectedRoute>} />
            <Route path="finishes" element={<ProtectedRoute><div>Finishes - Coming Soon</div></ProtectedRoute>} />
            <Route path="reports" element={<ProtectedRoute><div>Reports - Coming Soon</div></ProtectedRoute>} />
            <Route path="subscription" element={<ProtectedRoute><div>Subscription - Coming Soon</div></ProtectedRoute>} />
            <Route path="ai-assistant" element={<ProtectedRoute><div>AI Assistant - Coming Soon</div></ProtectedRoute>} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  
  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

export default App;