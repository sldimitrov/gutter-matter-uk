import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.tsx";
import GoogleRating, { GoogleIcon } from "@/components/GoogleRating";
import ReviewCard from "@/components/ReviewCard";
import googleReviews from "@/data/googleReviews";
import {
  CHECKATRADE_RATING,
  CHECKATRADE_REVIEW_COUNT,
  CHECKATRADE_URL,
  GOOGLE_PROFILE_URL,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEW_URL,
} from "@/lib/business";

const Reviews = () => {
  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="Customer Reviews | Checkatrade-Approved Gutter Cleaners"
        description="Read real customer reviews for Gutter Matter Ltd. Rated 5.0 on Google and Checkatrade approved since November 2022 in Tunbridge Wells."
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Customer Reviews</h1>
            <p className="text-xl text-muted-foreground mb-8">
              See what our customers say about our professional guttering services
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GoogleRating />
              <a
                href={CHECKATRADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-background border shadow-sm hover:border-primary transition-colors"
              >
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-bold">{CHECKATRADE_RATING}/10</span>
                <span className="text-muted-foreground">{CHECKATRADE_REVIEW_COUNT} Checkatrade reviews</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Latest Google Reviews</h2>
              <p className="text-muted-foreground">Recent reviews from our customers in 2026</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {googleReviews.map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <Button asChild size="lg">
                <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                  <GoogleIcon className="w-5 h-5 mr-2" />
                  Read all {GOOGLE_REVIEW_COUNT} reviews on Google
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
                  Leave us a Google review
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Checkatrade Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Verified on Checkatrade</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Checkatrade reviews are verified, giving you complete confidence in their authenticity. We've been a trusted Checkatrade member since November 2022 and have passed all 12 vetting checks.
            </p>
            <div className="bg-background p-8 rounded-lg inline-block">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Star className="w-12 h-12 fill-primary text-primary" />
                <span className="text-4xl font-bold">{CHECKATRADE_RATING}</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Based on {CHECKATRADE_REVIEW_COUNT} verified Checkatrade reviews
              </p>
              <a
                href={CHECKATRADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-semibold inline-block"
              >
                View Our Full Checkatrade Profile →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience Our Service?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join our many satisfied customers across Kent and London
            </p>
            <Button asChild size="lg">
              <Link to="/contact">Get Your Free Estimate</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
