import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import MaterialsPage from './pages/MaterialsPage';
import NewLoadingPage from './pages/NewLoadingPage';
import CheckLoadingPage from './pages/CheckLoadingPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen pb-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/materials" element={<MaterialsPage />} />
          <Route path="/loading/new" element={<NewLoadingPage />} />
          <Route path="/loading/:id" element={<CheckLoadingPage />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
