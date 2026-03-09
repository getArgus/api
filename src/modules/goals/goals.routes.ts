import { FastifyInstance } from 'fastify';
import { GoalsController } from './goals.controller';
import { CreateGoalSchema, UpdateGoalSchema } from './goals.schema';
import { z } from 'zod';

const IdParamSchema = z.object({ id: z.string().uuid() });

export async function goalsRoutes(app: FastifyInstance) {
  // Lista todas as metas ou as de um cliente específico
  app.get('/', {
    schema: {
      querystring: z.object({ clientId: z.string().uuid().optional() }),
      description: 'List goals (optionally filter by clientId)',
    },
    handler: GoalsController.list,
  });

  app.get('/:id', {
    schema: { params: IdParamSchema, description: 'Get goal by id' },
    handler: GoalsController.get,
  });

  app.post('/', {
    schema: { body: CreateGoalSchema, description: 'Create goal' },
    handler: GoalsController.create,
  });

  app.put('/:id', {
    schema: { params: IdParamSchema, body: UpdateGoalSchema, description: 'Update goal' },
    handler: GoalsController.update,
  });

  app.delete('/:id', {
    schema: { params: IdParamSchema, description: 'Delete goal' },
    handler: GoalsController.remove,
  });
}
