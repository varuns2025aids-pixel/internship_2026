const  express = require('express');
const helmet = require('helmet');
const app = express();
const errorHandler = require('./middleware/errorMiddleware');
const port = 3000;
require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');
const upload = require('./middleware/uploadmiddleware');
const { uploadFile } = require('./controller/uploadController');
app.use(helmet())
app.use(errorHandler);

app.use(express.json());

app.use('/api/tasks', require('./routes/taskRoutes'));
app.post('/api/upload', upload.single('file'), uploadFile);
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

async function connectDB() {
  try {
    const rawMongoUri = process.env.MONGO_URI || process.env.MONGO_URL;
    const mongoUri = rawMongoUri?.replace(/([?&])authSource=(?=&|$)/, '$1authSource=admin');
    if (!mongoUri) {
      throw new Error('MONGO_URI or MONGO_URL is missing from .env');
    }
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
  }
}

connectDB();
