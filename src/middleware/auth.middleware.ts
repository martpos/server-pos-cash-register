import { NextFunction, Response } from 'express';
import { config } from 'dotenv';
import { decode } from 'next-auth/jwt';
import { Req, user } from '../models';
import { red } from 'colors';

config();

export const auth = async (req: Req, res: Response, next: NextFunction) => {
  const token = req.headers.authorization;
  const secretKey = process.env.MART_AUTH_TOKEN as string;

  if (!secretKey) {
    try {
      throw new Error(
        'Secret token for authentication is not defined. Please add the MART_AUTH_TOKEN variable to your environment variables.',
      );
    } catch (error: any) {
      console.log('');
      console.error(`[${red('Error')}] ` + error.message);
      console.log('');
    }
  }

  if (!token) {
    res.status(403).json({
      code: 403,
      message: 'Access denied. No authentication token provided.',
      type: 'auth',
    });
    return;
  }

  try {
    const decoded = await decode({
      token: token,
      secret: secretKey,
    });

    if (!decoded || !decoded.user) {
      res.status(401).json({
        code: 401,
        message: 'Invalid token. Authentication failed.',
        type: 'auth',
      });
      return;
    }

    req.user = decoded.user as user;
    next();
  } catch (error: any) {
    res.status(401).json({
      code: 401,
      message: 'Authentication failed due to an invalid or expired token.',
      type: 'auth',
    });
  }
};
