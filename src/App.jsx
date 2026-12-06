import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SolarSystemExplorer from './pages/SolarSystemExplorer';
import PlanetDetails from './pages/PlanetDetails';
import PlanetComparison from './pages/PlanetComparison';
import SpaceFacts from './pages/SpaceFacts';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/explorer" element={<SolarSystemExplorer />} />
        <Route path="/planet/:planetId" element={<PlanetDetails />} />
        <Route path="/planet" element={<PlanetDetails />} />
        <Route path="/compare" element={<PlanetComparison />} />
        <Route path="/facts" element={<SpaceFacts />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
