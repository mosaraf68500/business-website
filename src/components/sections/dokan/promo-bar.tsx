/** Top "mega sale" announcement strip. */
export function DokanPromoBar() {
  return (
    <div className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground py-2 px-3 text-xs sm:text-sm font-medium overflow-hidden">
      <div className="container mx-auto flex items-center justify-center gap-2 flex-wrap text-center">
        <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur px-2 py-0.5 rounded-full font-bold animate-pulse">
          🔥 মেগা সেল
        </span>
        <span>
          সর্বোচ্চ <span className="font-bold underline">৪৩% ছাড়!</span>
        </span>
        <span className="hidden sm:inline opacity-80">·</span>
        <span className="line-through opacity-70">৳১৪,৯৯৯</span>
        <span className="font-bold">এখন মাত্র ৳৮,৭৯৯</span>
        <span className="inline-flex items-center gap-1 bg-yellow-400/90 text-black px-2 py-0.5 rounded-full font-bold text-xs sm:text-xs">
          ✓ এককালীন পেমেন্ট
        </span>
      </div>
    </div>
  );
}
