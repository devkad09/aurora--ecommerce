import { ThumbsUp } from "lucide-react";
import { ProductRating } from "./ProductRating";
import type { Review } from "@/lib/products";

export function ReviewSection({ reviews, rating, reviewCount }: { reviews?: Review[]; rating?: number; reviewCount?: number }) {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="mt-12 border-t border-white/10 pt-8">
      <div className="mb-8">
        <h3 className="font-display text-2xl font-bold text-white">Customer Reviews</h3>
        <div className="mt-4 flex items-center gap-4">
          <div>
            <ProductRating rating={rating} count={reviewCount} size="lg" />
            <p className="mt-2 text-sm text-neutral-400">Based on {reviewCount} reviews</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {reviews.map((review) => (
          <article key={review.id} className="border-b border-white/10 pb-6 last:border-b-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <ProductRating rating={review.rating} />
                  <span className="text-sm font-bold text-white">{review.title}</span>
                </div>
                <p className="mt-1 text-sm text-neutral-400">{review.author} · {review.date}</p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{review.text}</p>
              </div>
            </div>
            <button className="mt-4 flex items-center gap-2 text-xs font-semibold text-neutral-400 transition-colors hover:text-amber-300">
              <ThumbsUp className="h-3.5 w-3.5" />
              Helpful ({review.helpful})
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
