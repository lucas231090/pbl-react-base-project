export const Logo = ({ size = 64 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="100" height="100" rx="22" fill="url(#paint0_linear)" />
    <path 
      d="M50 25C36.1929 25 25 36.1929 25 50C25 63.8071 36.1929 75 50 75C63.8071 75 75 63.8071 75 50C75 36.1929 63.8071 25 50 25ZM50 68.75C39.6447 68.75 31.25 60.3553 31.25 50C31.25 39.6447 39.6447 31.25 50 31.25C60.3553 31.25 68.75 39.6447 68.75 50C68.75 60.3553 60.3553 68.75 50 68.75Z" 
      fill="white" 
    />
    <circle cx="50" cy="50" r="12.5" fill="white" fillOpacity="0.8" />
    <defs>
      <linearGradient 
        id="paint0_linear" 
        x1="0" 
        y1="0" 
        x2="100" 
        y2="100" 
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#0071E3" />
        <stop offset="1" stopColor="#0058B0" />
      </linearGradient>
    </defs>
  </svg>
);
