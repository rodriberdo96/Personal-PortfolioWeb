import { useCallback, useRef } from "react";
import { cn } from "../lib/utils";

export const SpotlightCard = ({ className, children, ...props }) => {
  const ref = useRef(null);

  const handlePointerMove = useCallback((event) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn("spotlight-surface", className)}
      {...props}
    >
      {children}
    </div>
  );
};
