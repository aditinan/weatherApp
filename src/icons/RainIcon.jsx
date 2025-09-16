// icons/RainIcon.jsx
import React from "react";

export default function RainIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="currentColor"
    >
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#cbd5e1" />
      <line x1="20" y1="40" x2="20" y2="50" stroke="#3b82f6" strokeWidth="3" />
      <line x1="28" y1="40" x2="28" y2="50" stroke="#3b82f6" strokeWidth="3" />
      <line x1="36" y1="40" x2="36" y2="50" stroke="#3b82f6" strokeWidth="3" />
      <line x1="44" y1="40" x2="44" y2="50" stroke="#3b82f6" strokeWidth="3" />
    </svg>
  );
}
