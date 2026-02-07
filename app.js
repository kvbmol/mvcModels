const express = require('express');

const registerRoutes = require('./routes/registerRoutes');
const app = express();

app.use('/register', registerRoutes);

app.listen(3000, () => console.log('Server on port 3000'));
