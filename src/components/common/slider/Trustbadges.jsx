import Rating from "@mui/material/Rating";

const badges = [
  { label: "Genuine Leather", icon: "leaf" },
  { label: "Worldwide Shipping", icon: "globe" },
  { label: "Secure Payment", icon: "lock" },
];

function BadgeIcon({ type }) {
  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true };
  if (type === "leaf") {
    return (
      <svg {...common}>
        <path
          d="M3 13c6-1 9-5 9.5-10-5.5.5-8.5 3.5-9.5 10z"
          stroke="#B08D57"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "globe") {
    return (
      <svg {...common}>
        <circle cx="8" cy="8" r="6" stroke="#B08D57" strokeWidth="1.3" />
        <path d="M2 8h12M8 2c2 2.5 2 9.5 0 12M8 2c-2 2.5-2 9.5 0 12" stroke="#B08D57" strokeWidth="1.1" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3.5" y="7" width="9" height="6" rx="1.5" stroke="#B08D57" strokeWidth="1.3" />
      <path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="#B08D57" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function TrustBadges() {
  return (
    <div className="flex flex-col gap-4 sm:gap-3">
      <div className="flex items-center gap-2">
        <Rating value={5} readOnly size="small" />
        <span className="text-sm text-stone">4.9 from 2,300+ reviews</span>
      </div>

      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {badges.map((b) => (
          <li key={b.label} className="flex items-center gap-1.5 text-sm text-stone">
            <BadgeIcon type={b.icon} />
            {b.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
