# FSD Workshop (`CSE22_628`)

Zero-dependency Node.js workshop starter demonstrating:

- Structured logging (`src/logger.js`)
- Payload validation (`src/validator.js`)
- Built-in `http` REST server (`src/server.js`)
- Unit testing with `node --test` (`tests/utils.test.js`)

## Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/health` | Server health status & task count |
| `GET` | `/api/tasks` | List all tasks |
| `POST` | `/api/tasks` | Create a task (`title`, optional `priority`: `low`/`medium`/`high`) |

## Commands

```bash
npm start
npm test
```

## License

MIT License © 2026 Khushi Gill
