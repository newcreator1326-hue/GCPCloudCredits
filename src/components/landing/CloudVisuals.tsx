export function CloudVisuals() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute top-1/2 -left-20 h-56 w-56 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/2 h-48 w-48 translate-x-1/2 rounded-full bg-secondary blur-3xl" />
    </div>
  );
}
