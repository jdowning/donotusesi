import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Takeaways from './components/Takeaways.jsx';
import StupidSwap from './components/StupidSwap.jsx';
import DiffViewer from './components/DiffViewer.jsx';
import EvidenceBoard from './components/EvidenceBoard.jsx';
import LoyaltyTest from './components/LoyaltyTest.jsx';
import PrecedentsTimeline from './components/PrecedentsTimeline.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header />
      <main>
        <Hero />
        <Takeaways />
        <StupidSwap />
        <DiffViewer />
        <EvidenceBoard />
        <LoyaltyTest />
        <PrecedentsTimeline />
      </main>
      <Footer />
    </div>
  );
}
