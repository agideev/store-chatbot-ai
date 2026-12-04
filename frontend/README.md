# Frontend Application

The frontend is built with **Vue.js**, providing an interactive interface for users to communicate with an AI-powered product assistant.

It connects to the backend REST API to send messages, maintain conversation history, and display product recommendations.

## Technologies & Dependencies

| Technology | Description |
|---|---|
| Vue.js | Reactive frontend framework |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Interface styling |

### Development Dependencies

- `vite`
- `@vitejs/plugin-vue`

Additional libraries should be documented here if used by the project.

## Installation

Clone the repository:

```bash
git clone https://github.com/agideev/chatbot-store-ai.git
cd store-chatbot
```

Install dependencies:

```bash
cd frontend
npm install
```

## Environment Variables

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:3000
```

This variable defines the backend API address.

**Note:** Variables prefixed with `VITE_` are exposed to the frontend. Never store private API keys here.

## Running the Application

Start the development server:

```bash
npm run dev
```

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## API Integration

The frontend communicates with the backend through the following endpoint:

```http
POST /chat
```

Example request using JavaScript:

```javascript
const response = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    prompt: "Show me available products",
    history: [],
  }),
});

const data = await response.json();
```

### Expected Response

```json
{
  "answer": "Here are some available products.",
  "recommend_products": []
}
```

## Main Features

- Interactive AI chat interface.
- Real-time communication with the backend.
- Conversation history management.
- Product recommendations.
- English and Portuguese language support.

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

*Adjust this structure to match the actual project files.*

## License

This project is part of the Agi Dev portfolio.
