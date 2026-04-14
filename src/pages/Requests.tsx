import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Filter, Clock, DollarSign, Sparkles, ShieldCheck, ChevronRight, MessageSquare, Plus } from 'lucide-react';
import Button from '../components/Button';
import PostRequestModal from '../components/PostRequestModal';

export default function Requests() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const requests = [
    {
      id: 'r1',
      title: 'Need a cinematic trailer for an indie game',
      description: 'Looking for an experienced video editor to create a 60-second high-energy trailer using provided gameplay footage. Must have experience with sound design and pacing.',
      budget: '$500 - $1,000',
      deadline: 'In 7 days',
      urgency: 'High',
      skill: 'Video Editing',
      tags: ['Gaming', 'Trailer', 'Sound Design'],
      requester: { name: 'Pixel Studios', verified: true, avatar: 'https://picsum.photos/seed/pixel/100/100' },
      matchScore: 95,
      status: 'Open',
      interestedCount: 12
    },
    {
      id: 'r2',
      title: 'Custom 3D character model for VTubing',
      description: 'I need a fully rigged 3D anime-style character model compatible with VSeeFace. I have concept art ready. Looking for someone who communicates well.',
      budget: '$1,000+',
      deadline: 'In 3 weeks',
      urgency: 'Medium',
      skill: '3D Modeling',
      tags: ['VTuber', 'Rigging', 'Anime'],
      requester: { name: 'Sarah J.', verified: false, avatar: 'https://picsum.photos/seed/sarah/100/100' },
      matchScore: 78,
      status: 'Open',
      interestedCount: 4
    },
    {
      id: 'r3',
      title: 'React developer to fix performance issues',
      description: 'My dashboard is lagging when loading large datasets. Need a React expert to optimize renders and implement virtualization.',
      budget: '$100 - $500',
      deadline: 'In 3 days',
      urgency: 'High',
      skill: 'Web Development',
      tags: ['React', 'Performance', 'Frontend'],
      requester: { name: 'TechFlow Inc', verified: true, avatar: 'https://picsum.photos/seed/techflow/100/100' },
      matchScore: 88,
      status: 'In Progress',
      interestedCount: 24
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Opportunities Feed</h1>
            <p className="text-lg text-slate-400 max-w-2xl">
              Discover custom requests from clients who couldn't find the perfect gig. 
              Match your skills, express interest, and land your next project.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="primary" className="px-4 hidden md:flex items-center gap-2" onClick={() => setIsPostModalOpen(true)}>
              <Plus size={18} /> Post Request
            </Button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search requests..." 
                className="bg-slate-900/50 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors w-full md:w-64"
              />
            </div>
            <Button variant="glass" className="px-4">
              <Filter size={18} />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-4 mb-8">
          {['All', 'Best Matches', 'High Budget', 'Urgent', 'Video Editing', 'Web Dev'].map(filter => (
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

        {/* Feed */}
        <div className="grid gap-6">
          {requests.map((req, i) => (
            <motion.div 
              key={req.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl group hover:border-blue-500/30 transition-colors"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Main Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      req.status === 'Open' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 
                      'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {req.status}
                    </span>
                    {req.urgency === 'High' && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 uppercase tracking-wider bg-red-500/10 px-2.5 py-1 rounded border border-red-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" /> Urgent
                      </span>
                    )}
                    {req.matchScore >= 90 && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-purple-400 uppercase tracking-wider bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
                        <Sparkles size={10} className="shrink-0" /> Highly Relevant
                      </span>
                    )}
                    <span className="text-xs text-slate-400 font-medium sm:ml-auto flex items-center gap-1">
                      <Sparkles size={14} className="text-blue-400 shrink-0" /> {req.matchScore}% Match
                    </span>
                  </div>
                  
                  <Link to={`/request/${req.id}`}>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors break-words">{req.title}</h3>
                  </Link>
                  <p className="text-sm text-slate-300 mb-4 line-clamp-2">{req.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {req.tags.map(tag => (
                      <span key={tag} className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Meta & Actions */}
                <div className="lg:w-64 shrink-0 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-700/50 pt-4 lg:pt-0 lg:pl-6">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <img src={req.requester.avatar} alt={req.requester.name} className="w-8 h-8 rounded-full border border-slate-600" referrerPolicy="no-referrer" />
                      <div>
                        <p className="text-sm font-medium text-white flex items-center gap-1">
                          {req.requester.name}
                          {req.requester.verified && <ShieldCheck size={14} className="text-blue-400" />}
                        </p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">Requester</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <DollarSign size={16} className="text-green-400" /> <span className="font-medium text-white">{req.budget}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Clock size={16} className="text-orange-400" /> <span>{req.deadline}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="primary" className="flex-1 py-2 text-sm">
                      Express Interest
                    </Button>
                    <Link to={`/request/${req.id}`} className="flex-1">
                      <Button variant="glass" className="w-full py-2 text-sm">
                        Details
                      </Button>
                    </Link>
                  </div>
                  <p className="text-xs text-slate-500 text-center mt-3">{req.interestedCount} creators interested</p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
      
      <PostRequestModal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} />
    </div>
  );
}
