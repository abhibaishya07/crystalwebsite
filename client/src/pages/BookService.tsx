import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { format } from 'date-fns';

interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: string;
}

const BookService: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    scheduledDate: '',
    scheduledTime: '',
    paymentMethod: 'card',
    notes: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchService();
  }, [serviceId, user, navigate]);

  const fetchService = async () => {
    try {
      const response = await axios.get(`/api/services/${serviceId}`);
      setService(response.data);
    } catch (err: any) {
      setError('Failed to fetch service details');
      console.error('Error fetching service:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const response = await axios.post('/api/orders', {
        serviceId,
        ...formData
      });
      
      setSuccess('Service booked successfully! You will receive a confirmation email shortly.');
      setTimeout(() => {
        navigate('/my-orders');
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to book service');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading service details...
        </Typography>
      </Container>
    );
  }

  if (!service) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert severity="error">Service not found</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom textAlign="center">
        Book Service
      </Typography>

      <Grid container spacing={4}>
        {/* Service Details */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                {service.name}
              </Typography>
              <Chip label={service.category} color="primary" sx={{ mb: 2 }} />
              <Typography variant="body1" color="text.secondary" paragraph>
                {service.description}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" color="primary.main">
                  ${service.price}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Duration: {service.duration}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Booking Form */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Booking Details
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="scheduledDate"
                label="Preferred Date"
                name="scheduledDate"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={formData.scheduledDate}
                onChange={handleChange}
                inputProps={{
                  min: format(new Date(), 'yyyy-MM-dd')
                }}
              />
              
              <TextField
                margin="normal"
                required
                fullWidth
                id="scheduledTime"
                label="Preferred Time"
                name="scheduledTime"
                type="time"
                InputLabelProps={{ shrink: true }}
                value={formData.scheduledTime}
                onChange={handleChange}
              />

              <TextField
                margin="normal"
                fullWidth
                id="paymentMethod"
                select
                label="Payment Method"
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                SelectProps={{
                  native: true,
                }}
              >
                <option value="card">Credit/Debit Card</option>
                <option value="upi">UPI</option>
                <option value="netbanking">Net Banking</option>
                <option value="wallet">Digital Wallet</option>
              </TextField>

              <TextField
                margin="normal"
                fullWidth
                id="notes"
                label="Additional Notes (Optional)"
                name="notes"
                multiline
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any specific questions or requirements..."
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2, py: 1.5 }}
                disabled={submitting}
              >
                {submitting ? <CircularProgress size={24} /> : `Book for $${service.price}`}
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default BookService;

