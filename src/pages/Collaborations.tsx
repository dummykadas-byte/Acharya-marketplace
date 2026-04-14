import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Filter, Users, Sparkles, Clock, ArrowRight, Plus } from 'lucide-react';
import Button from '../components/Button';
import CreateCollabModal from '../components/CreateCollabModal';

export default function Collaborations() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const collabs = [
    {
      id: 'c1',
      title: 'Building a 2D Indie Metroidvania',
      description: 'Looking for a pixel artist and sound designer to collaborate on a dark fantasy metroidvania. I have the core engine built in Unity. Revenue share upon release.',
      skills: ['Pixel Art', 'Sound Design', 'Unity'],
      type: 'Long-term Partnership',
      interested: 8,
      postedBy: { name: 'David Kim', avatar: 'https://picsum.photos/seed/david/100/100' },
      timeAgo: '2h ago'
    },
    {
      id: 'c2',
      title: 'Need UI/UX for a Student Productivity App',
      description: 'I am a backend developer building a task manager for students. Need a designer to create a clean, modern interface. Great for portfolio building!',
      skills: ['UI/UX Design', 'Figma'],
      type: 'Short-term Project',
      interested: 14,
      postedBy: { name: 'Sarah Miller', avatar: 'https://picsum.photos/seed/sarah/100/100' },
      timeAgo: '5h ago'
    },
    {
      id: 'c3',
      title: 'Hackathon Team: AI Video Generator',
      description: 'Joining the upcoming Global AI Hackathon. Need a frontend dev (React) and someone good with prompt engineering. Let\'s win this!',
      skills: ['React', 'AI/ML', 'Frontend'],
      type: 'Hackathon Team',
      interested: 5,
      postedBy: { name: 'Alex Chen', avatar: 'https://picsum.photos/seed/alex/100/100' },
      timeAgo: '1d ago'
    },
    {
      id: 'c4',
      title: 'Looking for a Co-host for Tech Podcast',
      description: 'Starting a podcast about student tech startups. Need a co-host who is passionate about tech news and has good audio equipment.',
      skills: ['Public Speaking', 'Audio Editing'],
      type: 'Long-term Partnership',
      interested: 3,
      postedBy: { name: 'Emma Watson', avatar: 'https://picsum.photos/seed/emma/100/100' },
      timeAgo: '2d ago'
    }
  ];

  const filteredCollabs = collabs.filter(collab => {
    const matchesFilter = activeFilter === 'All' || collab.type.includes(activeFilter) || collab.skills.includes(activeFilter);
    const matchesSearch = collab.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          collab.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden mb-12 bg-blue-900/20 border border-blue-500/20 p-10 md:p-16 text-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
          {/* Animated Connection Lines (Simulated with CSS) */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Find Your People. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Build Something Together.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg text-slate-300 mb-10"
          >
            The Collaboration Hub is where ideas meet execution. Find partners with complementary skills, join exciting projects, and grow your portfolio.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="primary" className="px-8 py-4 text-base w-full sm:w-auto" onClick={() => setIsCreateModalOpen(true)}>
              <Users size={20} /> Start a Collaboration
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
          <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2 w-full md:w-auto">
            {['All', 'Short-term Project', 'Long-term Partnership', 'Hackathon Team', 'React', 'Design'].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter 
                    ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search skills, projects..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-full pl-11 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Feed */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCollabs.map((collab, i) => (
            <motion.div 
              key={collab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl flex flex-col h-full hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 border border-white/5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  {collab.type}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock size={12} className="shrink-0" /> {collab.timeAgo}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 break-words">{collab.title}</h3>
              <p className="text-sm text-slate-400 mb-6 line-clamp-3 flex-grow">{collab.description}</p>
              
              <div className="mb-6">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {collab.skills.map(skill => (
                    <span key={skill} className="text-xs font-medium text-slate-300 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700/50">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-700/50 mt-auto">
                <div className="flex items-center gap-2">
                  <img src={collab.postedBy.avatar} alt={collab.postedBy.name} className="w-8 h-8 rounded-full border border-slate-600" referrerPolicy="no-referrer" />
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-white">{collab.postedBy.name}</span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Users size={10} className="text-orange-400" /> {collab.interested} interested
                    </span>
                  </div>
                </div>
                <Link to={`/collaboration/${collab.id}`}>
                  <Button variant="glass" className="px-4 py-2 text-xs group">
                    View Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredCollabs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-slate-400">No collaborations found matching your criteria.</p>
          </div>
        )}
      </div>

      <CreateCollabModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
}
