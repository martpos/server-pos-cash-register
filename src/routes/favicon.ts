import axios from 'axios';
import { Router } from 'express';

const favicon = Router();

favicon.get('/favicon.ico', async (_req, res, next) => {
  try {
    const response = await axios.get(
      'https://res.cloudinary.com/jeffersoncloud/image/upload/v1715885335/mart/tqh0oj2b2zo1nbjlcoxh.svg',
      {
        responseType: 'stream',
      },
    );
    res.setHeader('Content-Type', 'image/svg+xml');
    response.data.pipe(res);
    next();
  } catch (error) {
    res.status(500).send('Error fetching favicon');
    next();
  }
});

export { favicon };
