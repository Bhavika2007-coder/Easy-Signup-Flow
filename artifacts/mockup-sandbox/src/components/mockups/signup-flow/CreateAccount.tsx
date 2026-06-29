import { useState } from "react";

export function CreateAccount() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColor = ["bg-transparent", "bg-red-500", "bg-yellow-400", "bg-emerald-400"][strength];
  const strengthLabel = ["", "Weak", "Good", "Strong"][strength];

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0A0A14] px-6 py-10 overflow-hidden relative">
      {/* Background orb */}
      <div className="absolute top-[-100px] right-[-80px] w-[280px] h-[280px] bg-[#6C47FF] rounded-full opacity-15 blur-[90px] pointer-events-none" />

      {/* Back + step */}
      <div className="flex items-center justify-between mb-8">
        <button className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1 rounded-full transition-all ${s === 1 ? "w-6 bg-[#6C47FF]" : "w-3 bg-white/15"}`} />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Header */}
      <div className="mb-8">
        <p className="text-[#6C47FF] text-[12px] font-semibold tracking-wider uppercase mb-2">Step 1 of 3</p>
        <h1 className="text-white text-[26px] font-bold leading-tight">Create your<br />account</h1>
        <p className="text-[#A0A0B8] text-[13px] mt-2">Quick and easy. No credit card needed.</p>
      </div>

      {/* Social sign-up */}
      <div className="flex gap-3 mb-6">
        {[
          { label: "Google", icon: (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.1 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.5c-.2 1-.8 1.9-1.7 2.4v2h2.8c1.6-1.5 2.5-3.7 2.5-6z" fill="#4285F4"/>
              <path d="M9 18c2.4 0 4.4-.8 5.9-2.1l-2.8-2.2c-.8.5-1.8.8-3.1.8-2.4 0-4.4-1.6-5.1-3.8H1v2.3C2.5 16 5.5 18 9 18z" fill="#34A853"/>
              <path d="M3.9 10.7C3.7 10.1 3.6 9.6 3.6 9s.1-1.1.3-1.7V5H1A8.96 8.96 0 000 9c0 1.5.4 2.9 1 4.1l2.9-2.4z" fill="#FBBC05"/>
              <path d="M9 3.6c1.3 0 2.5.4 3.4 1.3l2.6-2.6C13.4.9 11.4 0 9 0 5.5 0 2.5 2 1 5l2.9 2.3C4.6 5.2 6.6 3.6 9 3.6z" fill="#EA4335"/>
            </svg>
          )},
          { label: "Apple", icon: (
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
              <path d="M13.2 9.5c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.8-1.3-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8C3.6 4.5 1.5 5.8.6 7.8-.3 9.8.3 13 1.6 15c.7 1 1.5 2.1 2.5 2 1-.03 1.4-.6 2.6-.6 1.2 0 1.6.6 2.6.6 1.1 0 1.8-1 2.4-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.6-1-2.6-3.2zM11 2.8c.6-.7 1-1.7.9-2.7-1 0-2.1.6-2.8 1.3-.6.6-1.1 1.7-.9 2.6 1 0 2-.5 2.8-1.2z" fill="white"/>
            </svg>
          )},
        ].map(({ label, icon }) => (
          <button key={label} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/6 border border-white/10 text-white text-[13px] font-medium hover:bg-white/10 transition-colors">
            {icon} {label}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-[#A0A0B8] text-[11px]">or with email</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-4 mb-6">
        <div>
          <label className="text-[#A0A0B8] text-[11px] font-medium tracking-wider uppercase mb-1.5 block">Email address</label>
          <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border transition-colors ${focused === "email" ? "border-[#6C47FF]" : "border-white/10"}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <path d="M2 4h12v8H2V4z" stroke="#A0A0B8" strokeWidth="1.2" strokeLinejoin="round"/>
              <path d="M2 4l6 5 6-5" stroke="#A0A0B8" strokeWidth="1.2" strokeLinejoin="round"/>
            </svg>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              placeholder="you@example.com"
              className="flex-1 bg-transparent text-white text-[14px] placeholder-[#505068] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="text-[#A0A0B8] text-[11px] font-medium tracking-wider uppercase mb-1.5 block">Password</label>
          <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border transition-colors ${focused === "pwd" ? "border-[#6C47FF]" : "border-white/10"}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="#A0A0B8" strokeWidth="1.2"/>
              <path d="M5 7V5a3 3 0 016 0v2" stroke="#A0A0B8" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <input
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onFocus={() => setFocused("pwd")}
              onBlur={() => setFocused(null)}
              placeholder="Min. 8 characters"
              className="flex-1 bg-transparent text-white text-[14px] placeholder-[#505068] outline-none"
            />
            <button onClick={() => setShowPwd(!showPwd)} className="text-[#505068] hover:text-white transition-colors">
              {showPwd ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8s2.5-4 6-4 6 4 6 4-2.5 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.2"/><circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.2"/><line x1="3" y1="13" x2="13" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8s2.5-4 6-4 6 4 6 4-2.5 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.2"/><circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.2"/></svg>
              )}
            </button>
          </div>
          {/* Strength bar */}
          {password.length > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex gap-1 flex-1">
                {[1,2,3].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= strength ? strengthColor : "bg-white/10"}`} />
                ))}
              </div>
              <span className={`text-[11px] font-medium ${["", "text-red-400", "text-yellow-400", "text-emerald-400"][strength]}`}>{strengthLabel}</span>
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C47FF] to-[#9B6BFF] text-white font-semibold text-[15px] shadow-[0_8px_32px_rgba(108,71,255,0.35)] mt-auto">
        Continue
      </button>
    </div>
  );
}
