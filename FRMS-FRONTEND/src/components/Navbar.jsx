import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, Plus } from 'lucide-react';
import Button from './ui/Button';

const Navbar = () => {
  const location = useLocation();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full px-6 py-4"
    >
      <div className="max-w-7xl mx-auto bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full px-6 py-3 flex justify-between items-center shadow-2xl">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <Film className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            BENNIQ<span className="text-neutral-500 font-light">STUDIO</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className={`text-sm font-medium tracking-widest uppercase hover:text-white transition-colors ${location.pathname === '/' ? 'text-white' : 'text-neutral-500'}`}>
            Dashboard
          </Link>
          <Link to="/add" className="no-underline">
            <Button variant="primary" className="!py-2 !px-5 !text-sm">
              <Plus className="w-4 h-4" /> New Record
            </Button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
