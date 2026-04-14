import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, CheckCircle2, MessageSquare, PlayCircle, ImageIcon, 
  Clock, Zap, Award, TrendingUp, ChevronDown, ChevronUp, 
  X, Send, Info, ShieldCheck 
} from 'lucide-react';
import Button from '../components/Button';

// --- Types & Mock Data ---

type PricingTier = 'basic' | 'standard' | 'premium';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem = ({ title, children, isOpen, onClick }: AccordionItemProps) => (
  <div className="border-b border-slate-700/50">
    <button className="w-full py-4 flex justify-between items-center text-left" onClick={onClick}>
      <span className="font-medium text-white">{title}</span>
      {isOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }} 
          animate={{ height: 'auto', opacity: 1 }} 
          exit={{ height: 0, opacity: 0 }} 
          className="overflow-hidden"
        >
          <div className="pb-4 text-slate-300 text-sm leading-relaxed">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

interface PortfolioItem {
  id: number;
  type: string;
  url: string;
  client: string;
  goal: string;
  result: string;
  breakdown: string;
  tools: string[];
}

export default function GigDetail() {
  const { id } = useParams();
  const [activeTier, setActiveTier] = useState<PricingTier>('standard');
  const [expandedSection, setExpandedSection] = useState<string | null>('process');
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const gig = {
    id,
    title: 'Cinematic Video Editor',
    creator: {
      id: 'c1',
      name: 'Alex Chen',
      avatar: 'https://picsum.photos/seed/alex/150/150',
      rating: 4.9,
      reviews: 124,
      isOnline: true,
      lastActive: 'Active now',
      insights: {
        completionRate: 98,
        onTimeDelivery: 100,
        responseTime: '< 1 hr',
        repeatClients: 45,
      },
      strengths: [
        { name: 'Creativity', value: 95 },
        { name: 'Speed', value: 88 },
        { name: 'Communication', value: 92 },
        { name: 'Detail', value: 98 },
      ]
    },
    heroVideo: 'https://picsum.photos/seed/video1/1200/600',
    portfolio: [
      { 
        id: 1, type: 'video', url: 'https://picsum.photos/seed/port1/800/450', 
        client: 'Tech YouTuber', goal: 'Increase retention', result: '+40% watch time',
        breakdown: 'Full edit, color grading, motion graphics intro, and sound design tailored for high retention.',
        tools: ['Premiere Pro', 'After Effects']
      },
      { 
        id: 2, type: 'image', url: 'https://picsum.photos/seed/port2/800/450', 
        client: 'Fitness Brand', goal: 'High-energy promo', result: '1.2M Views',
        breakdown: 'Fast-paced cutting, dynamic transitions, and heavy color grading to match brand identity.',
        tools: ['DaVinci Resolve']
      },
      { 
        id: 3, type: 'video', url: 'https://picsum.photos/seed/port3/800/450', 
        client: 'Indie Filmmaker', goal: 'Festival submission', result: 'Award Winner',
        breakdown: 'Cinematic pacing, dialogue cleanup, and immersive 5.1 surround sound mixing.',
        tools: ['Premiere Pro', 'Audition']
      },
    ],
    about: {
      intro: 'I will transform your raw footage into a cinematic masterpiece. With over 3 years of experience, I specialize in color grading, sound design, and dynamic pacing to keep your audience engaged from start to finish.',
      process: [
        { step: 1, title: 'Discovery', desc: 'Understanding your vision, target audience, and brand guidelines.' },
        { step: 2, title: 'Rough Cut', desc: 'Initial assembly of the best takes to establish pacing.' },
        { step: 3, title: 'Refinement', desc: 'Adding color grading, sound design, and visual effects.' },
        { step: 4, title: 'Final Delivery', desc: 'High-res export and project files handed over.' },
      ],
      tools: 'Premiere Pro, DaVinci Resolve Studio, After Effects, Audition.',
      valueProp: 'I don\'t just edit; I tell stories that keep viewers hooked. My edits are optimized for modern attention spans without sacrificing narrative depth.',
    },
    quickSummary: [
      '3+ years cinematic editing',
      'Specializes in retention-driven pacing',
      'Includes professional color grading',
      '100% satisfaction guarantee'
    ],
    skills: [
      { name: 'Color Grading', desc: 'Professional color correction and cinematic film looks using DaVinci Resolve.' },
      { name: 'Sound Design', desc: 'Immersive audio mixing, SFX layering, and dialogue cleanup.' },
      { name: 'Motion Graphics', desc: 'Custom animated titles, lower thirds, and tracking.' },
      { name: 'Pacing', desc: 'Strategic cutting to maximize viewer retention and emotional impact.' }
    ],
    deliverables: [
      { name: '4K Export', desc: 'Ultra high definition final video in MP4 or MOV format.' },
      { name: 'Project File', desc: 'Source files for future edits (Premium only).' },
      { name: 'Revisions', desc: 'Ensuring you are 100% happy with the final product.' }
    ],
    pricing: {
      basic: { 
        price: 100, name: 'Basic', desc: 'Up to 3 minutes of editing, basic color correction, 1 revision.', 
        delivery: '3 Days', hint: 'Perfect for short social media clips.', recommended: false, 
        features: ['3 mins running time', 'Color grading', 'Sound mixing', '1 Revision'] 
      },
      standard: { 
        price: 200, name: 'Standard', desc: 'Up to 10 minutes, advanced color grading, sound design, 3 revisions.', 
        delivery: '5 Days', hint: 'Most clients choose this for YouTube videos.', recommended: true, 
        features: ['10 mins running time', 'Advanced color grading', 'Sound design', 'Motion graphics', '3 Revisions'] 
      },
      premium: { 
        price: 400, name: 'Premium', desc: 'Up to 30 minutes, full cinematic treatment, motion graphics, unlimited revisions.', 
        delivery: '7 Days', hint: 'Best for short films and documentaries.', recommended: false, 
        features: ['30 mins running time', 'Cinematic treatment', 'Unlimited revisions', 'Source files', 'Priority Support'] 
      },
    },
    trust: {
      sentiment: 'Clients consistently praise Alex for his exceptional pacing, fast turnaround times, and proactive communication.',
      badges: ['Top Rated', 'Fast Responder', 'Verified Identity'],
      testimonials: [
        { user: 'Sarah J.', text: 'Alex completely transformed my vlog. The pacing and color grading were incredible!', rating: 5 },
        { user: 'Mike T.', text: 'Very professional and delivered ahead of schedule. Highly recommend.', rating: 5 }
      ]
    }
  };

  const currentPricing = gig.pricing[activeTier];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      {/* Header & Live Activity */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 break-words">{gig.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link to={`/profile/${gig.creator.id}`} className="flex items-center gap-2 hover:text-blue-400 transition-colors">
            <img src={gig.creator.avatar} alt={gig.creator.name} className="w-10 h-10 rounded-full border border-slate-700" referrerPolicy="no-referrer" />
            <span className="font-medium text-base">{gig.creator.name}</span>
          </Link>
          <div className="flex items-center gap-1 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-white">{gig.creator.rating}</span>
            <span className="text-slate-400">({gig.creator.reviews})</span>
          </div>
          <div className="flex items-center gap-2 bg-green-500/10 text-green-400 px-3 py-1.5 rounded-full border border-green-500/20">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-medium">{gig.creator.lastActive}</span>
          </div>
        </div>
      </div>

      {/* Hero & Creator Insight Layer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        <div className="lg:col-span-2 rounded-2xl overflow-hidden glass-panel border-white/10 aspect-video relative group">
          <img src={gig.heroVideo} alt={gig.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 transition-transform">
              <PlayCircle size={32} />
            </button>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between border-t-4 border-t-blue-500">
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-400" /> Creator Insights
            </h3>
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Completion Rate */}
              <div className="flex flex-col items-center">
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
                    <motion.circle 
                      cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" 
                      strokeDasharray="175" strokeDashoffset="175" 
                      whileInView={{ strokeDashoffset: 175 - (175 * (gig.creator.insights.completionRate / 100)) }} 
                      className="text-blue-500" strokeLinecap="round" transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
                    {gig.creator.insights.completionRate}%
                  </div>
                </div>
                <span className="text-xs text-slate-400 mt-2 text-center font-medium">Completion Rate</span>
              </div>
              
              {/* On-Time Delivery */}
              <div className="flex flex-col items-center">
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
                    <motion.circle 
                      cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" 
                      strokeDasharray="175" strokeDashoffset="175" 
                      whileInView={{ strokeDashoffset: 175 - (175 * (gig.creator.insights.onTimeDelivery / 100)) }} 
                      className="text-orange-500" strokeLinecap="round" transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
                    {gig.creator.insights.onTimeDelivery}%
                  </div>
                </div>
                <span className="text-xs text-slate-400 mt-2 text-center font-medium">On-Time Delivery</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400 flex items-center gap-1"><Clock size={14}/> Response Time</span>
                  <span className="text-white font-medium">{gig.creator.insights.responseTime}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400 flex items-center gap-1"><Award size={14}/> Repeat Clients</span>
                  <span className="text-white font-medium">{gig.creator.insights.repeatClients}%</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${gig.creator.insights.repeatClients}%` }} className="h-full bg-gradient-to-r from-blue-500 to-pink-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Storytelling Carousel */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold mb-4">Featured Work</h3>
        <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-4 snap-x">
          {gig.portfolio.map(item => (
            <div 
              key={item.id} 
              className="min-w-[300px] md:min-w-[400px] aspect-video relative rounded-xl overflow-hidden group cursor-pointer snap-start border border-white/5 shadow-lg" 
              onClick={() => setSelectedPortfolio(item)}
            >
              <img src={item.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <p className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">Client: {item.client}</p>
                <p className="text-white font-semibold text-lg leading-tight mb-1">Goal: {item.goal}</p>
                <p className="text-green-400 text-sm font-medium">Result: {item.result}</p>
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full">
                  {item.type === 'video' ? <PlayCircle size={20} className="text-white" /> : <ImageIcon size={20} className="text-white" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Work Style & Strengths */}
      <div className="mb-16 glass-panel p-8 rounded-2xl">
        <h3 className="text-xl font-semibold mb-6">Work Style & Strengths</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
          {gig.creator.strengths.map(s => (
            <div key={s.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300 font-medium">{s.name}</span>
                <span className="text-white font-bold">{s.value}%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  whileInView={{ width: `${s.value}%` }} 
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-orange-500" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Layered Expandable Narrative */}
          <section>
            <h3 className="text-2xl font-semibold mb-4">About This Gig</h3>
            <p className="text-slate-300 leading-relaxed mb-6 text-lg">
              {gig.about.intro}
            </p>
            <div className="glass-panel rounded-xl overflow-hidden px-6">
              <AccordionItem 
                title="My Process" 
                isOpen={expandedSection === 'process'} 
                onClick={() => setExpandedSection(expandedSection === 'process' ? null : 'process')}
              >
                <div className="space-y-4 mt-2">
                  {gig.about.process.map(step => (
                    <div key={step.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold border border-blue-500/30">
                        {step.step}
                      </div>
                      <div>
                        <h5 className="font-semibold text-white">{step.title}</h5>
                        <p className="text-slate-400">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionItem>
              <AccordionItem 
                title="Tools & Software" 
                isOpen={expandedSection === 'tools'} 
                onClick={() => setExpandedSection(expandedSection === 'tools' ? null : 'tools')}
              >
                <p>{gig.about.tools}</p>
              </AccordionItem>
              <AccordionItem 
                title="Unique Value Proposition" 
                isOpen={expandedSection === 'value'} 
                onClick={() => setExpandedSection(expandedSection === 'value' ? null : 'value')}
              >
                <p>{gig.about.valueProp}</p>
              </AccordionItem>
            </div>
          </section>

          {/* Interactive Skills & Deliverables */}
          <section className="grid sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-4 text-white flex items-center gap-2"><Zap size={18} className="text-orange-400"/> Skills Used</h4>
              <div className="flex flex-wrap gap-2">
                {gig.skills.map(skill => (
                  <div 
                    key={skill.name} 
                    className="relative"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <span className="px-3 py-1.5 bg-slate-800/50 rounded-lg text-sm text-slate-300 border border-slate-700 cursor-help hover:border-blue-500 hover:text-white transition-colors block">
                      {skill.name}
                    </span>
                    <AnimatePresence>
                      {hoveredSkill === skill.name && (
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 border border-slate-600 rounded-lg shadow-xl text-xs text-slate-300 z-10"
                        >
                          {skill.desc}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-600" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white flex items-center gap-2"><CheckCircle2 size={18} className="text-green-400"/> Deliverables</h4>
              <ul className="space-y-3">
                {gig.deliverables.map(item => (
                  <li key={item.name} className="group flex items-start gap-3 text-sm text-slate-300">
                    <div className="mt-0.5 p-1 bg-slate-800 rounded-full group-hover:bg-green-500/20 group-hover:text-green-400 transition-colors">
                      <CheckCircle2 size={14} />
                    </div>
                    <div>
                      <span className="font-medium text-white block">{item.name}</span>
                      <span className="text-slate-400 text-xs">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Client Trust Section */}
          <section>
            <h3 className="text-2xl font-semibold mb-6">Client Trust</h3>
            
            <div className="glass-panel p-6 rounded-xl mb-6 border-l-4 border-l-pink-500 bg-gradient-to-r from-pink-500/5 to-transparent">
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <Star size={18} className="text-pink-400" /> Review Sentiment
              </h4>
              <p className="text-slate-300 italic">"{gig.trust.sentiment}"</p>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {gig.trust.badges.map(badge => (
                <span key={badge} className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 rounded-full text-xs font-medium text-slate-300 border border-slate-700">
                  <ShieldCheck size={14} className="text-blue-400" /> {badge}
                </span>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {gig.trust.testimonials.map((review, i) => (
                <div key={i} className="glass-panel p-5 rounded-xl">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < review.rating ? 'fill-yellow-400' : 'text-slate-600'} />)}
                  </div>
                  <p className="text-slate-300 text-sm mb-4">"{review.text}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">{review.user.charAt(0)}</div>
                    <span className="text-xs font-medium text-slate-400">{review.user}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Quick Summary Card */}
          <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80">
            <h4 className="font-semibold mb-4 text-white flex items-center gap-2">
              <Info size={18} className="text-blue-400" /> Quick Summary
            </h4>
            <ul className="space-y-3">
              {gig.quickSummary.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Smart Comparison Slider (Pricing) */}
          <div className="glass-panel rounded-2xl overflow-hidden relative">
            {currentPricing.recommended && (
              <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider z-20">
                Recommended
              </div>
            )}
            <div className="p-1 bg-slate-800/80 m-4 rounded-xl flex relative">
              {(['basic', 'standard', 'premium'] as PricingTier[]).map((tier) => (
                <button 
                  key={tier}
                  onClick={() => setActiveTier(tier)}
                  className={`flex-1 py-2.5 text-sm font-semibold capitalize relative z-10 transition-colors duration-300 ${activeTier === tier ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  {tier}
                </button>
              ))}
              <motion.div 
                className="absolute top-1 bottom-1 w-[calc(33.33%-2px)] bg-slate-700 rounded-lg shadow-md border border-white/10"
                animate={{ 
                  left: activeTier === 'basic' ? '4px' : activeTier === 'standard' ? 'calc(33.33% + 2px)' : 'calc(66.66%)' 
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </div>
            
            <div className="px-6 pb-6 pt-2">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTier}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex justify-between items-end mb-2">
                    <h3 className="text-xl font-bold text-white">{currentPricing.name}</h3>
                    <span className="text-3xl font-bold text-white">${currentPricing.price}</span>
                  </div>
                  <p className="text-slate-400 text-sm mb-4 min-h-[40px]">
                    {currentPricing.desc}
                  </p>
                  
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-6 text-xs text-blue-300 font-medium flex items-start gap-2">
                    <Info size={14} className="shrink-0 mt-0.5" />
                    {currentPricing.hint}
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-center justify-between text-sm text-slate-300 font-medium border-b border-slate-700/50 pb-3">
                      <span className="flex items-center gap-2"><Clock size={16} className="text-slate-500"/> Delivery</span>
                      <span className="text-white">{currentPricing.delivery}</span>
                    </div>
                    {currentPricing.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle2 size={16} className="text-green-400 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="primary" className="w-full py-3.5 text-base">
                    Continue with {currentPricing.name}
                  </Button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Ask Before Hiring */}
          <div className="glass-panel p-6 rounded-2xl">
            <h4 className="font-semibold mb-4 flex items-center gap-2 text-white">
              <MessageSquare size={18} className="text-pink-400" /> Ask Before Hiring
            </h4>
            <div className="space-y-2 mb-4">
              {['Can you match this style?', 'What\'s your turnaround time?', 'Do you offer source files?'].map(q => (
                <button key={q} className="w-full text-left px-4 py-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-700 text-sm text-slate-300 transition-colors border border-transparent hover:border-slate-600">
                  {q}
                </button>
              ))}
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Type a custom message..." 
                className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-blue-500 text-white placeholder-slate-500" 
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition-colors">
                <Send size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Cinematic Viewer Modal */}
      <AnimatePresence>
        {selectedPortfolio && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              transition={{ duration: 0.3, delay: 0.1 }}
              className="absolute inset-0 bg-[rgba(11,18,32,0.85)] backdrop-blur-md" 
              onClick={() => setSelectedPortfolio(null)} 
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }} 
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl h-[85vh] flex flex-col md:flex-row bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <button 
                className="absolute top-4 right-4 md:right-auto md:left-4 z-20 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black transition-colors" 
                onClick={() => setSelectedPortfolio(null)}
              >
                <X size={20} />
              </button>
              
              {/* Media Area */}
              <div className="flex-1 bg-black relative flex items-center justify-center group">
                <img src={selectedPortfolio.url} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                {selectedPortfolio.type === 'video' && (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <PlayCircle size={64} className="text-white/50 group-hover:text-white/80 transition-colors" />
                    </div>
                    {/* Scrubbable timeline simulation */}
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-800 cursor-pointer">
                      <div className="h-full bg-blue-500 w-1/3 group-hover:h-2.5 transition-all relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow" />
                      </div>
                    </div>
                  </>
                )}
              </div>
              
              {/* Info Panel */}
              <div className="w-full md:w-96 p-8 overflow-y-auto border-l border-white/10 bg-slate-900/80 backdrop-blur-md custom-scrollbar">
                <h3 className="text-2xl font-bold mb-6 text-white">Project Breakdown</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Client Context</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{selectedPortfolio.breakdown}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tools Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPortfolio.tools.map((t: string) => (
                        <span key={t} className="px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-md text-xs text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                    <h4 className="text-xs font-bold text-green-500 uppercase tracking-wider mb-1">Business Impact</h4>
                    <p className="text-green-400 font-medium">{selectedPortfolio.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* You May Also Like */}
      <div className="mt-20">
        <h3 className="text-2xl font-semibold mb-8">You May Also Like</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Link key={i} to={`/gig/${i}`} className="block group">
              <div className="glass-panel glass-panel-actionable rounded-2xl overflow-hidden">
                <div className="relative aspect-video overflow-hidden">
                  <img src={`https://picsum.photos/seed/related${i}/400/250`} alt="Related Gig" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-lg text-sm font-semibold text-white border border-white/10">
                    ${100 * i}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-1 mb-2">
                    Professional Video Editing {i}
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="Creator" className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
                      <span className="text-xs text-slate-300">Creator {i}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-yellow-400">
                      <Star size={12} className="fill-yellow-400" />
                      4.{9 - i}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
