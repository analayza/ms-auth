import express from 'express';
import routeAuth from './routes/routeAuth.js';

const app = express();
app.use(express.json());

app.use('/api/v1/auth', routeAuth);

export default app;