import { app } from './app';
import { PORT, api_info } from './data';
import { ConnectionDB } from './libs';
import { white, blue, italic, yellow } from 'colors';

const log = console.log;
const warn = console.warn;
const error = console.error;

const startServer = (port: number) => {
  app
    .listen(port, () => {
      log(``);
      log(white(api_info.api).bold);
      log(blue(`Server running on port ${port}`));
      log(italic(`-----▶ http://localhost:${port}`));
    })
    .on('error', (err: any) => {
      if (err?.code === 'EADDRINUSE') {
        log('');
        warn(`[${yellow('WARNING')}] ` + `Port ${port} is already in use.`);
        startServer(port + 1);
      } else {
        error('Error starting server:', err);
      }
    });
};

ConnectionDB();

startServer(PORT as number);
