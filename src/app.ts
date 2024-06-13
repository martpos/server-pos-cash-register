import cors from 'cors';
import express, { json } from 'express';
import morgan from 'morgan';
import { cashRegistersRoute } from './apps';
import { corsConfig } from './config';
import { auth } from './middleware';
import { api, helloworld, home, verifyAuth } from './routes';

const app = express();

app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(home);
app.use(helloworld);
app.use(api);
app.use('/api/cashRegister', auth, cashRegistersRoute);
app.use('/api', auth, verifyAuth);

export { app };
