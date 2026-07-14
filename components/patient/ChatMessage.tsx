"use client";

interface ChatMessageProps {
  content: string;
  time: string;
  sender: "patient" | "doctor";
  doctorName?: string;
  attachment?: { name: string; type: string; size: string };
}

export default function ChatMessage({ content, time, sender, doctorName, attachment }: ChatMessageProps) {
  return (
    <div className={`flex ${sender === "patient" ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] sm:max-w-[75%] ${sender === "patient" ? "order-1" : "order-1"}`}>
        {sender === "doctor" && doctorName && (
          <p className="text-[10px] font-medium text-primary mb-1 ml-1">{doctorName}</p>
        )}
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            sender === "patient"
              ? "bg-primary text-on-primary rounded-br-md"
              : "bg-card border border-border text-text-secondary rounded-bl-md shadow-sm"
          }`}
        >
          <p>{content}</p>
          {attachment && (
            <div className={`mt-2 flex items-center gap-2 rounded-lg p-2 ${
              sender === "patient" ? "bg-card/10" : "bg-surface-subtle"
            }`}>
              <span className="text-sm">{attachment.type === "PDF" ? "📄" : attachment.type === "Image" ? "🖼️" : "📎"}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium truncate ${sender === "patient" ? "text-on-primary/90" : "text-text-primary"}`}>
                  {attachment.name}
                </p>
                <p className={`text-[10px] ${sender === "patient" ? "text-on-primary/60" : "text-text-muted"}`}>{attachment.size}</p>
              </div>
              <button className={`text-xs font-medium flex-shrink-0 ${
                sender === "patient" ? "text-on-primary/80 hover:text-on-primary" : "text-primary hover:text-primary-hover"
              }`}>
                ↓
              </button>
            </div>
          )}
        </div>
        <p className={`text-[10px] text-text-muted mt-1 ${sender === "patient" ? "text-right mr-1" : "ml-1"}`}>{time}</p>
      </div>
    </div>
  );
}
