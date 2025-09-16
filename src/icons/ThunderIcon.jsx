// icons/ThunderIcon.jsx
import React from "react";

export default function ThunderIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="currentColor"
    >
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#cbd5e1" />
      <polygon points="28,36 36,36 32,48 40,48 28,64 32,52 24,52" fill="#facc15" />
    </svg>
  );
}
