import { Router } from 'express';

const home = Router();

home.get('/', (_req, res) => {
  return res.status(200).send('Server Pos Cash Register for Mart, created by Jefferson Lopez');
});

export { home };
