import React from 'react';
import { motion } from 'framer-motion';

const Input = ({ label, type = 'text', name, value, onChange, required = false, placeholder = '' }) => {
  return (
    <div className="relative mb-6 group">
      <label className="block text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 mb-2 group-focus-within:text-violet-400 transition-colors">
        {label}
      </label>
      <motion.input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full bg-white/5 border-b-2 border-white/10 px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all duration-300 rounded-t-lg"
        whileFocus={{ scale: 1.01 }}
      />
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500 group-focus-within:w-full" />
    </div>
  );
};

export default Input;
