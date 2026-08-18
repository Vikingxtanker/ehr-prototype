import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowLayer {
  strong: string;
  medium: string;
  soft: string;
  size?: number;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  opacity?: number;
  blur?: number;
}

interface GlowConfig {
  primary: GlowLayer;
  secondary?: GlowLayer;
}

const glowConfigs: Record<string, GlowConfig> = {
  burgundy: {
    primary: {
      strong: "rgba(135, 86, 91, 0.42)",
      medium: "rgba(135, 86, 91, 0.22)",
      soft: "rgba(199, 157, 161, 0.10)",
      size: 260,
      top: "-70px",
      right: "-50px",
      opacity: 0.6,
      blur: 50,
    },
    secondary: {
      strong: "rgba(199, 157, 161, 0.22)",
      medium: "rgba(199, 157, 161, 0.10)",
      soft: "rgba(220, 200, 195, 0.04)",
      size: 180,
      bottom: "-35px",
      left: "22%",
      opacity: 0.28,
      blur: 52,
    },
  },
  red: {
    primary: {
      strong: "rgba(220, 80, 80, 0.38)",
      medium: "rgba(220, 80, 80, 0.18)",
      soft: "rgba(240, 140, 120, 0.08)",
      size: 250,
      top: "-65px",
      right: "-45px",
      opacity: 0.55,
      blur: 48,
    },
    secondary: {
      strong: "rgba(240, 140, 120, 0.18)",
      medium: "rgba(240, 140, 120, 0.08)",
      soft: "rgba(250, 180, 160, 0.03)",
      size: 170,
      bottom: "-30px",
      left: "28%",
      opacity: 0.22,
      blur: 50,
    },
  },
  blue: {
    primary: {
      strong: "rgba(74, 124, 210, 0.38)",
      medium: "rgba(74, 124, 210, 0.18)",
      soft: "rgba(120, 190, 230, 0.08)",
      size: 260,
      top: "-70px",
      right: "-50px",
      opacity: 0.55,
      blur: 50,
    },
    secondary: {
      strong: "rgba(120, 190, 230, 0.20)",
      medium: "rgba(120, 190, 230, 0.09)",
      soft: "rgba(170, 220, 245, 0.03)",
      size: 180,
      bottom: "-35px",
      left: "18%",
      opacity: 0.25,
      blur: 52,
    },
  },
  green: {
    primary: {
      strong: "rgba(48, 150, 95, 0.38)",
      medium: "rgba(48, 150, 95, 0.18)",
      soft: "rgba(120, 200, 160, 0.08)",
      size: 255,
      top: "-68px",
      right: "-48px",
      opacity: 0.55,
      blur: 50,
    },
    secondary: {
      strong: "rgba(120, 200, 160, 0.18)",
      medium: "rgba(120, 200, 160, 0.08)",
      soft: "rgba(170, 230, 195, 0.03)",
      size: 175,
      bottom: "-32px",
      left: "22%",
      opacity: 0.25,
      blur: 50,
    },
  },
  rose: {
    primary: {
      strong: "rgba(199, 157, 161, 0.45)",
      medium: "rgba(199, 157, 161, 0.22)",
      soft: "rgba(220, 185, 178, 0.09)",
      size: 280,
      top: "-85px",
      left: "-65px",
      opacity: 0.62,
      blur: 52,
    },
    secondary: {
      strong: "rgba(220, 185, 178, 0.20)",
      medium: "rgba(220, 185, 178, 0.09)",
      soft: "rgba(240, 210, 200, 0.03)",
      size: 190,
      bottom: "-38px",
      right: "18%",
      opacity: 0.28,
      blur: 52,
    },
  },
  "blue-action": {
    primary: {
      strong: "rgba(74, 124, 210, 0.42)",
      medium: "rgba(74, 124, 210, 0.20)",
      soft: "rgba(140, 210, 240, 0.08)",
      size: 280,
      top: "-85px",
      left: "-65px",
      opacity: 0.58,
      blur: 52,
    },
    secondary: {
      strong: "rgba(140, 210, 240, 0.20)",
      medium: "rgba(140, 210, 240, 0.09)",
      soft: "rgba(190, 230, 250, 0.03)",
      size: 190,
      bottom: "-38px",
      right: "12%",
      opacity: 0.25,
      blur: 52,
    },
  },
  purple: {
    primary: {
      strong: "rgba(139, 92, 246, 0.36)",
      medium: "rgba(139, 92, 246, 0.17)",
      soft: "rgba(180, 140, 230, 0.07)",
      size: 280,
      top: "-85px",
      left: "-65px",
      opacity: 0.55,
      blur: 52,
    },
    secondary: {
      strong: "rgba(180, 140, 230, 0.18)",
      medium: "rgba(180, 140, 230, 0.08)",
      soft: "rgba(210, 180, 240, 0.03)",
      size: 190,
      bottom: "-38px",
      right: "18%",
      opacity: 0.22,
      blur: 52,
    },
  },
  none: {} as GlowConfig,
};

function GlowLayers({ config }: { config: GlowConfig }) {
  if (!config.primary) return null;

  const { primary, secondary } = config;

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute rounded-full"
        style={{
          width: primary.size ?? 260,
          height: primary.size ?? 260,
          top: primary.top,
          right: primary.right,
          bottom: primary.bottom,
          left: primary.left,
          background: `radial-gradient(circle, ${primary.strong} 0%, ${primary.medium} 30%, ${primary.soft} 55%, transparent 75%)`,
          filter: `blur(${primary.blur ?? 50}px)`,
          opacity: primary.opacity ?? 0.55,
        }}
      />
      {secondary && (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-full"
          style={{
            width: secondary.size ?? 180,
            height: secondary.size ?? 180,
            top: secondary.top,
            right: secondary.right,
            bottom: secondary.bottom,
            left: secondary.left,
            background: `radial-gradient(circle, ${secondary.strong} 0%, ${secondary.medium} 30%, ${secondary.soft} 55%, transparent 75%)`,
            filter: `blur(${secondary.blur ?? 52}px)`,
            opacity: secondary.opacity ?? 0.25,
          }}
        />
      )}
    </>
  );
}

interface AmbientCardProps {
  children: ReactNode;
  glow?: keyof typeof glowConfigs;
  className?: string;
}

export function AmbientCard({
  children,
  glow = "none",
  className,
}: AmbientCardProps) {
  const config = glowConfigs[glow] ?? glowConfigs.none;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px]",
        "border border-white/55 bg-white/46",
        "backdrop-blur-xl",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.65),inset_0_0_0_1px_rgba(76,23,17,0.03),0_12px_30px_rgba(76,23,17,0.04)]",
        className,
      )}
    >
      <GlowLayers config={config} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
}

export function SurfaceCard({ children, className }: SurfaceCardProps) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/50 bg-white/70 backdrop-blur-sm",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_24px_rgba(76,23,17,0.035)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
