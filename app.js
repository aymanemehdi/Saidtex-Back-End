const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const loginRoutes = require('./routes/loginRoutes');
const partnerRoutes = require('./routes/partnerRoutes');
const middlewareLog = require('./middlewares/middleware');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(middlewareLog);

mongoose.connect(process.env.URL)
  .then(() => console.log("Connected to database"))
  .catch((error) => console.log("Error: ", error));

app.use('/login', loginRoutes);
app.use('/partner', partnerRoutes);

if (!process.env.VERCEL) {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
