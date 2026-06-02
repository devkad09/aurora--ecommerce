import { Star } from "lucide-react";

export function ProductRating({ rating, count, size = "sm" }: { rating?: number; count?: number; size?: "sm" | "lg" }) {
  if (!rating) return null;

  const baseSize = size === "lg" ? "h-5 w-5" : "h-4 w-4";
  const fontSize = size === "lg" ? "text-base" : "text-sm";

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${baseSize} ${
              i < Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : "text-neutral-600"
            }`}
          />
        ))}
      </div>
      {count && <span className={`text-neutral-400 ${fontSize}`}>({count})</span>}
    </div>
  );
}
