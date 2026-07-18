"use client";

import { useState } from "react";

interface MessageComposerProps {
  onSend: (message: string) => void | Promise<void>;
}

export default function MessageComposer({
  onSend,
}: MessageComposerProps) {
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    if (!message.trim()) return;

    await onSend(message);
    setMessage("");
  };

  return (
    <div className="flex items-end gap-2 rounded-2xl border border-border-strong bg-card p-2 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
      <button
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-text-muted hover:bg-surface-subtle transition-colors"
        aria-label="Attach file"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M9 4v10M4 9h10" />
        </svg>
      </button>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        rows={1}
        className="flex-1 resize-none bg-transparent py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none max-h-32"
        onInput={(e) => {
          const el = e.currentTarget;
          el.style.height = "auto";
          el.style.height = Math.min(el.scrollHeight, 128) + "px";
        }}
        onKeyDown={async (e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            await handleSend();
          }
        }}
      />

      <button
        onClick={handleSend}
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary hover:bg-primary-hover transition-colors shadow-sm"
        aria-label="Send message"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 8l14-6-6 14-4-4L1 8z" />
        </svg>
      </button>
    </div>
  );
}