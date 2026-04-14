import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ShieldCheck, Mail, Phone } from 'lucide-react';
import Button from './Button';

interface ExpressInterestModalProps {
  isOpen: boolean;
  onClose: () => void;
  collabTitle: string;
}

export default function ExpressInterestModal({ isOpen, onClose, collabTitle }: ExpressInterestModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [shareContact, setShareContact] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
      setTimeout(() => setIsSubmitted(false), 300); // Reset after close animation
    }, 2000);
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
            className="relative w-full max-w-md glass-panel p-8 rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
          >
            {!isSubmitted && (
              <button 
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10" 
                onClick={onClose}
              >
                <X size={24} />
              </button>
            )}

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Interest Expressed!</h3>
                <p className="text-slate-400 text-sm">The creator has been notified and will review your profile.</p>
              </motion.div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">Express Interest</h2>
                  <p className="text-slate-400 text-sm">You are expressing interest in collaborating on <strong className="text-white">"{collabTitle}"</strong>.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Message to Creator</label>
                    <textarea 
                      rows={3}
                      placeholder="Why are you a good fit? What excites you about this project?" 
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors resize-none"
                      required
                    />
                  </div>

                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <div className="relative flex items-center justify-center mt-0.5">
                        <input 
                          type="checkbox" 
                          className="peer appearance-none w-5 h-5 border-2 border-slate-600 rounded bg-slate-900 checked:bg-orange-500 checked:border-orange-500 transition-colors cursor-pointer"
                          checked={shareContact}
                          onChange={(e) => setShareContact(e.target.checked)}
                        />
                        <CheckCircle2 size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Share contact details</p>
                        <p className="text-xs text-slate-400 mt-1">Allow the creator to contact you via email or phone.</p>
                      </div>
                    </label>

                    <AnimatePresence>
                      {shareContact && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 space-y-3">
                            <div className="relative">
                              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                              <input type="email" placeholder="Your Email" className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-orange-500 outline-none" required={shareContact} />
                            </div>
                            <div className="relative">
                              <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                              <input type="tel" placeholder="Your Phone (Optional)" className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-orange-500 outline-none" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <ShieldCheck size={14} className="text-blue-400 shrink-0" />
                    <span>Your profile will be shared with the creator. We protect your privacy.</span>
                  </div>

                  <Button type="submit" variant="primary" className="w-full py-3.5">
                    Confirm Interest
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
