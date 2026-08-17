"use client";

import { useCounter } from "@/hooks/useCounter";

export default function StatCounter({ target }: { target: number }) {
  const { ref, value } = useCounter(target);

  return (
    <div ref={ref} className="stat-gradient font-heading text-4xl font-bold">
      {value}+
    </div>
  );
}
