import Fastify from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
import jwt from '@fastify/jwt';
import cors from '@fastify/cors';
import { serializerCompiler, validatorCompiler, ZodTypeProvider, jsonSchemaTransform } from 'fastify-type-provider-zod';
import { config } from './config';
import { clientRoutes } from '../modules/clients/clients.routes';
import { goalsRoutes } from '../modules/goals/goals.routes';

export const buildServer = () => {
  const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.register(cors, { origin: '*' });

  app.register(swagger, {
    openapi: {
      info: { title: 'API Documentation', description: 'API documentation', version: '2.0.0' },
    },
    transform: jsonSchemaTransform,
  });

  app.register(swaggerUI, { routePrefix: '/docs' });

  app.register(jwt, { secret: config.JWT_SECRET });
  app.register(clientRoutes, { prefix: '/clients' });
  app.register(goalsRoutes, { prefix: '/goals' });

  return app;
};
