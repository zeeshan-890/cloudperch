import Image from "next/image";
import { cn } from "@/lib/cn";

/** CloudPerch mark: the bird-on-a-rack-shelf badge. Keeps its own navy/white/accent colors in both themes. */
export function BrandMark({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/icon-192.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      unoptimized
      className={cn("shrink-0", className)}
      style={{ width: size, height: size, borderRadius: size * 0.22 }}
    />
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <BrandMark />
      <span className="wordmark-text flex flex-col leading-none">
        <span className="text-[22px] font-bold uppercase tracking-[0.12em]" style={{ fontFamily: "var(--font-display)" }}>
          CloudPerch
        </span>
        <span className="label !text-[10.5px] !tracking-[0.3em]">Control room</span>
      </span>
    </span>
  );
}
