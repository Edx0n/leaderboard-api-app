import fastify from 'fastify';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { leaderboardRoutes } from './routes/leaderboard';
export const buildApp = () => {
const app = fastify();
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);
app.register(leaderboardRoutes, { prefix: '/api/v1/leaderboards' });
return app;
};