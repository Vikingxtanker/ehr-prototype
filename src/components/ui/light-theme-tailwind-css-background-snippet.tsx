import { cn } from "@/lib/utils";

export const RadialBackground = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute inset-0 -z-10 size-full bg-[#f4efee] [background:radial-gradient(125%_125%_at_50%_10%,#fff_30%,#ece1e2_60%,#ddc5c7_100%)]",
        className,
      )}
    />
  );
};
