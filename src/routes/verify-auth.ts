import { Router, Response } from 'express';
import { Req } from '../models';

const verifyAuth = Router();

verifyAuth.get('/verifyAuth', (req: Req, res: Response) => {
  return res.status(200).json({
    code: 200,
    message: `Authenticated as ${req?.auth?.email}`,
  });
});

export { verifyAuth };
