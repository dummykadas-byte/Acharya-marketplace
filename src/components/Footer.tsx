import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 bg-[#0F172A] py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2 group mb-4">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]">
              A
            </div>
            <span className="font-display font-semibold text-xl tracking-tight text-white">
              Acharya Market
            </span>
          </Link>
          <p className="text-slate-400 text-sm">
            The student-first platform for showcasing and monetizing your talents.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-white mb-4">Categories</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Video Editing</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Graphic Design</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Web Development</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Digital Marketing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">About</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">How it Works</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Trust & Safety</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Help Center</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Join Us</h4>
          <p className="text-sm text-slate-400 mb-4">
            Ready to turn your skills into opportunities?
          </p>
          <button className="px-6 py-2 rounded-xl gradient-bg text-white font-semibold text-sm shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transition-all">
            Become a Creator
          </button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Acharya Market. All rights reserved.
      </div>
    </footer>
  );
}
