import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, X, Bell, MessageSquare, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Button from './Button';

interface NavbarProps {
  onJoinClick: () => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, type: 'message', text: 'Alex Chen sent you a proposal for "Cinematic Trailer"', time: '2m ago', icon: <MessageSquare size={14} className="text-blue-400" /> },
    { id: 2, type: 'match', text: 'New highly relevant request matches your skills', time: '1h ago', icon: <Sparkles size={14} className="text-purple-400" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(236,72,153,0.5)] group-hover:shadow-[0_0_25px_rgba(236,72,153,0.7)] transition-shadow">
            A
          </div>
          <span className="font-display font-semibold text-xl tracking-tight text-white">
            Acharya Market
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Explore
          </Link>
          <Link to="/requests" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Opportunities
          </Link>
          <Link to="/collaborations" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Collaborations
          </Link>
          <button 
            onClick={onJoinClick}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Join
          </button>
          
          <div className="flex items-center gap-4 ml-4">
            <button className="p-2 rounded-full hover:bg-white/5 transition-colors text-slate-300 hover:text-white">
              <Search size={20} />
            </button>
            
            {/* Notifications Dropdown */}
            <div className="relative">
              <button 
                className="p-2 rounded-full hover:bg-white/5 transition-colors text-slate-300 hover:text-white relative"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse border border-[#0F172A]"></span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 glass-panel rounded-xl shadow-2xl border border-slate-700/50 overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/50">
                      <h3 className="font-bold text-white text-sm">Notifications</h3>
                      <button className="text-xs text-blue-400 hover:text-blue-300">Mark all read</button>
                    </div>
                    <div className="max-h-80 overflow-y-auto custom-scrollbar">
                      {notifications.map(notif => (
                        <div key={notif.id} className="p-4 border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors cursor-pointer flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                            {notif.icon}
                          </div>
                          <div>
                            <p className="text-sm text-slate-300 leading-snug">{notif.text}</p>
                            <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center bg-slate-900/50 hover:bg-slate-800/50 transition-colors cursor-pointer">
                      <span className="text-xs font-medium text-slate-400">View all notifications</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button 
              variant="primary"
              onClick={onJoinClick}
              className="px-5 py-2 text-sm"
            >
              Join Now
            </Button>
          </div>
        </div>

        <button 
          className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 w-full glass-panel border-b border-white/5 shadow-2xl"
          >
            <div className="flex flex-col gap-4 p-6">
              <Link 
                to="/" 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-2 py-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Explore
              </Link>
              <Link 
                to="/requests" 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-2 py-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Opportunities
              </Link>
              <Link 
                to="/collaborations" 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-2 py-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Collaborations
              </Link>
              <button 
                onClick={() => {
                  onJoinClick();
                  setIsMobileMenuOpen(false);
                }}
                className="text-left text-sm font-medium text-slate-300 hover:text-white transition-colors px-2 py-1"
              >
                Join
              </button>
              
              <div className="flex items-center gap-4 mt-2 px-2">
                <button className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700 transition-colors text-slate-300 hover:text-white">
                  <Search size={20} />
                </button>
                <Button 
                  variant="primary"
                  onClick={() => {
                    onJoinClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2 text-sm"
                >
                  Join Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
