import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import GigDetail from './pages/GigDetail';
import Profile from './pages/Profile';
import Requests from './pages/Requests';
import RequestDetail from './pages/RequestDetail';
import { useState } from 'react';
import OnboardingModal from './components/OnboardingModal';

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <Navbar onJoinClick={() => setIsJoinModalOpen(true)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onJoinClick={() => setIsJoinModalOpen(true)} />} />
            <Route path="/gig/:id" element={<GigDetail />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/request/:id" element={<RequestDetail />} />
          </Routes>
        </main>
        <Footer />
        
        <OnboardingModal 
          isOpen={isJoinModalOpen} 
          onClose={() => setIsJoinModalOpen(false)} 
        />
      </div>
    </Router>
  );
}
