import { useRef } from "react";
import { useCountUp } from "../lib/motion";

/** Renders a real count and animates it once when it scrolls into view. */
export function CountUp({
  value,
  className,
  duration,
}: {
  value: number;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, value, duration);
  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-US")}
    </span>
  );
}
