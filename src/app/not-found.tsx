import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-surface-dark px-6 text-center relative overflow-hidden">
      {/* Giant 404 watermark */}
      <p
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[120px] sm:text-[160px] lg:text-[200px] font-extrabold text-white/5 select-none leading-none pointer-events-none"
        aria-hidden="true"
      >
        404
      </p>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-4">
          Page Not Found
        </h1>
        <p className="text-text-secondary text-base sm:text-lg max-w-md mb-10 font-body leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button variant="primary" size="lg" href="/">
          Go Home
        </Button>
      </div>
    </section>
  );
}
