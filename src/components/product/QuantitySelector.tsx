"use client";

const SIZES = {
  md: { btn: "h-11 w-11 text-lg", val: "h-11 w-12 text-sm" },
  sm: { btn: "h-8 w-8 text-base", val: "h-8 w-9 text-xs" },
} as const;

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  size = "md",
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  size?: keyof typeof SIZES;
}) {
  const atMin = value <= min;
  const s = SIZES[size];

  return (
    <div className="flex items-center overflow-hidden rounded-lg border border-neutral-300">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={atMin}
        className={`flex items-center justify-center border-r border-neutral-300 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-navy disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent ${s.btn}`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span
        className={`flex items-center justify-center font-medium tabular-nums text-navy ${s.val}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className={`flex items-center justify-center border-l border-neutral-300 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-navy ${s.btn}`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
