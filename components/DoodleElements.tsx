import { Link2, Scissors, Sparkles, Star } from "lucide-react";

export function DoodleChain() {
  return (
    <div className="absolute top-10 left-10 w-20 h-20 text-[#ff6b6b] float-animation">
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
        <path
          d="M20 30 Q30 20 40 30 Q50 40 60 30 Q70 20 80 30"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <circle
          cx="20"
          cy="30"
          r="8"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        />
        <circle
          cx="40"
          cy="30"
          r="8"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        />
        <circle
          cx="60"
          cy="30"
          r="8"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        />
        <circle
          cx="80"
          cy="30"
          r="8"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
        />
      </svg>
    </div>
  );
}

export function DoodleArrow() {
  return (
    <div className="absolute top-1/2 right-10 w-16 h-16 text-[#4ecdc4] wiggle-animation">
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
        <path
          d="M20 50 Q40 30 60 50 Q80 70 90 50"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M85 45 L90 50 L85 55"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="25" cy="45" r="3" fill="currentColor" />
        <circle cx="35" cy="55" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function DoodleStars() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Star
        className="absolute top-20 right-1/4 w-8 h-8 text-[#f9ca24] float-animation fill-current"
        style={{ animationDelay: "0.5s" }}
      />
      <Sparkles
        className="absolute bottom-1/4 left-1/4 w-6 h-6 text-[#6c5ce7] float-animation"
        style={{ animationDelay: "1s" }}
      />
      <Star
        className="absolute top-1/3 left-10 w-4 h-4 text-[#00d2d3] float-animation fill-current"
        style={{ animationDelay: "1.5s" }}
      />
    </div>
  );
}

export function DoodleLinkIcon() {
  return (
    <div className="relative">
      <Link2 className="w-12 h-12 text-[#45b7d1]" strokeWidth={3} />
      <div className="absolute -top-1 -right-1">
        <Scissors className="w-6 h-6 text-[#ff6b6b]" />
      </div>
    </div>
  );
}
