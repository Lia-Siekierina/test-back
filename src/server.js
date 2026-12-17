import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import usersRoutes from './routes/usersRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use(usersRoutes);

// невідома адреса
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// вилов помилок
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

await mongoose.connect(process.env.MONGO_URL);
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server: http://localhost:${port}`));
