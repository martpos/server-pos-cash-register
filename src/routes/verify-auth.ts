import { Router, Response, Request } from 'express';

const verifyAuth = Router();

verifyAuth.get('/verifyAuth', (req: Request, res: Response) => {
  return res.status(200).json({
    code: 200,
    message: `Authenticated as ${req.auth.email}`,
  });
});

export { verifyAuth };
