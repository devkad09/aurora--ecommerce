import { X } from "lucide-react";
import { useState } from "react";

export function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-orange-600 to-red-600">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-6 py-4 text-center lg:px-10">
        <div className="flex-1">
          <p className="text-sm font-bold text-white">
            🎁 Summer Sale: <span className="text-amber-100">20% off</span> orders over $200 · Use code <span className="font-display text-lg tracking-wider">AURORA20</span>
          </p>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="shrink-0 text-white transition-colors hover:text-amber-100"
          aria-label="Close banner"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
