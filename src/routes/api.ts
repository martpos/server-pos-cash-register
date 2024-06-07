import { Router } from 'express';
import { api_info } from '../data';
import { mid } from '@mart-dev/id';

const api = Router();

api.get('/api', (_req, res) => {
  return res
    .status(200)
    .json({ ...api_info, mid: mid({ prefix: 'mid', length: 8, charactersSet: 'numbers' }) });
});

export { api };
