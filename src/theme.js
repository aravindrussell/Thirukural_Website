import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    background: {
      default: '#F5E6C8', // Light parchment paper color
      paper: '#FFF6E5',   // Slightly lighter for cards
    },
    primary: {
      main: '#8B5E3C',    // Accent color
    },
    text: {
      primary: '#2E1B0F', // Primary text
      secondary: '#5A3D2B',
    },
  },
  typography: {
    fontFamily: '"Noto Serif Tamil", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      color: '#2E1B0F',
    },
    h2: {
      fontWeight: 700,
      color: '#2E1B0F',
    },
    h3: {
      fontWeight: 700,
      color: '#2E1B0F',
    },
    h4: {
      fontWeight: 700,
      color: '#2E1B0F',
    },
    h5: {
      fontWeight: 700,
      color: '#2E1B0F',
    },
    h6: {
      fontWeight: 700,
      color: '#2E1B0F',
    },
    body1: {
      fontSize: '1.2rem',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16, // Rounded card edges
          boxShadow: '0 4px 8px rgba(46, 27, 15, 0.1)', // Subtle shadow matching the theme
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
  },
});

export default theme;
