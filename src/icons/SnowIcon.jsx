// icons/SnowIcon.jsx
import React from "react";

export default function SnowIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="currentColor"
    >
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#cbd5e1" />
      <circle cx="20" cy="44" r="2" fill="#fff" />
      <circle cx="28" cy="48" r="2" fill="#fff" />
      <circle cx="36" cy="44" r="2" fill="#fff" />
      <circle cx="44" cy="48" r="2" fill="#fff" />
    </svg>
  );
}
