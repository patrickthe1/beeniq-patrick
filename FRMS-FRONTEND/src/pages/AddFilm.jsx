import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { createFilm } from '../services/api';
import { useNavigate } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Save, ArrowLeft } from 'lucide-react';

const AddFilm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    director: '',
    duration: '',
    recording_date: '',
    status: 'In Production'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFilm(formData);
      navigate('/');
    } catch (error) {
      console.error("Failed to create film", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Button variant="ghost" onClick={() => navigate('/')} className="mb-8 !pl-0">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-white mb-8 tracking-tight">New Production Record</h2>

        <form onSubmit={handleSubmit}>
          <Input 
            label="Film Title" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            required 
            placeholder="e.g. The Midnight Sky"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Category" 
              name="category" 
              value={formData.category} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Documentary"
            />
            <Input 
              label="Director" 
              name="director" 
              value={formData.director} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Jane Doe"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Duration (Minutes)" 
              type="number"
              name="duration" 
              value={formData.duration} 
              onChange={handleChange} 
              required 
              placeholder="120"
            />
            <Input 
              label="Recording Date" 
              type="date"
              name="recording_date" 
              value={formData.recording_date} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="mb-10">
            <label className="block text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 mb-4">
              Production Status
            </label>
            <div className="flex gap-4">
              {['In Production', 'Editing', 'Completed'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFormData({ ...formData, status })}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                    formData.status === status 
                      ? 'bg-violet-500 text-white border-violet-500 shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)]' 
                      : 'bg-white/5 text-neutral-400 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full">
            <Save className="w-4 h-4" /> Save Record
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddFilm;
