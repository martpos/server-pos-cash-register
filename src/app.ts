import cors from 'cors';
import morgan from 'morgan';
import express, { json } from 'express';
import { corsConfig } from './config';
import { api, helloworld, favicon, home, verifyAuth } from './routes';
import { cashRegistersRoute } from './apps';
import { auth } from './middleware';

export const app = express();

app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(favicon);
app.use(home);
app.use(helloworld);
app.use(api);
app.use('/api', auth, verifyAuth);
app.use('/api/cashRegister', auth, cashRegistersRoute);
