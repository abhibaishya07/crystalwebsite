import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Paper,
  useTheme
} from '@mui/material';
import {
  Star,
  Psychology,
  Calculate,
  Handshake,
  Home as HomeIcon,
  Security
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const services = [
    {
      title: 'Horoscope Reading',
      description: 'Get detailed insights about your future based on your birth chart and planetary positions.',
      icon: <Star sx={{ fontSize: 40, color: 'primary.main' }} />,
      price: '$49'
    },
    {
      title: 'Tarot Card Reading',
      description: 'Discover what the cards reveal about your life path and current situation.',
      icon: <Psychology sx={{ fontSize: 40, color: 'primary.main' }} />,
      price: '$39'
    },
    {
      title: 'Numerology Analysis',
      description: 'Understand your life path number and its influence on your destiny.',
      icon: <Calculate sx={{ fontSize: 40, color: 'primary.main' }} />,
      price: '$29'
    },
    {
      title: 'Palm Reading',
      description: 'Explore your personality and future through the lines on your palm.',
      icon: <Handshake sx={{ fontSize: 40, color: 'primary.main' }} />,
      price: '$35'
    }
  ];

  const features = [
    {
      title: 'Expert Astrologers',
      description: 'Our certified astrologers have years of experience in various astrological practices.',
      icon: <HomeIcon sx={{ fontSize: 30 }} />
    },
    {
      title: 'Secure & Private',
      description: 'Your personal information and readings are completely confidential and secure.',
      icon: <Security sx={{ fontSize: 30 }} />
    },
    {
      title: '24/7 Availability',
      description: 'Book your session anytime and get your reading at your convenience.',
      icon: <Star sx={{ fontSize: 30 }} />
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6a1b9a 0%, #9c4dcc 100%)',
          color: 'white',
          py: 8,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Discover Your Destiny
          </Typography>
          <Typography variant="h5" component="p" sx={{ mb: 4, opacity: 0.9 }}>
            Professional astrology services to guide you through life's journey
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: 'secondary.main',
              color: 'white',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              '&:hover': {
                backgroundColor: 'secondary.dark'
              }
            }}
            onClick={() => navigate('/services')}
          >
            Explore Services
          </Button>
        </Container>
      </Box>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Our Services
        </Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: theme.shadows[8]
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    {service.icon}
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                    {service.description}
                  </Typography>
                  <Typography variant="h6" color="primary.main" sx={{ fontWeight: 'bold' }}>
                    {service.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box textAlign="center" sx={{ mt: 4 }}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/services')}
            sx={{ px: 4 }}
          >
            View All Services
          </Button>
        </Box>
      </Container>

      {/* Features Section */}
      <Box sx={{ backgroundColor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ mb: 6 }}>
            Why Choose Us?
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}
                >
                  <Box sx={{ mb: 2, color: 'primary.main' }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h3" component="h2" gutterBottom>
          Ready to Begin Your Journey?
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Book your personalized astrology reading today and discover what the stars have in store for you.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/services')}
          sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
        >
          Book Now
        </Button>
      </Container>
    </Box>
  );
};

export default Home;

