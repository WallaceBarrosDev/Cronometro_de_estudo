import express from 'express';
import dotenv from 'dotenv';
import timerRoutes from './routes/timer';
import statsRoutes from './routes/stats';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.use('/timer', timerRoutes);
app.use('/stats', statsRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
