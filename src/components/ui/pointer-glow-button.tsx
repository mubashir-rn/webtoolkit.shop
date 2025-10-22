import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PointerGlowButtonProps extends React.ComponentProps<typeof Button> {
  glowColor?: string; // tailwind color or hex
  intensity?: number; // 0-1
}

// A button with a pointer-following radial glow for an attractive interactive effect
export function PointerGlowButton({
  className,
  children,
  glowColor = 'rgba(79,70,229,0.35)', // indigo-600/35
  intensity = 1,
  ...props
}: PointerGlowButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = ref.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty('--px', `${x}px`);
    target.style.setProperty('--py', `${y}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        'relative inline-block rounded-lg',
        // subtle outline on hover
        'transition-shadow',
        className,
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* glow layer */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-lg"
        style={{
          background:
            `radial-gradient(120px 120px at var(--px) var(--py), ${glowColor}, transparent 60%)`,
          opacity: 0.9 * intensity,
          filter: 'blur(12px)',
          transition: 'background 150ms ease-out',
        }}
      />
      {/* main button */}
      <Button {...props} className={cn('relative z-10', className)}>
        {children}
      </Button>
      {/* subtle border light */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-primary/20"
      />
    </motion.div>
  );
}
