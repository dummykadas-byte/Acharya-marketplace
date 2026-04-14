import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

interface HomeProps {
  onJoinClick: () => void;
}

const CATEGORIES = ['All', 'Editing', 'Design', 'Writing', 'Marketing', 'Tech'];

const GIGS = [
  {
    id: '1',
    title: 'Cinematic Video Editor',
    tagline: 'I will edit your videos like a movie',
    thumbnail: 'https://picsum.photos/seed/video1/600/400',
    price: 200,
    skills: ['Editing', 'Color Grading'],
    creator: {
      name: 'Alex Chen',
      avatar: 'https://picsum.photos/seed/alex/100/100',
    },
    rating: 4.9,
  },
  {
    id: '2',
    title: 'Strategic Brand Designer',
    tagline: 'Crafting visual identities that convert',
    thumbnail: 'https://picsum.photos/seed/design1/600/400',
    price: 350,
    skills: ['Design', 'Branding'],
    creator: {
      name: 'Sarah Miller',
      avatar: 'https://picsum.photos/seed/sarah/100/100',
    },
    rating: 5.0,
  },
  {
    id: '3',
    title: 'Full-Stack Web Developer',
    tagline: 'Building fast, modern web applications',
    thumbnail: 'https://picsum.photos/seed/tech1/600/400',
    price: 500,
    skills: ['Tech', 'React', 'Node.js'],
    creator: {
      name: 'David Kim',
      avatar: 'https://picsum.photos/seed/david/100/100',
    },
    rating: 4.8,
  },
  {
    id: '4',
    title: 'Creative Copywriter',
    tagline: 'Words that sell your products',
    thumbnail: 'https://picsum.photos/seed/write1/600/400',
    price: 150,
    skills: ['Writing', 'SEO'],
    creator: {
      name: 'Emma Watson',
      avatar: 'https://picsum.photos/seed/emma/100/100',
    },
    rating: 4.7,
  },
  {
    id: '5',
    title: 'Social Media Manager',
    tagline: 'Growing your audience organically',
    thumbnail: 'https://picsum.photos/seed/market1/600/400',
    price: 250,
    skills: ['Marketing', 'Strategy'],
    creator: {
      name: 'James Lee',
      avatar: 'https://picsum.photos/seed/james/100/100',
    },
    rating: 4.9,
  },
  {
    id: '6',
    title: '3D Motion Graphics',
    tagline: 'Eye-catching animations for your brand',
    thumbnail: 'https://picsum.photos/seed/3d1/600/400',
    price: 400,
    skills: ['Design', 'Animation'],
    creator: {
      name: 'Mia Garcia',
      avatar: 'https://picsum.photos/seed/mia/100/100',
    },
    rating: 5.0,
  }
];

export default function Home({ onJoinClick }: HomeProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const filteredGigs = GIGS.filter(gig => {
    const matchesCategory = activeCategory === 'All' || gig.skills.includes(activeCategory);
    const matchesSearch = gig.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          gig.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const scrollToExplore = () => {
    document.getElementById('explore-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6">
        {/* Animated Background Elements with Parallax */}
        <motion.div style={{ y: yBg }} className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px] mix-blend-screen" />
          
          {/* Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, Math.random() * -500],
                opacity: [0.3, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Turn Your Skills Into <br />
            <span className="gradient-text">Opportunities</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto"
          >
            The student-first platform for showcasing and monetizing your talents. 
            Join the movement where every scroll discovers a new creator.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              variant="primary"
              onClick={scrollToExplore}
              className="w-full sm:w-auto px-8 py-4 text-base"
            >
              Explore Now <ChevronRight size={20} />
            </Button>
            <Button 
              variant="glass"
              onClick={onJoinClick}
              className="w-full sm:w-auto px-8 py-4 text-base"
            >
              Join Now
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Explore Section */}
      <section id="explore-section" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 space-y-8">
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="text-slate-400" size={20} />
              </div>
              <input
                type="text"
                placeholder="Search skills like Video Editing, Design, Coding..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-400 transition-all shadow-lg backdrop-blur-sm"
              />
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-white text-slate-900 shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                      : 'glass-panel text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredGigs.map((gig) => (
              <motion.div key={gig.id} variants={itemVariants}>
                <Link to={`/gig/${gig.id}`} className="block group">
                  <div className="glass-panel glass-panel-actionable rounded-2xl overflow-hidden">
                    {/* Thumbnail */}
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={gig.thumbnail} 
                        alt={gig.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                      
                      {/* Price Badge */}
                      <div className="absolute bottom-3 left-3 px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-lg text-sm font-semibold text-white border border-white/10">
                        ${gig.price}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                          {gig.title}
                        </h3>
                      </div>
                      
                      <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                        {gig.tagline}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {gig.skills.map(skill => (
                          <span key={skill} className="px-2 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-md border border-slate-700">
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Creator Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                        <div className="flex items-center gap-2">
                          <img 
                            src={gig.creator.avatar} 
                            alt={gig.creator.name} 
                            className="w-6 h-6 rounded-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-sm font-medium text-slate-300">{gig.creator.name}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm font-medium text-yellow-400">
                          <Star size={14} className="fill-yellow-400" />
                          {gig.rating}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          
          {filteredGigs.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-slate-400">No gigs found matching your criteria.</p>
            </div>
          )}

          {/* Skill Request CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 glass-panel p-8 md:p-12 rounded-3xl text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-pink-500/10 to-orange-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Didn't find what you're looking for?</h2>
              <p className="text-slate-400 mb-8 text-lg">Post a custom request and let the right creators come to you. It's fast, free, and gets you exactly what you need.</p>
              <Link to="/requests">
                <Button variant="primary" className="px-8 py-4 text-base shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                  Post a Request
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
