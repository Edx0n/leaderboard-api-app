import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import * as svc from '../services/leaderboardService';
import { PlayerSchema, CreatePlayerSchema } from '../schemas/leaderboard';
export async function leaderboardRoutes(fastify: FastifyInstance) {
const f = fastify.withTypeProvider<ZodTypeProvider>();
f.get('/:boardId', { schema: { params: z.object({ boardId: z.string() }) } }, (req) => svc.getBoard(req.params.boardId));
f.post('/:boardId', { schema: { body: CreatePlayerSchema } }, (req, reply) => { const p = { ...req.body, id: Math.random().toString(36).slice(2), boardId: req.params.boardId }; svc.addPlayer(p); return reply.code(201).send(p); });
f.patch('/:id', { schema: { body: z.object({ score: z.number() }) } }, (req, reply) => { const p = svc.updateScore(req.params.id, req.body.score); return p ? p : reply.callNotFound(); });
f.delete('/:id', (req, reply) => { svc.deletePlayer(req.params.id); return reply.code(204).send(); });
}