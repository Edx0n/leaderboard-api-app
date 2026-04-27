import { players } from '../store/memory';
import { Player } from '../types/leaderboard';
export const getBoard = (boardId: string) => players.filter(p => p.boardId === boardId).sort((a, b) => b.score - a.score);
export const getPlayer = (id: string) => players.find(p => p.id === id);
export const addPlayer = (p: Player) => { players.push(p); return p; };
export const updateScore = (id: string, score: number) => { const p = getPlayer(id); if (p) p.score = score; return p; };
export const deletePlayer = (id: string) => { const idx = players.findIndex(p => p.id === id); if (idx > -1) players.splice(idx, 1); };