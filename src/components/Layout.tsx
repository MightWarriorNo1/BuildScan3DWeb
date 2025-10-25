import React from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import { useApp } from '../context/AppContext';

const Layout = () => {
  const { state } = useApp();

  if (!state.isAuthenticated) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <main className="lg:pl-72">
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;