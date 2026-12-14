"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface ReviewItem {
  id: number;
  author: string;
  location: string;
  badgeText: string;
  quote: string;
  rating: number;
}

const reviews: ReviewItem[] = [
  {
    id: 1,
    author: "David Patel",
    location: "Small Heath",
    badgeText: "Verified Customer",
    quote:
      "Called out for a sudden boiler breakdown in the middle of winter and they diagnosed and fixed it the same day. Polite, tidy, and reasonably priced.",
    rating: 5,
  },
  {
    id: 2,
    author: "Sarah Jenkins",
    location: "Acocks Green",
    badgeText: "Verified Customer",
    quote:
      "Had a new combi boiler installed along with a full system flush. Everything was explained clearly from the quote through to handover.",
    rating: 5,
  },
  {
    id: 3,
    author: "Emily Richardson",
    location: "Erdington",
    badgeText: "Verified Customer",
    quote:
      "Used them for our bathroom renovation and couldn't be happier. The quality of workmanship is outstanding and they finished on schedule.",
    rating: 5,
  },
  {
    id: 4,
    author: "Tariq Mahmood",
    location: "Bordesley Green",
    badgeText: "Verified Customer",
    quote:
      "Booked annual gas safety checks and servicing across two rental properties. Prompt arrival, proper paperwork, and zero hassle.",
    rating: 5,
  },
  {
    id: 5,
    author: "Claire Thompson",
    location: "Solihull",
    badgeText: "Verified Customer",
    quote:
      "Fixed a persistent kitchen sink leak and replaced an old radiator valve quickly. Very clean work and transparent pricing.",
    rating: 5,
  },
];

export function ReviewsSliderSection() {
  const [activeIndex, setActiveIndex] = React.useState(2);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const currentReview = reviews[activeIndex];
  const initial = currentReview.author.charAt(0).toUpperCase();

  return (
    <section className="w-full bg-background py-20 text-foreground lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[42px]">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Trusted by hundreds of happy customers
          </p>
          {/* Short Accent Divider Bar */}
          <div
            className="mx-auto mt-6 h-1 w-14 rounded-full bg-primary"
            aria-hidden="true"
          />
        </div>

        {/* Slider Container */}
        <div className="relative mt-14 flex items-center justify-center px-4 sm:px-8">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer review"
            className="absolute left-0 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:border-primary/50 hover:bg-accent hover:text-foreground sm:left-4 sm:translate-x-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Review Card */}
          <div className="w-full max-w-3xl rounded-2xl border border-border bg-card px-6 py-10 text-center shadow-sm sm:px-12 sm:py-12">
            {/* 5-Star Rating */}
            <div
              className="flex items-center justify-center gap-1 text-amber-400"
              aria-label={`${currentReview.rating} out of 5 stars`}
            >
              {Array.from({ length: currentReview.rating }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-card-foreground/90 sm:text-base lg:text-[17px]">
              &ldquo;{currentReview.quote}&rdquo;
            </blockquote>

            {/* Reviewer Info */}
            <div className="mt-7 inline-flex items-center justify-center gap-3 text-left">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {initial}
              </div>

              <div className="leading-tight">
                <div className="text-sm font-bold text-card-foreground">
                  {currentReview.author}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  {currentReview.location} &bull; {currentReview.badgeText}
                </div>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer review"
            className="absolute right-0 z-10 flex h-9 w-9 translate-x-1/2 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:border-primary/50 hover:bg-accent hover:text-foreground sm:right-4 sm:translate-x-0"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Choose a review"
        >
          {reviews.map((review, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View review ${index + 1} by ${review.author}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  isActive
                    ? "w-2 bg-primary ring-2 ring-primary/30"
                    : "w-2 bg-muted-foreground/35 hover:bg-muted-foreground/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}