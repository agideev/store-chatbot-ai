# Backend API

The backend of this project is built with **Node.js, Express.js, and Groq AI**. It provides a REST API that processes user messages, manages conversation history, and generates AI-powered product recommendations based on the available product catalog.

## Technologies & Dependencies

| Dependency | Description |
|---|---|
| [Express](https://expressjs.com/) | Web framework for building the API |
| [Groq SDK](https://www.npmjs.com/package/groq-sdk) | Connects to Groq AI models |
| [dotenv](https://www.npmjs.com/package/dotenv) | Loads environment variables |
| [CORS](https://www.npmjs.com/package/cors) | Enables cross-origin requests |
| [Path](https://nodejs.org/api/path.html) | Handles file and directory paths |
| [URL](https://nodejs.org/api/url.html) | Provides URL utilities |

### Development Dependencies

- **Nodemon:** Automatically restarts the server during development.

## Installation

Clone the repository:

```bash
git clone https://github.com/agideev/chatbot-store-ai.git
cd store-chatbot
```

Install dependencies:

```bash
cd backend
npm install
```

## Environment Variables

Create a `.env` file in the backend root directory:

```env
GROQ_API_KEY=your_groq_api_key
PORT=3000
```

Get your API key from [Groq Console](https://console.groq.com/).

**Important:** Never expose your API key in frontend code or commit your `.env` file to GitHub.

## Running the Server

Start the development server:

```bash
npm run dev
```

Or start it directly:

```bash
node server.js
```

The API will be available at:

```text
http://localhost:3000
```

## API Reference

### POST /chat

Processes a user message and returns an AI-generated response with optional product recommendations.

**Endpoint:**

```http
POST /chat
Content-Type: application/json
```

### Request Body

```json
{
  "prompt": "Show me the available products",
  "history": [
    {
      "role": "user",
      "content": "Hello!"
    },
    {
      "role": "assistant",
      "content": "Hello! How can I help you?"
    }
  ]
}
```

| Parameter | Type | Required | Description |
|---|---|---|---|
| `prompt` | String | Yes* | User's message |
| `message` | String | Yes* | Alternative field for the user message |
| `history` | Array | No | Previous conversation messages |

*Either `prompt` or `message` must be provided.

### Response

Successful response (`200 OK`):

```json
{
  "answer": "Here are some products you might like!",
  "recommend_products": [
    {
      "name": "Product Name",
      "price": 100,
      "description": "Product description",
      "src": "/images/product.jpg"
    }
  ]
}
```

The `recommend_products` array contains product recommendations from the catalog. It is empty when no recommendation is necessary.

### Error Responses

**400 — Bad Request**

Returned when the user message is missing or invalid.

```json
{
  "error": "The prompt is empty."
}
```

**500 — Internal Server Error**

Returned when an unexpected error occurs during processing.

```json
{
  "error": "Internal server error"
}
```

## AI Integration

The API uses the Groq SDK with the following model:

```text
openai/gpt-oss-120b
```

The AI system is configured to:

- Understand and respond in English or Portuguese.
- Answer questions using the available product catalog.
- Recommend relevant products.
- Maintain conversation context using message history.
- Return structured JSON containing `answer` and `recommend_products`.
- Keep responses concise.

### Streaming

The Groq API generates responses using streaming. The backend collects the generated chunks before parsing the final JSON response and returning it to the frontend.

## Conversation History Format

Each history item must follow this structure:

```json
{
  "role": "user",
  "content": "Message content"
}
```

Supported roles:

- `user`
- `assistant`

The backend currently trusts the history received from the frontend. Invalid message structures may cause errors when communicating with Groq.

## License

This project is part of the Agi Dev portfolio.
