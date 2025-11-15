require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const categoryRoutes = require('./routes/category');
const serviceRoutes = require('./routes/service');

const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => res.json({ status: 'ok', message: 'Category-Service API' }));

app.use('/api', authRoutes);
app.use('/api', categoryRoutes);
app.use('/api', serviceRoutes);

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => {
    console.log('DB connected');
    // Sync models
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('Models synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Unable to connect to DB:', err.message || err);
  });
