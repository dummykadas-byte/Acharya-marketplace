import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Sparkles, Users, Calendar, Send } from 'lucide-react';
import Button from './Button';

interface CreateCollabModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateCollabModal({ isOpen, onClose }: CreateCollabModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skills: '',
    type: 'Short-term Project',
    expectations: ''
  });

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      onClose();
      setStep(1);
      setFormData({ title: '', description: '', skills: '', type: 'Short-term Project', expectations: '' });
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-[rgba(11,18,32,0.85)] backdrop-blur-md" 
            onClick={onClose} 
          />
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.95, opacity: 0, y: 20 }} 
            className="relative w-full max-w-2xl glass-panel p-8 rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
          >
            <button 
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10" 
              onClick={onClose}
            >
              <X size={24} />
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                <Users className="text-orange-400" /> Start a Collaboration
              </h2>
              <p className="text-slate-400 text-sm">Find the perfect partner to bring your idea to life.</p>
              
              <div className="mt-6 flex gap-2">
                <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-orange-500' : 'bg-slate-700'}`} />
                <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${step >= 2 ? 'bg-orange-500' : 'bg-slate-700'}`} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {step === 1 ? (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Project Title</label>
                      <input 
                        type="text" 
                        placeholder="e.g., Building a 2D Indie Game" 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Project Description</label>
                      <textarea 
                        rows={4}
                        placeholder="What are you building? What's the vision?" 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sparkles size={14} /> Required Skills
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g., Unity, Pixel Art, Sound Design" 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                        value={formData.skills}
                        onChange={e => setFormData({...formData, skills: e.target.value})}
                        required
                      />
                      <div className="flex gap-2 mt-2">
                        {['Frontend Dev', 'UI/UX Design', 'Video Editing', '3D Modeling'].map(suggestion => (
                          <span 
                            key={suggestion} 
                            className="text-[10px] px-2 py-1 bg-slate-800 rounded-md text-slate-400 cursor-pointer hover:bg-slate-700 hover:text-white transition-colors"
                            onClick={() => setFormData({...formData, skills: formData.skills ? `${formData.skills}, ${suggestion}` : suggestion})}
                          >
                            {suggestion}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 flex justify-end">
                      <Button type="button" variant="primary" onClick={handleNext} className="px-8">
                        Next Step
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Calendar size={14} /> Collaboration Type
                      </label>
                      <select 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                        value={formData.type}
                        onChange={e => setFormData({...formData, type: e.target.value})}
                      >
                        <option>Short-term Project</option>
                        <option>Long-term Partnership</option>
                        <option>Hackathon Team</option>
                        <option>Open Source Contribution</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Expectations & Commitment</label>
                      <textarea 
                        rows={3}
                        placeholder="e.g., 10 hours/week, equity split, portfolio building..." 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        value={formData.expectations}
                        onChange={e => setFormData({...formData, expectations: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Upload size={14} /> Reference Materials (Optional)
                      </label>
                      <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-500/5 transition-colors cursor-pointer">
                        <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                        <p className="text-sm text-slate-300 font-medium">Upload sketches, docs, or moodboards</p>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <Button type="button" variant="glass" onClick={handleBack} className="px-6">
                        Back
                      </Button>
                      <Button type="submit" variant="primary" className="px-8">
                        Post Collaboration <Send size={16} />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
