import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import GenPalette from './pages/GenPalette.jsx';
import HallOfColors from './pages/HallOfColors';
import ColorLab from './pages/ColorLab.jsx';
import PCA from './pages/PCA';
import Archive from './pages/Archive';



export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/extractor" element={<GenPalette/>} />
        <Route path="/hall" element={<HallOfColors/>} />
        <Route path="/lab" element={<ColorLab/>} />
        <Route path="/analysis" element={<PCA/>} />
        <Route path="/saved" element={<Archive/>} />

        <Route path="*" element={<Navigate to="/" replace/>} />
      </Routes>
    </Router>
  );
}