export default function BrandLogo({
  size = 24,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="#131317"
        stroke="#2c2c35"
        strokeWidth="2.5"
      />
      <path
        d="M14 21C14 17.6863 16.6863 15 20 15H36C39.3137 15 42 17.6863 42 21V29C42 32.3137 39.3137 35 36 35H21L14 40V21Z"
        fill="#1d1d24"
        stroke="#a1a1aa"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 30C24 26.6863 26.6863 24 30 24H44C47.3137 24 50 26.6863 50 30V50L43 45H30C26.6863 45 24 42.3137 24 39V30Z"
        fill="#e4e4e7"
        stroke="#131317"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
