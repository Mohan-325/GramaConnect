import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            className={cn("h-8 w-8", className)}
            >
            <rect width="256" height="256" fill="none" />
            <path
                d="M128,216a87.8,87.8,0,0,1-88-88,86.2,86.2,0,0,1,16.4-50.1,88,88,0,1,1,143.2,50.1A87.8,87.8,0,0,1,128,216Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
            />
            <path
                d="M168,148.6A44.2,44.2,0,0,1,128,156a44.2,44.2,0,0,1-40-7.4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
            />
            <line
                x1="128"
                y1="156"
                x2="128"
                y2="76"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
            />
            <path
                d="M88,100a40,40,0,0,1,80,0"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
            />
        </svg>
    );
}
