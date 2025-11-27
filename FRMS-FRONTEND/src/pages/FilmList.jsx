import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getFilms, deleteFilm } from '../services/api';
import Card from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const FilmList = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFilms();
  }, []);

  const fetchFilms = async () => {
    try {
      const data = await getFilms();
      setFilms(data);
    } catch (error) {
      console.error("Failed to fetch films", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        await deleteFilm(id);
        setFilms(films.filter(film => film.film_id !== id));
      } catch (error) {
        console.error("Failed to delete film", error);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loader2 className="w-10 h-10 text-violet-500 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-4"
        >
          Film Records
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-neutral-400 text-lg max-w-2xl"
        >
          Manage the studio's production pipeline. Track status, schedules, and archives in one liquid interface.
        </motion.p>
      </div>

      {films.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 border-dashed">
          <p className="text-neutral-500 text-xl">No records found. Start by adding a new film.</p>
        </div>
      ) : (
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {films.map((film) => (
              <Card 
                key={film.film_id} 
                film={film} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default FilmList;
