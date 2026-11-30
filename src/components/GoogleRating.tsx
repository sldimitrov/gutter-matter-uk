import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/lib/business";

export const GoogleIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
    <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
  </svg>
);

interface GoogleRatingProps {
  /** "light" for use on dark backgrounds (e.g. the home hero image). */
  variant?: "default" | "light";
  className?: string;
}

/** Compact "5.0 ★★★★★ 50 Google reviews" badge linking to the Google Business Profile. */
const GoogleRating = ({ variant = "default", className }: GoogleRatingProps) => (
  <a
    href={GOOGLE_PROFILE_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Rated ${GOOGLE_RATING} out of 5 from ${GOOGLE_REVIEW_COUNT} Google reviews — open our Google profile`}
    className={cn(
      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-colors",
      variant === "light"
        ? "bg-white/95 text-gray-900 hover:bg-white"
        : "bg-background border hover:border-primary",
      className,
    )}
  >
    <GoogleIcon className="w-5 h-5" />
    <span className="font-bold">{GOOGLE_RATING}</span>
    <span className="flex" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </span>
    <span className={variant === "light" ? "text-gray-600" : "text-muted-foreground"}>
      {GOOGLE_REVIEW_COUNT} Google reviews
    </span>
  </a>
);

export default GoogleRating;
