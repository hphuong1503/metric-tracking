import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Metric Tracking App API',
      version: '1.0.0',
      description: 'API documentation for the Metric Tracking App',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Local server',
      },
    ],
  },
  apis: ['./src/routes.ts', './src/controllers/*.ts', './src/entities/*.ts'],
};

const specs = swaggerJsdoc(options);

export { swaggerUi, specs };

