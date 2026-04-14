import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { 
  Star, MapPin, Calendar, Link as LinkIcon, MessageSquare, 
  PlayCircle, Zap, Award, Clock, TrendingUp, CheckCircle2, 
  ChevronDown, ChevronUp, Info, ShieldCheck, FileText, 
  Video, Users, Briefcase, Bookmark, GitCompare, Send, X, PhoneCall,
  ExternalLink
} from 'lucide-react';
import Button from '../components/Button';

export default function Profile() {
  const { id } = useParams();
  const { scrollY } = useScroll();
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showReelViewer, setShowReelViewer] = useState(false);
  const [activeAboutTab, setActiveAboutTab] = useState<'story' | 'process' | 'tools' | 'clientExperience'>('story');
  const [activeProfileTab, setActiveProfileTab] = useState<'gigs' | 'requests' | 'collaborations'>('gigs');
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [hoveredGig, setHoveredGig] = useState<string | null>(null);
  const [showBriefForm, setShowBriefForm] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setShowStickyBar(latest > 500);
    });
  }, [scrollY]);

  const profile = {
    id,
    name: 'Alex Chen',
    tagline: 'Visual Storyteller & Cinematic Video Editor',
    avatar: 'https://picsum.photos/seed/alex/400/400',
    cover: 'https://picsum.photos/seed/cover1/1200/400',
    reelVideo: 'https://picsum.photos/seed/reel/800/800', // Using image as placeholder for video
    location: 'Los Angeles, CA',
    joined: 'Sept 2023',
    website: 'alexchen.video',
    rating: 4.9,
    reviews: 124,
    responseConfidence: 'Typically replies within 1 hour',
    personality: [
      { name: 'Communication', value: 95 },
      { name: 'Creativity', value: 90 },
      { name: 'Speed', value: 85 },
      { name: 'Reliability', value: 98 },
    ],
    aboutTabs: {
      story: 'I am a passionate video editor and motion graphics artist currently studying Film Production. I believe every frame tells a story, and my goal is to make your story unforgettable. Over the past 3 years, I\'ve worked with YouTubers, indie filmmakers, and local brands to elevate their visual content.',
      process: [
        { step: 1, title: 'Understanding your vision', desc: 'We start with a deep dive into your goals.' },
        { step: 2, title: 'Draft edit', desc: 'I create a rough cut focusing on pacing and story.' },
        { step: 3, title: 'Feedback', desc: 'We refine the edit based on your notes.' },
        { step: 4, title: 'Final delivery', desc: 'Color grading, sound design, and final export.' },
      ],
      tools: [
        { name: 'Premiere Pro', icon: '🎬', desc: 'Primary editing and assembly.' },
        { name: 'After Effects', icon: '✨', desc: 'Motion graphics and VFX.' },
        { name: 'DaVinci Resolve', icon: '🎨', desc: 'Professional color grading.' },
      ],
      clientExperience: 'I prioritize clear communication and setting expectations early. You will never be left wondering about the status of your project.'
    },
    whyChooseMe: [
      'Fast turnaround with cinematic quality',
      'Specialized in audience retention',
      'Unlimited minor revisions',
      '100% satisfaction guarantee'
    ],
    skills: [
      { name: 'Premiere Pro', level: 95, desc: 'Advanced timeline management and multi-cam editing.', proofUrl: '#' },
      { name: 'After Effects', level: 85, desc: 'Custom lower thirds, transitions, and tracking.', proofUrl: '#' },
      { name: 'Color Grading', level: 90, desc: 'Creating specific moods and matching shots.', proofUrl: '#' },
      { name: 'Sound Design', level: 80, desc: 'Audio sweetening, mixing, and SFX layering.', proofUrl: '#' },
    ],
    experience: [
      { 
        id: 1, role: 'Lead Editor', company: 'Student Film Network', year: '2023 - Present',
        projects: 'Edited 5 award-winning short films.',
        outcomes: 'Increased network viewership by 40%.'
      },
      { 
        id: 2, role: 'Freelance Videographer', company: 'Self-Employed', year: '2021 - 2023',
        projects: 'Shot and edited 20+ commercial promos.',
        outcomes: 'Consistently rated 5 stars by local businesses.'
      },
    ],
    gigs: [
      { id: '1', title: 'Cinematic Video Editor', thumbnail: 'https://picsum.photos/seed/video1/400/250', price: 200, rating: 4.9, bestFor: 'YouTube Creators', previewVideo: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' },
      { id: '2', title: 'YouTube Intro Animation', thumbnail: 'https://picsum.photos/seed/intro/400/250', price: 150, rating: 5.0, bestFor: 'Brand Identity', previewVideo: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
    ],
    trustSummary: {
      summary: 'Clients love the smooth edits, fast delivery, and proactive communication. Highly recommended for complex projects.',
      breakdown: { 5: 110, 4: 10, 3: 4, 2: 0, 1: 0 }
    },
    testimonials: [
      { id: 1, user: 'Mike T.', text: 'Alex completely transformed my vlog. The pacing and color grading were incredible!', rating: 5, date: '2 weeks ago' },
      { id: 2, user: 'Sarah J.', text: 'Very professional and delivered ahead of schedule. Highly recommend.', rating: 5, date: '1 month ago' },
    ],
    similarCreators: [
      { id: 'c2', name: 'Jordan Lee', role: 'Motion Designer', avatar: 'https://picsum.photos/seed/jordan/100/100' },
      { id: 'c3', name: 'Taylor Swift', role: 'Audio Engineer', avatar: 'https://picsum.photos/seed/taylor/100/100' },
    ],
    myRequests: [
      { id: 'r1', title: 'Need a cinematic trailer for an indie game', status: 'In Discussion', responses: 12, lastActivity: '2 hours ago' },
      { id: 'r4', title: 'Logo animation for YouTube intro', status: 'Open', responses: 3, lastActivity: '1 day ago' },
      { id: 'r5', title: 'Podcast audio cleanup', status: 'Closed', responses: 8, lastActivity: '1 week ago' }
    ],
    myCollaborations: [
      { id: 'c1', title: 'Building a 2D Indie Metroidvania', status: 'Ongoing', role: 'Lead Developer', participants: 3, lastActive: '1 day ago' },
      { id: 'c3', title: 'Hackathon Team: AI Video Generator', status: 'Posted', role: 'Creator', participants: 5, lastActive: '2 hours ago' }
    ]
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-32 relative"
    >
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full relative">
        <img src={profile.cover} alt="Cover" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative -mt-32">
        {/* Profile Header & Creator Introduction Reel */}
        <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
          
          {/* Creator Introduction Reel (Avatar Replacement) */}
          <div 
            className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl border-4 border-[#0F172A] object-cover shadow-2xl overflow-hidden group cursor-pointer shrink-0"
            onClick={() => setShowReelViewer(true)}
          >
            <img 
              src={profile.avatar} 
              alt={profile.name} 
              className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0" 
              referrerPolicy="no-referrer"
            />
            {/* Simulated Video Loop on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <img src={profile.reelVideo} alt="Reel" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <PlayCircle size={40} className="text-white drop-shadow-lg" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-[#0F172A] rounded-full z-10"></div>
          </div>
          
          <div className="flex-grow pt-4 md:pt-12">
            <h1 className="text-3xl md:text-5xl font-bold mb-2 text-white">{profile.name}</h1>
            <p className="text-lg md:text-xl text-blue-400 font-medium mb-4">{profile.tagline}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-6">
              <span className="flex items-center gap-1"><MapPin size={16} /> {profile.location}</span>
              <span className="flex items-center gap-1"><Calendar size={16} /> Joined {profile.joined}</span>
              <a href={`https://${profile.website}`} className="flex items-center gap-1 hover:text-blue-400 transition-colors"><LinkIcon size={16} /> {profile.website}</a>
              <span className="flex items-center gap-1 text-yellow-400"><Star size={16} className="fill-yellow-400"/> {profile.rating} ({profile.reviews} Reviews)</span>
            </div>

            {/* Connection Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" className="px-6 py-2.5 text-sm" onClick={() => setShowBriefForm(true)}>
                <Send size={16} /> Send Brief
              </Button>
              <Button variant="secondary" className="px-6 py-2.5 text-sm">
                <MessageSquare size={16} /> Message
              </Button>
              <Button variant="glass" className="px-4 py-2.5 text-sm" title="Quick Call Request">
                <PhoneCall size={16} />
              </Button>
              <Button variant="glass" className="px-4 py-2.5 text-sm" title="Save Profile">
                <Bookmark size={16} />
              </Button>
              <Button variant="glass" className="px-4 py-2.5 text-sm" title="Compare">
                <GitCompare size={16} />
              </Button>
            </div>
            
            {/* Response Confidence Indicator */}
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-300 bg-slate-800/50 w-fit px-3 py-1.5 rounded-full border border-slate-700/50">
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              {profile.responseConfidence} <span className="text-yellow-400">⚡</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Work Personality Snapshot */}
            <section className="glass-panel p-6 rounded-2xl">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Zap size={18} className="text-orange-400" /> Work Personality Snapshot
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {profile.personality.map(trait => (
                  <div key={trait.name} className="flex flex-col items-center p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <span className="text-2xl font-bold text-white mb-1">{trait.value}%</span>
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wider text-center">{trait.name}</span>
                    <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} whileInView={{ width: `${trait.value}%` }} viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-blue-500 to-pink-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Multi-layered About Me & Why Choose Me */}
            <section className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 glass-panel p-6 rounded-2xl flex flex-col">
                <div className="flex gap-4 border-b border-slate-700/50 mb-4 overflow-x-auto custom-scrollbar pb-2">
                  {(['story', 'process', 'tools', 'clientExperience'] as const).map(tab => (
                    <button 
                      key={tab}
                      onClick={() => setActiveAboutTab(tab)}
                      className={`text-sm font-medium capitalize whitespace-nowrap pb-2 border-b-2 transition-colors ${activeAboutTab === tab ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                    >
                      {tab.replace(/([A-Z])/g, ' $1').trim()}
                    </button>
                  ))}
                </div>
                <div className="flex-grow relative min-h-[150px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeAboutTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-300 text-sm leading-relaxed absolute inset-0 overflow-y-auto custom-scrollbar pr-2"
                    >
                      {activeAboutTab === 'story' && <p>{profile.aboutTabs.story}</p>}
                      {activeAboutTab === 'process' && (
                        <div className="space-y-3">
                          {profile.aboutTabs.process.map(step => (
                            <div key={step.step} className="flex gap-3">
                              <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">{step.step}</div>
                              <div>
                                <h5 className="font-medium text-white text-sm">{step.title}</h5>
                                <p className="text-xs text-slate-400">{step.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {activeAboutTab === 'tools' && (
                        <div className="grid grid-cols-2 gap-3">
                          {profile.aboutTabs.tools.map(tool => (
                            <div key={tool.name} className="flex items-start gap-2 p-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
                              <span className="text-xl">{tool.icon}</span>
                              <div>
                                <h5 className="font-medium text-white text-xs">{tool.name}</h5>
                                <p className="text-[10px] text-slate-400">{tool.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {activeAboutTab === 'clientExperience' && <p>{profile.aboutTabs.clientExperience}</p>}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              
              {/* Why Choose Me */}
              <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-pink-900/20 border-blue-500/20">
                <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                  <Award size={18} className="text-pink-400" /> Why Choose Me
                </h3>
                <ul className="space-y-3">
                  {profile.whyChooseMe.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 size={16} className="text-green-400 shrink-0 mt-0.5" />
                      <span className="font-medium">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Tabs for Gigs vs Requests vs Collaborations */}
            <div className="flex gap-6 border-b border-slate-800 mb-6 overflow-x-auto custom-scrollbar">
              <button 
                onClick={() => setActiveProfileTab('gigs')}
                className={`pb-3 text-lg font-semibold transition-colors relative whitespace-nowrap ${activeProfileTab === 'gigs' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <span className="flex items-center gap-2"><Briefcase size={20} className={activeProfileTab === 'gigs' ? 'text-blue-400' : ''} /> My Gigs</span>
                {activeProfileTab === 'gigs' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
              </button>
              <button 
                onClick={() => setActiveProfileTab('requests')}
                className={`pb-3 text-lg font-semibold transition-colors relative whitespace-nowrap ${activeProfileTab === 'requests' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <span className="flex items-center gap-2"><FileText size={20} className={activeProfileTab === 'requests' ? 'text-purple-400' : ''} /> My Posted Requests</span>
                {activeProfileTab === 'requests' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />}
              </button>
              <button 
                onClick={() => setActiveProfileTab('collaborations')}
                className={`pb-3 text-lg font-semibold transition-colors relative whitespace-nowrap ${activeProfileTab === 'collaborations' ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <span className="flex items-center gap-2"><Users size={20} className={activeProfileTab === 'collaborations' ? 'text-orange-400' : ''} /> My Collaborations</span>
                {activeProfileTab === 'collaborations' && <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />}
              </button>
            </div>

            {/* My Gigs with Interactive Previews */}
            {activeProfileTab === 'gigs' && (
              <motion.section 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="grid sm:grid-cols-2 gap-6"
              >
                {profile.gigs.map(gig => (
                  <Link key={gig.id} to={`/gig/${gig.id}`} className="block group">
                    <div 
                      className="glass-panel glass-panel-actionable rounded-xl overflow-hidden"
                      onMouseEnter={() => setHoveredGig(gig.id)}
                      onMouseLeave={() => setHoveredGig(null)}
                    >
                      <div className="aspect-video relative overflow-hidden bg-slate-900">
                        <img 
                          src={gig.thumbnail} 
                          alt={gig.title} 
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredGig === gig.id ? 'opacity-0' : 'opacity-100'}`} 
                          referrerPolicy="no-referrer" 
                        />
                        {/* Real Video Preview */}
                        <video 
                          src={gig.previewVideo} 
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredGig === gig.id ? 'opacity-100' : 'opacity-0'}`} 
                          muted 
                          loop 
                          playsInline 
                          ref={(el) => {
                            if (el) {
                              if (hoveredGig === gig.id) {
                                el.play().catch(() => {});
                              } else {
                                el.pause();
                                el.currentTime = 0;
                              }
                            }
                          }}
                        />
                        {hoveredGig === gig.id && (
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                            className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5 z-10 border border-white/10"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Playing Preview
                          </motion.div>
                        )}
                        <div className="absolute bottom-2 left-2 bg-blue-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-wider shadow-lg z-10 border border-blue-400/30">
                          Best For: {gig.bestFor}
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-medium text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-1">{gig.title}</h4>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-300">Starting at <strong className="text-white">${gig.price}</strong></span>
                          <span className="flex items-center gap-1 text-yellow-400"><Star size={14} className="fill-yellow-400"/> {gig.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </motion.section>
            )}

            {/* My Posted Requests */}
            {activeProfileTab === 'requests' && (
              <motion.section 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {profile.myRequests.map(req => (
                  <Link key={req.id} to={`/request/${req.id}`} className="block">
                    <div className="glass-panel p-5 rounded-xl hover:border-purple-500/30 transition-colors group">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                        <h4 className="font-bold text-white group-hover:text-purple-400 transition-colors">{req.title}</h4>
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider shrink-0 w-fit ${
                          req.status === 'Open' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 
                          req.status === 'In Discussion' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                          'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Users size={14} className="text-slate-500" /> {req.responses} Responses
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={14} className="text-slate-500" /> Last active {req.lastActivity}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
                <div className="pt-4">
                  <Link to="/requests">
                    <Button variant="glass" className="w-full py-3 border-dashed border-slate-700 hover:border-purple-500/50 text-slate-400 hover:text-purple-400">
                      + Post a New Request
                    </Button>
                  </Link>
                </div>
              </motion.section>
            )}

            {/* My Collaborations */}
            {activeProfileTab === 'collaborations' && (
              <motion.section 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {profile.myCollaborations.map(collab => (
                  <Link key={collab.id} to={`/collaboration/${collab.id}`} className="block">
                    <div className="glass-panel p-5 rounded-xl hover:border-orange-500/30 transition-colors group">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                        <h4 className="font-bold text-white group-hover:text-orange-400 transition-colors">{collab.title}</h4>
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider shrink-0 w-fit ${
                          collab.status === 'Ongoing' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 
                          collab.status === 'Posted' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                          'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                        }`}>
                          {collab.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Users size={14} className="text-slate-500" /> {collab.participants} Participants
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={14} className="text-slate-500" /> Last active {collab.lastActive}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
                <div className="pt-4">
                  <Link to="/collaborations">
                    <Button variant="glass" className="w-full py-3 border-dashed border-slate-700 hover:border-orange-500/50 text-slate-400 hover:text-orange-400">
                      + Start a New Collaboration
                    </Button>
                  </Link>
                </div>
              </motion.section>
            )}

            {/* Trust Summary & Reviews */}
            <section>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Star size={20} className="text-yellow-400" /> Client Trust
              </h3>
              
              {/* Trust Summary Layer */}
              <div className="glass-panel p-6 rounded-2xl mb-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">AI Summary</h4>
                  <p className="text-slate-200 font-medium italic">"{profile.trustSummary.summary}"</p>
                </div>
                <div className="w-full md:w-48 shrink-0 space-y-1 border-t md:border-t-0 md:border-l border-slate-700/50 pt-4 md:pt-0 md:pl-6">
                  {[5, 4, 3, 2, 1].map(star => {
                    const count = profile.trustSummary.breakdown[star as keyof typeof profile.trustSummary.breakdown];
                    const total = Object.values(profile.trustSummary.breakdown).reduce((a, b) => a + b, 0);
                    const percent = total > 0 ? (count / total) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="w-2">{star}</span>
                        <Star size={10} className="fill-slate-500 text-slate-500" />
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="w-6 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                {profile.testimonials.map(review => (
                  <div key={review.id} className="glass-panel glass-panel-info p-5 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300">
                          {review.user.charAt(0)}
                        </div>
                        <div>
                          <h5 className="font-medium text-white">{review.user}</h5>
                          <p className="text-xs text-slate-400">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className={i < review.rating ? 'fill-yellow-400' : 'text-slate-600'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm">{review.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-8">
            
            {/* Dynamic Skills */}
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <TrendingUp size={18} className="text-blue-400" /> Core Skills
              </h3>
              <div className="space-y-5">
                {profile.skills.map(skill => (
                  <div 
                    key={skill.name} 
                    className="relative group"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300 font-medium flex items-center gap-1 cursor-help">
                        {skill.name} <Info size={12} className="text-slate-500" />
                      </span>
                      <span className="text-white font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      />
                    </div>
                    
                    {/* Skill Tooltip & Proof */}
                    <AnimatePresence>
                      {hoveredSkill === skill.name && (
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                          className="absolute top-full left-0 mt-2 w-full p-3 bg-slate-800 border border-slate-600 rounded-lg shadow-xl z-20"
                        >
                          <p className="text-xs text-slate-300 mb-2">{skill.desc}</p>
                          <a href={skill.proofUrl} className="text-[10px] text-blue-400 font-bold uppercase tracking-wider flex items-center gap-1 hover:text-blue-300 transition-colors">
                            <ExternalLink size={10} /> View Skill Proof
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Timeline Journey */}
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Clock size={18} className="text-pink-400" /> Experience Journey
              </h3>
              <div className="space-y-0 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-pink-500 before:to-transparent">
                {profile.experience.map((exp) => (
                  <div key={exp.id} className="relative pl-8 pb-6 group">
                    <div className="absolute left-0 w-4 h-4 rounded-full border-2 border-slate-900 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] group-hover:scale-125 transition-transform z-10" />
                    
                    <div 
                      className="cursor-pointer"
                      onClick={() => setExpandedMilestone(expandedMilestone === exp.id ? null : exp.id)}
                    >
                      <h4 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">{exp.role}</h4>
                      <div className="text-slate-400 text-xs mb-1">{exp.company}</div>
                      <div className="text-blue-400 text-[10px] font-bold uppercase tracking-wider">{exp.year}</div>
                    </div>

                    <AnimatePresence>
                      {expandedMilestone === exp.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700/50 text-xs text-slate-300 space-y-2">
                            <p><strong className="text-white">Projects:</strong> {exp.projects}</p>
                            <p className="text-green-400"><strong className="text-white">Outcome:</strong> {exp.outcomes}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Smart Engagement Layer */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Users size={20} className="text-blue-400" /> Similar Creators
          </h3>
          <div className="flex flex-wrap gap-4">
            {profile.similarCreators.map(creator => (
              <div key={creator.id} className="glass-panel p-4 rounded-xl flex items-center gap-4 min-w-[250px] flex-1 sm:flex-none hover:bg-slate-800/50 transition-colors cursor-pointer">
                <img src={creator.avatar} alt={creator.name} className="w-12 h-12 rounded-full border border-slate-700" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-medium text-white text-sm">{creator.name}</h4>
                  <p className="text-xs text-slate-400">{creator.role}</p>
                </div>
                <Button variant="glass" className="ml-auto px-3 py-1.5 text-xs">View</Button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Sticky Action Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4"
          >
            <div className="glass-panel rounded-full p-2 flex items-center justify-between shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/10">
              <div className="flex items-center gap-3 pl-2">
                <img src={profile.avatar} alt={profile.name} className="w-10 h-10 rounded-full border border-slate-700" referrerPolicy="no-referrer" />
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-white leading-tight">{profile.name}</p>
                  <p className="text-[10px] text-green-400 font-medium">Available Now</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="glass" className="px-4 py-2 text-sm rounded-full">
                  Message
                </Button>
                <Button variant="primary" className="px-6 py-2 text-sm rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                  Hire Me
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Creator Introduction Reel Modal */}
      <AnimatePresence>
        {showReelViewer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-[rgba(11,18,32,0.95)] backdrop-blur-xl" 
              onClick={() => setShowReelViewer(false)} 
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} 
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10"
            >
              <button 
                className="absolute top-4 right-4 z-20 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black transition-colors" 
                onClick={() => setShowReelViewer(false)}
              >
                <X size={20} />
              </button>
              <img src={profile.reelVideo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <PlayCircle size={80} className="text-white/50" />
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">Meet {profile.name}</h2>
                <p className="text-lg text-slate-200 drop-shadow-md">{profile.tagline}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Send Brief Modal (Mini-form) */}
      <AnimatePresence>
        {showBriefForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-[rgba(11,18,32,0.8)] backdrop-blur-sm" 
              onClick={() => setShowBriefForm(false)} 
            />
            <motion.div 
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} 
              className="relative w-full max-w-lg glass-panel p-8 rounded-2xl shadow-2xl border border-white/10"
            >
              <button 
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors" 
                onClick={() => setShowBriefForm(false)}
              >
                <X size={20} />
              </button>
              <h3 className="text-2xl font-bold text-white mb-2">Send a Project Brief</h3>
              <p className="text-sm text-slate-400 mb-6">Tell Alex about your vision, and get a response within 1 hour.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Project Type</label>
                  <select className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors">
                    <option>YouTube Video Editing</option>
                    <option>Commercial Promo</option>
                    <option>Motion Graphics</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Project Details</label>
                  <textarea 
                    rows={4}
                    placeholder="Describe your goals, style, and timeline..."
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>
                <Button variant="primary" className="w-full py-3.5 mt-2" onClick={() => setShowBriefForm(false)}>
                  Send Brief <Send size={16} />
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
