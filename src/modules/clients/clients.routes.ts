import { FastifyInstance } from 'fastify';
import { ClientsController } from './clients.controller';
import { CreateClientSchema, UpdateClientSchema } from './clients.schema';
import { z } from 'zod';

// esquema de validação para parâmetros (id)
const IdParamSchema = z.object({ id: z.string().uuid().optional() });

export async function clientRoutes(app: FastifyInstance) {
  // middleware de exemplo: autenticação simples por JWT e roles (opcional)
  // descomente se quiser exigir auth:
  // app.addHook('preHandler', async (req, reply) => { await req.jwtVerify(); });

  app.get('/', {
    schema: {
      description: 'List all clients',
      response: { 200: { type: 'array' } },
    },
    handler: ClientsController.list,
  });

  app.get('/:id', {
    schema: {
      params: IdParamSchema,
      description: 'Get client by id',
    },
    handler: ClientsController.get,
  });

  app.post('/', {
    schema: {
      body: CreateClientSchema,
      description: 'Create client',
    },
    handler: ClientsController.create,
  });

  app.put('/:id', {
    schema: {
      params: IdParamSchema,
      body: UpdateClientSchema,
      description: 'Update client',
    },
    handler: ClientsController.update,
  });

  app.delete('/:id', {
    schema: {
      params: IdParamSchema,
      description: 'Delete client',
    },
    handler: ClientsController.remove,
  });
}
