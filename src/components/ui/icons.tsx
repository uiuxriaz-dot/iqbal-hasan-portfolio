export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21.5c5.247 0 9.5-4.253 9.5-9.5S17.247 2.5 12 2.5 2.5 6.753 2.5 12c0 1.705.449 3.305 1.235 4.689L2.5 21.5l4.99-1.152A9.46 9.46 0 0 0 12 21.5Z" />
      <path d="M8.5 9.2c0-.4.4-1.2 1-1.2h.6l1 2.2-.7.9a5 5 0 0 0 2.5 2.5l.9-.7 2.2 1v.6c0 .6-.8 1-1.2 1-3.2 0-6.3-3.1-6.3-6.3Z" />
    </svg>
  );
}

export function Stars({ className = "size-3.5", count = 5 }: { className?: string; count?: number }) {
  return (
    <span className="flex items-center gap-1.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#34d27b" d="M12 2.6l2.78 5.64 6.22.9-4.5 4.39 1.06 6.2L12 16.8l-5.56 2.93 1.06-6.2L3 9.14l6.22-.9L12 2.6Z" />
        </svg>
      ))}
    </span>
  );
}
