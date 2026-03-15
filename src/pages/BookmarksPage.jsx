import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Box } from '@mui/material';
import KuralCard from '../components/KuralCard';
import { getKuralById } from '../utils/dataUtils';

function BookmarksPage() {
  const [bookmarkedKurals, setBookmarkedKurals] = useState([]);
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('thirukkural_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    // Load fresh bookmarks from localStorage
    const saved = localStorage.getItem('thirukkural_bookmarks');
    const loadedBookmarks = saved ? JSON.parse(saved) : [];
    
    // Resolve full objects
    const resolved = loadedBookmarks.map(id => getKuralById(id)).filter(k => k);
    setBookmarkedKurals(resolved);
    setBookmarks(loadedBookmarks);
  }, []);

  const handleToggleBookmark = (kuralId) => {
    let updated;
    if (bookmarks.includes(kuralId)) {
      updated = bookmarks.filter(id => id !== kuralId);
    } else {
      updated = [...bookmarks, kuralId];
    }
    setBookmarks(updated);
    localStorage.setItem('thirukkural_bookmarks', JSON.stringify(updated));
    
    // In bookmarks page, clicking bookmark will unbookmark, so immediately update list.
    const resolved = updated.map(id => getKuralById(id)).filter(k => k);
    setBookmarkedKurals(resolved);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, borderBottom: '2px solid', borderColor: 'primary.main', pb: 2 }}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
          My Bookmarks
        </Typography>
      </Box>

      {bookmarkedKurals.length === 0 ? (
        <Typography variant="body1">You have no bookmarked Kurals yet.</Typography>
      ) : (
        <Grid container spacing={3}>
          {bookmarkedKurals.map((kural) => (
            <Grid item xs={12} sm={6} md={4} key={kural.Number}>
              <KuralCard 
                kural={kural} 
                isBookmarked={true}
                onToggleBookmark={handleToggleBookmark}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default BookmarksPage;
