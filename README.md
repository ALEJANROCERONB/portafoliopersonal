# Alejandro Cerón | Portfolio and Mini Ale

My personal portfolio, with **Mini Ale**, an AI assistant that answers visitors' questions about my work in English and Spanish.

**Live:** [alejandrocerondev.com](https://alejandrocerondev.com)

## Mini Ale

I prototyped the assistant in n8n with conversation memory, then moved it to a serverless function on Vercel.

```mermaid
flowchart LR
  A[Chat widget, React] --> B[api/chat.js, Vercel function]
  B --> C[OpenAI Responses API]
  P[server/portfolioPrompt.js] --> B
  C --> B --> A
```

### How it stays safe and affordable

- **The API key never reaches the browser.** It is read from an environment variable on the server.
- **Requests from other sites are rejected** by comparing the request origin with the host.
- **Every request is validated** before it reaches the model: size, roles and content.
- **Usage is limited:** 500 characters per question, 8 previous messages and 500 output tokens.
- **Answers come only from the portfolio text.** If something is missing, the assistant is told to say so instead of inventing it.
- **Failures are handled:** a 20-second timeout and clear error codes for the interface.

### n8n prototype

[portfolio-chatbot-economico.json](portfolio-chatbot-economico.json) has the original workflow: chat trigger, AI agent, OpenAI model and short memory. Import it into n8n and add your own OpenAI credential to try it.

## Tech stack

React 19, Vite, React Router, Vercel Functions, OpenAI API and n8n.

## Run it locally

```bash
npm install
echo "OPENAI_API_KEY=your_key" > .env.local
npm run dev
```

The site also works without a key. Only the chat will be unavailable.

## Project structure

| Path | What it does |
|---|---|
| api/chat.js | Serverless chat endpoint |
| server/portfolioPrompt.js | What Mini Ale knows and its rules |
| src/components/ChatWidget.jsx | Chat interface |
| src/i18n/ | English and Spanish text |
| scripts/build-cv.mjs | Generates the CVs |

## Contact

[LinkedIn](https://www.linkedin.com/in/alejandro-ceron-bacares/) | [alejoceronbacares@gmail.com](mailto:alejoceronbacares@gmail.com)
