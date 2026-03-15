import React from 'react';
import { Card, CardContent, Typography, CardActions, Button, IconButton, Box } from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { useNavigate } from 'react-router-dom';

function KuralCard({ kural, isBookmarked, onToggleBookmark }) {
  const navigate = useNavigate();

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <Box sx={{ position: 'absolute', top: 5, right: 5 }}>
        <IconButton onClick={() => onToggleBookmark(kural.Number)} color="primary" size="small">
          {isBookmarked ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
      </Box>
      <CardContent sx={{ flexGrow: 1, pt: 4 }}>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          Kural {kural.Number}
        </Typography>
        <Typography variant="body1" component="div" sx={{ fontWeight: 'bold', mb: 1, whiteSpace: 'pre-line' }}>
          {kural.Line1}
          <br/>
          {kural.Line2}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="primary" onClick={() => navigate(`/kural/${kural.Number}`)}>
          Read Meaning
        </Button>
      </CardActions>
    </Card>
  );
}

export default KuralCard;
