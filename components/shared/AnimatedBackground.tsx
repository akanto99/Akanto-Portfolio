const AnimatedBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* base grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_75%)]" />

      {/* aurora blobs */}
      <div className="motion-safe:animate-aurora-1 absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[120px]" />
      <div className="motion-safe:animate-aurora-2 absolute -top-24 right-1/4 h-[28rem] w-[28rem] rounded-full bg-emerald-500/10 blur-[120px]" />

      {/* fade to background at the bottom of the hero */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-primary" />
    </div>
  );
};

export default AnimatedBackground;
