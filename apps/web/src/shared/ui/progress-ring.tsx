import type * as React from "react"
import { cn } from "cn"

/**
 * Anneau de progression du jour (vitrine « Bonbon », bloc « Habits du jour »).
 * `value` et `max` sont des entiers ; l'anneau se remplit en couleur success.
 */
function ProgressRing({
  value,
  max,
  className,
  ...props
}: React.ComponentProps<"div"> & { value: number; max: number }) {
  const ratio = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0
  return (
    <div
      data-slot="progress-ring"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn(
        "grid size-18 shrink-0 place-items-center rounded-full",
        className
      )}
      style={{
        background: `conic-gradient(var(--success) 0 ${ratio * 100}%, var(--muted) ${ratio * 100}% 100%)`,
      }}
      {...props}
    >
      <span className="grid size-[54px] place-items-center rounded-full bg-background font-heading text-[19px] font-extrabold">
        {value}/{max}
      </span>
    </div>
  )
}

export { ProgressRing }
