import { SCHOOL_CONFIG } from '../data/schoolConfig';

/**
 * Renders the preserved tree-growing-from-two-supporting-hands emblem.
 * Aspect ratio is locked with `object-contain` and never stretched or recoloured.
 */
export default function SchoolLogo({ size = 'md', showText = true, dark = false }) {
  const sizeClasses = {
    sm: 'h-9 w-9',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  };

  return (
    <div className="inline-flex items-center gap-3">
      <img
        src={SCHOOL_CONFIG.logoUrl}
        alt="Sanskar Samruddhi School of Excellence Emblem"
        className={`${sizeClasses[size] || sizeClasses.md} shrink-0 object-contain`}
      />
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-display text-lg sm:text-xl font-semibold tracking-tight ${
              dark ? 'text-white' : 'text-primary'
            }`}
          >
            {SCHOOL_CONFIG.shortName}
          </span>
          <span
            className={`text-[11px] font-semibold uppercase tracking-wider ${
              dark ? 'text-secondary-container' : 'text-secondary'
            }`}
          >
            {SCHOOL_CONFIG.tagline}
          </span>
        </div>
      )}
    </div>
  );
}
