import { cn } from "@/lib/cn";
import { publicAsset } from "@/lib/publicAsset";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={publicAsset("images/yojana-saathi-logo.png")}
      alt="Yojana Saathi"
      width={2172}
      height={724}
      className={cn("block h-auto max-w-full object-contain", className)}
    />
  );
}
