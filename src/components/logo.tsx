import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 200 150"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <g transform="translate(0, -10)">
        {/* Outer Circle */}
        <circle cx="100" cy="65" r="60" fill="none" stroke="#669933" strokeWidth="4" />

        {/* Path and Hills */}
        <path d="M40 105 C60 90, 80 115, 100 100 C120 85, 140 100, 160 95" stroke="none" fill="#99CC66" />
        <path d="M40 125 C70 110, 130 110, 160 125 L 160 95 C 140 100, 120 85, 100 100 C 80 115, 60 90, 40 105 Z" fill="#669933" />
        <path d="M60 110 Q80 100, 100 110 T140 105" fill="none" stroke="white" strokeWidth="2.5" />

        {/* Sun */}
        <path d="M90 35 A10 10 0 0 1 110 35" fill="#FFA500" />

        {/* Tree */}
        <g stroke="#4B3A26" strokeWidth="4" fill="#4B3A26" strokeLinecap="round">
            {/* Trunk */}
            <path d="M100 105 V 70" />
            {/* Branches */}
            <path d="M100 75 L 80 60" />
            <path d="M80 60 L 70 50" />
            <path d="M80 60 L 90 50" />
            <path d="M100 75 L 120 60" />
            <path d="M120 60 L 110 50" />
            <path d="M120 60 L 130 50" />
            <path d="M100 85 L 85 75" />
            <path d="M85 75 L 75 68" />
            <path d="M100 85 L 115 75" />
            <path d="M115 75 L 125 68" />
        </g>

        {/* Leaves and Fruits */}
        <g>
            {/* Fruits (Orange) */}
            <circle cx="70" cy="45" r="3" fill="#FFA500" />
            <circle cx="90" cy="45" r="3" fill="#FFA500" />
            <circle cx="110" cy="45" r="3" fill="#FFA500" />
            <circle cx="130" cy="45" r="3" fill="#FFA500" />
            <circle cx="80" cy="55" r="3" fill="#FFA500" />
            <circle cx="100" cy="55" r="3" fill="#FFA500" />
            <circle cx="120" cy="55" r="3" fill="#FFA500" />
            <circle cx="75" cy="65" r="3" fill="#FFA500" />
            <circle cx="95" cy="65" r="3" fill="#FFA500" />
            <circle cx="115" cy="65" r="3" fill="#FFA500" />
            <circle cx="125" cy="65" r="3" fill="#FFA500" />
            <circle cx="85" cy="75" r="3" fill="#FFA500" />
            <circle cx="105" cy="75" r="3" fill="#FFA500" />

            {/* Leaves (Green) */}
            <circle cx="75" cy="50" r="2.5" fill="#669933" />
            <circle cx="85" cy="50" r="2.5" fill="#669933" />
            <circle cx="105" cy="50" r="2.5" fill="#669933" />
            <circle cx="125" cy="50" r="2.5" fill="#669933" />
            <circle cx="65" cy="55" r="2.5" fill="#669933" />
            <circle cx="90" cy="60" r="2.5" fill="#669933" />
            <circle cx="110" cy="60" r="2.5" fill="#669933" />
            <circle cx="135" cy="55" r="2.5" fill="#669933" />
            <circle cx="80" cy="70" r="2.5" fill="#669933" />
            <circle cx="120" cy="70" r="2.5" fill="#669933" />
             <circle cx="100" cy="40" r="2.5" fill="#669933" />
        </g>
      </g>
      
      {/* Text */}
      <text x="10" y="145" fontFamily="PT Sans, sans-serif" fontSize="24" fontWeight="bold">
        <tspan fill="#336633">Grama</tspan>
        <tspan fill="#FFA500">C</tspan>
        <tspan fill="#FFA500" dx="-4">
          <tspan>o</tspan>
        </tspan>
        <tspan fill="#FFA500">nnect</tspan>
      </text>
      
       {/* Inner circle in 'o' */}
      <circle cx="118.5" cy="139" r="4" fill="none" stroke="#FFA500" strokeWidth="1" />
      <circle cx="118.5" cy="139" r="2" fill="#FFA500" />

      {/* Wifi icon */}
      <g fill="none" stroke="#FFA500" strokeWidth="2" strokeLinecap="round">
          <path d="M182 135 A 8 8 0 0 1 198 135" />
          <path d="M185 139 A 4 4 0 0 1 195 139" />
          <circle cx="190" cy="144" r="1" fill="#FFA500" stroke="none" />
      </g>
    </svg>
  );
};
