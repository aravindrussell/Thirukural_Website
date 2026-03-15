import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Card, CardContent, Divider, Button, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import HomeIcon from '@mui/icons-material/Home';
import { getKuralById, getChapterById } from '../utils/dataUtils';

function KuralDetailPage() {
  const { kuralId } = useParams();
  const navigate = useNavigate();
  const [kural, setKural] = useState(null);
  const [chapter, setChapter] = useState(null);

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('thirukkural_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const kData = getKuralById(kuralId);
    setKural(kData);
    if (kData) {
      // Find chapter containing this kural
      // Every chapter has exactly 10 kurals. Chapter 1 is 1-10, Chapter 2 is 11-20
      const chapterNum = Math.ceil(kData.Number / 10);
      setChapter(getChapterById(chapterNum));
    }
  }, [kuralId]);

  const handleToggleBookmark = (id) => {
    let updated;
    if (bookmarks.includes(id)) {
      updated = bookmarks.filter(bid => bid !== id);
    } else {
      updated = [...bookmarks, id];
    }
    setBookmarks(updated);
    localStorage.setItem('thirukkural_bookmarks', JSON.stringify(updated));
  };

  if (!kural) return <Container sx={{ mt: 4 }}><Typography>Kural not found.</Typography></Container>;

  const isBookmarked = bookmarks.includes(kural.Number);

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Button startIcon={<HomeIcon />} onClick={() => navigate('/')}>
          Home
        </Button>
        {chapter && (
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(`/chapter/${chapter.number}`)}>
            Back to {chapter.name}
          </Button>
        )}
      </Box>

      <Card sx={{ 
        position: 'relative', 
        p: { xs: 2, md: 4 }, 
        mb: 4, 
        backgroundColor: 'background.paper' 
      }}>
        <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
          <IconButton onClick={() => handleToggleBookmark(kural.Number)} color="primary">
            {isBookmarked ? <BookmarkIcon fontSize="large" /> : <BookmarkBorderIcon fontSize="large" />}
          </IconButton>
        </Box>

        <CardContent>
          <Typography variant="h5" color="text.secondary" gutterBottom align="center">
            {chapter?.name} - குறள் {kural.Number}
          </Typography>
          
          <Box sx={{ my: 4, textAlign: 'center' }}>
            <Typography variant="h4" component="p" sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main', lineHeight: 1.8 }}>
              {kural.Line1}
            </Typography>
            <Typography variant="h4" component="p" sx={{ fontWeight: 'bold', color: 'primary.main', lineHeight: 1.8 }}>
              {kural.Line2}
            </Typography>
          </Box>
          <Divider sx={{ my: 3 }} />

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>மு.வ உரை:</Typography>
            <Typography variant="body1">{kural.mv}</Typography>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>சாலமன் பாப்பையா உரை:</Typography>
            <Typography variant="body1">{kural.sp}</Typography>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>கலைஞர் உரை:</Typography>
            <Typography variant="body1">{kural.mk}</Typography>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>English Translation:</Typography>
            <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 1 }}>
              {kural.Translation}
            </Typography>
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" color="primary" gutterBottom>Explanation:</Typography>
            <Typography variant="body1">
              {kural.explanation}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button 
          variant="outlined" 
          startIcon={<ArrowBackIcon />} 
          disabled={kural.Number <= 1}
          onClick={() => navigate(`/kural/${kural.Number - 1}`)}
        >
          Previous Kural
        </Button>
        <Button 
          variant="outlined" 
          endIcon={<ArrowForwardIcon />} 
          disabled={kural.Number >= 1330}
          onClick={() => navigate(`/kural/${kural.Number + 1}`)}
        >
          Next Kural
        </Button>
      </Box>
    </Container>
  );
}

export default KuralDetailPage;
