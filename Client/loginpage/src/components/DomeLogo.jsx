/** Chand Bibi Dome silhouette (inline SVG so it inherits colour via currentColor). */
export default function DomeLogo({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" role="img" aria-label="Chand Bibi Dome">
      <path d="M32 6v8" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="32" cy="5.5" r="2" />
      <path d="M24 22a8 8 0 0 1 16 0z" />
      <path fillRule="evenodd" d="M22 22h20v8H22zM28 30v-4a4 4 0 0 1 8 0v4z" />
      <path d="M14 30a2 2 0 0 1 4 0zM46 30a2 2 0 0 1 4 0z" />
      <path fillRule="evenodd" d="M12 30h40v12H12zM19 42v-5a3 3 0 0 1 6 0v5zM29 42v-5a3 3 0 0 1 6 0v5zM39 42v-5a3 3 0 0 1 6 0v5z" />
      <path fillRule="evenodd" d="M8 42h48v12H8zM16 54v-6a4 4 0 0 1 8 0v6zM28 54v-6a4 4 0 0 1 8 0v6zM40 54v-6a4 4 0 0 1 8 0v6z" />
      <rect x="4" y="54" width="56" height="4" rx="1" />
    </svg>
  );
}
