import type { List, MessageHistoryProps } from "./types";

export function getMessageClass(message: List): string {
  switch (message.type) {
    case "message":
      return "message-own";
    case "response":
      return "message-response";
    case "typing":
      return "message-typing";
    default:
      return "";
  }
}

export function MessageHistory({ list = []} : MessageHistoryProps) {
  if (list.length === 0) return null;

  return (
    <div className="chat-history">
      {list.map((msg) => (
        <div key={msg.id} className={`message-item ${getMessageClass(msg)}`}>
          <div className="message-header">
            <span className="message-author">{msg.from.name}</span>
            <span className="message-time">{msg.time}</span>
          </div>
          {msg.type === "typing" ? (
            <div className="typing-indicator">
              <span>печатает...</span>
            </div>
          ) : (
            <div className="message-bubble">{msg.text}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}