import { Options } from 'swagger-jsdoc';

export const swaggerOptions: Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      contact: {
        email: 'jeffersonlopezmendoza343@gmail.com',
        name: 'Jefferson Lopez',
        url: 'https://github.com/jefferson-lopez-dev',
      },
      license: {
        name: 'Proprietary License',
      },
      title: 'Cash Registers',
      version: '1.0.0',
      description:
        'This project is part of the cash register management system, which allows users to manage cash registers, perform transactions, generate invoices, and keep track of sales.',
    },
    servers: [
      {
        url: 'http://localhost:4203/api/cashRegister',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'https',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/apps/cash-register/infrastructure/**/swagger.ts', '../routes/*.ts'],
};
