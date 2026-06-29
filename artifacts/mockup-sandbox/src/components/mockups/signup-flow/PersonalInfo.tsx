import { useState } from "react";

export function PersonalInfo() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [dob, setDob] = useState("");
  const [focused, setFocused] = useState<string | null>(null);
  const [avatarHovered, setAvatarHovered] = useState(false);

  const initials = name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0A0A14] px-6 py-10 overflow-hidden relative">
      <div className="absolute bottom-[-60px] left-[-80px] w-[280px] h-[280px] bg-[#FF47B8] rounded-full opacity-10 blur-[90px] pointer-events-none" />

      {/* Back + step */}
      <div className="flex items-center justify-between mb-8">
        <button className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1 rounded-full transition-all ${s <= 2 ? "w-6 bg-[#6C47FF]" : "w-3 bg-white/15"}`} />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Header */}
      <div className="mb-8">
        <p className="text-[#6C47FF] text-[12px] font-semibold tracking-wider uppercase mb-2">Step 2 of 3</p>
        <h1 className="text-white text-[26px] font-bold leading-tight">Tell us about<br />yourself</h1>
        <p className="text-[#A0A0B8] text-[13px] mt-2">Help us personalize your experience.</p>
      </div>

      {/* Avatar picker */}
      <div className="flex flex-col items-center mb-8">
        <button
          onMouseEnter={() => setAvatarHovered(true)}
          onMouseLeave={() => setAvatarHovered(false)}
          className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#6C47FF] to-[#FF47B8] flex items-center justify-center shadow-[0_0_30px_rgba(108,71,255,0.4)] transition-transform hover:scale-105"
        >
          {initials ? (
            <span className="text-white text-2xl font-bold">{initials}</span>
          ) : (
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="10" r="5" stroke="white" strokeWidth="1.8"/>
              <path d="M4 24c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          )}
          {/* Overlay on hover */}
          {avatarHovered && (
            <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4v12M4 10h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          )}
        </button>
        <span className="text-[#A0A0B8] text-[11px] mt-2">Tap to add photo</span>
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-4">
        <div>
          <label className="text-[#A0A0B8] text-[11px] font-medium tracking-wider uppercase mb-1.5 block">Full name</label>
          <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border transition-colors ${focused === "name" ? "border-[#6C47FF]" : "border-white/10"}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <circle cx="8" cy="6" r="3" stroke="#A0A0B8" strokeWidth="1.2"/>
              <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#A0A0B8" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused(null)}
              placeholder="Your full name"
              className="flex-1 bg-transparent text-white text-[14px] placeholder-[#505068] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="text-[#A0A0B8] text-[11px] font-medium tracking-wider uppercase mb-1.5 block">Username</label>
          <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border transition-colors ${focused === "username" ? "border-[#6C47FF]" : "border-white/10"}`}>
            <span className="text-[#505068] text-[14px] font-medium shrink-0">@</span>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g,""))}
              onFocus={() => setFocused("username")}
              onBlur={() => setFocused(null)}
              placeholder="choose_a_username"
              className="flex-1 bg-transparent text-white text-[14px] placeholder-[#505068] outline-none"
            />
            {username.length >= 3 && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
                <circle cx="7" cy="7" r="6" fill="#10B981" fillOpacity="0.2"/>
                <path d="M4 7l2 2 4-4" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          {username.length >= 3 && (
            <p className="text-emerald-400 text-[11px] mt-1 ml-1">✓ @{username} is available</p>
          )}
        </div>

        <div>
          <label className="text-[#A0A0B8] text-[11px] font-medium tracking-wider uppercase mb-1.5 block">Date of birth</label>
          <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border transition-colors ${focused === "dob" ? "border-[#6C47FF]" : "border-white/10"}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="#A0A0B8" strokeWidth="1.2"/>
              <path d="M5 1v4M11 1v4M2 7h12" stroke="#A0A0B8" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              value={dob}
              onChange={e => setDob(e.target.value)}
              onFocus={() => setFocused("dob")}
              onBlur={() => setFocused(null)}
              placeholder="MM / DD / YYYY"
              className="flex-1 bg-transparent text-white text-[14px] placeholder-[#505068] outline-none"
            />
          </div>
        </div>
      </div>

      {/* Privacy note */}
      <div className="flex items-start gap-2 mt-5 px-3 py-2.5 rounded-xl bg-white/3 border border-white/8">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-0.5">
          <path d="M7 1L2 3v4c0 3 2.2 5.6 5 6.3C9.8 12.6 12 10 12 7V3L7 1z" stroke="#6C47FF" strokeWidth="1.2" strokeLinejoin="round"/>
        </svg>
        <p className="text-[#A0A0B8] text-[11px] leading-relaxed">Your info is encrypted and never shared with third parties.</p>
      </div>

      <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C47FF] to-[#9B6BFF] text-white font-semibold text-[15px] shadow-[0_8px_32px_rgba(108,71,255,0.35)] mt-6">
        Continue
      </button>
    </div>
  );
}
