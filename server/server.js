require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const foodRoutes = require('./routes/food');

const app = express();
app.use(cors());
app.use(express.json());

// Health route
app.get('/', (req, res) => res.send('Online Food Delivery API is running'));

// Routes
app.use('/api/food', foodRoutes);

// Connect DB and start server
const PORT = process.env.PORT || 5001;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
  });
