import cors from 'cors';

export const originMiddleware = cors({
  origin: ['http://localhost:3000'],
  credentials: true
});