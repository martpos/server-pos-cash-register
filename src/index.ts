import { app } from './app';
import { PORT, api_info } from './data';
import { ConnectionDB } from './libs';
import { white, blue, italic, yellow } from 'colors';

const startServer = (port: number) => {
  app
    .listen(port, () => {
      console.log(``);
      console.log(white(api_info.api).bold);
      console.log(blue(`Server running on port ${port}`));
      console.log(italic(`-----▶ http://localhost:${port}`));
    })
    .on('error', (error: any) => {
      if (error?.code === 'EADDRINUSE') {
        console.log('');
        console.warn(`[${yellow('WARNING')}] ` + `Port ${port} is already in use.`);
        startServer(port + 1);
      } else {
        console.error('Error starting server:', error);
      }
    });
};

ConnectionDB();

startServer(PORT as number);
