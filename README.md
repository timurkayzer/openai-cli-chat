AI Chat (Node + TypeScript)

A minimal command-line chat client using OpenAI's Chat Completions API with a rolling context window. Built with TypeScript and ts-node; uses tiktoken to estimate token usage and prunes the oldest non-system messages when the context grows beyond a threshold.

Features
- CLI chat: type a message, get a response
- Uses openai SDK (Chat Completions)
- Context size management via tiktoken
- Simple .env-based configuration

Prerequisites
- Node.js 22+ (required for the --env-file flag used in the start script)
- Yarn or npm
- An OpenAI API key

Getting Started
1) Install dependencies
   - yarn install
   - or: npm install

2) Configure environment
   - Copy .env.example to .env
   - Set your key: OPENAI_API_KEY=sk-your-key

3) Run the chat
   - yarn start
   - or: npm run start

Type your prompt and press Enter. The assistant will reply in the console. Continue the conversation by typing new messages.

How it works
- Entry point: src/index.ts
- Model: gpt-4.1-nano-2025-04-14
- Context control:
  - A system prompt is seeded once.
  - After each exchange, the app checks estimated token usage. If usage is above MAX_TOKENS (default 700), it removes the oldest non-system messages until the context fits again.
  - Token estimation is done with tiktoken via encoding_for_model('gpt-4.1-nano-2025-04-14').

Scripts
- start: runs the TypeScript file directly with ts-node and loads env vars from .env.
  - package.json: start = node -r ts-node/register --env-file=.env src/index.ts

Configuration
You can tweak the following in src/index.ts:
- MAX_TOKENS — target context size for pruning (default: 700)
- Initial system message content
- Model name (ensure it matches the tiktoken encoder used)

Troubleshooting
- Error: node: bad option: --env-file
  - Ensure you are on Node 22+. If you must use an older Node version, run the app with your environment set externally (e.g., export OPENAI_API_KEY) and remove --env-file=.env from the start script.
- 401 Unauthorized or Invalid API key
  - Check OPENAI_API_KEY in .env and that the file is being loaded (Node 22+), or that the variable is exported in your shell.
- Rate limits or network errors
  - Retry after a short delay. Consider backoff logic if you extend the app.

License
ISC