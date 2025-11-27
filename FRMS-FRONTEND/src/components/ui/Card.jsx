import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Film, Edit2, Trash2 } from 'lucide-react';
import Button from './Button';

const Card = ({ film, onEdit, onDelete }) => {
  const statusColors = {
    'In Production': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    'Editing': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    'Completed': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
      className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 overflow-hidden transition-colors duration-300"
    >
      {/* Glow Effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl group-hover:bg-fuchsia-500/20 transition-colors duration-500" />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[film.status] || 'text-neutral-400 border-neutral-700'}`}>
            {film.status}
          </span>
          <Film className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors" />
        </div>

        <h3 className="text-2xl font-bold text-white mb-1 tracking-tight leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all">
          {film.title}
        </h3>
        <p className="text-sm text-neutral-400 font-medium tracking-wide mb-6 uppercase">{film.category}</p>

        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-3 text-neutral-500 text-sm">
            <div className="p-2 rounded-full bg-white/5">
              <Clock className="w-4 h-4" />
            </div>
            <span>{film.duration} mins</span>
          </div>
          <div className="flex items-center gap-3 text-neutral-500 text-sm">
            <div className="p-2 rounded-full bg-white/5">
              <Calendar className="w-4 h-4" />
            </div>
            <span>{new Date(film.recording_date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-3 text-neutral-500 text-sm">
             <div className="p-2 rounded-full bg-white/5">
              <span className="text-xs font-bold">DIR</span>
            </div>
            <span>{film.director}</span>
          </div>
        </div>

        <div className="flex gap-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <Button variant="primary" className="flex-1 !py-2 !text-sm" onClick={() => onEdit(film.film_id)}>
            <Edit2 className="w-4 h-4" /> Edit
          </Button>
          <Button variant="danger" className="!px-3 !py-2" onClick={() => onDelete(film.film_id)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Card;
