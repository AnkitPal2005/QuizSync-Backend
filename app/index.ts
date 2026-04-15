import cors from 'cors';
import express, { type Application, type Request, type Response } from 'express';

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: 'QuizSync API is running smoothly!',
		timestamp: new Date().toISOString()
	});
});

export default app;
