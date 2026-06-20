import { cn } from "@/lib/utils";

export default function CheckCircle({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const stroke = variant === "light" ? "#ffffff" : "#101828";
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("flex-shrink-0", className)}
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" stroke={stroke} strokeWidth="1.5" />
      <path
        d="M8 12.5L10.5 15L16 9.5"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
