import type { ReactNode } from "react";

interface MotionSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
}

export function MotionSection({ id, className, children }: MotionSectionProps) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}
