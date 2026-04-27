# Leaderboard API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Fastify-4-000000?logo=fastify&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
A performant, real-time leaderboard service built with Fastify. It supports multi-board management, sorted ranking, and atomic score updates.

## Features
- Multi-tenant leaderboard support.
- In-memory data persistence.
- Type-safe request/response validation using Zod.

## Tech Stack
- Node.js 20
- Fastify 4
- TypeScript 5

## Getting Started
1. `npm install`
2. `npm run dev`

## API Reference
| Method | Path | Description |
| --- | --- | --- |
| GET | /api/v1/leaderboards/:boardId | Get ranked list |
| POST | /api/v1/leaderboards/:boardId | Add player |
| PATCH | /api/v1/leaderboards/:id | Update score |
| DELETE | /api/v1/leaderboards/:id | Remove player |

## Project Structure
- src/routes/
- src/services/
- src/store/
- src/schemas/

## Available Scripts
- dev: Start dev server
- build: Compile TS
- start: Run compiled app

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)