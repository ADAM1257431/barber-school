require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const Admin = require('./models/Admin');

const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/formations', require('./routes/formationRoutes'));
app.use('/api/reservations', require('./routes/reservationRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));

// Auto-seed admin from .env on startup
const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  const exists = await Admin.findOne({ email });
  if (!exists) {
    await new Admin({ email, password }).save();
    console.log(`Admin created: ${email}`);
  }
};

// Database Connection + Start
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/barber_academy')
.then(async () => {
  console.log('MongoDB Connected');
  await seedAdmin();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch(err => console.log('MongoDB Connection Error:', err));
