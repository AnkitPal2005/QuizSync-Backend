import express, { type Application, type Request, type Response } from 'express';
import { originMiddleware } from './middleware/origin.middleware';
import { sendSuccess } from './utils/response';

const app: Application = express();

app.use(originMiddleware);
app.use(express.json());

app.get('/api/health', (_req: Request, res: Response) => {
	return sendSuccess(res, 'QuizSync API is running smoothly!');
});

export default app;
