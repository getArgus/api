import { buildServer } from './core/server';

const start = async () => {
  const server = buildServer();

  try {
    await server.listen({ port: 3001, host: '0.0.0.0' });
    console.log("🚀 Backend rodando na porta 3001");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
