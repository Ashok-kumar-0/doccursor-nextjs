"use client";

export default function MessageComposer() {
  return (
    <div className="flex items-end gap-2 rounded-2xl border border-[#d0dbe8] bg-white p-2 focus-within:ring-2 focus-within:ring-[#0b3b5c]/20 focus-within:border-[#0b3b5c] transition-all">
      <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-[#6b7f94] hover:bg-[#f0f4f9] transition-colors" aria-label="Attach file">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M9 4v10M4 9h10" />
        </svg>
      </button>
      <textarea
        placeholder="Type your message..."
        rows={1}
        className="flex-1 resize-none bg-transparent py-2 text-sm text-[#1a2a3a] placeholder:text-[#6b7f94] focus:outline-none max-h-32"
        onInput={(e) => {
          const el = e.currentTarget;
          el.style.height = "auto";
          el.style.height = Math.min(el.scrollHeight, 128) + "px";
        }}
      />
      <button className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#0b3b5c] text-white hover:bg-[#0e4a6e] transition-colors shadow-sm" aria-label="Send message">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 8l14-6-6 14-4-4L1 8z" />
        </svg>
      </button>
    </div>
  );
}
