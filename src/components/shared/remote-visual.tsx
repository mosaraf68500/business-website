import {
  CheckCircle2,
  Globe,
  Link2,
  MessageCircle,
  Mic,
  MonitorUp,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * On-brand illustrations of how a fully remote agency works.
 * Used instead of stock "people in an office" photos, which contradict
 * our remote positioning. Pure markup — scales to any parent box.
 */
export type RemoteVisualVariant = "call" | "globe" | "board";

interface RemoteVisualProps {
  variant: RemoteVisualVariant;
  className?: string;
}

const participants = [
  { initials: "AR", flag: "🇧🇩", tint: "from-primary to-accent/70" },
  { initials: "JS", flag: "🇬🇧", tint: "from-[#F7931E] to-[#F7931E]/60" },
  { initials: "MK", flag: "🇺🇸", tint: "from-emerald-500 to-emerald-400/70" },
  { initials: "LH", flag: "🇦🇪", tint: "from-violet-500 to-violet-400/70" },
];

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full h-full min-h-[320px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#0e1c1a] via-[#1f3a36] to-primary p-5 sm:p-7 text-white shadow-2xl",
        className,
      )}
      role="img"
    >
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        aria-hidden
      />
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent-bright/30 blur-3xl" aria-hidden />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

function CallVisual() {
  return (
    <Frame>
      <span className="sr-only">Video call with clients from Bangladesh, the UK, the USA and the UAE</span>
      <div className="flex items-center justify-between mb-4" aria-hidden>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Weekly demo · Live
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3" aria-hidden>
        {participants.map((p) => (
          <div key={p.initials} className="relative aspect-[4/3] rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
            <span
              className={cn(
                "w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br flex items-center justify-center font-heading font-bold text-lg shadow-lg",
                p.tint,
              )}
            >
              {p.initials}
            </span>
            <span className="absolute bottom-2 left-2 rounded-md bg-black/30 px-1.5 py-0.5 text-xs">{p.flag}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-3" aria-hidden>
        {[Mic, Video, MonitorUp].map((Icon, i) => (
          <span key={i} className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
            <Icon size={18} />
          </span>
        ))}
      </div>
    </Frame>
  );
}

const pins = [
  { label: "🇬🇧 London", pos: "top-[18%] left-[8%]" },
  { label: "🇺🇸 New York", pos: "top-[40%] left-[2%]" },
  { label: "🇦🇪 Dubai", pos: "top-[16%] right-[6%]" },
  { label: "🇧🇩 Dhaka", pos: "bottom-[30%] right-[2%]" },
  { label: "🇦🇺 Sydney", pos: "bottom-[10%] left-[14%]" },
];

function GlobeVisual() {
  return (
    <Frame className="flex items-center justify-center">
      <span className="sr-only">Clients served remotely across 15+ countries</span>
      <div className="relative w-full h-full flex items-center justify-center" aria-hidden>
        <div className="absolute w-[78%] aspect-square rounded-full border border-white/15" />
        <div className="absolute w-[56%] aspect-square rounded-full border border-white/20" />
        <div className="absolute w-[34%] aspect-square rounded-full bg-white/10 border border-white/25 flex items-center justify-center">
          <Globe className="w-1/2 h-1/2 text-white/90" strokeWidth={1.25} />
        </div>
        {pins.map((pin) => (
          <span
            key={pin.label}
            className={cn("absolute rounded-full bg-white text-foreground px-3 py-1.5 text-xs font-semibold shadow-lg", pin.pos)}
          >
            {pin.label}
          </span>
        ))}
        <span className="absolute top-[4%] left-1/2 -translate-x-1/2 rounded-full bg-[#F7931E] px-3 py-1 text-xs font-bold shadow-lg">
          15+ countries · 100% remote
        </span>
      </div>
    </Frame>
  );
}

const milestones = [
  { label: "Discovery & plan", done: 100 },
  { label: "UI/UX design", done: 100 },
  { label: "Development", done: 72 },
  { label: "Launch & SEO", done: 10 },
];

function BoardVisual() {
  return (
    <Frame>
      <span className="sr-only">Live project board with progress, preview link and WhatsApp updates</span>
      <div aria-hidden className="flex flex-col gap-4 h-full">
        <div className="rounded-2xl bg-white text-foreground p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <p className="font-heading font-bold text-sm">Your project · Week 3</p>
            <span className="text-xs font-semibold text-accent">On track</span>
          </div>
          <div className="space-y-2.5">
            {milestones.map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1.5">
                    {m.done === 100 && <CheckCircle2 size={12} className="text-emerald-500" />}
                    {m.label}
                  </span>
                  <span className="text-muted-foreground">{m.done}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${m.done}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/15 border border-white/15 p-3">
            <Link2 size={16} className="mb-2" />
            <p className="text-xs font-semibold">Live preview link</p>
            <p className="text-xs text-white/70">Check progress anytime</p>
          </div>
          <div className="rounded-2xl bg-[#25D366] p-3">
            <MessageCircle size={16} className="mb-2" />
            <p className="text-xs font-semibold">WhatsApp update</p>
            <p className="text-xs text-white/85">“Homepage is ready ✅”</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function RemoteVisual({ variant, className }: RemoteVisualProps) {
  const Visual = variant === "call" ? CallVisual : variant === "globe" ? GlobeVisual : BoardVisual;
  return (
    <div className={cn("w-full h-full", className)}>
      <Visual />
    </div>
  );
}
