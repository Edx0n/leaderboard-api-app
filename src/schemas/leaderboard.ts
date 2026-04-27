import { z } from 'zod';
export const PlayerSchema = z.object({ id: z.string(), name: z.string(), score: z.number(), boardId: z.string() });
export const CreatePlayerSchema = PlayerSchema.omit({ id: true });