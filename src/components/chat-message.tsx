import { User, Bot } from "lucide-react";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export function ChatMessage({ message, isUser, timestamp }: ChatMessageProps) {
  const containerClass = isUser
    ? "flex gap-3 p-4 justify-end"
    : "flex gap-3 p-4 justify-start";
  const contentClass = isUser
    ? "flex max-w-[80%] flex-col gap-2 items-end"
    : "flex max-w-[80%] flex-col gap-2 items-start";
  const messageClass = isUser
    ? "rounded-lg px-4 py-2 text-sm bg-blue-500 text-white"
    : "rounded-lg px-4 py-2 text-sm bg-gray-100 text-gray-800";

  return (
    <div className={containerClass}>
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-gray-100 shadow">
          <Bot className="h-4 w-4" />
        </div>
      )}
      <div className={contentClass}>
        <div className={messageClass}>{message}</div>
        <div className="text-xs text-gray-500">
          {timestamp.toLocaleTimeString()}
        </div>
      </div>
      {isUser && (
        <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-gray-100 shadow">
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}
