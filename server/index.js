require('dotenv').config();
const express = require('express');
const compareRoutes = require('./compareRoutes');


const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());

app.use('/api', compareRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
