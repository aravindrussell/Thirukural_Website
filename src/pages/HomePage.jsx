import React, { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box, Card, CardContent } from '@mui/material';
import ChapterCard from '../components/ChapterCard';
import KuralCard from '../components/KuralCard';
import { getAllChapters, getRandomKural } from '../utils/dataUtils';

function HomePage() {
  const [chapters, setChapters] = useState([]);
  const [dailyKural, setDailyKural] = useState(null);

  // Initialize data
  useEffect(() => {
    setChapters(getAllChapters());
    setDailyKural(getRandomKural());
  }, []);

  // Simple bookmark handlers for Daily Kural
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('thirukkural_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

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

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom color="primary.main" sx={{ fontWeight: 'bold' }}>
          திருக்குறள்
        </Typography>
        <Typography variant="h5" color="text.secondary">
          Thiruvalluvar
        </Typography>
      </Box>

      {dailyKural && (
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ borderBottom: '2px solid #8B5E3C', display: 'inline-block', pb: 1 }}>
            Daily Kural
          </Typography>
          <Box sx={{ maxWidth: 600, mt: 2 }}>
            <KuralCard 
              kural={dailyKural} 
              isBookmarked={bookmarks.includes(dailyKural.Number)}
              onToggleBookmark={handleToggleBookmark}
            />
          </Box>
        </Box>
      )}

      <Typography variant="h4" component="h2" gutterBottom sx={{ borderBottom: '2px solid #8B5E3C', display: 'inline-block', pb: 1, mb: 3 }}>
        Chapters
      </Typography>
      <Grid container spacing={3}>
        {chapters.map((chapter) => (
          <Grid item xs={12} sm={6} md={4} lg={4} xl={4} key={chapter.number}>
            <ChapterCard chapter={chapter} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default HomePage;
