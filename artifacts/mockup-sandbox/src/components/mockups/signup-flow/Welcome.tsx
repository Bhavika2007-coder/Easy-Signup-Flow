import { useState } from "react";

export function Welcome() {
  const [pressed, setPressed] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between bg-[#0A0A14] overflow-hidden relative px-6 py-10">
      {/* Background glow orbs */}
      <div className="absolute top-[-80px] left-[-60px] w-[320px] h-[320px] bg-[#6C47FF] rounded-full opacity-20 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[80px] right-[-80px] w-[260px] h-[260px] bg-[#FF47B8] rounded-full opacity-15 blur-[80px] pointer-events-none" />

      {/* Top wordmark */}
      <div className="w-full flex items-center justify-center mt-2">
        <span className="text-white text-sm font-semibold tracking-[0.25em] uppercase opacity-50">Arcana</span>
      </div>

      {/* Hero illustration */}
      <div className="flex flex-col items-center gap-6 mt-2">
        <div className="relative w-[200px] h-[200px] flex items-center justify-center">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border border-[#6C47FF]/20 animate-pulse" />
          <div className="absolute inset-[12px] rounded-full border border-[#6C47FF]/30" />
          {/* Inner orb */}
          <div className="w-[120px] h-[120px] rounded-full bg-gradient-to-br from-[#6C47FF] to-[#FF47B8] flex items-center justify-center shadow-[0_0_60px_rgba(108,71,255,0.5)]">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <path d="M26 8L31.5 20.5L45 22L35 31.5L37.5 45L26 38.5L14.5 45L17 31.5L7 22L20.5 20.5L26 8Z" fill="white" fillOpacity="0.95" />
            </svg>
          </div>
          {/* Floating dots */}
          <div className="absolute top-4 right-2 w-2.5 h-2.5 rounded-full bg-[#FF47B8] opacity-70" />
          <div className="absolute bottom-6 left-3 w-2 h-2 rounded-full bg-[#6C47FF] opacity-60" />
          <div className="absolute top-8 left-0 w-1.5 h-1.5 rounded-full bg-white opacity-40" />
        </div>

        <div className="text-center">
          <h1 className="text-[32px] font-bold text-white leading-tight tracking-tight">
            Your universe<br />
            <span className="bg-gradient-to-r from-[#6C47FF] to-[#FF47B8] bg-clip-text text-transparent">starts here</span>
          </h1>
          <p className="mt-3 text-[#A0A0B8] text-[14px] leading-relaxed max-w-[260px] mx-auto">
            Discover personalized experiences crafted just for you. Join thousands already exploring.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-2 justify-center mt-1">
          {["✦ Personalized", "✦ Secure", "✦ Free to start"].map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#A0A0B8] text-[11px] font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* CTA buttons */}
      <div className="w-full flex flex-col gap-3">
        <button
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          className={`w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C47FF] to-[#9B6BFF] text-white font-semibold text-[15px] tracking-wide shadow-[0_8px_32px_rgba(108,71,255,0.4)] transition-transform duration-100 ${pressed ? "scale-[0.97]" : "scale-100"}`}
        >
          Get started — it's free
        </button>
        <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-medium text-[15px] hover:bg-white/8 transition-colors">
          Sign in to existing account
        </button>
        <p className="text-center text-[11px] text-[#A0A0B8] mt-1">
          By continuing you agree to our{" "}
          <span className="text-[#6C47FF]">Terms</span> &{" "}
          <span className="text-[#6C47FF]">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
