import { StarIcon } from "@/components/ui/icons";

export function Rating({
  rate,
  count,
  size = 14,
  showCount = true,
}: {
  rate: number;
  count?: number;
  size?: number;
  showCount?: boolean;
}) {
  const rounded = Math.round(rate);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon
            key={i}
            width={size}
            height={size}
            className={
              i < rounded
                ? "fill-star text-star"
                : "fill-neutral-200 text-neutral-200"
            }
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-neutral-400">({count})</span>
      )}
    </div>
  );
}
