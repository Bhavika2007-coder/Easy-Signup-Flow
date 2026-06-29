import { useState, useEffect } from "react";

export function Success() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(p => p + 1), 1200);
    return () => clearInterval(t);
  }, []);

  const notifications = [
    { icon: "✦", label: "Your feed is ready", sub: "Personalized for you" },
    { icon: "◎", label: "Profile complete", sub: "100% done" },
    { icon: "♫", label: "5 friends nearby", sub: "From your contacts" },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between bg-[#0A0A14] px-6 py-12 overflow-hidden relative">
      {/* Background */}
      <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-[#6C47FF] rounded-full opacity-15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[60px] left-1/2 -translate-x-1/2 w-[280px] h-[280px] bg-[#FF47B8] rounded-full opacity-12 blur-[80px] pointer-events-none" />

      {/* Top spacer */}
      <div />

      {/* Center content */}
      <div className="flex flex-col items-center">
        {/* Animated checkmark */}
        <div className="relative mb-8">
          <div className="w-[130px] h-[130px] rounded-full bg-gradient-to-br from-[#6C47FF] to-[#FF47B8] flex items-center justify-center shadow-[0_0_80px_rgba(108,71,255,0.5)]">
            <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
              <path d="M12 27L23 38L42 17" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {/* Pulsing rings */}
          <div className="absolute inset-0 rounded-full border border-[#6C47FF]/30 animate-ping" style={{ animationDuration: "2s" }} />
          <div className="absolute inset-[-10px] rounded-full border border-[#6C47FF]/15" />
        </div>

        <h1 className="text-white text-[30px] font-bold text-center leading-tight mb-3">
          You're all set! 🎉
        </h1>
        <p className="text-[#A0A0B8] text-[14px] text-center leading-relaxed max-w-[260px]">
          Welcome to Arcana. Your universe is ready and waiting for you.
        </p>

        {/* Notification cards */}
        <div className="w-full mt-8 flex flex-col gap-3">
          {notifications.map((n, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 transition-all duration-500 ${tick > i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C47FF]/30 to-[#FF47B8]/20 border border-white/10 flex items-center justify-center text-white shrink-0">
                <span className="text-[16px]">{n.icon}</span>
              </div>
              <div className="flex-1">
                <p className="text-white text-[13px] font-medium">{n.label}</p>
                <p className="text-[#A0A0B8] text-[11px] mt-0.5">{n.sub}</p>
              </div>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" fill="#10B981" fillOpacity="0.2"/>
                <path d="M4 7l2 2 4-4" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="w-full flex flex-col gap-3">
        <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C47FF] to-[#9B6BFF] text-white font-semibold text-[15px] shadow-[0_8px_32px_rgba(108,71,255,0.4)]">
          Enter Arcana
        </button>
        <p className="text-center text-[11px] text-[#505068]">
          You can always update your preferences in settings
        </p>
      </div>
    </div>
  );
}
