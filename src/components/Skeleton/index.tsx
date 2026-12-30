import { tw } from "@/utils/tw";

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={tw("animate-pulse bg-neutral-100", className)} />
);
