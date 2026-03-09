import { prisma } from '../../core/database';
import type { CreateClientInput, UpdateClientInput } from './clients.schema';

export const ClientsService = {
  async listAll() {
    return prisma.client.findMany({
      include: {
        goals: true,
        wallet: true,
        events: true,
        insurance: true,
        simulations: true,
      },
      orderBy: { name: 'asc' },
    });
  },

  async getById(id: string) {
    return prisma.client.findUnique({
      where: { id },
      include: {
        goals: true,
        wallet: true,
        events: true,
        insurance: true,
        simulations: true,
      },
    });
  },

  async create(data: CreateClientInput) {
    return prisma.client.create({ data });
  },

  async update(id: string, data: UpdateClientInput) {
    return prisma.client.update({ where: { id }, data });
  },

  async remove(id: string) {
    // opcional: checar relações antes de deletar ou soft-delete
    return prisma.client.delete({ where: { id } });
  },

  async findByEmail(email: string) {
    return prisma.client.findUnique({ where: { email } });
  },
};
