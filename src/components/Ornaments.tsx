/** Small decorative SVGs used across the site. */

/** A crescent moon and star between two gold lines, for under a title. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-gold-500 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current" />
      {/* The star comes first, before a crescent that opens towards it. */}
      <svg viewBox="1 3 20 18" className="h-5 w-5 -scale-x-100" fill="currentColor">
        <path d="M14.5 4.6A8.5 8.5 0 1 0 14.5 19.4 7.6 7.6 0 1 1 14.5 4.6Z" />
        <path d="M17.0 8.1L17.9 10.7L20.7 10.8L18.5 12.5L19.3 15.2L17.0 13.6L14.7 15.2L15.5 12.5L13.3 10.8L16.1 10.7Z" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}
