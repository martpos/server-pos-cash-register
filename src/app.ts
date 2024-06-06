import cors from 'cors';
import express, { json } from 'express';
import morgan from 'morgan';
import { corsConfig } from './config';
import { api, helloworld, favicon } from './routes';

export const app = express();

app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(favicon);
app.use(helloworld);
app.use(api);
