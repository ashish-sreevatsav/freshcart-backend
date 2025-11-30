const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Test',
      version: '1.0.0',
    },
  },
  apis: ['./routes/*.js'],
};

const spec = swaggerJsdoc(options);
console.log('Number of paths found:', Object.keys(spec.paths || {}).length);
console.log('Paths:', JSON.stringify(spec.paths, null, 2));
