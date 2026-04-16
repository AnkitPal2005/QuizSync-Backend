import { createServer } from 'http';
import argvMap from './app/libs/argvMap.js';
import './app/config/env.js';
import app from './app/index.js';

const server = createServer(app);

const portArg = argvMap.get('port');
const port = typeof portArg === 'number' ? portArg : 5000;

server.listen(port, (err?: Error) => {
	if (!err) {
		console.info(`Server Started at port ${port}`);
		return;
	}
	console.error(err);
	process.exit(1);
});
