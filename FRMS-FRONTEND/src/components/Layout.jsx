import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-violet-500/30 selection:text-violet-200 overflow-x-hidden">
      {/* Ambient Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-900/20 rounded-full blur-[120px]" />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {children}
      </main>

      <footer className="relative z-10 py-8 text-center">
        <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm">
          <p className="text-[10px] font-bold tracking-[0.3em] text-neutral-600 uppercase">
            Built by Mugisha Patrick
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
