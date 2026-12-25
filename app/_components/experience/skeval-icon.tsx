import type { IconProps } from "@phosphor-icons/react";

// Skeval's logo mark, redrawn to match Phosphor's duotone weight. The gap that
// forms the tick is slightly narrower than the original so it holds up at 20px.
export function SkevalIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="currentColor"
      fillOpacity={0.2}
      stroke="currentColor"
      strokeWidth={16}
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M32,32H212L92,152L32,92Z" />
      <path d="M110,224L224,110V224Z" />
      <path d="M32,168L88,224H32Z" />
    </svg>
  );
}
