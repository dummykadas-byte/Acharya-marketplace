import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OnboardingModal from './components/OnboardingModal';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy load route components for better performance
const Home = lazy(() => import('./pages/Home'));
const GigDetail = lazy(() => import('./pages/GigDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const Requests = lazy(() => import('./pages/Requests'));
const RequestDetail = lazy(() => import('./pages/RequestDetail'));
const Collaborations = lazy(() => import('./pages/Collaborations'));
const CollaborationDetail = lazy(() => import('./pages/CollaborationDetail'));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <Navbar onJoinClick={() => setIsJoinModalOpen(true)} />
        <main className="flex-grow">
          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home onJoinClick={() => setIsJoinModalOpen(true)} />} />
                <Route path="/gig/:id" element={<GigDetail />} />
                <Route path="/profile/:id" element={<Profile />} />
                <Route path="/requests" element={<Requests />} />
                <Route path="/request/:id" element={<RequestDetail />} />
                <Route path="/collaborations" element={<Collaborations />} />
                <Route path="/collaboration/:id" element={<CollaborationDetail />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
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
