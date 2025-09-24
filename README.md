# AstroService - Full Stack Astrology Service Website

A comprehensive full-stack web application for astrology services with client booking functionality and admin dashboard for order management.

## Features

### Client Features
- **User Authentication**: Secure registration and login system
- **Service Catalog**: Browse available astrology services
- **Service Booking**: Book appointments with detailed scheduling
- **Order Management**: View and track personal orders
- **Responsive Design**: Mobile-friendly interface

### Admin Features
- **Dashboard**: Comprehensive analytics and statistics
- **Order Management**: Track and update order statuses
- **Service Management**: Add, edit, and manage services
- **User Management**: View client information
- **Real-time Analytics**: Revenue tracking and order statistics

### Services Offered
- Horoscope Reading
- Tarot Card Reading
- Numerology Analysis
- Palm Reading
- Vastu Consultation
- Custom Astrology Services

## Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Express Validator** for input validation
- **CORS** for cross-origin requests

### Frontend
- **React** with TypeScript
- **Material-UI** for modern UI components
- **React Router** for navigation
- **Axios** for API calls
- **Recharts** for data visualization

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup
1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/astrology-service
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
STRIPE_SECRET_KEY=your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

3. Start the backend server:
```bash
npm run dev
```

### Frontend Setup
1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - Get all active services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/orders` - Get all orders with filters
- `GET /api/admin/users` - Get all users
- `GET /api/admin/services` - Get all services (including inactive)

## Database Schema

### User Model
- Personal information (name, email, phone)
- Birth details (date, time, place)
- Authentication (password, role)
- Account status (verification, creation date)

### Service Model
- Service details (name, description, price)
- Categorization (category, duration)
- Status (active/inactive)
- Media (image URL)

### Order Model
- User and service references
- Order tracking (number, status, payment)
- Scheduling (date, time)
- Client and service details snapshot
- Transaction information

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection
- Role-based access control

## Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB instance
2. Configure environment variables
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the React application:
```bash
cd client
npm run build
```
2. Deploy the build folder to platforms like Netlify, Vercel, or AWS S3

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.

