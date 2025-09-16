// icons/FogIcon.jsx
import React from "react";

export default function FogIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="currentColor"
    >
      <ellipse cx="32" cy="28" rx="20" ry="12" fill="#cbd5e1" />
      <rect x="16" y="38" width="32" height="2" fill="#e5e7eb" />
      <rect x="16" y="42" width="32" height="2" fill="#e5e7eb" />
      <rect x="16" y="46" width="32" height="2" fill="#e5e7eb" />
    </svg>
  );
}
