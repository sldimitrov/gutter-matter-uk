import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { GoogleIcon } from "@/components/GoogleRating";
import type { GoogleReview } from "@/data/googleReviews";

const ReviewCard = ({ review }: { review: GoogleReview }) => (
  <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
    <CardContent className="p-6 flex flex-col flex-1">
      <div className="flex items-center justify-between mb-4">
        <div className="flex" aria-label={`${review.rating} out of 5 stars`}>
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <GoogleIcon className="w-5 h-5" />
      </div>
      <Quote className="w-8 h-8 text-primary/20 mb-3" />
      <p className="text-muted-foreground mb-4 flex-1">{review.text}</p>
      <div className="border-t pt-4">
        <p className="font-semibold">{review.name}</p>
        <p className="text-xs text-muted-foreground mt-1">Google review · 2026</p>
      </div>
    </CardContent>
  </Card>
);

export default ReviewCard;
