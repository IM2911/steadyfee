/** The dealt "ring" mark (taste-skill system.css), the same path as public/favicon.svg and the home page. */
export function LogoMark({ className = "size-6", inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path fill={inverse ? "#ffffff" : "#232323"} fillRule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-xl tracking-tight text-ink">Steadyfee</span>
    </span>
  );
}
