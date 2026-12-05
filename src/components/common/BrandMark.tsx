interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ size = 'md' }: BrandMarkProps) {
  const dimensions =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-9 h-9' : 'w-8 h-8';

  return (
    <span
      className={`${dimensions} inline-flex items-center justify-center text-[var(--text-primary)] select-none shrink-0`}
    >
      <svg
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* X-inspired hollow-blade 'A' */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2 26L9.8 6H13.4L5.6 26H2ZM10.4 8.2L4.0 24.4H5.2L11.6 8.2H10.4Z"
          fill="currentColor"
        />
        <path d="M10.6 6H13.6L18.6 26H15.4L10.6 6Z" fill="currentColor" />
        <path d="M7.2 18.8H15.8L16.4 21.2H6.5L7.2 18.8Z" fill="currentColor" />

        {/* Architectural chamfered 'G' */}
        <path
          d="M23 6H33.5V8.8H23.3V23.2H30.8V17.6H27.2V14.9H33.8V23.5L31.3 26H23L20.5 23.5V8.5L23 6Z"
          fill="currentColor"
        />
      </svg>
      <span className="sr-only">AG Developer Logo</span>
    </span>
  );
}
