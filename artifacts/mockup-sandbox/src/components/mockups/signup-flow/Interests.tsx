import { useState } from "react";

const INTERESTS = [
  { id: "tech", label: "Technology", emoji: "⚡" },
  { id: "design", label: "Design", emoji: "✦" },
  { id: "music", label: "Music", emoji: "♫" },
  { id: "travel", label: "Travel", emoji: "✈" },
  { id: "fitness", label: "Fitness", emoji: "◎" },
  { id: "food", label: "Food", emoji: "◈" },
  { id: "art", label: "Art", emoji: "◆" },
  { id: "gaming", label: "Gaming", emoji: "◉" },
  { id: "books", label: "Books", emoji: "□" },
  { id: "science", label: "Science", emoji: "◇" },
  { id: "film", label: "Film", emoji: "▷" },
  { id: "fashion", label: "Fashion", emoji: "◌" },
];

export function Interests() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0A0A14] px-6 py-10 overflow-hidden relative">
      <div className="absolute top-[-60px] left-[-60px] w-[250px] h-[250px] bg-[#6C47FF] rounded-full opacity-12 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-40px] right-[-40px] w-[200px] h-[200px] bg-[#FF47B8] rounded-full opacity-10 blur-[70px] pointer-events-none" />

      {/* Back + step */}
      <div className="flex items-center justify-between mb-8">
        <button className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1 rounded-full transition-all w-6 bg-[#6C47FF]`} />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Header */}
      <div className="mb-6">
        <p className="text-[#6C47FF] text-[12px] font-semibold tracking-wider uppercase mb-2">Step 3 of 3</p>
        <h1 className="text-white text-[26px] font-bold leading-tight">What are you<br />into?</h1>
        <p className="text-[#A0A0B8] text-[13px] mt-2">
          Pick at least 3 to personalize your feed.
          {selected.size > 0 && (
            <span className="text-[#6C47FF] ml-1 font-medium">{selected.size} selected</span>
          )}
        </p>
      </div>

      {/* Interest grid */}
      <div className="grid grid-cols-3 gap-2.5 flex-1">
        {INTERESTS.map(({ id, label, emoji }) => {
          const isSelected = selected.has(id);
          return (
            <button
              key={id}
              onClick={() => toggle(id)}
              className={`flex flex-col items-center justify-center gap-1.5 py-4 rounded-2xl border transition-all duration-150 ${
                isSelected
                  ? "bg-[#6C47FF]/20 border-[#6C47FF] shadow-[0_0_16px_rgba(108,71,255,0.25)]"
                  : "bg-white/5 border-white/10 hover:bg-white/8"
              }`}
            >
              <span className={`text-[20px] transition-transform duration-100 ${isSelected ? "scale-110" : ""}`}>
                {emoji}
              </span>
              <span className={`text-[11px] font-medium ${isSelected ? "text-white" : "text-[#A0A0B8]"}`}>
                {label}
              </span>
              {isSelected && (
                <div className="w-1.5 h-1.5 rounded-full bg-[#6C47FF]" />
              )}
            </button>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-6">
        <button
          className={`w-full py-4 rounded-2xl font-semibold text-[15px] transition-all duration-200 ${
            selected.size >= 3
              ? "bg-gradient-to-r from-[#6C47FF] to-[#9B6BFF] text-white shadow-[0_8px_32px_rgba(108,71,255,0.35)]"
              : "bg-white/8 text-[#505068] border border-white/10 cursor-not-allowed"
          }`}
          disabled={selected.size < 3}
        >
          {selected.size >= 3 ? "Finish setup" : `Select ${3 - selected.size} more`}
        </button>
        <button className="w-full py-3 text-[#505068] text-[13px] mt-2">
          Skip for now
        </button>
      </div>
    </div>
  );
}
