import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.tsx";
import GoogleRating, { GoogleIcon } from "@/components/GoogleRating";
import {
  CHECKATRADE_RATING,
  CHECKATRADE_REVIEW_COUNT,
  CHECKATRADE_URL,
  GOOGLE_PROFILE_URL,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEW_URL,
} from "@/lib/business";

// Real reviews copied word-for-word from the Google Business Profile (November 2026).
// Only add reviews that exist publicly on Google/Checkatrade — never edit their wording.
const googleReviews = [
  {
    name: "Chris Poulter",
    rating: 5,
    text: "Highly professional, great quality service, lots of communication at every stage. Highly recommended and will definitely use again.",
  },
  {
    name: "Sophie Banning",
    rating: 5,
    text: "Stoyan did a very careful and thorough job of both fixing my broken gutter and cleaning all my gutters. I would highly recommend him.",
  },
  {
    name: "Peter Russell",
    rating: 5,
    text: "Excellent gutter cleaning service from Stoyan. No mess (he uses a giant vacuum) and proof of the before and after using a camera attached to the equipment. Value for money and he turned up as agreed. Highly recommend.",
  },
  {
    name: "Greg Lyons",
    rating: 5,
    text: "Stoyan did a great job. Good communications beforehand, arrived on time and was very professional with before and after photos. All left clean and tidy. Highly recommended.",
  },
  {
    name: "Mariusz",
    rating: 5,
    text: "Great service and good price. It was raining on the day but it did not deter Stoyan from undertaking the work and completing it to high standard. Highly recommend.",
  },
  {
    name: "Caroline Garrett",
    rating: 5,
    text: "Stoyan cleaned my gutters 2 years ago & did such a brilliant job at a reasonable price, I recommended GutterMatter to my neighbour. We had our gutters, facias & windows cleaned & they did a brilliant job. My neighbour was very pleased too.",
  },
  {
    name: "James Spiers",
    rating: 5,
    text: "Stoyan did a great job cleaning our conservatory and windows. Very clear communication, arrived on time, and left the house looking great! Will be using again!",
  },
  {
    name: "Eva Wright",
    rating: 5,
    text: "Stoyan cleaned our gutters, fascia and soffits today. Gutters were full of moss and all surfaces covered in green algae. Now it all looks fantastic and back to its original white. Stoyan has always done an excellent job for us, great value for money as well.",
  },
  {
    name: "Adriaan Mattheus",
    rating: 5,
    text: "Stoyan is very professional, friendly and honest and with a great manner about him. No frills, straightforward and great job at good price. He takes pride in his work and I can thoroughly recommend him. He cleaned our gutters, showing pictures of the results plus cleaned our soffits&fascias, all for a good price & in good time! Thank you Stoyan!",
  },
];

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
                <Card key={review.name} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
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
