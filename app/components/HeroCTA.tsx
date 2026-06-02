"use client";

export default function HeroCTA({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <button
      className={className}
      style={style}
      onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
    >
      {children}
    </button>
  );
}
