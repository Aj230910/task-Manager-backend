const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// DB connect
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api/tasks', require('./routes/tasks'));

app.get('/', (req, res) => res.send('Task Manager Backend Running Without Login'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
