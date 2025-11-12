const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mahasiswaRoutes = require('./routes/mahasiswaRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/mahasiswa', mahasiswaRoutes);

const PORT = 3001; // berbeda dengan mahasiswa
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});