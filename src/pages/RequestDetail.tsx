import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, DollarSign, ShieldCheck, FileText, CheckCircle2, MessageSquare, Sparkles, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

export default function RequestDetail() {
  const { id } = useParams();
  const [hasExpressedInterest, setHasExpressedInterest] = useState(false);

  // Mock data for the specific request
  const request = {
    id,
    title: 'Need a cinematic trailer for an indie game',
    description: 'We are launching our new indie sci-fi game next month and need a high-energy, 60-second cinematic trailer. We will provide all raw gameplay footage (4K, 60fps) and the official soundtrack. \n\nThe ideal candidate should have strong experience in pacing, sound design (adding SFX to enhance the music), and basic color grading to make the visuals pop. We want the trailer to build tension and end with a massive reveal.\n\nPlease include links to previous game trailers you have edited in your proposal.',
    budget: '$500 - $1,000',
    deadline: 'In 7 days',
    urgency: 'High',
    skill: 'Video Editing',
    tags: ['Gaming', 'Trailer', 'Sound Design', 'Color Grading'],
    postedAt: '2 hours ago',
    status: 'Open',
    requester: { 
      name: 'Pixel Studios', 
      verified: true, 
      avatar: 'https://picsum.photos/seed/pixel/100/100',
      memberSince: 'Jan 2023',
      totalSpent: '$4,500+'
    },
    attachments: [
      { name: 'gameplay_preview.mp4', size: '24 MB', type: 'video' },
      { name: 'creative_brief.pdf', size: '2.1 MB', type: 'document' }
    ],
    matchScore: 95,
    interestedCreators: [
      { id: 'c1', name: 'Alex Chen', avatar: 'https://picsum.photos/seed/alex/100/100', match: 95, status: 'Pending' },
      { id: 'c2', name: 'Jordan Lee', avatar: 'https://picsum.photos/seed/jordan/100/100', match: 82, status: 'Pending' },
    ]
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        
        <Link to="/requests" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Opportunities
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6 md:p-8 rounded-2xl overflow-hidden">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-400 border border-green-500/30">
                  {request.status}
                </span>
                {request.urgency === 'High' && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 uppercase tracking-wider bg-red-500/10 px-2.5 py-1 rounded border border-red-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" /> Urgent
                  </span>
                )}
                <span className="text-xs text-slate-500 sm:ml-auto">Posted {request.postedAt}</span>
              </div>

              <h1 className="text-3xl font-bold text-white mb-6 break-words">{request.title}</h1>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {request.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-md border border-slate-700/50">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="prose prose-invert max-w-none">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <FileText size={18} className="text-blue-400 shrink-0" /> Description
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {request.description}
                </p>
              </div>

              {request.attachments.length > 0 && (
                <div className="mt-8 pt-8 border-t border-slate-800">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    Reference Files
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {request.attachments.map((file, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors cursor-pointer group">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition-colors">
                          <FileText size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white line-clamp-1">{file.name}</p>
                          <p className="text-xs text-slate-500">{file.size}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interested Creators (Visible to Requester, but shown here for demo) */}
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                Interested Creators ({request.interestedCreators.length})
              </h3>
              <div className="space-y-4">
                {request.interestedCreators.map(creator => (
                  <div key={creator.id} className="flex items-center justify-between p-4 bg-slate-900/30 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-4">
                      <img src={creator.avatar} alt={creator.name} className="w-10 h-10 rounded-full border border-slate-700" referrerPolicy="no-referrer" />
                      <div>
                        <Link to={`/profile/${creator.id}`} className="text-sm font-bold text-white hover:text-blue-400 transition-colors">
                          {creator.name}
                        </Link>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <Sparkles size={12} className="text-blue-400" /> {creator.match}% Match
                        </p>
                      </div>
                    </div>
                    <Button variant="glass" className="px-4 py-1.5 text-xs">
                      <MessageSquare size={14} className="mr-1 inline" /> Message
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Action Card */}
            <div className="glass-panel p-6 rounded-2xl sticky top-24">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-800">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Budget</p>
                  <p className="text-xl font-bold text-white flex items-center gap-1">
                    <DollarSign size={20} className="text-green-400" /> {request.budget}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Deadline</p>
                  <p className="text-sm font-bold text-white flex items-center gap-1 justify-end">
                    <Clock size={16} className="text-orange-400" /> {request.deadline}
                  </p>
                </div>
              </div>

              {/* AI Match Indicator */}
              <div className="mb-6 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20 flex items-start gap-3">
                <Sparkles className="text-blue-400 shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-sm font-bold text-white mb-1">Strong Match ({request.matchScore}%)</p>
                  <p className="text-xs text-slate-300">Your skills in Video Editing and Sound Design align perfectly with this request.</p>
                </div>
              </div>

              {hasExpressedInterest ? (
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center">
                  <CheckCircle2 className="mx-auto text-green-400 mb-2" size={24} />
                  <p className="text-sm font-bold text-white">Proposal Sent!</p>
                  <p className="text-xs text-slate-400 mt-1">The requester will review your profile.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button 
                    variant="primary" 
                    className="w-full py-3"
                    onClick={() => setHasExpressedInterest(true)}
                  >
                    Send Proposal
                  </Button>
                  <Button 
                    variant="glass" 
                    className="w-full py-3"
                  >
                    Message Client
                  </Button>
                  <p className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1">
                    <AlertCircle size={12} /> This will share your profile with the requester.
                  </p>
                </div>
              )}
            </div>

            {/* Requester Info */}
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">About the Requester</h3>
              <div className="flex items-center gap-4 mb-4">
                <img src={request.requester.avatar} alt={request.requester.name} className="w-12 h-12 rounded-full border border-slate-600 shrink-0" referrerPolicy="no-referrer" />
                <div className="min-w-0">
                  <p className="text-base font-bold text-white flex items-center gap-1 truncate">
                    <span className="truncate">{request.requester.name}</span>
                    {request.requester.verified && <ShieldCheck size={16} className="text-blue-400 shrink-0" />}
                  </p>
                  <p className="text-xs text-slate-400 truncate">Member since {request.requester.memberSince}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Total Spent</p>
                  <p className="text-sm font-bold text-white">{request.requester.totalSpent}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Requests Posted</p>
                  <p className="text-sm font-bold text-white">4</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
