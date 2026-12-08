import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import DaftarTugas from './pages/DaftarTugas.jsx';
import DetailTugas from './pages/DetailTugas.jsx';
import Tentang from './pages/Tentang.jsx';
import TidakDitemukan from './pages/TidakDitemukan.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DaftarTugas />} />
        <Route path="tugas/:id" element={<DetailTugas />} />
        <Route path="tentang" element={<Tentang />} />
        <Route path="*" element={<TidakDitemukan />} />
      </Route>
    </Routes>
  );
}
