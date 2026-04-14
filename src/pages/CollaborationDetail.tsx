import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Users, Clock, Sparkles, Target, CheckCircle2, MessageSquare, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import ExpressInterestModal from '../components/ExpressInterestModal';

export default function CollaborationDetail() {
  const { id } = useParams();
  const [isInterestModalOpen, setIsInterestModalOpen] = useState(false);

  // Mock data
  const collab = {
    id,
    title: 'Building a 2D Indie Metroidvania',
    description: 'I am a solo developer who has been working on a dark fantasy metroidvania for the past 6 months. The core engine, player movement, and basic combat are fully implemented in Unity. I am now looking for passionate collaborators to help bring the world to life.\n\nThe game focuses on fast-paced combat and exploration in a ruined, interconnected world. We are aiming for a vertical slice in 3 months to pitch to publishers.',
    goals: [
      'Complete a 15-minute vertical slice by Q3',
      'Establish a cohesive dark fantasy art style',
      'Implement 3 boss fights and 10 enemy types'
    ],
    skills: [
      { name: 'Pixel Art', desc: 'Character animations and environment tilesets.' },
      { name: 'Sound Design', desc: 'Atmospheric tracks and punchy combat SFX.' },
      { name: 'Unity', desc: 'Level design and scripting assistance.' }
    ],
    expectations: 'Looking for someone who can commit 10-15 hours a week. We will do weekly syncs on Discord. Compensation is revenue share upon successful funding or release.',
    type: 'Long-term Partnership',
    postedAt: '2 hours ago',
    postedBy: { 
      name: 'David Kim', 
      avatar: 'https://picsum.photos/seed/david/100/100',
      role: 'Lead Developer',
      rating: 4.9
    },
    interestedParticipants: [
      { id: 'p1', name: 'Alex Chen', avatar: 'https://picsum.photos/seed/alex/100/100', role: 'Sound Designer', match: 95 },
      { id: 'p2', name: 'Mia Garcia', avatar: 'https://picsum.photos/seed/mia/100/100', role: 'Pixel Artist', match: 88 },
    ]
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        <Link to="/collaborations" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Hub
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border-t-4 border-t-blue-500 overflow-hidden">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  {collab.type}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1 sm:ml-auto">
                  <Clock size={14} className="shrink-0" /> Posted {collab.postedAt}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 break-words">{collab.title}</h1>

              <div className="prose prose-invert max-w-none mb-10">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Target size={20} className="text-blue-400 shrink-0" /> Project Overview
                </h3>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap break-words">
                  {collab.description}
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-green-400" /> Key Goals
                </h3>
                <ul className="space-y-3">
                  {collab.goals.map((goal, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300 bg-slate-800/30 p-3 rounded-xl border border-slate-700/50">
                      <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-10">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles size={20} className="text-orange-400" /> Required Skills
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {collab.skills.map((skill, i) => (
                    <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                      <h4 className="font-bold text-white mb-1">{skill.name}</h4>
                      <p className="text-xs text-slate-400">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Users size={20} className="text-purple-400" /> Expectations & Commitment
                </h3>
                <p className="text-slate-300 leading-relaxed bg-purple-500/5 p-5 rounded-xl border border-purple-500/20">
                  {collab.expectations}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Card */}
            <div className="glass-panel p-6 rounded-3xl sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
                <img src={collab.postedBy.avatar} alt={collab.postedBy.name} className="w-14 h-14 rounded-full border-2 border-slate-600 shrink-0" referrerPolicy="no-referrer" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Posted By</p>
                  <p className="text-lg font-bold text-white flex items-center gap-1 truncate">
                    <span className="truncate">{collab.postedBy.name}</span> <ShieldCheck size={16} className="text-blue-400 shrink-0" />
                  </p>
                  <p className="text-xs text-slate-400 truncate">{collab.postedBy.role}</p>
                </div>
              </div>

              <div className="space-y-4">
                <Button 
                  variant="primary" 
                  className="w-full py-3.5 text-base"
                  onClick={() => setIsInterestModalOpen(true)}
                >
                  Express Interest
                </Button>
                <Button variant="glass" className="w-full py-3.5 text-base">
                  Message Creator
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-300 mb-2">
                  <Users size={16} className="text-orange-400" /> {collab.interestedParticipants.length} Interested
                </div>
                <div className="flex justify-center -space-x-2">
                  {collab.interestedParticipants.map(p => (
                    <img key={p.id} src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full border-2 border-slate-900" title={p.name} referrerPolicy="no-referrer" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400">
                    +{collab.interestedParticipants.length}
                  </div>
                </div>
              </div>
            </div>

            {/* Participant Panel (Preview) */}
            <div className="glass-panel p-6 rounded-3xl">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Interested Participants</h3>
              <div className="space-y-4">
                {collab.interestedParticipants.map(participant => (
                  <div key={participant.id} className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-slate-600 transition-colors cursor-pointer">
                    <img src={participant.avatar} alt={participant.name} className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{participant.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{participant.role}</p>
                    </div>
                    <div className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                      {participant.match}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ExpressInterestModal 
        isOpen={isInterestModalOpen} 
        onClose={() => setIsInterestModalOpen(false)} 
        collabTitle={collab.title}
      />
    </div>
  );
}
