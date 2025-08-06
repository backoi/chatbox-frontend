"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { ConversationList } from "./conversation-list";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface Conversation {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  avatar: string;
  messages: Message[];
}

export function ChatContainer() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      name: "AI Assistant",
      lastMessage: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: "2:30 PM",
      unreadCount: 0,
      avatar: "AI",
      messages: [
        {
          id: "1",
          content: "Hello! I'm your AI assistant. How can I help you today?",
          isUser: false,
          timestamp: new Date(),
        },
      ],
    },
    {
      id: "2",
      name: "John Doe",
      lastMessage: "Hey, how are you doing?",
      timestamp: "1:45 PM",
      unreadCount: 2,
      avatar: "JD",
      messages: [
        {
          id: "1",
          content: "Hey, how are you doing?",
          isUser: false,
          timestamp: new Date(Date.now() - 3600000),
        },
      ],
    },
    {
      id: "3",
      name: "Jane Smith",
      lastMessage: "Thanks for the help!",
      timestamp: "12:20 PM",
      unreadCount: 0,
      avatar: "JS",
      messages: [
        {
          id: "1",
          content: "Thanks for the help!",
          isUser: false,
          timestamp: new Date(Date.now() - 7200000),
        },
      ],
    },
  ]);

  const [activeConversationId, setActiveConversationId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation = conversations.find(
    (conv) => conv.id === activeConversationId
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages]);

  const handleSendMessage = async (content: string) => {
    if (!activeConversation) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      isUser: true,
      timestamp: new Date(),
    };

    // Update active conversation messages
    const updatedConversations = conversations.map((conv) => {
      if (conv.id === activeConversationId) {
        return {
          ...conv,
          messages: [...conv.messages, userMessage],
          lastMessage: content,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          unreadCount: 0,
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `I received your message: "${content}". This is a demo response. In a real application, this would be connected to an AI service.`,
        isUser: false,
        timestamp: new Date(),
      };

      const finalConversations = conversations.map((conv) => {
        if (conv.id === activeConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, userMessage, aiMessage],
            lastMessage: aiMessage.content,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            unreadCount: 0,
          };
        }
        return conv;
      });

      setConversations(finalConversations);
      setIsLoading(false);
    }, 2000);
  };

  const handleConversationSelect = (conversationId: string) => {
    setActiveConversationId(conversationId);

    // Mark conversation as read
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
      )
    );
  };

  const handleNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      name: `New Chat ${conversations.length + 1}`,
      lastMessage: "Start a new conversation",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      unreadCount: 0,
      avatar: "NC",
      messages: [],
    };

    setConversations((prev) => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  };

  return (
    <div className="flex h-full bg-gray-50">
      {/* Sidebar */}
      <ConversationList
        conversations={conversations}
        activeConversationId={activeConversationId}
        onConversationSelect={handleConversationSelect}
        onNewConversation={handleNewConversation}
      />
      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {activeConversation ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b bg-white">
              <div className="flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-md border bg-gray-100 shadow">
                <span className="text-gray-600 font-semibold">
                  {activeConversation.avatar}
                </span>
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">
                  {activeConversation.name}
                </h2>
                <p className="text-sm text-gray-500">Active now</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto">
              {activeConversation.messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message.content}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
              ))}
              {isLoading && (
                <div className="flex gap-3 p-4">
                  <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-gray-100 shadow">
                    <span className="text-gray-600 font-semibold text-sm">
                      {activeConversation.avatar}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-500">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Select a conversation
              </h3>
              <p className="text-gray-500">
                Choose a chat from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
