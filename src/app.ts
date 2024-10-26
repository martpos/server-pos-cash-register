import cors from 'cors';
import express, { json } from 'express';
import morgan from 'morgan';
import { cashRegistersRoute, cashClosingRoute, invoiceRoute } from './apps';
import { corsConfig, swaggerOptions } from './config';
import { VerifyJwtToken } from './middleware';
import { api, helloworld, home, verifyAuth } from './routes';
import swaggerUI from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import '../types';

const app = express();
const specsSwagger = swaggerJsdoc(swaggerOptions);

app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());

app.use(home);
app.use(helloworld);
app.use(api);
app.use(
  '/docs',
  swaggerUI.serve,
  swaggerUI.setup(specsSwagger, {
    customfavIcon: 'https://res.cloudinary.com/jeffersoncloud/image/upload/v1715885335/mart/tqh0oj2b2zo1nbjlcoxh.svg',
    customSiteTitle: 'Mart Server Pos Cash Register',
  }),
);
app.use('/api/v1/cash-registers', VerifyJwtToken, cashRegistersRoute);
app.use('/api/v1/cash-closings', VerifyJwtToken, cashClosingRoute);
app.use('/api/v1/invoices', VerifyJwtToken, invoiceRoute);
app.use('/api', VerifyJwtToken, verifyAuth);

export { app };
