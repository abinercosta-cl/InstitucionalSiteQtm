import { cn } from '@/lib/utils';

/**
 * Marca da Quantum: um "Q" desenhado como órbita, com a partícula azul
 * ocupando o lugar da perna da letra. A mesma geometria está em
 * public/favicon.svg — se mudar aqui, mude lá também.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 30"
      aria-hidden="true"
      className={cn('size-8 shrink-0 overflow-visible', className)}
    >
      <g
        className="origin-[15px_15px] transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:rotate-[360deg] group-focus-visible:rotate-[360deg] motion-reduce:transition-none"
        style={{ transformBox: 'view-box' }}
      >
        <path
          d="M18.08 23.46A9 9 0 1 1 23.46 18.08"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="22.5" cy="22.5" r="2.6" className="fill-brand" />
      </g>
    </svg>
  );
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn('group inline-flex items-center gap-2.5 text-paper', className)}>
      <LogoMark className={markClassName} />
      <span className="font-semibold uppercase leading-none tracking-[0.2em]">
        Quantum<span className="text-brand">/</span>
      </span>
    </span>
  );
}
