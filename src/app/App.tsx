import { BrowserRouter, Routes, Route } from 'react-router';
import LandingPage from './routes/LandingPage';
import Workspace from './routes/Workspace';
import HarmonyNetworkBackground from '../components/global/HarmonyNetworkBackground';

export default function App() {
  return (
    <BrowserRouter>
      {/* Global Background Layer */}
      <HarmonyNetworkBackground />
      
      {/* Application Content Layer */}
      <div className="relative z-10 w-full min-h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/workspace" element={<Workspace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
