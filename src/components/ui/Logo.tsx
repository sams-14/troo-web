import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={40}
        height={40}
        className="h-10 w-auto"
        priority
      />
      <Image
        src="/images/logo-wordmark.png"
        alt="Troo"
        width={92}
        height={36}
        className="h-9 w-auto"
        priority
      />
    </div>
  );
}
