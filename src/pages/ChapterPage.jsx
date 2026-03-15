import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Typography,Box, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import KuralCard from '../components/KuralCard';
import { getChapterById, getKuralsByChapter } from '../utils/dataUtils';

function ChapterPage() {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const [chapter, setChapter] = useState(null);
  const [kurals, setKurals] = useState([]);
  
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('thirukkural_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const chapterData = getChapterById(chapterId);
    setChapter(chapterData);
    if (chapterData) {
      setKurals(getKuralsByChapter(chapterId));
    }
  }, [chapterId]);

  const handleToggleBookmark = (kuralId) => {
    let updated;
    if (bookmarks.includes(kuralId)) {
      updated = bookmarks.filter(id => id !== kuralId);
    } else {
      updated = [...bookmarks, kuralId];
    }
    setBookmarks(updated);
    localStorage.setItem('thirukkural_bookmarks', JSON.stringify(updated));
  };

  if (!chapter) return <Container sx={{mt: 4}}><Typography>Chapter not found.</Typography></Container>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ mb: 2 }}>
        Back to Home
      </Button>
      <Box sx={{ mb: 4, borderBottom: '2px solid', borderColor: 'primary.main', pb: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom color="primary.main" sx={{ fontWeight: 'bold' }}>
          {chapter.name}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Chapter {chapter.number} • Section: {chapter.sectionName} • {chapter.groupName}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
        {kurals.map((kural) => (
          <Box key={kural.Number} sx={{ width: '100%', maxWidth: 800, textAlign: 'left' }}>
            <KuralCard 
              kural={kural} 
              isBookmarked={bookmarks.includes(kural.Number)}
              onToggleBookmark={handleToggleBookmark}
            />
          </Box>
        ))}
      </Box>
    </Container>
  );
}

export default ChapterPage;
