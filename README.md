# AI Product Assistant

An AI-powered product assistant that helps users explore, compare, and discover products through natural language conversations.

Built with **Vue.js, Node.js, Express, and Groq AI**, the application provides an interactive chat experience with intelligent product recommendations.

## Screenshots

### Application Interface

![Application Interface](./screenshots/home.png)

###

![AI Chat](./screenshots/chat.png)

## Features

- **AI-Powered Conversations:** Interact with an intelligent product assistant.
- **Product Discovery:** Explore products using natural language.
- **Smart Recommendations:** Receive product suggestions based on user requests.
- **Conversation History:** Maintain context throughout conversations.
- **Multilingual Support:** Communicate in English and Portuguese.
- **Structured Responses:** Receive organized answers and product recommendations.

## Technologies Used

### Frontend
- Vue.js
- JavaScript
- Vite
- CSS

### Backend
- Node.js
- Express.js
- Groq SDK
- REST API

### Artificial Intelligence
- Groq API
- `openai/gpt-oss-120b`

## Project Architecture

The application follows a frontend-backend architecture.

```text
                 USER
                   |
                   v
            VUE.JS FRONTEND
                   |
                   | HTTP Request
                   v
             EXPRESS API
                   |
                   v
                GROQ AI
                   |
                   v
           AI GENERATED RESPONSE
                   |
                   v
             EXPRESS API
                   |
                   v
            VUE.JS FRONTEND
                   |
                   v
            DISPLAY RESULTS
```

## Project Structure

```text
project/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── screenshots/
│   ├── home.png
│   ├── chat.png
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- A Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/agideev/chatbot-store-ai.git
cd store-chatbot
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key
PORT=3000
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## How It Works

1. The user sends a message through the Vue.js interface.
2. The frontend sends the message and conversation history to the Express API.
3. The backend builds the AI context using the product catalog.
4. Groq processes the request and generates a response.
5. The backend parses the AI-generated JSON.
6. The frontend displays the answer and recommended products.

## API Documentation

For detailed information about the backend endpoints, dependencies, configuration, and request structure, see:

- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)

## Developer

**Agi Dev**

Full-stack Developer from Mozambique 🇲🇿

## License

This project is part of the Agi Dev portfolio.
