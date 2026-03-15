import React from 'react';
import { Card, CardContent, Typography, CardActions, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function ChapterCard({ chapter }) {
  const navigate = useNavigate();

  // chapter data structure from detail.json: 
  // needs processing to match properly since it is deeply nested. 
  // Assuming 'chapter' prop passed here is already flattened:
  // { number: 1, name: "கடவுள் வாழ்த்து", sectionName: "அறம்", start: 1, end: 10 }
  
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          Section: {chapter.sectionName}
        </Typography>
        <Typography variant="h5" component="div" sx={{ mb: 1 }}>
          {chapter.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Chapter: {chapter.number} | Kurals: {chapter.start} - {chapter.end}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="primary" onClick={() => navigate(`/chapter/${chapter.number}`)}>
          View Kurals
        </Button>
      </CardActions>
    </Card>
  );
}

export default ChapterCard;
