import { Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomePage from './pages/HomePage';
import ChapterPage from './pages/ChapterPage';
import KuralDetailPage from './pages/KuralDetailPage';
import SearchPage from './pages/SearchPage';
import BookmarksPage from './pages/BookmarksPage';

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chapter/:chapterId" element={<ChapterPage />} />
        <Route path="/kural/:kuralId" element={<KuralDetailPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
      </Routes>
    </>
  );
}

export default App;
