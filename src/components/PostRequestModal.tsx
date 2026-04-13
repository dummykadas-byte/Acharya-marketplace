import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, Sparkles, Calendar, DollarSign, Tag, Send } from 'lucide-react';
import Button from './Button';

interface PostRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PostRequestModal({ isOpen, onClose }: PostRequestModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    skill: '',
    description: '',
    budget: '',
    deadline: ''
  });

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      onClose();
      setStep(1);
      setFormData({ title: '', skill: '', description: '', budget: '', deadline: '' });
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
                <Sparkles className="text-pink-400" /> Post a Skill Request
              </h2>
              <p className="text-slate-400 text-sm">Can't find what you need? Let the right creators come to you.</p>
              
              {/* Progress Bar */}
              <div className="mt-6 flex gap-2">
                <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-blue-500' : 'bg-slate-700'}`} />
                <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${step >= 2 ? 'bg-blue-500' : 'bg-slate-700'}`} />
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
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Tag size={14} /> Request Title
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g., Need a 3D Animator for a 10s product reveal" 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sparkles size={14} /> Primary Skill Needed
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g., 3D Animation, React Native, Copywriting" 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                        value={formData.skill}
                        onChange={e => setFormData({...formData, skill: e.target.value})}
                        required
                      />
                      <div className="flex gap-2 mt-2">
                        {['Video Editing', 'UI/UX Design', 'Web Dev'].map(suggestion => (
                          <span 
                            key={suggestion} 
                            className="text-[10px] px-2 py-1 bg-slate-800 rounded-md text-slate-400 cursor-pointer hover:bg-slate-700 hover:text-white transition-colors"
                            onClick={() => setFormData({...formData, skill: suggestion})}
                          >
                            {suggestion}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Detailed Description</label>
                      <textarea 
                        rows={4}
                        placeholder="Describe your project, goals, and specific requirements..." 
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        required
                      />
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
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                          <DollarSign size={14} /> Budget Range
                        </label>
                        <select 
                          className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                          value={formData.budget}
                          onChange={e => setFormData({...formData, budget: e.target.value})}
                          required
                        >
                          <option value="" disabled>Select budget</option>
                          <option value="<$100">Under $100</option>
                          <option value="$100-$500">$100 - $500</option>
                          <option value="$500-$1000">$500 - $1,000</option>
                          <option value="$1000+">$1,000+</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                          <Calendar size={14} /> Deadline
                        </label>
                        <input 
                          type="date" 
                          className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                          value={formData.deadline}
                          onChange={e => setFormData({...formData, deadline: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Upload size={14} /> Reference Files (Optional)
                      </label>
                      <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-500/5 transition-colors cursor-pointer">
                        <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                        <p className="text-sm text-slate-300 font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG, or MP4 (max. 50MB)</p>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <Button type="button" variant="glass" onClick={handleBack} className="px-6">
                        Back
                      </Button>
                      <Button type="submit" variant="primary" className="px-8">
                        Post Request <Send size={16} />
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
