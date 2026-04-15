import express, { type Application, type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
const app: Application = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'QuizSync API is running smoothly! 🚀',
    timestamp: new Date().toISOString()
  });
});
app.listen(PORT, () => {
  console.log(`Server is blasting off on http://localhost:${PORT}`);
});