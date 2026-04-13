import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, Upload, CheckCircle } from 'lucide-react';
import Button from './Button';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0B1220]/85 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg glass-panel rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <h2 className="text-xl font-bold text-white">Join Acharya Market</h2>
              <p className="text-sm text-slate-400">Step {step} of {totalSteps}</p>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="h-1 w-full bg-slate-800">
            <motion.div 
              className="h-full gradient-bg"
              initial={{ width: '0%' }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto flex-grow custom-scrollbar">
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Basic Details</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Tagline</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" placeholder="e.g. Creative Video Editor" />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Your Skills</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Select Primary Skills</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['Video Editing', 'Graphic Design', 'Web Dev', 'Copywriting', 'Marketing', '3D Animation'].map(skill => (
                      <button key={skill} className="px-3 py-1.5 rounded-lg border border-slate-700 text-sm hover:border-blue-500 hover:text-blue-400 transition-colors">
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Experience Level</label>
                  <select className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-white appearance-none">
                    <option>Beginner (0-1 years)</option>
                    <option>Intermediate (1-3 years)</option>
                    <option>Expert (3+ years)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Portfolio Link</label>
                  <input type="url" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" placeholder="https://yourportfolio.com" />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Create Your First Gig</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Gig Title</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" placeholder="I will design a modern logo..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Starting Price ($)</label>
                  <input type="number" className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500" placeholder="50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Gig Thumbnail</label>
                  <div className="w-full h-32 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-blue-500 hover:text-blue-400 transition-colors cursor-pointer bg-slate-900/30">
                    <Upload size={24} className="mb-2" />
                    <span className="text-sm">Click to upload image</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">You're All Set!</h3>
                <p className="text-slate-400 mb-8 max-w-xs mx-auto">
                  Your profile has been generated and your first gig is ready to go live.
                </p>
                <div className="p-4 glass-panel rounded-xl text-left flex items-center gap-4 mb-6">
                  <img src="https://picsum.photos/seed/newuser/100/100" alt="Profile Preview" className="w-16 h-16 rounded-full" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-semibold text-white">John Doe</h4>
                    <p className="text-sm text-slate-400">Creative Video Editor</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-white/10 flex items-center justify-between bg-slate-900/50">
            {step > 1 && step < totalSteps ? (
              <Button variant="glass" onClick={prevStep} className="px-5 py-2.5">
                <ChevronLeft size={18} /> Back
              </Button>
            ) : (
              <div /> // Spacer
            )}
            
            {step < totalSteps ? (
              <Button variant="secondary" onClick={nextStep} className="px-6 py-2.5 ml-auto">
                Next Step <ChevronRight size={18} />
              </Button>
            ) : (
              <Button variant="primary" onClick={onClose} className="w-full px-6 py-3">
                Go to Dashboard
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
