import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Typography, Grid, Box } from '@mui/material';
import { searchKurals } from '../utils/dataUtils';
import KuralCard from '../components/KuralCard';
import ChapterCard from '../components/ChapterCard';

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const [results, setResults] = useState({ kurals: [], chapters: [] });
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('thirukkural_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (query) {
      setResults(searchKurals(query));
    } else {
      setResults({ kurals: [], chapters: [] });
    }
  }, [query]);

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

  const hasResults = results.kurals.length > 0 || results.chapters.length > 0;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" color="primary" gutterBottom>
        Search Results for "{query}"
      </Typography>

      {!hasResults && query && (
        <Typography variant="body1">No results found.</Typography>
      )}

      {results.chapters.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" color="text.secondary" gutterBottom sx={{ borderBottom: '1px solid', pb: 1, mb: 2 }}>
            Chapters
          </Typography>
          <Grid container spacing={3}>
            {results.chapters.map((chapter) => (
              <Grid item xs={12} sm={6} md={4} key={chapter.number}>
                <ChapterCard chapter={chapter} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {results.kurals.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" color="text.secondary" gutterBottom sx={{ borderBottom: '1px solid', pb: 1, mb: 2 }}>
            Kurals
          </Typography>
          <Grid container spacing={3}>
            {results.kurals.map((kural) => (
              <Grid item xs={12} sm={6} md={4} key={kural.Number}>
                <KuralCard 
                  kural={kural} 
                  isBookmarked={bookmarks.includes(kural.Number)}
                  onToggleBookmark={handleToggleBookmark}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
}

export default SearchPage;
