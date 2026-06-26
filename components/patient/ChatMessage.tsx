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
          <p className="text-[10px] font-medium text-[#0b3b5c] mb-1 ml-1">{doctorName}</p>
        )}
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            sender === "patient"
              ? "bg-[#0b3b5c] text-white rounded-br-md"
              : "bg-white border border-[#eef2f6] text-[#4a5b6e] rounded-bl-md shadow-sm"
          }`}
        >
          <p>{content}</p>
          {attachment && (
            <div className={`mt-2 flex items-center gap-2 rounded-lg p-2 ${
              sender === "patient" ? "bg-white/10" : "bg-[#f0f4f9]"
            }`}>
              <span className="text-sm">{attachment.type === "PDF" ? "📄" : attachment.type === "Image" ? "🖼️" : "📎"}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium truncate ${sender === "patient" ? "text-white/90" : "text-[#1a2a3a]"}`}>
                  {attachment.name}
                </p>
                <p className={`text-[10px] ${sender === "patient" ? "text-white/60" : "text-[#6b7f94]"}`}>{attachment.size}</p>
              </div>
              <button className={`text-xs font-medium flex-shrink-0 ${
                sender === "patient" ? "text-white/80 hover:text-white" : "text-[#0b3b5c] hover:text-[#0e4a6e]"
              }`}>
                ↓
              </button>
            </div>
          )}
        </div>
        <p className={`text-[10px] text-[#6b7f94] mt-1 ${sender === "patient" ? "text-right mr-1" : "ml-1"}`}>{time}</p>
      </div>
    </div>
  );
}
