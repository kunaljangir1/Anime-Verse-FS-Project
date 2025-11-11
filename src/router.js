import { Routes, Route } from 'react-router-dom';
import AnimeList from './pages/AnimeList';
import AnimeDetail from './pages/AnimeDetail';
import Login from './pages/Login';
import Register from './pages/Register';

export default function AppRoutes() {
  return (
    <Routes>
      {/* AniList-powered anime list and detail views */}
      <Route path="/" element={<AnimeList />} />
      <Route path="/anime/:id" element={<AnimeDetail />} />

      {/* Auth routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
