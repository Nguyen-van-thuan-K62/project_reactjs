import React from "react";

export default function ProgressBar({ percent = 0 }: { percent?: number }) {
  return (
    <div className="w-full bg-gray-200 h-3 rounded overflow-hidden">
      <div style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} className="h-full bg-primary transition-all" />
    </div>
  );
}
