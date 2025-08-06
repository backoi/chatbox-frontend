# ChatBox Frontend

Frontend application for the ChatBox project built with Next.js, React, and TypeScript.

## Features

- 🎨 **Modern UI**: Clean and responsive design with Tailwind CSS
- 💬 **Real-time Chat**: Interactive chat interface with message history
- 🤖 **AI Assistant**: Simulated AI responses (easily integrable with real AI services)
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Fast**: Built with Next.js 15 for optimal performance
- 🔧 **TypeScript**: Full type safety and better developer experience
- 🎯 **Accessible**: Built with accessibility in mind
- 📋 **Conversation List**: Sidebar with multiple conversations like Messenger
- 🔍 **Search**: Search functionality for conversations
- ➕ **New Chat**: Create new conversations easily

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/
│   ├── chat-container.tsx # Main chat container with sidebar
│   ├── chat-input.tsx     # Message input component
│   ├── chat-message.tsx   # Individual message component
│   └── conversation-list.tsx # Sidebar conversation list
└── lib/
    └── utils.ts           # Utility functions
```

## Components

### ChatContainer

The main chat interface that manages multiple conversations and renders the sidebar layout.

### ConversationList

Sidebar component that displays a list of conversations with search functionality and new chat button.

### ChatMessage

Individual message component that displays user and AI messages with different styling.

### ChatInput

Input component with send button for typing and sending messages.

## Features

### Multiple Conversations

- Switch between different conversations
- Each conversation maintains its own message history
- Unread message indicators
- Timestamp display for last messages

### Sidebar Functionality

- List of all conversations
- Active conversation highlighting
- Search conversations
- Create new conversations
- Avatar display for each conversation

### Message Features

- Real-time message sending
- Loading states with typing indicators
- Message timestamps
- User and AI message differentiation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Integration

This frontend is designed to work with the ChatBox backend API. The backend should be running on `http://localhost:3001` for full functionality.

### Backend Endpoints Used

- `POST /auth/login` - User authentication
- `GET /chat` - Get conversations
- `POST /chat/:id/messages` - Send messages
- `GET /users` - Get user information

## Deployment

This application can be deployed to various platforms:

- **Vercel**: Recommended for Next.js applications
- **Netlify**: Great for static deployments
- **AWS/GCP**: For enterprise deployments

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
