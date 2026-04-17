import fastify from 'fastify';
import dotenv from 'dotenv';
import { expand } from 'dotenv-expand';

// PASSO 1: Carregar e expandir o ambiente ANTES de qualquer menção ao Prisma
expand(dotenv.config({ path: '../.env' }));

const app = fastify();

// PASSO 2: Importação dinâmica para evitar o erro de inicialização do Prisma 7
// Isso força o Prisma a ler o process.env somente agora, com as variáveis prontas
const { PrismaClient } = await import('@prisma/client');
const prisma = new PrismaClient();

app.get('/teste', async () => {
  try {
    const count = await prisma.transaction.count();
    return { status: "🚀 Conectado ao Docker!", total: count };
  } catch (err) {
    return { status: "Erro", message: err instanceof Error ? err.message : err };
  }
});

app.listen({ port: 3333, host: '0.0.0.0' }).then(() => {
  console.log("🚀 Servidor pronto em http://localhost:3333");
});